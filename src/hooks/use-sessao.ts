import { useCallback, useEffect, useState } from 'react'
import pb from '@/lib/pocketbase/client'
import type { Admin } from '@/services/auth'
import { modoCpanel } from '@/services/api-client'

/** Sessão do admin no modo atual: authStore do PocketBase ou sessão PHP. */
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
    // Modo cPanel: a sessão vive num cookie PHP; perguntamos à API quem é o admin.
    let ativo = true
    fetch('/api/auth.php?acao=quem-sou', { credentials: 'include' })
      .then((r) => (r.ok ? r.json() : null))
      .then((corpo) => {
        if (!ativo) return
        if (corpo && corpo.ok && corpo.admin) {
          setAdmin({ id: String(corpo.admin.id), email: String(corpo.admin.email) })
        } else {
          setAdmin(null)
        }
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
