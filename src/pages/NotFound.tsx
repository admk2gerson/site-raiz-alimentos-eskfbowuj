import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Sprout } from 'lucide-react'

import { Button } from '@/components/ui/button'

const NotFound = () => {
  useEffect(() => {
    document.title = 'Página não encontrada | Raiz Produtos Alimentícios'
  }, [])

  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-linho px-5 py-16 text-foreground">
      <div className="textura-linho absolute inset-0" aria-hidden="true" />
      <div className="relative z-10 max-w-xl text-center">
        <Sprout className="mx-auto size-10 text-oliva" aria-hidden="true" />
        <p className="mt-6 font-carimbo text-xs text-terracota">Erro 404</p>
        <h1 className="mt-4 font-display text-5xl font-semibold leading-tight sm:text-6xl">
          Essa página não criou raiz.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          O endereço que você tentou acessar não existe ou foi movido.
        </p>
        <Button
          asChild
          size="lg"
          className="mt-8 min-h-14 rounded-full bg-terracota px-8 font-carimbo text-xs text-creme hover:bg-terracota/90"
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
