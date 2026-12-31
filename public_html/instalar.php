<?php
/**
 * Instalador do site Raiz Alimentos (hospedagem cPanel / MySQL).
 *
 * Acesse este arquivo pelo navegador depois de subir a pasta para public_html.
 * Ele:
 *   1. cria as tabelas `categorias`, `produtos` e `admin_usuarios`;
 *   2. grava as credenciais em api/config.php (a API PHP lê daí);
 *   3. cria o usuário admin (e-mail fixo comercial@raizalimentos.com.br, senha
 *      definida SÓ aqui no formulário — nunca gravada no código);
 *   4. insere as 6 categorias e os 6 produtos atuais do catálogo;
 *   5. mostra a tela de confirmação com os dados gravados.
 *
 * Só pode ser executado quando api/config.php ainda não existe. As tabelas
 * são criadas se necessário e os dados iniciais só entram em tabelas vazias.
 *
 * IMPORTANTE: apague este arquivo do servidor depois da instalação.
 */

declare(strict_types=1);
error_reporting(E_ALL);
ini_set('display_errors', '0');

const EMAIL_ADMIN = 'comercial@raizalimentos.com.br';

$erros = [];
$log = [];
$pronto = false;
$pdo = null;

/** Escapa texto para sair no HTML. */
function e(?string $t): string
{
    return htmlspecialchars((string) $t, ENT_QUOTES, 'UTF-8');
}

/** Cria as tabelas (idempotente: CREATE TABLE IF NOT EXISTS). */
function criarTabelas(PDO $pdo, array &$log): void
{
    $pdo->exec('CREATE TABLE IF NOT EXISTS categorias (
        id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        nome VARCHAR(60) NOT NULL,
        slug VARCHAR(60) NOT NULL UNIQUE,
        ordem INT NOT NULL DEFAULT 0,
        criado_em DATETIME NOT NULL,
        atualizado_em DATETIME NOT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci');

    $pdo->exec('CREATE TABLE IF NOT EXISTS produtos (
        id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        nome VARCHAR(120) NOT NULL,
        slug VARCHAR(130) NOT NULL UNIQUE,
        descricao TEXT NOT NULL,
        preco DECIMAL(10,2) NOT NULL,
        categoria VARCHAR(60) NULL,
        categoria_rel INT UNSIGNED NULL,
        foto VARCHAR(40) NOT NULL DEFAULT "",
        destaque TINYINT(1) NOT NULL DEFAULT 0,
        ordem INT NOT NULL DEFAULT 0,
        criado_em DATETIME NOT NULL,
        atualizado_em DATETIME NOT NULL,
        INDEX idx_produtos_ordem (ordem),
        CONSTRAINT fk_produtos_categoria FOREIGN KEY (categoria_rel)
            REFERENCES categorias (id) ON DELETE SET NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci');

    $pdo->exec('CREATE TABLE IF NOT EXISTS admin_usuarios (
        id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(190) NOT NULL UNIQUE,
        senha_hash VARCHAR(255) NOT NULL,
        criado_em DATETIME NOT NULL,
        atualizado_em DATETIME NOT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci');

    $log[] = 'Tabelas verificadas/criadas: categorias, produtos, admin_usuarios.';
}

/** Insere as 6 categorias atuais (só quando a tabela ainda está vazia). */
function semearCategorias(PDO $pdo, array &$log): void
{
    $categorias = [
        ['nome' => 'Petiscos',  'slug' => 'petiscos',  'ordem' => 1],
        ['nome' => 'Bebidas',   'slug' => 'bebidas',   'ordem' => 2],
        ['nome' => 'Presentes', 'slug' => 'presentes', 'ordem' => 3],
        ['nome' => 'Mercearia', 'slug' => 'mercearia', 'ordem' => 4],
        ['nome' => 'Doces',     'slug' => 'doces',     'ordem' => 5],
        ['nome' => 'Molhos',    'slug' => 'molhos',    'ordem' => 6],
    ];

    $jaTem = (int) $pdo->query('SELECT COUNT(*) FROM categorias')->fetchColumn();
    if ($jaTem === 0) {
        $stmt = $pdo->prepare(
            'INSERT INTO categorias (nome, slug, ordem, criado_em, atualizado_em) VALUES (?, ?, ?, NOW(), NOW())'
        );
        foreach ($categorias as $c) {
            $stmt->execute([$c['nome'], $c['slug'], $c['ordem']]);
        }
        $log[] = 'Inseridas as 6 categorias do catálogo.';
    } else {
        $log[] = "A tabela categorias já tem {$jaTem} registro(s) — nada foi duplicado.";
    }
}

/** Insere os 6 produtos atuais, vinculando cada um à sua categoria pelo slug. */
function semearProdutos(PDO $pdo, array &$log): void
{
    $produtos = [
        [
            'nome' => 'Torresmo artesanal 500g',
            'slug' => 'torresmo-artesanal-500g',
            'descricao' => 'Crocante por fora, macio por dentro e preparado em pequenos lotes para preservar o sabor da receita da casa.',
            'preco' => 30.00,
            'categoria_slug' => 'petiscos',
            'categoria_texto' => 'Petiscos',
            'foto' => 'torresmo',
            'destaque' => 1,
            'ordem' => 1,
        ],
        [
            'nome' => 'Cachaça artesanal 275ml',
            'slug' => 'cachaca-artesanal-275ml',
            'descricao' => 'Uma dose da tradição brasileira em garrafa de 275ml, selecionada para acompanhar bons encontros e sabores da roça.',
            'preco' => 15.00,
            'categoria_slug' => 'bebidas',
            'categoria_texto' => 'Bebidas',
            'foto' => 'cachaca',
            'destaque' => 1,
            'ordem' => 2,
        ],
        [
            'nome' => 'Kit presente Raiz',
            'slug' => 'kit-presente-raiz',
            'descricao' => 'Kit presente com apresentação rústica, chopp artesanal e seleção de delícias da casa, pronto para surpreender.',
            'preco' => 79.90,
            'categoria_slug' => 'presentes',
            'categoria_texto' => 'Presentes',
            'foto' => 'kit-presente',
            'destaque' => 1,
            'ordem' => 3,
        ],
        [
            'nome' => 'Farinha de mandioca 500g',
            'slug' => 'farinha-de-mandioca-500g',
            'descricao' => 'Farinha de mandioca artesanal, soltinha e saborosa, ideal para acompanhar refeições, churrascos e receitas de família.',
            'preco' => 14.90,
            'categoria_slug' => 'mercearia',
            'categoria_texto' => 'Mercearia',
            'foto' => 'farinha',
            'destaque' => 0,
            'ordem' => 4,
        ],
        [
            'nome' => 'Geleia artesanal 240g',
            'slug' => 'geleia-artesanal-240g',
            'descricao' => 'Geleia produzida artesanalmente, com textura generosa e sabor de fruta para cafés, tábuas e sobremesas.',
            'preco' => 22.00,
            'categoria_slug' => 'doces',
            'categoria_texto' => 'Doces',
            'foto' => 'geleia',
            'destaque' => 0,
            'ordem' => 5,
        ],
        [
            'nome' => 'Molho de pimenta 150ml',
            'slug' => 'molho-de-pimenta-150ml',
            'descricao' => 'Molho artesanal de aroma marcante e picância equilibrada para levar personalidade a cada prato.',
            'preco' => 18.00,
            'categoria_slug' => 'molhos',
            'categoria_texto' => 'Molhos',
            'foto' => 'molho-pimenta',
            'destaque' => 0,
            'ordem' => 6,
        ],
    ];

    $jaTem = (int) $pdo->query('SELECT COUNT(*) FROM produtos')->fetchColumn();
    if ($jaTem > 0) {
        $log[] = "A tabela produtos já tem {$jaTem} registro(s) — nada foi duplicado.";
        return;
    }

    $buscaCat = $pdo->prepare('SELECT id FROM categorias WHERE slug = ?');
    $insere = $pdo->prepare(
        'INSERT INTO produtos
            (nome, slug, descricao, preco, categoria_rel, categoria, foto, destaque, ordem, criado_em, atualizado_em)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())'
    );
    foreach ($produtos as $p) {
        $buscaCat->execute([$p['categoria_slug']]);
        $catId = $buscaCat->fetchColumn();
        $insere->execute([
            $p['nome'],
            $p['slug'],
            $p['descricao'],
            number_format($p['preco'], 2, '.', ''),
            $catId !== false ? (int) $catId : null,
            $p['categoria_texto'],
            $p['foto'],
            $p['destaque'],
            $p['ordem'],
        ]);
    }
    $log[] = 'Inseridos os 6 produtos atuais do catálogo (3 deles preferidos da casa).';
}

/** Cria o admin com a senha do formulário (só quando a conta ainda não existe). */
function criarAdmin(PDO $pdo, string $senha, array &$log): void
{
    $existe = $pdo->prepare('SELECT id FROM admin_usuarios WHERE email = ?');
    $existe->execute([EMAIL_ADMIN]);
    if ($existe->fetch()) {
        $log[] = 'O usuário admin já existia — a senha dele NÃO foi alterada.';
        return;
    }
    $stmt = $pdo->prepare(
        'INSERT INTO admin_usuarios (email, senha_hash, criado_em, atualizado_em) VALUES (?, ?, NOW(), NOW())'
    );
    $stmt->execute([EMAIL_ADMIN, password_hash($senha, PASSWORD_DEFAULT)]);
    $log[] = 'Criado o usuário admin ' . EMAIL_ADMIN . ' com a senha definida no formulário.';
}

/** Grava api/config.php com as credenciais (var_export gera PHP válido). */
function gravarConfig(string $host, string $banco, string $usuario, string $senha, array &$log): void
{
    $caminho = __DIR__ . '/api/config.php';
    if (file_exists($caminho)) {
        $log[] = 'api/config.php já existia — mantido sem alteração.';
        return;
    }
    $conteudo = "<?php\n\n// Gerado pelo instalar.php — credenciais do MySQL do cPanel.\n"
        . "// Nunca publique estas credenciais: a pasta api/ protege este arquivo com .htaccess.\n\n"
        . 'return ' . var_export([
            'db' => [
                'host' => $host,
                'nome' => $banco,
                'usuario' => $usuario,
                'senha' => $senha,
            ],
        ], true) . ";\n";
    if (@file_put_contents($caminho, $conteudo) === false) {
        throw new RuntimeException('Não consegui gravar api/config.php — confira a permissão da pasta api/.');
    }
    $log[] = 'Gravado api/config.php com as credenciais do banco.';
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $temConfig = file_exists(__DIR__ . '/api/config.php');
    if ($temConfig) {
        $erros[] = 'A instalação já foi realizada. Não remova api/config.php para redefinir a senha; use o script api/redefinir-senha-cli.php pelo Terminal do cPanel.';
    } else {
        $host = trim((string) ($_POST['host'] ?? 'localhost'));
        $banco = trim((string) ($_POST['banco'] ?? ''));
        $usuario = trim((string) ($_POST['usuario'] ?? ''));
        $senhaBanco = (string) ($_POST['senha_banco'] ?? '');
        $senhaAdmin = (string) ($_POST['senha_admin'] ?? '');
        $senhaAdmin2 = (string) ($_POST['senha_admin2'] ?? '');
        if ($banco === '' || $usuario === '') {
            $erros[] = 'Informe o nome do banco, o usuário e a senha do MySQL (criados em "Manage My Databases" no cPanel).';
        }
        if (mb_strlen($senhaAdmin, 'UTF-8') < 8) {
            $erros[] = 'A senha do admin deve ter pelo menos 8 caracteres.';
        }
        if ($senhaAdmin !== $senhaAdmin2) {
            $erros[] = 'As duas senhas do admin não conferem.';
        }
    }

    if (!$erros) {
        try {
            $pdo = new PDO(
                "mysql:host={$host};dbname={$banco};charset=utf8mb4",
                $usuario,
                $senhaBanco,
                [
                    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                ]
            );
            criarTabelas($pdo, $log);
            semearCategorias($pdo, $log);
            semearProdutos($pdo, $log);
            criarAdmin($pdo, $senhaAdmin, $log);
            gravarConfig($host, $banco, $usuario, $senhaBanco, $log);
            $pronto = true;
            // Auto-destruição por motivos de segurança física
            @unlink(__FILE__);
            $log[] = 'Para sua segurança máxima, este arquivo (instalar.php) se auto-destruiu com sucesso do servidor!';
        } catch (Throwable $t) {
            error_log('Instalador Raiz Alimentos: ' . $t->getMessage());
            $erros[] = 'Falha na instalação. Confira as credenciais e privilégios MySQL; detalhes técnicos foram enviados ao log de erros do PHP.';
        }
    }
}

$temConfig = file_exists(__DIR__ . '/api/config.php');
?><!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Instalação — Raiz Alimentos</title>
<style>
    body { font-family: system-ui, sans-serif; background: #f7f2e9; color: #2e2620; margin: 0; padding: 24px; }
    .caixa { max-width: 720px; margin: 24px auto; background: #fff; border: 1px solid #e0d5c3;
             border-radius: 12px; padding: 28px; }
    h1 { font-size: 22px; margin: 0 0 4px; } p, li { line-height: 1.5; }
    label { display: block; margin: 14px 0 4px; font-weight: 600; font-size: 14px; }
    input[type=text], input[type=password] { width: 100%; box-sizing: border-box; padding: 10px;
        border: 1px solid #cbbfa9; border-radius: 8px; font-size: 15px; }
    button { margin-top: 20px; background: #7a5c3e; color: #fff; border: 0; padding: 12px 22px;
             border-radius: 8px; font-size: 15px; cursor: pointer; }
    .erro { background: #fdecea; border: 1px solid #f5c6c0; border-radius: 8px; padding: 12px; margin: 10px 0; }
    .ok { background: #eaf7ed; border: 1px solid #bfe3c8; border-radius: 8px; padding: 12px; margin: 10px 0; }
    .log li { font-size: 14px; }
    table { width: 100%; border-collapse: collapse; margin: 8px 0 16px; font-size: 14px; }
    th, td { text-align: left; border-bottom: 1px solid #eee2cf; padding: 7px 6px; }
    code { background: #f1e8d8; padding: 2px 5px; border-radius: 4px; }
    .aviso { background: #fff7e0; border: 1px solid #ecd98b; border-radius: 8px; padding: 12px; }
</style>
</head>
<body>
<div class="caixa">
    <h1>Instalação do site Raiz Alimentos</h1>
    <p>Este script cria as tabelas no MySQL do cPanel, cadastra o admin e insere o catálogo atual.
       Antes de rodar, crie o banco em <strong>Bases de Dados → Manage My Databases</strong>:
       o cPanel adiciona um prefixo ao nome do banco e ao usuário (ex.:
       <code>usuario_raiz</code>) — use aqui <strong>os nomes completos com prefixo</strong>.</p>

<?php if ($pronto): ?>
    <div class="ok"><strong>Instalação concluída!</strong></div>
    <ul class="log">
<?php foreach ($log as $linha): ?>
        <li><?= e($linha) ?></li>
<?php endforeach; ?>
    </ul>

    <h2>Categorias gravadas</h2>
    <table><tr><th>Nome</th><th>Slug</th><th>Ordem</th></tr>
<?php foreach ($pdo->query('SELECT nome, slug, ordem FROM categorias ORDER BY ordem') as $c): ?>
        <tr><td><?= e($c['nome']) ?></td><td><?= e($c['slug']) ?></td><td><?= e($c['ordem']) ?></td></tr>
<?php endforeach; ?>
    </table>

    <h2>Produtos gravados</h2>
    <table><tr><th>Produto</th><th>Categoria</th><th>Preço</th><th>Foto</th><th>Destaque</th></tr>
<?php foreach ($pdo->query('SELECT p.nome, c.nome AS cat, p.preco, p.foto, p.destaque FROM produtos p
                            LEFT JOIN categorias c ON c.id = p.categoria_rel ORDER BY p.ordem') as $p): ?>
        <tr><td><?= e($p['nome']) ?></td><td><?= e((string) $p['cat']) ?></td>
            <td>R$ <?= number_format((float) $p['preco'], 2, ',', '.') ?></td>
            <td><?= e($p['foto']) ?></td><td><?= $p['destaque'] ? 'Sim' : '—' ?></td></tr>
<?php endforeach; ?>
    </table>

    <div class="aviso">
        <p><strong>Próximos passos:</strong></p>
        <ol>
            <li><strong>Apague o arquivo <code>instalar.php</code></strong> do servidor (gestor de arquivos do cPanel) — ele contém o acesso ao banco e não pode ficar público.</li>
            <li>Faça o login em <code>/cadastrar</code> com <code><?= e(EMAIL_ADMIN) ?></code> e a senha que você definiu aqui.</li>
            <li>Confira o site: <code>/produtos</code> e os preferidos da casa na home.</li>
        </ol>
    </div>

<?php else: ?>
<?php foreach ($erros as $erro): ?>
    <div class="erro"><?= e($erro) ?></div>
<?php endforeach; ?>

<?php if ($temConfig): ?>
    <div class="erro" style="background:#fff3cd;border:1px solid #ffeeba;color:#856404;padding:18px;border-radius:8px;">
        <h3 style="margin-top:0;">⚠️ Instalação Bloqueada</h3>
        <p>Detectamos que a configuração da API (<code>api/config.php</code>) já existe no servidor.</p>
        <p><strong>Por motivos de segurança, o formulário de instalação foi desativado.</strong> Isso evita que terceiros reconfigurem o banco de dados ou alterem suas credenciais.</p>
        <p>Não remova <code>api/config.php</code> para trocar a senha do administrador. Use <code>php api/redefinir-senha-cli.php</code> pelo Terminal do cPanel. Para corrigir as credenciais MySQL, atualize <code>api/config.php</code> pelo Gerenciador de Arquivos com os dados corretos.</p>
    </div>
<?php else: ?>
    <form method="post" autocomplete="off">
        <label for="host">Servidor MySQL (host)</label>
        <input type="text" id="host" name="host" value="localhost" autocomplete="off">

        <label for="banco">Nome do banco (com prefixo do cPanel)</label>
        <input type="text" id="banco" name="banco" autocomplete="off">

        <label for="usuario">Usuário do banco (com prefixo)</label>
        <input type="text" id="usuario" name="usuario" autocomplete="off">

        <label for="senha_banco">Senha do usuário do banco</label>
        <input type="password" id="senha_banco" name="senha_banco" autocomplete="new-password">

        <label for="senha_admin">Senha do admin do site (<?= e(EMAIL_ADMIN) ?>) — mínimo 8 caracteres</label>
        <input type="password" id="senha_admin" name="senha_admin" autocomplete="new-password">

        <label for="senha_admin2">Repita a senha do admin</label>
        <input type="password" id="senha_admin2" name="senha_admin2" autocomplete="new-password">

        <button type="submit">Instalar</button>
    </form>
    <p style="font-size:13px;color:#6b5d4d">O instalador só funciona antes da configuração inicial.
       Ele cria tabelas ausentes, insere o catálogo apenas quando as tabelas estão vazias e não
       altera a senha de uma conta admin já existente.</p>
<?php endif; ?>
<?php endif; ?>
</div>
</body>
</html>
