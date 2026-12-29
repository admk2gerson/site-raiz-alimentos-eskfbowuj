/**
 * Cadastro de produto — fonte de dados 100% cPanel (POST em /api/produtos.php).
 */

import {
  chamarPhp,
  produtoPhpParaProduto,
  type ProdutoPhp,
} from '@/services/api-client'
import type { Produto } from './produtos'

export interface NovoProduto {
  nome: string
  descricao: string
  preco: number
  /** Id de uma categoria do banco (vínculo real). Vazio quando usa o texto antigo. */
  categoriaId: string
  /** Texto antigo da categoria, usado só sem vínculo. */
  categoria: string
  foto: string
}

/**
 * Cadastra um produto na fonte ativa (API PHP cPanel).
 * O slug/ordem são gerados diretamente no backend PHP.
 */
export async function cadastrarProduto(dados: NovoProduto): Promise<Produto> {
  const r = await chamarPhp<ProdutoPhp>('produtos.php', {
    method: 'POST',
    body: JSON.stringify({
      nome: dados.nome,
      descricao: dados.descricao,
      preco: dados.preco,
      categoria: dados.categoria,
      categoriaId: dados.categoriaId === '' ? null : dados.categoriaId,
      foto: dados.foto,
      destaque: false,
      ordem: 0,
    }),
  })
  return produtoPhpParaProduto(r)
}
