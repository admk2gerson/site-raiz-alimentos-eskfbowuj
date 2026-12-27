import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ArrowUpRight, Flame, Instagram, Menu, ShoppingBag } from 'lucide-react'

import logoRaiz from '@/assets/raiz-logo.svg'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import { SITE_LINKS } from '@/lib/site'
import { useScrollPassado } from '@/hooks/use-scroll-passado'

export const navItems = [
  { to: '/', label: 'Início', end: true },
  { to: '/produtos', label: 'Produtos', end: false },
  { to: '/sobre', label: 'Sobre', end: false },
]

export default function Layout() {
  const { pathname } = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  const lastPath = useRef(pathname)
  const [menuAberto, setMenuAberto] = useState(false)
  const rolou = useScrollPassado(60)

  useEffect(() => {
    setMenuAberto(false)
    if (lastPath.current === pathname) return
    lastPath.current = pathname
    window.scrollTo({ top: 0, behavior: 'instant' })
    mainRef.current?.focus({ preventScroll: true })
  }, [pathname])

  const linkClasse = ({ isActive }: { isActive: boolean }) =>
    cn(
      'relative flex min-h-11 items-center font-mono text-[0.7rem] font-medium uppercase tracking-[0.3em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
      isActive ? 'text-flame' : 'text-foreground/60 hover:text-foreground',
    )

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-background focus:px-4 focus:py-3 focus:text-foreground focus:ring-2 focus:ring-ring"
      >
        Pular para o conteúdo
      </a>

      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          rolou ? 'border-b border-border bg-background/95 backdrop-blur-md' : 'bg-transparent',
        )}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
          <Link
            to="/"
            className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Raiz Produtos Alimentícios — início"
          >
            <span className="bg-ash px-3 py-2">
              <img
                src={logoRaiz}
                alt=""
                width={500}
                height={250}
                className="h-10 w-auto sm:h-12"
                fetchPriority="high"
              />
            </span>
          </Link>

          <nav aria-label="Principal" className="hidden items-center gap-10 md:flex">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={linkClasse}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-6 md:flex">
            <a
              href={SITE_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da Raiz @raizprodutosalimenticios (abre em nova aba)"
              className="flex size-11 items-center justify-center border border-border text-foreground/70 transition-colors hover:border-flame hover:text-flame focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Instagram className="size-4" aria-hidden="true" />
            </a>
            <Button asChild className="min-h-11 bg-flame px-6 text-background hover:bg-flame/90">
              <a href={SITE_LINKS.loja} target="_blank" rel="noopener noreferrer">
                <ShoppingBag className="size-4" aria-hidden="true" />
                Loja
                <ArrowUpRight className="size-4" aria-hidden="true" />
                <span className="sr-only">(abre em nova aba)</span>
              </a>
            </Button>
          </div>

          <Sheet open={menuAberto} onOpenChange={setMenuAberto}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="text-foreground md:hidden"
                aria-label="Abrir menu"
              >
                <Menu className="size-6" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="flex w-full flex-col border-l border-border bg-background p-0 sm:max-w-sm"
            >
              <SheetHeader className="border-b border-border px-7 py-7 text-left">
                <SheetTitle className="font-display text-3xl uppercase tracking-wide text-foreground">
                  Menu
                </SheetTitle>
                <SheetDescription className="font-mono text-xs uppercase tracking-[0.25em] text-foreground/60">
                  Raiz Produtos Alimentícios
                </SheetDescription>
              </SheetHeader>
              <nav aria-label="Menu móvel" className="flex flex-col px-7 py-6">
                {navItems.map((item, i) => (
                  <SheetClose asChild key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) =>
                        cn(
                          'flex min-h-16 items-center gap-5 border-b border-border/60 font-display text-4xl uppercase tracking-wide',
                          isActive ? 'text-flame' : 'text-foreground/80',
                        )
                      }
                    >
                      <span className="font-mono text-[0.65rem] text-foreground/40">0{i + 1}</span>
                      {item.label}
                    </NavLink>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-auto space-y-3 border-t border-border p-7">
                <Button
                  asChild
                  className="min-h-12 w-full bg-flame font-bold uppercase tracking-widest text-background hover:bg-flame/90"
                >
                  <a href={SITE_LINKS.loja} target="_blank" rel="noopener noreferrer">
                    <ShoppingBag className="size-5" aria-hidden="true" />
                    Loja online
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                    <span className="sr-only">(abre em nova aba)</span>
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="min-h-12 w-full border-border font-bold uppercase tracking-widest"
                >
                  <a href={SITE_LINKS.instagram} target="_blank" rel="noopener noreferrer">
                    <Instagram className="size-5" aria-hidden="true" />
                    Instagram
                    <span className="sr-only">@raizprodutosalimenticios (abre em nova aba)</span>
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <main
        id="conteudo-principal"
        ref={mainRef}
        tabIndex={-1}
        className="flex flex-1 flex-col focus:outline-none"
      >
        <Outlet />
      </main>

      <footer className="border-t border-border bg-ash">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.2fr_0.6fr_0.6fr_1fr] lg:px-12">
          <div>
            <Link
              to="/"
              className="inline-flex bg-foreground px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Raiz Produtos Alimentícios — início"
            >
              <img
                src={logoRaiz}
                alt=""
                width={500}
                height={250}
                className="h-12 w-auto"
                loading="lazy"
                decoding="async"
              />
            </Link>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-foreground/60">
              O sabor autêntico da tradição — produção artesanal de torresmo, cachaça e delícias da
              casa.
            </p>
          </div>

          <div>
            <h2 className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.3em] text-foreground/50">
              Navegar
            </h2>
            <nav aria-label="Rodapé" className="mt-5 flex flex-col items-start gap-3">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="min-h-6 text-sm text-foreground/80 underline-offset-4 hover:text-foreground hover:underline"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.3em] text-foreground/50">
              Seguir
            </h2>
            <a
              href={SITE_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-6 items-center gap-2 text-sm text-foreground/80 underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Instagram className="size-4" aria-hidden="true" />
              @raizprodutosalimenticios
              <span className="sr-only">(abre em nova aba)</span>
            </a>
          </div>

          <div>
            <h2 className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.3em] text-foreground/50">
              Onde encontrar
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-foreground/80">
              Bragança Paulista e Vargem/SP
              <br />
              Vendas online para todo o Brasil.
            </p>
          </div>
        </div>

        <div className="border-t border-border/60">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 font-mono text-[0.65rem] uppercase tracking-[0.25em] text-foreground/40 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
            <p>© {new Date().getFullYear()} Raiz Produtos Alimentícios</p>
            <p className="flex items-center gap-2">
              <Flame className="size-3.5 text-flame" aria-hidden="true" />
              Feito no fogo, servido à mesa
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
