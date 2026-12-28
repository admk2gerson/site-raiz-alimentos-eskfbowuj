import pb from '@/lib/pocketbase/client'

/** Registro cru da coleção `produtos`; a categoria vinculada vem em `expand`. */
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
  expand?: { categoria_rel?: { id: string; nome: string } }
}

export interface Produto {
  id: string
  nome: string
  slug: string
  descricao: string
  preco: number
  /** Texto antigo da categoria (histórico, usado só quando não há vínculo). */
  categoria: string
  /** Id da categoria vinculada (coleção `categorias`), ou vazio. */
  categoriaId: string
  /** Nome que o visitante vê: categoria vinculada, senão o texto antigo. */
  categoriaNome: string
  foto: string
  destaque: boolean
  ordem: number
}

export function paraProduto(r: ProdutoRecord): Produto {
  const rel = r.expand?.categoria_rel
  return {
    id: r.id,
    nome: r.nome,
    slug: r.slug,
    descricao: r.descricao,
    preco: r.preco,
    categoria: r.categoria ?? '',
    categoriaId: r.categoria_rel ?? '',
    categoriaNome: rel?.nome || r.categoria || 'Sem categoria',
    foto: r.foto,
    destaque: r.destaque,
    ordem: r.ordem,
  }
}

export async function listarProdutos(): Promise<Produto[]> {
  const records = await pb.collection('produtos').getFullList<ProdutoRecord>({
    sort: 'ordem',
    expand: 'categoria_rel',
  })
  return records.map(paraProduto)
}

/** Preferidos da casa: produtos marcados em `destaque` (até 3, na ordem do catálogo). */
export async function listarPreferidos(): Promise<Produto[]> {
  const res = await pb.collection('produtos').getList<ProdutoRecord>(1, 3, {
    filter: 'destaque = true',
    sort: 'ordem',
    expand: 'categoria_rel',
  })
  return res.items.map(paraProduto)
}

/** Vincula um produto a uma categoria do banco (vazio = sem categoria). */
export async function vincularCategoria(produtoId: string, categoriaId: string): Promise<Produto> {
  const rec = await pb
    .collection('produtos')
    .update<ProdutoRecord>(produtoId, { categoria_rel: categoriaId })
  return paraProduto(rec)
}
