import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

import { Button } from '@/components/ui/button'

const NotFound = () => {
  useEffect(() => {
    document.title = 'Página não encontrada | Raiz Produtos Alimentícios'
  }, [])

  return (
    <main className="paper-grain flex min-h-dvh items-center justify-center bg-primary px-5 py-16 text-primary-foreground">
      <div className="max-w-xl text-center">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary-foreground/65">
          Erro 404
        </p>
        <h1 className="mt-4 font-display text-6xl font-semibold sm:text-7xl">
          Essa página não criou raiz.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-primary-foreground/75">
          O endereço que você tentou acessar não existe ou foi movido.
        </p>
        <Button
          asChild
          variant="secondary"
          size="lg"
          className="mt-8 min-h-12 rounded-none px-7 font-bold uppercase tracking-wide"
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
