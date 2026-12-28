/**
 * Autenticação — API PHP (cPanel/MySQL) com fallback para PocketBase.
 */

import { pb } from '@/lib/pocketbase/client'
import { ApiErroPhp, chamarPhp, comFallback, type RespostaApi } from '@/services/api-client'

export interface Admin {
  id: string
  email: string
}

interface RespostaAuthPhp {
  acao: string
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
    return r.admin ?? null
  } catch {
    return null
  }
}

/** Entra com e-mail e senha (API PHP com sessão; fallback PocketBase auth). */
export async function entrar(email: string, senha: string): Promise<Admin> {
  const { dados } = await comFallback<Admin>(
    async () => {
      const r = await chamarPhp<RespostaAuthPhp>('auth.php', {
        method: 'POST',
        body: JSON.stringify({ acao: 'login', email, senha }),
      })
      if (!r.ok || !r.admin) {
        throw new ApiErroPhp(r.erro ?? 'Não foi possível entrar.', 401)
      }
      return r.admin
    },
    async () => {
      const auth = await pb.collection('users').authWithPassword(email, senha)
      return { id: auth.record.id, email: auth.record.email }
    },
  )
  return dados
}

/** Encerra a sessão (nos dois backends, quando aplicável). */
export async function sair(): Promise<void> {
  try {
    await chamarPhp<RespostaAuthPhp>('auth.php', {
      method: 'POST',
      body: JSON.stringify({ acao: 'sair' }),
    })
  } catch {
    // segue: limpa também o PocketBase abaixo
  }
  try {
    pb.authStore.clear()
  } catch {
    // sem sessão PocketBase
  }
}

/** Troca a senha do admin logado. */
export async function trocarSenha(senhaAtual: string, nova: string): Promise<void> {
  await comFallback<null>(
    async () => {
      const r = await chamarPhp<RespostaAuthPhp>('auth.php', {
        method: 'POST',
        body: JSON.stringify({ acao: 'trocar-senha', senhaAtual, nova }),
      })
      if (!r.ok) {
        throw new ApiErroPhp(r.erro ?? 'Não foi possível trocar a senha.', 400)
      }
      return null
    },
    async () => {
      await pb.collection('users').update(pb.authStore.model?.id ?? '', {
        password: nova,
        oldPassword: senhaAtual,
      })
      return null
    },
  )
}

export type { RespostaApi }
