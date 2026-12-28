/**
 * Produtos — fonte de dados em duas fases (veja src/services/api-client.ts):
 * - VITE_API_MODE=pocketbase (default): lê/gravar no PocketBase da Skip;
 * - VITE_API_MODE=cpanel: lê/gravar na API PHP (/api/produtos.php) no cPanel.
 */

import pb from '@/lib/pocketbase/client'
import {
  chamarPhp,
  comFallback,
  produtoPhpParaProduto,
  type ProdutoPhp,
} from '@/services/api-client'

/** Produto como o site usa (mesmo formato nos dois backends). */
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

/** Registro bruto da coleção `produtos` do PocketBase. */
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

/** Converte um registro do PocketBase no Produto do site. */
export function paraProduto(rec: ProdutoRecord, nomesPorId: Record<string, string> = {}): Produto {
  const relId = typeof rec.categoria_rel === 'string' ? rec.categoria_rel : ''
  return {
    id: rec.id,
    nome: rec.nome,
    slug: rec.slug,
    descricao: rec.descricao,
    preco: Number(rec.preco),
    categoria: rec.categoria ?? '',
    categoriaRel: relId,
    categoriaNome: nomesPorId[relId] ?? ((rec.categoria ?? '') || 'Sem categoria'),
    foto: rec.foto,
    destaque: rec.destaque ?? false,
    ordem: rec.ordem ?? 0,
  }
}

/** Nomes das categorias indexados por id (para resolver categoriaNome). */
async function nomesDasCategorias(): Promise<Record<string, string>> {
  const categorias = await pb.collection('categorias').getFullList<{ id: string; nome: string }>()
  return Object.fromEntries(categorias.map((c) => [c.id, c.nome]))
}

/** Lista todos os produtos, na ordem cadastrada. */
export async function listarProdutos(): Promise<Produto[]> {
  const dados = await comFallback<Produto[]>(
    async () => (await chamarPhp<ProdutoPhp[]>('produtos.php')).map(produtoPhpParaProduto),
    async () => {
      const [registros, nomesPorId] = await Promise.all([
        pb.collection('produtos').getFullList<ProdutoRecord>({ sort: 'ordem' }),
        nomesDasCategorias(),
      ])
      return registros.map((r) => paraProduto(r, nomesPorId))
    },
  )
  return dados
}

/** Produtos marcados como preferidos da casa (destaque = true), até 3. */
export async function listarPreferidos(): Promise<Produto[]> {
  const dados = await comFallback<Produto[]>(
    async () => (await chamarPhp<ProdutoPhp[]>('preferidos.php')).map(produtoPhpParaProduto),
    async () => {
      const [registros, nomesPorId] = await Promise.all([
        pb.collection('produtos').getFullList<ProdutoRecord>({
          filter: 'destaque = true',
          sort: 'ordem',
        }),
        nomesDasCategorias(),
      ])
      return registros.slice(0, 3).map((r) => paraProduto(r, nomesPorId))
    },
  )
  return dados
}

/** Troca a categoria (vínculo) de um produto. Vazio = sem vínculo. */
export async function vincularCategoria(id: string, categoriaRel: string): Promise<Produto> {
  const dados = await comFallback<Produto>(
    async () => {
      const r = await chamarPhp<ProdutoPhp>(`produtos.php?id=${encodeURIComponent(id)}`, {
        method: 'PUT',
        body: JSON.stringify({ categoriaId: categoriaRel === '' ? null : categoriaRel }),
      })
      return produtoPhpParaProduto(r)
    },
    async () => {
      const rec = await pb
        .collection('produtos')
        .update<ProdutoRecord>(id, { categoria_rel: categoriaRel })
      let nome = ''
      if (categoriaRel !== '') {
        const c = await pb
          .collection('categorias')
          .getOne<{ id: string; nome: string }>(categoriaRel)
        nome = c.nome
      }
      return paraProduto(rec, categoriaRel ? { [categoriaRel]: nome } : {})
    },
  )
  return dados
}
