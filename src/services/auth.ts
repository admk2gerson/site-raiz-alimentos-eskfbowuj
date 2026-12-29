/**
 * Autenticação — fonte de dados 100% cPanel (sessão PHP via cookie contra a API /api/auth.php).
 */

import { chamarPhp, ApiErroPhp } from '@/services/api-client'

export interface Admin {
  id: string
  email: string
}

interface RespostaAuthPhp {
  ok: boolean
  admin?: Admin | null
  erro?: string
}

/** Consulta a sessão atual (null quando ninguém está logado). */
export async function quemSou(): Promise<Admin | null> {
  try {
    const r = await chamarPhp<RespostaAuthPhp>('auth.php', {
      method: 'POST',
      body: JSON.stringify({ acao: 'quem-sou' }),
    })
    return r && r.ok && r.admin ? r.admin : null
  } catch {
    return null
  }
}

/** Entra com e-mail e senha, criando a sessão PHP. */
export async function entrar(email: string, senha: string): Promise<Admin> {
  const r = await chamarPhp<RespostaAuthPhp>('auth.php', {
    method: 'POST',
    body: JSON.stringify({ acao: 'login', email, senha }),
  })
  if (!r || !r.ok || !r.admin) {
    throw new ApiErroPhp(r?.erro ?? 'Não foi possível entrar.', 401)
  }
  return r.admin
}

/** Encerra a sessão no backend cPanel. */
export async function sair(): Promise<void> {
  try {
    await chamarPhp<RespostaAuthPhp>('auth.php', {
      method: 'POST',
      body: JSON.stringify({ acao: 'sair' }),
    })
  } catch {
    // segue silenciosamente
  }
}

/** Troca a senha do admin logado. */
export async function trocarSenha(senhaAtual: string, nova: string): Promise<void> {
  const r = await chamarPhp<RespostaAuthPhp>('auth.php', {
    method: 'POST',
    body: JSON.stringify({ acao: 'trocar-senha', senhaAtual, nova }),
  })
  if (!r || !r.ok) {
    throw new ApiErroPhp(r?.erro ?? 'Não foi possível trocar a senha.', 400)
  }
}
