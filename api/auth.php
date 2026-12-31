<?php
/**
 * API da Raiz Alimentos — sessão do administrador (MySQL/cPanel).
 *
 * Endpoints (todos JSON, POST):
 *   {"acao":"quem-sou"}                                          → sessão atual (ou null)
 *   {"acao":"login","email":...,"senha":...}                     → entra
 *   {"acao":"trocar-senha","senhaAtual":...,"nova":...}          → troca a senha (exige login)
 *   {"acao":"sair"}                                              → encerra a sessão
 *
 * A senha é guardada com password_hash() e a sessão usa cookie PHP HttpOnly.
 */

declare(strict_types=1);

require __DIR__ . '/_bootstrap.php';

const EMAIL_ADMIN = 'comercial@raizalimentos.com.br';

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    respostaErro(405, 'Método não suportado.');
}

$pdo = raiz_db();
$dados = lerCorpoJson();
$acao = (string) ($dados['acao'] ?? '');

if ($acao === 'quem-sou') {
    if (isset($_SESSION['admin_id'])) {
        enviarJson([
            'ok' => true,
            'admin' => [
                'id' => (string) $_SESSION['admin_id'],
                'email' => (string) $_SESSION['admin_email']
            ]
        ]);
    } else {
        enviarJson([
            'ok' => true,
            'admin' => null
        ]);
    }
    exit;
}

if ($acao === 'sair') {
    $_SESSION = [];
    session_destroy();
    enviarJson(['ok' => true]);
    exit;
}

if ($acao === 'login') {
    $email = strtolower(trim((string) ($dados['email'] ?? '')));
    $senha = (string) ($dados['senha'] ?? '');

    if ($email === '' || $senha === '') {
        respostaErro(400, 'Informe e-mail e senha.');
    }

    $stmt = $pdo->prepare('SELECT * FROM admin_usuarios WHERE email = ? LIMIT 1');
    $stmt->execute([$email]);
    $usuario = $stmt->fetch();

    if (!$usuario || !password_verify($senha, (string) $usuario['senha_hash'])) {
        // Delay incremental simples para mitigar brute force (Segurança)
        sleep(1);
        registrarErro('auth.php: login inválido para ' . $email);
        respostaErro(401, 'E-mail ou senha incorretos.');
    }

    session_regenerate_id(true);
    $_SESSION['admin_id'] = (int) $usuario['id'];
    $_SESSION['admin_email'] = (string) $usuario['email'];

    enviarJson([
        'ok' => true,
        'admin' => [
            'id' => (string) $usuario['id'],
            'email' => (string) $usuario['email']
        ]
    ]);
    exit;
}

if ($acao === 'trocar-senha') {
    $adminId = exigirAdmin();
    $senhaAtual = (string) ($dados['senhaAtual'] ?? '');
    $nova = (string) ($dados['nova'] ?? '');

    if (mb_strlen($nova, 'UTF-8') < 8) {
        respostaErro(400, 'A nova senha deve ter pelo menos 8 caracteres.');
    }

    $stmt = $pdo->prepare('SELECT * FROM admin_usuarios WHERE id = ? LIMIT 1');
    $stmt->execute([$adminId]);
    $usuario = $stmt->fetch();
    if (!$usuario || !password_verify($senhaAtual, (string) $usuario['senha_hash'])) {
        respostaErro(401, 'Senha atual incorreta.');
    }

    $stmt = $pdo->prepare('UPDATE admin_usuarios SET senha_hash = ?, atualizado_em = NOW() WHERE id = ?');
    $stmt->execute([password_hash($nova, PASSWORD_DEFAULT), $adminId]);

    enviarJson([
        'ok' => true,
        'admin' => [
            'id' => (string) $adminId,
            'email' => (string) $usuario['email']
        ]
    ]);
    exit;
}

respostaErro(400, 'Ação desconhecida.');
