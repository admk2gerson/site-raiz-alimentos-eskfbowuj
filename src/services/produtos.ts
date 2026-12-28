/**
 * Produtos — API PHP (cPanel/MySQL) com fallback para PocketBase.
 */

import { pb } from '@/lib/pocketbase/client'
import { API_BASE } from '@/lib/site'
import {
  ApiErroPhp,
  chamarPhp,
  comFallback,
  produtoPhpParaProduto,
  type ProdutoPhp,
} from '@/services/api-client'

/** Produto como a API PHP devolve (mesmo formato do PocketBase). */
export interface Produto {
  id: string
  nome: string
  slug: string
  descricao: string
  preco: number
  categoria: string
  categoriaRel: string
  foto: string
  destaque: boolean
  ordem: number
}

/** Linha crua do PocketBase (usada no fallback). */
export interface ProdutoRecord {
  id: string
  nome: string
  slug: string
  descricao: string
  preco: number
  categoria: string
  categoria_rel: string
  foto: string
  destaque: boolean
  ordem: number
}

/** Linha PocketBase → Produto do site. */
export function paraProduto(r: ProdutoRecord): Produto {
  return {
    id: r.id,
    nome: r.nome,
    slug: r.slug,
    descricao: r.descricao,
    preco: r.preco,
    categoria: r.categoria ?? '',
    categoriaRel: r.categoria_rel ?? '',
    foto: r.foto,
    destaque: r.destaque,
    ordem: r.ordem,
  }
}

/** Lista todos os produtos, na ordem do catálogo. */
export async function listarProdutos(): Promise<Produto[]> {
  const { dados, origem } = await comFallback<Produto[]>(
    async () => {
      const lista = await chamarPhp<ProdutoPhp[]>('produtos.php')
      return lista.map(produtoPhpParaProduto)
    },
    async () => {
      const registros = await pb
        .collection('produtos')
        .getFullList<ProdutoRecord>({ sort: 'ordem' })
      return registros.map(paraProduto)
    },
  )
  return dados
}

/** Lista os preferidos da casa (destaque = true, até 3). */
export async function listarPreferidos(): Promise<Produto[]> {
  const { dados } = await comFallback<Produto[]>(
    async () => {
      const lista = await chamarPhp<ProdutoPhp[]>('preferidos.php')
      return lista.map(produtoPhpParaProduto)
    },
    async () => {
      const registros = await pb
        .collection('produtos')
        .getFullList<ProdutoRecord>({ filter: 'destaque=true', sort: 'ordem' })
      return registros.map(paraProduto)
    },
  )
  return dados
}

/** Vincula um produto a uma categoria (usado em /cadastrar). */
export async function vincularCategoria(produtoId: string, categoriaId: string): Promise<void> {
  await comFallback<Produto>(
    async () => {
      const atual = await chamarPhp<ProdutoPhp>(`produtos.php?id=${encodeURIComponent(produtoId)}`)
      const corpo = {
        nome: atual.nome,
        descricao: atual.descricao,
        preco: atual.preco,
        categoria: atual.categoria,
        categoriaId: categoriaId === '' ? null : categoriaId,
        foto: atual.foto,
        destaque: atual.destaque,
        ordem: atual.ordem,
      }
      const salvo = await chamarPhp<ProdutoPhp>(
        `produtos.php?id=${encodeURIComponent(produtoId)}`,
        {
          method: 'PUT',
          body: JSON.stringify(corpo),
        },
      )
      return produtoPhpParaProduto(salvo)
    },
    async () => {
      const registro = await pb
        .collection('produtos')
        .update<ProdutoRecord>(produtoId, { categoria_rel: categoriaId })
      return paraProduto(registro)
    },
  )
}
