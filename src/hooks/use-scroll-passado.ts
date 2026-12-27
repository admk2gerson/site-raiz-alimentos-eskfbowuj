import { useEffect, useState } from 'react'

/**
 * Devolve true quando a página foi rolada além de `limite` px.
 * Usado para o header fixo ganhar fundo sólido ao rolar.
 * respeitando prefers-reduced-motion.
 */
export function useScrollPassado(limite = 40) {
  const [passou, setPassou] = useState(false)

  useEffect(() => {
    const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduzir) {
      setPassou(true)
      return
    }

    const aoRolar = () => setPassou(window.scrollY > limite)
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [limite])

  return passou
}
