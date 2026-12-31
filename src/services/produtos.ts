/**
 * Produtos — fonte de dados 100% cPanel (API PHP em /api/produtos.php).
 */

import { chamarPhp, produtoPhpParaProduto, type ProdutoPhp } from '@/services/api-client'

/** Produto como o site usa. */
export interface Produto {
  id: string
  nome: string
  slug: string
  descricao: string
  preco: number
  /** Texto antigo da categoria (sem vínculo com o banco). */
  categoria: string
  /** Id da categoria na tabela `categorias` ('' quando sem vínculo). */
  categoriaRel: string
  /** Nome pronto para exibição (resolvido a partir do vínculo ou do texto). */
  categoriaNome: string
  /** Chave da foto em SITE_IMAGES (src/lib/site.ts). */
  foto: string
  destaque: boolean
  ordem: number
}

/** Lista todos os produtos, na ordem cadastrada. */
export async function listarProdutos(): Promise<Produto[]> {
  const phpProdutos = await chamarPhp<ProdutoPhp[]>('produtos.php')
  return phpProdutos.map(produtoPhpParaProduto)
}

/** Produtos marcados como preferidos da casa (destaque = true), até 3. */
export async function listarPreferidos(): Promise<Produto[]> {
  const phpProdutos = await chamarPhp<ProdutoPhp[]>('preferidos.php')
  return phpProdutos.map(produtoPhpParaProduto)
}

/** Troca a categoria (vínculo) de um produto. Vazio = sem vínculo. */
export async function vincularCategoria(id: string, categoriaRel: string): Promise<Produto> {
  const r = await chamarPhp<ProdutoPhp>(`produtos.php?id=${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify({ categoriaId: categoriaRel === '' ? null : categoriaRel }),
  })
  return produtoPhpParaProduto(r)
}

/** Atualiza os dados editáveis de um produto. */
export async function atualizarProduto(
  id: string,
  dados: {
    nome: string
    descricao: string
    preco: number
    categoriaId: string
    categoria: string
    foto: string
  },
): Promise<Produto> {
  const r = await chamarPhp<ProdutoPhp>(`produtos.php?id=${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify({
      nome: dados.nome,
      descricao: dados.descricao,
      preco: dados.preco,
      categoria: dados.categoria,
      categoriaId: dados.categoriaId === '' ? null : dados.categoriaId,
      foto: dados.foto,
    }),
  })
  return produtoPhpParaProduto(r)
}

/** Exclui um produto. */
export async function excluirProduto(id: string): Promise<void> {
  await chamarPhp<null>(`produtos.php?id=${encodeURIComponent(id)}`, { method: 'DELETE' })
}
