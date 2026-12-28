/**
 * Cliente da fonte de dados do site, em DUAS FASES controladas por uma única
 * variável de ambiente no build:
 *
 *   VITE_API_MODE=pocketbase  (default) — tudo lido/gravado no PocketBase da
 *   Skip. É o modo atual: o preview e o site funcionam sem nada no cPanel.
 *
 *   VITE_API_MODE=cpanel — leitura e escrita vão para a API PHP na MESMA
 *   ORIGEM (/api/*.php), instalada pelo instalar.php na hospedagem cPanel.
 *
 * No modo "pocketbase" a API PHP nem é tentada. No modo "cpanel" a API PHP é a
 * única fonte: se ela estiver fora do ar, o erro é mostrado (não há retorno
 * silencioso ao PocketBase, que estaria desatualizado).
 */

import pb from '@/lib/pocketbase/client'
import type { Produto, ProdutoRecord } from '@/services/produtos'
import type { Categoria } from '@/services/categorias'

/** Modo da fonte de dados, fixado no build. Default: pocketbase. */
export type ModoApi = 'pocketbase' | 'cpanel'

const MODO: ModoApi =
  (import.meta.env.VITE_API_MODE as ModoApi | undefined) === 'cpanel' ? 'cpanel' : 'pocketbase'

/** true quando o site roda apontando para a API PHP do cPanel. */
export const modoCpanel: boolean = MODO === 'cpanel'

/** true quando a API PHP pode ser chamada (modo cpanel). */
export function apiPhpAtiva(): boolean {
  return modoCpanel
}

/** Descrição do modo, para diagnóstico em tela (se um dia fizer falta). */
export function modoAtual(): ModoApi {
  return MODO
}

const TIMEOUT_MS = 8000

/**
 * Chama um endpoint da API PHP (mesma origem, ex. "produtos.php"). Lança erro
 * quando a resposta não é JSON válido (ex.: o servidor respondeu HTML de 404)
 * ou quando o status não é 2xx.
 */
export async function chamarPhp<T>(caminho: string, opcoes: RequestInit = {}): Promise<T> {
  // Mesma origem por construção: no modo cpanel este código só roda no domínio
  // do próprio site (cPanel), onde /api/*.php existe — nunca aponta para o
  // backend do PocketBase.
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

/**
 *Executa a ação na fonte configurada:
 * - modo pocketbase: só a ação do PocketBase (a do PHP nem é chamada);
 * - modo cpanel: só a ação da API PHP.
 * Mantida com essa assinatura para os services não precisarem de `if` próprio.
 */
export async function comFallback<T>(
  acaoPhp: () => Promise<T>,
  acaoPocketBase: () => Promise<T>,
): Promise<T> {
  if (modoCpanel) {
    return acaoPhp()
  }
  return acaoPocketBase()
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

/** Converte um registro do PocketBase no Produto do site (atalho p/ services). */
export function registroParaProduto(
  rec: ProdutoRecord,
  nomesPorId: Record<string, string> = {},
): Produto {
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
