/**
 * Cliente da fonte de dados do site - 100% cPanel (API PHP local em /api/*.php).
 */

import type { Produto } from '@/services/produtos'
import type { Categoria } from '@/services/categorias'

/** true quando o site roda apontando para a API PHP do cPanel (sempre true agora). */
export const modoCpanel = true

const TIMEOUT_MS = 8000

/**
 * Chama um endpoint da API PHP (mesma origem, ex. "produtos.php"). Lança erro
 * quando a resposta não é JSON válido ou quando o status não é 2xx.
 */
export async function chamarPhp<T>(caminho: string, opcoes: RequestInit = {}): Promise<T> {
  const resposta = await fetch(`${window.location.origin}/api/${caminho}`, {
    credentials: 'include',
    ...opcoes,
    headers: {
      'Content-Type': 'application/json',
      ...(opcoes.headers ?? {}),
    },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })

  const texto = await resposta.text()
  let corpo: unknown = null
  try {
    corpo = texto === '' ? null : JSON.parse(texto)
  } catch {
    throw new Error(`A API PHP respondeu algo que não é JSON em ${caminho}.`)
  }

  if (!resposta.ok) {
    const mensagem =
      corpo && typeof corpo === 'object' && 'erro' in (corpo as Record<string, unknown>)
        ? String((corpo as Record<string, unknown>).erro)
        : `Erro HTTP ${resposta.status} na API PHP (${caminho}).`
    throw new ApiErroPhp(mensagem, resposta.status)
  }

  return corpo as T
}

/** Erro com status HTTP, para o chamador tratar (401 etc.). */
export class ApiErroPhp extends Error {
  status: number

  constructor(mensagem: string, status: number) {
    super(mensagem)
    this.name = 'ApiErroPhp'
    this.status = status
  }
}

/* ------------------------------------------------------------------ */
/* Conversões de formato entre a API PHP e os tipos usados no site.    */
/* ------------------------------------------------------------------ */

/** Nome de exibição da categoria: vínculo do banco → texto antigo → "Sem categoria". */
export function nomeCategoria(
  categoria: string,
  categoriaRel: string,
  nomesPorId: Record<string, string> = {},
): string {
  if (categoriaRel !== '' && nomesPorId[categoriaRel]) return nomesPorId[categoriaRel]
  return categoria !== '' ? categoria : 'Sem categoria'
}

/** Produto da API PHP → Produto do site. */
export function produtoPhpParaProduto(p: ProdutoPhp): Produto {
  return {
    id: p.id,
    nome: p.nome,
    slug: p.slug,
    descricao: p.descricao,
    preco: Number(p.preco),
    categoria: p.categoria ?? '',
    categoriaRel: p.categoriaId ? p.categoriaId : '',
    categoriaNome: p.categoriaNome || (p.categoria ?? '') || 'Sem categoria',
    foto: p.foto,
    destaque: p.destaque,
    ordem: p.ordem,
  }
}

/** Produto do site (formulário) → corpo JSON esperado pela API PHP. */
export function produtoParaPhp(p: {
  nome: string
  descricao: string
  preco: number
  categoria: string
  categoriaRel?: string
  foto: string
  destaque?: boolean
  ordem?: number
}): ProdutoPhpEntrada {
  return {
    nome: p.nome,
    descricao: p.descricao,
    preco: p.preco,
    categoria: p.categoria,
    categoriaId: p.categoriaRel ? p.categoriaRel : null,
    foto: p.foto,
    destaque: p.destaque ?? false,
    ordem: p.ordem ?? 0,
  }
}

/** Categoria da API PHP → Categoria do site. */
export function categoriaPhpParaCategoria(c: CategoriaPhp): Categoria {
  return {
    id: c.id,
    nome: c.nome,
    slug: c.slug,
    ordem: c.ordem,
  }
}

/* ------------------------------ Tipos ------------------------------ */

export interface ProdutoPhp {
  id: string
  nome: string
  slug: string
  descricao: string
  preco: number
  categoria: string
  categoriaId: string | null
  categoriaNome: string
  foto: string
  destaque: boolean
  ordem: number
}

export interface ProdutoPhpEntrada {
  nome: string
  descricao: string
  preco: number
  categoria: string
  categoriaId: string | null
  foto: string
  destaque: boolean
  ordem: number
}

export interface CategoriaPhp {
  id: string
  nome: string
  slug: string
  ordem: number
}
