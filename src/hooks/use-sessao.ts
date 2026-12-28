import { useCallback, useEffect, useState } from 'react'
import pb from '@/lib/pocketbase/client'
import type { Admin } from '@/services/auth'
import { modoCpanel, chamarPhp } from '@/services/api-client'

/**
 * Sessão do admin no modo atual:
 * - pocketbase: observa o authStore do PocketBase (onChange);
 * - cpanel: a sessão vive num cookie PHP — perguntamos a /api/auth.php quem é o admin.
 */
export function useSessao() {
  const [admin, setAdmin] = useState<Admin | null>(() => {
    if (modoCpanel) return null // definido no efeito abaixo, via /api/auth.php
    const modelo = pb.authStore.record
    return modelo && pb.authStore.isValid ? { id: modelo.id, email: modelo.email ?? '' } : null
  })

  useEffect(() => {
    if (!modoCpanel) {
      const observador = () => {
        const modelo = pb.authStore.record
        setAdmin(
          modelo && pb.authStore.isValid ? { id: modelo.id, email: modelo.email ?? '' } : null,
        )
      }
      // onChange devolve a função de desinscrição — usada no cleanup.
      return pb.authStore.onChange(observador)
    }
    // Modo cPanel: auth.php só aceita POST e responde {id, email} direto.
    let ativo = true
    chamarPhp<Admin | null>('auth.php', {
      method: 'POST',
      body: JSON.stringify({ acao: 'quem-sou' }),
    })
      .then((corpo) => {
        if (ativo) setAdmin(corpo && corpo.id ? { id: corpo.id, email: corpo.email ?? '' } : null)
      })
      .catch(() => {
        if (ativo) setAdmin(null)
      })
    return () => {
      ativo = false
    }
  }, [])

  const atualizarConta = useCallback((conta: Admin) => {
    setAdmin(conta)
  }, [])

  return { admin, atualizarConta }
}
