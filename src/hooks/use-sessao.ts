import { useCallback, useEffect, useState } from 'react'
import pb from '@/lib/pocketbase/client'
import type { Admin } from '@/services/auth'

/**
 * Sessão de administrador: observa o estado de autenticação do PocketBase
 * (que já persiste o token no localStorage) e reaplica os dados da conta
 * após a troca de senha (que devolve um novo token).
 */
export function useSessao() {
  const [admin, setAdmin] = useState<Admin | null>(() => {
    const modelo = pb.authStore.record
    return modelo && pb.authStore.isValid ? { id: modelo.id, email: modelo.email ?? '' } : null
  })

  useEffect(() => {
    const observador = () => {
      const modelo = pb.authStore.record
      setAdmin(modelo && pb.authStore.isValid ? { id: modelo.id, email: modelo.email ?? '' } : null)
    }
    // onChange devolve a função de desinscrição — usada no cleanup.
    return pb.authStore.onChange(observador)
  }, [])

  const atualizarConta = useCallback((conta: Admin) => {
    setAdmin(conta)
  }, [])

  return { admin, atualizarConta }
}
