import pb from '@/lib/pocketbase/client'
import { slugify } from '@/lib/produto-form'

export interface Categoria {
  id: string
  nome: string
  slug: string
  ordem: number
}

export interface DadosCategoria {
  nome: string
  /** null = automático (criação) ou manter o valor atual (edição). */
  ordem: number | null
}

interface CategoriaRecord {
  id: string
  nome: string
  slug: string
  ordem: number
}

const paraCategoria = ({ id, nome, slug, ordem }: CategoriaRecord): Categoria => ({
  id,
  nome,
  slug,
  ordem: ordem ?? 0,
})

export async function listarCategorias(): Promise<Categoria[]> {
  const records = await pb
    .collection('categorias')
    .getFullList<CategoriaRecord>({ sort: 'ordem,nome' })
  return records.map(paraCategoria)
}

/** Slug a partir do nome; se já existir em outra categoria, ganha sufixo numérico. */
async function slugLivre(nome: string, ignorarId?: string): Promise<string> {
  const base = slugify(nome) || `categoria-${Date.now()}`
  let slug = base
  for (let i = 2; i <= 50; i++) {
    try {
      const existente = await pb.collection('categorias').getFirstListItem(`slug = "${slug}"`)
      if (existente.id === ignorarId) break
      slug = `${base}-${i}`
    } catch {
      break // slug livre
    }
  }
  return slug
}

async function proximaOrdem(): Promise<number> {
  const ultima = await pb.collection('categorias').getList<CategoriaRecord>(1, 1, {
    sort: '-ordem',
  })
  return (ultima.items[0]?.ordem ?? 0) + 1
}

export async function criarCategoria(dados: DadosCategoria): Promise<Categoria> {
  const slug = await slugLivre(dados.nome)
  const ordem = dados.ordem ?? (await proximaOrdem())
  const rec = await pb
    .collection('categorias')
    .create<CategoriaRecord>({ nome: dados.nome, slug, ordem })
  return paraCategoria(rec)
}

export async function atualizarCategoria(id: string, dados: DadosCategoria): Promise<Categoria> {
  const slug = await slugLivre(dados.nome, id)
  const rec = await pb.collection('categorias').update<CategoriaRecord>(id, {
    nome: dados.nome,
    slug,
    ...(dados.ordem !== null ? { ordem: dados.ordem } : {}),
  })
  return paraCategoria(rec)
}

/** Excluir a categoria deixa os produtos dela sem vínculo (relação não apaga produtos). */
export async function excluirCategoria(id: string): Promise<void> {
  await pb.collection('categorias').delete(id)
}
