<?php
/**
 * API da Raiz Alimentos — produtos (MySQL/cPanel).
 *
 * Endpoints (todos JSON):
 *   api/produtos.php         GET    lista todos (na ordem do catálogo) — público
 *   api/produtos.php?id=X    GET    busca um pelo id — público
 *   api/produtos.php?slug=X  GET    busca um pelo slug — público
 *   api/produtos.php         POST   cria    — exige login
 *   api/produtos.php?id=X    PUT    edita   — exige login
 *   api/produtos.php?id=X    DELETE exclui  — exige login
 */

declare(strict_types=1);

require __DIR__ . '/_bootstrap.php';

const FOTOS_VALIDAS = ['torresmo', 'cachaca', 'kit-presente', 'farinha', 'geleia', 'molho-pimenta'];

$pdo = raiz_db();
$metodo = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$id = isset($_GET['id']) ? filter_var($_GET['id'], FILTER_VALIDATE_INT) : false;

/** Valida o corpo do POST/PUT e devolve [nome, descricao, preco, categoria_rel, categoria, foto]. */
function lerDadosProduto(PDO $pdo, array $dados): array
{
    $nome = trim((string) ($dados['nome'] ?? ''));
    $descricao = trim((string) ($dados['descricao'] ?? ''));
    $preco = (float) ($dados['preco'] ?? 0);
    $categoriaRel = isset($dados['categoriaId']) && $dados['categoriaId'] !== ''
        ? (int) $dados['categoriaId']
        : null;
    $categoria = trim((string) ($dados['categoria'] ?? ''));
    $foto = (string) ($dados['foto'] ?? '');

    if (mb_strlen($nome) < 2) {
        respostaErro(400, 'Informe o nome do produto (mínimo 2 letras).');
    }
    if (mb_strlen($descricao) < 10) {
        respostaErro(400, 'Descreva o produto com pelo menos 10 letras.');
    }
    if ($preco <= 0) {
        respostaErro(400, 'O preço deve ser maior que zero.');
    }
    if ($categoriaRel !== null) {
        raiz_categoria_existe($pdo, $categoriaRel);
    }
    if ($foto !== '' && !in_array($foto, FOTOS_VALIDAS, true)) {
        respostaErro(400, 'Foto inválida.');
    }

    return [$nome, $descricao, $preco, $categoriaRel, $categoria, $foto];
}

if ($metodo === 'GET') {
    if ($id !== false && $id !== null) {
        enviarJson(raiz_produto_json(raiz_buscar_produto($pdo, (int) $id)));
        exit;
    }
    if (!empty($_GET['slug'])) {
        $stmt = $pdo->prepare(
            'SELECT p.*, c.nome AS categoria_vinculada
             FROM produtos p LEFT JOIN categorias c ON c.id = p.categoria_rel
             WHERE p.slug = ? LIMIT 1'
        );
        $stmt->execute([(string) $_GET['slug']]);
        $linha = $stmt->fetch();
        if (!$linha) {
            respostaErro(404, 'Produto não encontrado.');
        }
        enviarJson(raiz_produto_json($linha));
        exit;
    }
    enviarJson(raiz_buscar_produtos($pdo, false));
    exit;
}

// Escrita exige sessão de administrador.
exigirAdmin();

if ($metodo === 'POST') {
    [$nome, $descricao, $preco, $categoriaRel, $categoria, $foto] = lerDadosProduto($pdo, lerCorpoJson());
    $slug = gerarSlugLivre($pdo, 'produtos', $nome);
    $ordem = proximaOrdem($pdo, 'produtos');

    $stmt = $pdo->prepare(
        'INSERT INTO produtos
            (nome, slug, descricao, preco, categoria_rel, categoria, foto, destaque, ordem, criado_em, atualizado_em)
         VALUES (?, ?, ?, ?, ?, ?, ?, 0, ?, NOW(), NOW())'
    );
    $stmt->execute([$nome, $slug, $descricao, number_format($preco, 2, '.', ''), $categoriaRel, $categoria, $foto, $ordem]);
    $novoId = (int) $pdo->lastInsertId();
    enviarJson(raiz_produto_json(raiz_buscar_produto($pdo, $novoId)), 201);
    exit;
}

if ($metodo === 'PUT' && $id !== false && $id !== null) {
    $id = (int) $id;
    raiz_buscar_produto($pdo, $id);
    [$nome, $descricao, $preco, $categoriaRel, $categoria, $foto] = lerDadosProduto($pdo, lerCorpoJson());

    $stmt = $pdo->prepare(
        'UPDATE produtos
         SET nome = ?, descricao = ?, preco = ?, categoria_rel = ?, categoria = ?, foto = ?, atualizado_em = NOW()
         WHERE id = ?'
    );
    $stmt->execute([$nome, $descricao, number_format($preco, 2, '.', ''), $categoriaRel, $categoria, $foto, $id]);
    enviarJson(raiz_produto_json(raiz_buscar_produto($pdo, $id)));
    exit;
}

if ($metodo === 'DELETE' && $id !== false && $id !== null) {
    $id = (int) $id;
    raiz_buscar_produto($pdo, $id);
    $stmt = $pdo->prepare('DELETE FROM produtos WHERE id = ?');
    $stmt->execute([$id]);
    http_response_code(204);
    exit;
}

respostaErro(405, 'Método não suportado.');
