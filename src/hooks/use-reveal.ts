import { useEffect, useRef } from 'react'

/**
 * Expõe elementos para revelar na entrada (classe .reveal + .is-visible),
 * respeitando prefers-reduced-motion. Se o usuário preferir menos movimento,
 * tudo já começa visível via CSS.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T | null>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return

    const targets = Array.from(root.querySelectorAll<HTMLElement>('.reveal'))

    const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduzir) {
      targets.forEach((el) => el.classList.add('is-visible'))
      return
    }

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add('is-visible')
            observador.unobserve(entrada.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )

    const observados = new WeakSet<HTMLElement>()
    const observarRevelacoes = (container: ParentNode) => {
      const novos = container.querySelectorAll<HTMLElement>('.reveal')
      novos.forEach((el) => {
        if (!observados.has(el)) {
          observados.add(el)
          observador.observe(el)
        }
      })
    }

    targets.forEach((el) => {
      observados.add(el)
      observador.observe(el)
    })

    const mudancas = new MutationObserver((registros) => {
      registros.forEach((registro) => {
        registro.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) {
            if (node.matches('.reveal') && !observados.has(node)) {
              observados.add(node)
              observador.observe(node)
            }
            observarRevelacoes(node)
          }
        })
      })
    })
    mudancas.observe(root, { childList: true, subtree: true })

    return () => {
      mudancas.disconnect()
      observador.disconnect()
    }
  }, [])

  return ref
}
