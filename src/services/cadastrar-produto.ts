import pb from '@/lib/pocketbase/client'
import { slugify } from '@/lib/produto-form'
import type { Produto } from './produtos'

interface ProdutoRecord extends Produto {
  collectionId: string
  collectionName: string
  created: string
  updated: string
}

export interface NovoProduto {
  nome: string
  descricao: string
  preco: number
  categoria: string
  foto: string
}

/**
 * Cadastra um produto na coleção `produtos`.
 * O slug é gerado a partir do nome e, se já existir, ganha sufixo numérico.
 * O novo produto entra no fim do catálogo (ordem = maior ordem atual + 1).
 */
export async function cadastrarProduto(dados: NovoProduto): Promise<Produto> {
  const base = slugify(dados.nome) || `produto-${Date.now()}`
  let slug = base
  for (let i = 2; i <= 50; i++) {
    try {
      await pb.collection('produtos').getFirstListItem(`slug = "${slug}"`)
      slug = `${base}-${i}`
    } catch {
      break // slug livre
    }
  }

  const ultima = await pb.collection('produtos').getList<ProdutoRecord>(1, 1, {
    sort: '-ordem',
  })
  const ordem = (ultima.items[0]?.ordem ?? 0) + 1

  const rec = await pb.collection('produtos').create<ProdutoRecord>({
    nome: dados.nome,
    slug,
    descricao: dados.descricao,
    preco: dados.preco,
    categoria: dados.categoria,
    foto: dados.foto,
    destaque: false,
    ordem,
  })

  return {
    id: rec.id,
    nome: rec.nome,
    slug: rec.slug,
    descricao: rec.descricao,
    preco: rec.preco,
    categoria: rec.categoria,
    foto: rec.foto,
    destaque: rec.destaque,
    ordem: rec.ordem,
  }
}
