/**
 * Categorias — fonte de dados em duas fases (veja src/services/api-client.ts):
 * - VITE_API_MODE=pocketbase (default): lê/gravar no PocketBase da Skip;
 * - VITE_API_MODE=cpanel: lê/gravar na API PHP (/api/categorias.php) no cPanel.
 */

import pb from '@/lib/pocketbase/client'
import {
  chamarPhp,
  comFallback,
  categoriaPhpParaCategoria,
  type CategoriaPhp,
} from '@/services/api-client'

/** Categoria como o site consome (id em texto, como no PocketBase). */
export interface Categoria {
  id: string
  nome: string
  slug: string
  ordem: number
}

/** Lista todas as categorias, na ordem cadastrada. */
export async function listarCategorias(): Promise<Categoria[]> {
  const dados = await comFallback<Categoria[]>(
    async () => {
      const lista = await chamarPhp<CategoriaPhp[]>('categorias.php')
      return lista.map(categoriaPhpParaCategoria)
    },
    async () => {
      const registros = await pb
        .collection('categorias')
        .getFullList<{ id: string; nome: string; slug: string; ordem: number }>({
          sort: 'ordem',
        })
      return registros.map((r) => ({
        id: r.id,
        nome: r.nome,
        slug: r.slug,
        ordem: r.ordem,
      }))
    },
  )
  return dados
}

/** Cria uma categoria. Escrita: exige sessão (API PHP) ou regras do PocketBase. */
export async function criarCategoria(dados: {
  nome: string
  ordem?: number | null
}): Promise<Categoria> {
  const criada = await comFallback<Categoria>(
    async () => {
      const r = await chamarPhp<CategoriaPhp>('categorias.php', {
        method: 'POST',
        body: JSON.stringify({ nome: dados.nome, ordem: dados.ordem ?? null }),
      })
      return categoriaPhpParaCategoria(r)
    },
    async () => {
      const r = await pb
        .collection('categorias')
        .create<{ id: string; nome: string; slug: string; ordem: number }>({
          nome: dados.nome,
          ordem: dados.ordem ?? 0,
        })
      return { id: r.id, nome: r.nome, slug: r.slug, ordem: r.ordem }
    },
  )
  return criada
}

/** Renomeia (e reordena) uma categoria. */
export async function atualizarCategoria(
  id: string,
  dados: { nome: string; ordem?: number | null },
): Promise<Categoria> {
  const salva = await comFallback<Categoria>(
    async () => {
      const r = await chamarPhp<CategoriaPhp>(`categorias.php?id=${encodeURIComponent(id)}`, {
        method: 'PUT',
        body: JSON.stringify({ nome: dados.nome, ordem: dados.ordem ?? null }),
      })
      return categoriaPhpParaCategoria(r)
    },
    async () => {
      const r = await pb
        .collection('categorias')
        .update<{ id: string; nome: string; slug: string; ordem: number }>(id, {
          nome: dados.nome,
          ...(dados.ordem !== undefined && dados.ordem !== null ? { ordem: dados.ordem } : {}),
        })
      return { id: r.id, nome: r.nome, slug: r.slug, ordem: r.ordem }
    },
  )
  return salva
}

/** Exclui uma categoria (os produtos ficam sem vínculo). */
export async function excluirCategoria(id: string): Promise<void> {
  await comFallback<null>(
    async () => {
      await chamarPhp<null>(`categorias.php?id=${encodeURIComponent(id)}`, { method: 'DELETE' })
      return null
    },
    async () => {
      await pb.collection('categorias').delete(id)
      return null
    },
  )
}
