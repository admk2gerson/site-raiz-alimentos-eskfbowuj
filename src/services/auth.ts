import pb from '@/lib/pocketbase/client'

/** Dados da conta de administrador logada. */
export interface Admin {
  id: string
  email: string
}

/**
 * Faz login com e-mail e senha contra a autenticação do PocketBase.
 * Lança o erro original quando as credenciais não são válidas.
 */
export async function entrar(email: string, senha: string): Promise<Admin> {
  const auth = await pb.collection('users').authWithPassword(email, senha)
  const modelo = auth.record
  return { id: modelo.id, email: modelo.email ?? email }
}

/** Encerra a sessão atual (limpa o token guardado no navegador). */
export function sair(): void {
  pb.authStore.clear()
}

/**
 * Troca a senha da conta logada (exige a senha atual) e devolve a sessão
 * renovada, já reaplicada no cliente PocketBase.
 */
export async function trocarSenha(senhaAtual: string, novaSenha: string): Promise<Admin> {
  const auth = await pb.collection('users').update(pb.authStore.record?.id ?? '', {
    oldPassword: senhaAtual,
    password: novaSenha,
    passwordConfirm: novaSenha,
  })
  const modelo = auth.record
  return { id: modelo.id, email: modelo.email ?? pb.authStore.record?.email ?? '' }
}
