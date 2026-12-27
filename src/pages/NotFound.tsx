import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Flame } from 'lucide-react'

import { Button } from '@/components/ui/button'

const NotFound = () => {
  useEffect(() => {
    document.title = 'Página não encontrada | Raiz Produtos Alimentícios'
  }, [])

  return (
    <main className="grain relative flex min-h-dvh items-center justify-center overflow-hidden bg-coal px-5 py-16 text-foreground">
      <div
        className="absolute -bottom-32 left-1/2 h-72 w-[36rem] max-w-full -translate-x-1/2 rounded-full bg-flame/15 blur-[110px]"
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-xl text-center">
        <Flame className="mx-auto size-8 text-flame" aria-hidden="true" />
        <p className="mt-6 font-mono text-sm uppercase tracking-[0.35em] text-flame">Erro 404</p>
        <h1 className="mt-4 font-display text-6xl uppercase leading-[0.95] sm:text-7xl">
          Essa página não criou raiz.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-foreground/70">
          O endereço que você tentou acessar não existe ou foi movido.
        </p>
        <Button
          asChild
          size="lg"
          className="mt-8 min-h-12 bg-flame px-7 font-bold uppercase tracking-widest text-background hover:bg-flame/90"
        >
          <Link to="/">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Voltar ao início
          </Link>
        </Button>
      </div>
    </main>
  )
}

export default NotFound
