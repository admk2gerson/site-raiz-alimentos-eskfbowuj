import { useCallback, useEffect, useState } from 'react'
import type { Admin } from '@/services/auth'
import { chamarPhp } from '@/services/api-client'

interface RespostaQuemSou {
  ok: boolean
  admin: Admin | null
}

/**
 * Sessão do admin no cPanel:
 * A sessão vive num cookie PHP seguro — perguntamos a /api/auth.php quem é o admin.
 */
export function useSessao() {
  const [admin, setAdmin] = useState<Admin | null>(null)

  useEffect(() => {
    let ativo = true
    chamarPhp<RespostaQuemSou>('auth.php', {
      method: 'POST',
      body: JSON.stringify({ acao: 'quem-sou' }),
    })
      .then((corpo) => {
        if (ativo) {
          setAdmin(corpo && corpo.ok && corpo.admin ? corpo.admin : null)
        }
      })
      .catch(() => {
        if (ativo) setAdmin(null)
      })
    return () => {
      ativo = false
    }
  }, [])

  const atualizarConta = useCallback((conta: Admin | null) => {
    setAdmin(conta)
  }, [])

  return { admin, atualizarConta }
}
