/**
 * Cliente HTTP da API PHP (cPanel) com fallback para o PocketBase da Skip.
 *
 * O site tenta sempre PRIMEIRO a API PHP (URL configurável em
 * API_BASE, em src/lib/site.ts). Se a API PHP não responder (404/HTML,
 * servidor sem PHP, preview na Skip), repete a chamada no PocketBase.
 * Assim o preview continua funcionando enquanto o cPanel não está migrado.
 */

import pb from '@/lib/pocketbase/client'
import { API_BASE } from '@/lib/site'
import type { Produto, ProdutoRecord } from '@/services/produtos'
import type { Categoria } from '@/services/categorias'

export type Origem = 'php' | 'pocketbase'

/** Resultado de uma chamada: dados + de onde vieram (para diagnóstico). */
export interface RespostaApi<T> {
  dados: T
  origem: Origem
}

const TIMEOUT_MS = 8000

/** true quando a API PHP está configurada e pode ser tentada. */
export function apiPhpAtiva(): boolean {
  return API_BASE.trim() !== ''
}

/**
 * Chama um endpoint da API PHP. Lança erro quando a resposta não é JSON
 * válido (ex.: o servidor respondeu HTML de 404 do cPanel) ou quando o
 * status não é 2xx. Nesses casos o chamador decide cair no PocketBase.
 */
export async function chamarPhp<T>(caminho: string, opcoes: RequestInit = {}): Promise<T> {
  const resposta = await fetch(`${API_BASE}${caminho}`, {
    credentials: 'include',
    ...opcoes,
    headers: {
      'Content-Type': 'application/json',
      ...(opcoes.headers ?? {}),
    },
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

/** Erro com status HTTP, para o fallback decidir (401 etc.). */
export class ApiErroPhp extends Error {
  status: number

  constructor(mensagem: string, status: number) {
    super(mensagem)
    this.name = 'ApiErroPhp'
    this.status = status
  }
}

/**
 * Executa a ação na API PHP e, se ela não estiver disponível
 * (rede/HTML/404/405/503), repete no PocketBase. Erros de NEGÓCIO da API PHP
 * (400/422 de validação, 401 de login errado) NÃO caem no fallback — são
 * propagados, porque a resposta é definitiva.
 */
export async function comFallback<T>(
  acaoPhp: () => Promise<T>,
  acaoPocketBase: () => Promise<T>,
): Promise<RespostaApi<T>> {
  if (apiPhpAtiva()) {
    try {
      return { dados: await acaoPhp(), origem: 'php' }
    } catch (erro) {
      const definitiva =
        erro instanceof ApiErroPhp && [400, 401, 403, 404, 422].includes(erro.status)
      if (definitiva) {
        throw erro
      }
      // API PHP fora do ar (ou ainda não instalada): tenta o PocketBase.
      try {
        return { dados: await acaoPocketBase(), origem: 'pocketbase' }
      } catch {
        // Nenhum dos dois: reporta o erro da API PHP, que é o caminho oficial.
        throw erro
      }
    }
  }
  return { dados: await acaoPocketBase(), origem: 'pocketbase' }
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

/** Produto da API PHP → Produto do site (mesmos campos do PocketBase). */
export function produtoPhpParaProduto(p: ProdutoPhp): Produto {
  return {
    id: p.id,
    nome: p.nome,
    slug: p.slug,
    descricao: p.descricao,
    preco: p.preco,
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

/** Reexporta para os services não importarem tipos de dois lugares. */
export type { Produto, ProdutoRecord, Categoria }
