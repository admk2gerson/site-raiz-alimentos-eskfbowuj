<?php
/**
 * Raiz Alimentos — funções compartilhadas da API PHP (cPanel/MySQL).
 *
 * Todos os endpoints (produtos.php, categorias.php, sessao.php) incluem este
 * arquivo. Ele carrega as credenciais gravadas pelo instalar.php em config.php,
 * abre a conexão PDO, inicia a sessão de administrador e traz os helpers de
 * resposta JSON, validação e slug.
 */

declare(strict_types=1);

ini_set('display_errors', '0');
error_reporting(E_ALL);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

// Sessão própria (cookie HttpOnly, SameSite=Lax) usada para autenticar a escrita.
session_name('raiz_sessao');
$httpsAtivado = isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== '' && $_SERVER['HTTPS'] !== 'off';
session_set_cookie_params([
    'lifetime' => 0,
    'path' => '/',
    'domain' => '',
    'secure' => $httpsAtivado,
    'httponly' => true,
    'samesite' => 'Lax',
]);
session_start();

/** Responde um erro em JSON e encerra. */
function raiz_erro(string $mensagem, int $status = 400)
{
    http_response_code($status);
    echo json_encode(['erro' => $mensagem], JSON_UNESCAPED_UNICODE);
    exit;
}

/** Credenciais do banco gravadas pelo instalar.php em api/config.php. */
function raiz_config(): array
{
    static $config = null;
    if ($config === null) {
        $arquivo = __DIR__ . '/config.php';
        if (!is_file($arquivo)) {
            raiz_erro('A API ainda não foi instalada. Abra o instalar.php na hospedagem para criar o banco de dados.', 503);
        }
        $config = require $arquivo;
        if (!is_array($config) || !isset($config['db'])) {
            raiz_erro('Arquivo api/config.php inválido. Rode o instalar.php de novo.', 500);
        }
    }
    return $config;
}

/** Conexão PDO com o MySQL do cPanel (uma única por requisição). */
function raiz_db(): PDO
{
    static $pdo = null;
    if ($pdo === null) {
        $c = raiz_config()['db'];
        try {
            $pdo = new PDO(
                sprintf('mysql:host=%s;dbname=%s;charset=utf8mb4', $c['host'], $c['nome']),
                (string) $c['usuario'],
                (string) $c['senha'],
                [
                    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                    PDO::ATTR_EMULATE_PREPARES => false,
                ]
            );
        } catch (PDOException $e) {
            error_log('raiz_db: falha na conexão MySQL: ' . $e->getMessage());
            raiz_erro('Não foi possível conectar ao banco de dados. Confira o api/config.php (rode o instalar.php).', 500);
        }
    }
    return $pdo;
}

/** Corpo da requisição em JSON (POST/PATCH/PUT). */
function raiz_corpo(): array
{
    $bruto = file_get_contents('php://input');
    $dados = json_decode($bruto === false ? '' : $bruto, true);
    return is_array($dados) ? $dados : [];
}

/** Id numérico vindo da URL (?id=...). */
function raiz_id_url(): int
{
    $id = filter_input(INPUT_GET, 'id', FILTER_VALIDATE_INT);
    if ($id === false || $id === null || $id <= 0) {
        raiz_erro('Registro não informado.', 400);
    }
    return (int) $id;
}

/** Interrompe com 401 quando a escrita é pedida sem sessão de administrador. */
function raiz_exige_login(): int
{
    if (empty($_SESSION['admin_id'])) {
        raiz_erro('Sessão expirada. Entre de novo em /cadastrar.', 401);
    }
    return (int) $_SESSION['admin_id'];
}

/** Texto validado (corta espaços, limita tamanho). */
function raiz_texto(array $dados, string $campo, int $max = 190): string
{
    $valor = isset($dados[$campo]) && is_scalar($dados[$campo]) ? trim((string) $dados[$campo]) : '';
    if (mb_strlen($valor) > $max) {
        raiz_erro("O campo \"{$campo}\" é muito longo (máximo {$max} caracteres).", 422);
    }
    return $valor;
}

/** Título → slug (mesma regra do site: minúsculas, sem acento, hífen). */
function raiz_slugify(string $texto): string
{
    $de = ['á', 'à', 'ã', 'â', 'ä', 'é', 'è', 'ê', 'ë', 'í', 'ì', 'î', 'ï', 'ó', 'ò', 'õ', 'ô', 'ö', 'ú', 'ù', 'û', 'ü', 'ç', 'ñ'];
    $para = ['a', 'a', 'a', 'a', 'a', 'e', 'e', 'e', 'e', 'i', 'i', 'i', 'i', 'o', 'o', 'o', 'o', 'o', 'u', 'u', 'u', 'u', 'c', 'n'];
    $texto = str_replace($de, $para, mb_strtolower(trim($texto), 'UTF-8'));
    $texto = preg_replace('/[^a-z0-9]+/', '-', $texto);
    return trim((string) $texto, '-');
}

/** Primeiro slug livre na tabela (sufixo -2, -3… quando já existe). */
function raiz_slug_unico(PDO $pdo, string $tabela, string $nome, ?int $ignorarId = null): string
{
    $base = raiz_slugify($nome);
    if ($base === '') {
        $base = $tabela . '-' . time();
    }
    $sql = "SELECT id FROM {$tabela} WHERE slug = :slug";
    if ($ignorarId !== null) {
        $sql .= ' AND id <> :id';
    }
    for ($i = 1; $i <= 50; $i++) {
        $slug = $i === 1 ? $base : $base . '-' . $i;
        $stmt = $pdo->prepare($sql);
        $stmt->bindValue(':slug', $slug);
        if ($ignorarId !== null) {
            $stmt->bindValue(':id', $ignorarId, PDO::PARAM_INT);
        }
        $stmt->execute();
        if (!$stmt->fetch()) {
            return $slug;
        }
    }
    return $base . '-' . time();
}

/** Próximo número de ordem de uma tabela (maior ordem + 1). */
function raiz_proxima_ordem(PDO $pdo, string $tabela): int
{
    $linha = $pdo->query("SELECT COALESCE(MAX(ordem), 0) + 1 AS proxima FROM {$tabela}")->fetch();
    return (int) ($linha['proxima'] ?? 1);
}

/** Garante que a categoria existe (422 quando não). */
function raiz_categoria_existe(PDO $pdo, int $id): void
{
    $stmt = $pdo->prepare('SELECT id FROM categorias WHERE id = :id');
    $stmt->execute([':id' => $id]);
    if (!$stmt->fetch()) {
        raiz_erro('Categoria não encontrada.', 422);
    }
}

/** Uma categoria no formato que o site consome (ids em texto, como no site atual). */
function raiz_categoria_json(array $r): array
{
    return [
        'id' => (string) $r['id'],
        'nome' => (string) $r['nome'],
        'slug' => (string) $r['slug'],
        'ordem' => (int) $r['ordem'],
    ];
}

/** Todas as categorias na ordem cadastrada. */
function raiz_buscar_categorias(PDO $pdo): array
{
    $lista = [];
    $stmt = $pdo->query('SELECT id, nome, slug, ordem FROM categorias ORDER BY ordem ASC, nome ASC');
    foreach ($stmt->fetchAll() as $r) {
        $lista[] = raiz_categoria_json($r);
    }
    return $lista;
}

/** Uma categoria pelo id (404 quando não existe). */
function raiz_buscar_categoria(PDO $pdo, int $id): array
{
    $stmt = $pdo->prepare('SELECT id, nome, slug, ordem FROM categorias WHERE id = :id');
    $stmt->execute([':id' => $id]);
    $r = $stmt->fetch();
    if (!$r) {
        raiz_erro('Categoria não encontrada.', 404);
    }
    return $r;
}

/** Um produto (com o nome da categoria vinculada) no formato que o site consome. */
function raiz_produto_json(array $r): array
{
    $vinculada = (string) ($r['categoria_vinculada'] ?? '');
    $antiga = (string) $r['categoria'];
    return [
        'id' => (string) $r['id'],
        'nome' => (string) $r['nome'],
        'slug' => (string) $r['slug'],
        'descricao' => (string) $r['descricao'],
        'preco' => (float) $r['preco'],
        'categoria' => $antiga,
        'categoriaId' => $r['categoria_rel'] !== null ? (string) $r['categoria_rel'] : '',
        'categoriaNome' => $vinculada !== '' ? $vinculada : ($antiga !== '' ? $antiga : 'Sem categoria'),
        'foto' => (string) $r['foto'],
        'destaque' => (bool) ((int) $r['destaque']),
        'ordem' => (int) $r['ordem'],
    ];
}

/** Um produto pelo id (404 quando não existe). */
function raiz_buscar_produto(PDO $pdo, int $id): array
{
    $stmt = $pdo->prepare(
        'SELECT p.*, c.nome AS categoria_vinculada
         FROM produtos p LEFT JOIN categorias c ON c.id = p.categoria_rel
         WHERE p.id = :id'
    );
    $stmt->execute([':id' => $id]);
    $r = $stmt->fetch();
    if (!$r) {
        raiz_erro('Produto não encontrado.', 404);
    }
    return $r;
}

/**
 * Lista de produtos na ordem do catálogo; com $soPreferidos traz só os
 * marcados como destaque (preferidos da casa, até 3).
 */
function raiz_buscar_produtos(PDO $pdo, bool $soPreferidos): array
{
    $sql = 'SELECT p.*, c.nome AS categoria_vinculada
            FROM produtos p LEFT JOIN categorias c ON c.id = p.categoria_rel';
    if ($soPreferidos) {
        $sql .= ' WHERE p.destaque = 1';
    }
    $sql .= ' ORDER BY p.ordem ASC, p.id ASC';
    if ($soPreferidos) {
        $sql .= ' LIMIT 3';
    }
    $lista = [];
    foreach ($pdo->query($sql)->fetchAll() as $r) {
        $lista[] = raiz_produto_json($r);
    }
    return $lista;
}

/* ---------- Aliases com nomes curtos usados pelos endpoints ---------- */

/** Envia um JSON de sucesso (com status opcional) e encerra. */
function enviarJson(mixed $dados, int $status = 200): void
{
    http_response_code($status);
    echo json_encode($dados, JSON_UNESCAPED_UNICODE);
    exit;
}

/** Responde um erro em JSON e encerra (mesmo formato de raiz_erro). */
function respostaErro(int $status, string $mensagem): void
{
    raiz_erro($mensagem, $status);
}

/** Corpo JSON da requisição. */
function lerCorpoJson(): array
{
    return raiz_corpo();
}

/** Exige sessão de administrador (401 sem ela) e devolve o id do admin. */
function exigirAdmin(): int
{
    return raiz_exige_login();
}

/** Gera um slug único na tabela a partir do nome. */
function gerarSlugLivre(PDO $pdo, string $tabela, string $nome, ?int $ignorarId = null): string
{
    return raiz_slug_unico($pdo, $tabela, $nome, $ignorarId);
}

/** Próximo número de ordem da tabela. */
function proximaOrdem(PDO $pdo, string $tabela): int
{
    return raiz_proxima_ordem($pdo, $tabela);
}

/** Guarda um erro em api/erros.log para diagnóstico (best-effort). */
function registrarErro(string $mensagem): void
{
    @file_put_contents(__DIR__ . '/erros.log', '[' . date('c') . '] ' . $mensagem . PHP_EOL, FILE_APPEND);
}
