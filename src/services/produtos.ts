import pb from '@/lib/pocketbase/client'

interface ProdutoRecord extends Produto {
  collectionId: string
  collectionName: string
  created: string
  updated: string
}

export interface Produto {
  id: string
  nome: string
  slug: string
  descricao: string
  preco: number
  categoria: string
  foto: string
  destaque: boolean
  ordem: number
}

export async function listarProdutos(): Promise<Produto[]> {
  const records = await pb.collection('produtos').getFullList<ProdutoRecord>({
    sort: 'ordem',
  })

  return records.map(({ id, nome, slug, descricao, preco, categoria, foto, destaque, ordem }) => ({
    id,
    nome,
    slug,
    descricao,
    preco,
    categoria,
    foto,
    destaque,
    ordem,
  }))
}
