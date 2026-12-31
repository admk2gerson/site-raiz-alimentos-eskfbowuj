<?php

declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
    http_response_code(404);
    exit;
}

const EMAIL_ADMIN = 'comercial@raizalimentos.com.br';

function lerSenha(string $rotulo): ?string
{
    fwrite(STDOUT, $rotulo);
    $usarTerminal = function_exists('stream_isatty') && stream_isatty(STDIN) && function_exists('shell_exec');
    $estadoTerminal = $usarTerminal ? @shell_exec('stty -g 2>/dev/null') : false;

    if (is_string($estadoTerminal) && trim($estadoTerminal) !== '') {
        @shell_exec('stty -echo');
        try {
            $linha = fgets(STDIN);
        } finally {
            @shell_exec('stty ' . escapeshellarg(trim($estadoTerminal)));
            fwrite(STDOUT, PHP_EOL);
        }
    } else {
        $linha = fgets(STDIN);
    }

    return $linha === false ? null : rtrim($linha, "\r\n");
}

$configPath = __DIR__ . '/config.php';
if (!is_file($configPath)) {
    fwrite(STDERR, "api/config.php não existe. Rode o instalador antes.\n");
    exit(1);
}

$config = require $configPath;
if (!is_array($config) || !isset($config['db'])) {
    fwrite(STDERR, "api/config.php está inválido.\n");
    exit(1);
}

$senha = lerSenha('Nova senha do admin (mínimo 8 caracteres): ');
$confirmacao = lerSenha('Repita a nova senha: ');
if ($senha === null || $confirmacao === null || mb_strlen($senha, 'UTF-8') < 8 || $senha !== $confirmacao) {
    fwrite(STDERR, "Senhas vazias, menores que 8 caracteres ou diferentes. Nenhuma alteração foi feita.\n");
    exit(1);
}

try {
    $db = $config['db'];
    $pdo = new PDO(
        sprintf('mysql:host=%s;dbname=%s;charset=utf8mb4', $db['host'], $db['nome']),
        (string) $db['usuario'],
        (string) $db['senha'],
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]
    );

    $stmt = $pdo->prepare('SELECT id FROM admin_usuarios WHERE email = ? LIMIT 1');
    $stmt->execute([EMAIL_ADMIN]);
    $id = $stmt->fetchColumn();
    $hash = password_hash($senha, PASSWORD_DEFAULT);

    if ($id === false) {
        $stmt = $pdo->prepare(
            'INSERT INTO admin_usuarios (email, senha_hash, criado_em, atualizado_em) VALUES (?, ?, NOW(), NOW())'
        );
        $stmt->execute([EMAIL_ADMIN, $hash]);
    } else {
        $stmt = $pdo->prepare('UPDATE admin_usuarios SET senha_hash = ?, atualizado_em = NOW() WHERE id = ?');
        $stmt->execute([$hash, (int) $id]);
    }

    fwrite(STDOUT, 'Senha redefinida para ' . EMAIL_ADMIN . ".\n");
} catch (Throwable $e) {
    error_log('Redefinição de senha admin via CLI: ' . $e->getMessage());
    fwrite(STDERR, "Não foi possível atualizar a senha. Confira a configuração e o log de erros PHP.\n");
    exit(1);
}
