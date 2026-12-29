/**
 * Categorias — fonte de dados 100% cPanel (API PHP em /api/categorias.php).
 */

import {
  chamarPhp,
  categoriaPhpParaCategoria,
  type CategoriaPhp,
} from '@/services/api-client'

/** Categoria como o site consome (id em texto). */
export interface Categoria {
  id: string
  nome: string
  slug: string
  ordem: number
}

/** Lista todas as categorias, na ordem cadastrada. */
export async function listarCategorias(): Promise<Categoria[]> {
  const lista = await chamarPhp<CategoriaPhp[]>('categorias.php')
  return lista.map(categoriaPhpParaCategoria)
}

/** Cria uma categoria. Escrita: exige sessão (API PHP). */
export async function criarCategoria(dados: {
  nome: string
  ordem?: number | null
}): Promise<Categoria> {
  const r = await chamarPhp<CategoriaPhp>('categorias.php', {
    method: 'POST',
    body: JSON.stringify({ nome: dados.nome, ordem: dados.ordem ?? null }),
  })
  return categoriaPhpParaCategoria(r)
}

/** Renomeia (e reordena) uma categoria. */
export async function atualizarCategoria(
  id: string,
  dados: { nome: string; ordem?: number | null },
): Promise<Categoria> {
  const r = await chamarPhp<CategoriaPhp>(`categorias.php?id=${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify({ nome: dados.nome, ordem: dados.ordem ?? null }),
  })
  return categoriaPhpParaCategoria(r)
}

/** Exclui uma categoria (os produtos ficam sem vínculo). */
export async function excluirCategoria(id: string): Promise<void> {
  await chamarPhp<null>(`categorias.php?id=${encodeURIComponent(id)}`, { method: 'DELETE' })
}
