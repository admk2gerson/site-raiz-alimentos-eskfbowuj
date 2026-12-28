/**
 * Autenticação — fonte de dados em duas fases (veja src/services/api-client.ts):
 * - VITE_API_MODE=pocketbase (default): sessão via PocketBase auth (como na v0.0.25);
 * - VITE_API_MODE=cpanel: sessão PHP (cookie), contra a API /api/auth.php.
 */

import pb from '@/lib/pocketbase/client'
import { chamarPhp, comFallback, ApiErroPhp, modoCpanel } from '@/services/api-client'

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
  // Modo pocketbase: a sessão vive no authStore (useSessao observa lá);
  // nem tentamos a API PHP, que não existe no preview.
  if (!modoCpanel) {
    const modelo = pb.authStore.record
    return modelo && pb.authStore.isValid ? { id: modelo.id, email: modelo.email ?? '' } : null
  }

  // Modo cpanel: a sessão vive num cookie PHP; perguntamos à API quem é o admin.
  try {
    const r = await chamarPhp<RespostaAuthPhp>('auth.php', {
      method: 'POST',
      body: JSON.stringify({ acao: 'quem-sou' }),
    })
    return r.ok && r.admin ? r.admin : null
  } catch {
    return null
  }
}

/** Entra com e-mail e senha. No modo cpanel cria sessão PHP; na Skip, PB auth. */
export async function entrar(email: string, senha: string): Promise<Admin> {
  const dados = await comFallback<Admin>(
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

/** Encerra a sessão no backend ativo (e limpa as duas, por segurança). */
export async function sair(): Promise<void> {
  try {
    await comFallback<null>(
      async () => {
        await chamarPhp<RespostaAuthPhp>('auth.php', {
          method: 'POST',
          body: JSON.stringify({ acao: 'sair' }),
        })
        return null
      },
      async () => null,
    )
  } catch {
    // segue para limpar o estado local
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
      await pb.collection('users').update(pb.authStore.record?.id ?? '', {
        password: nova,
        oldPassword: senhaAtual,
      })
      return null
    },
  )
}
