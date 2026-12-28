import { useEffect, useState } from 'react'

import { listarPreferidos } from '@/services/produtos'

/** Modelo de exibição dos preferidos da home. */
export interface ProdutoPreferido {
  nome: string
  descricao: string
  preco: number
  categoria: string
  foto: string
  slug: string
}

/**
 * Lê do banco os produtos marcados como preferidos da casa.
 * Retorna null enquanto carrega; se o banco não responder, usa o `fallback`.
 */
export function usePreferidos(fallback: ProdutoPreferido[]): ProdutoPreferido[] | null {
  const [lista, setLista] = useState<ProdutoPreferido[] | null>(null)

  useEffect(() => {
    let ativo = true
    listarPreferidos()
      .then((items) => {
        if (!ativo) return
        setLista(
          items.map((p) => ({
            nome: p.nome,
            descricao: p.descricao,
            preco: p.preco,
            categoria: p.categoriaNome,
            foto: p.foto,
            slug: p.slug,
          })),
        )
      })
      .catch(() => {
        if (ativo) setLista(fallback)
      })
    return () => {
      ativo = false
    }
  }, [fallback])

  return lista
}
