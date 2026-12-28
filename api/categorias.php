<?php
/**
 * API da Raiz Alimentos — categorias (MySQL/cPanel).
 *
 * Endpoints (todos JSON):
 *   api/categorias.php         GET    lista todas (ordenadas) — público
 *   api/categorias.php?id=X    GET    busca uma pelo id — público
 *   api/categorias.php         POST   cria    — exige login
 *   api/categorias.php?id=X    PUT    edita   — exige login
 *   api/categorias.php?id=X    DELETE exclui  — exige login
 */

declare(strict_types=1);

require __DIR__ . '/_bootstrap.php';

$pdo = raiz_db();
$metodo = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$id = isset($_GET['id']) ? filter_var($_GET['id'], FILTER_VALIDATE_INT) : false;

if ($metodo === 'GET') {
    if ($id !== false && $id !== null) {
        enviarJson(raiz_categoria_json(raiz_buscar_categoria($pdo, (int) $id)));
        exit;
    }
    if (!empty($_GET['slug'])) {
        $stmt = $pdo->prepare('SELECT id, nome, slug, ordem FROM categorias WHERE slug = ? LIMIT 1');
        $stmt->execute([(string) $_GET['slug']]);
        $linha = $stmt->fetch();
        if (!$linha) {
            respostaErro(404, 'Categoria não encontrada.');
        }
        enviarJson(raiz_categoria_json($linha));
        exit;
    }
    enviarJson(raiz_buscar_categorias($pdo));
    exit;
}

// Escrita exige sessão de administrador.
exigirAdmin();

if ($metodo === 'POST') {
    $dados = lerCorpoJson();
    $nome = trim((string) ($dados['nome'] ?? ''));
    if (mb_strlen($nome) < 2) {
        respostaErro(400, 'Informe o nome da categoria (mínimo 2 letras).');
    }
    $slug = gerarSlugLivre($pdo, 'categorias', $nome);
    $ordem = isset($dados['ordem']) && $dados['ordem'] !== null
        ? (int) $dados['ordem']
        : proximaOrdem($pdo, 'categorias');

    $stmt = $pdo->prepare(
        'INSERT INTO categorias (nome, slug, ordem, criado_em, atualizado_em) VALUES (?, ?, ?, NOW(), NOW())'
    );
    $stmt->execute([$nome, $slug, $ordem]);
    $novoId = (int) $pdo->lastInsertId();
    enviarJson(raiz_categoria_json(raiz_buscar_categoria($pdo, $novoId)), 201);
    exit;
}

if ($metodo === 'PUT' && $id !== false && $id !== null) {
    $id = (int) $id;
    $atual = raiz_buscar_categoria($pdo, $id);
    $dados = lerCorpoJson();
    $nome = trim((string) ($dados['nome'] ?? $atual['nome']));
    if (mb_strlen($nome) < 2) {
        respostaErro(400, 'Informe o nome da categoria (mínimo 2 letras).');
    }
    $slug = gerarSlugLivre($pdo, 'categorias', $nome, $id);
    $ordem = isset($dados['ordem']) && $dados['ordem'] !== null
        ? (int) $dados['ordem']
        : (int) $atual['ordem'];

    $stmt = $pdo->prepare('UPDATE categorias SET nome = ?, slug = ?, ordem = ?, atualizado_em = NOW() WHERE id = ?');
    $stmt->execute([$nome, $slug, $ordem, $id]);
    enviarJson(raiz_categoria_json(raiz_buscar_categoria($pdo, $id)));
    exit;
}

if ($metodo === 'DELETE' && $id !== false && $id !== null) {
    $id = (int) $id;
    raiz_buscar_categoria($pdo, $id);
    // Os produtos da categoria ficam sem vínculo (categoria_rel = NULL).
    $stmt = $pdo->prepare('DELETE FROM categorias WHERE id = ?');
    $stmt->execute([$id]);
    http_response_code(204);
    exit;
}

respostaErro(405, 'Método não suportado.');
