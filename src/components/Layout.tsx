import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ArrowUpRight, Instagram, Menu, ShoppingBag } from 'lucide-react'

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

const navItems = [
  { to: '/', label: 'Início', end: true },
  { to: '/produtos', label: 'Produtos', end: false },
  { to: '/sobre', label: 'Sobre', end: false },
]

export default function Layout() {
  const { pathname } = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  const lastPath = useRef(pathname)
  const [menuAberto, setMenuAberto] = useState(false)

  useEffect(() => {
    setMenuAberto(false)
    if (lastPath.current === pathname) return
    lastPath.current = pathname
    window.scrollTo({ top: 0, behavior: 'instant' })
    mainRef.current?.focus({ preventScroll: true })
  }, [pathname])

  const navClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'relative flex min-h-11 items-center px-1 text-sm font-bold uppercase tracking-[0.12em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
      isActive
        ? 'text-foreground after:absolute after:inset-x-1 after:bottom-0 after:h-0.5 after:bg-foreground'
        : 'text-muted-foreground hover:text-foreground',
    )

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-background focus:px-4 focus:py-3 focus:text-foreground focus:ring-2 focus:ring-ring"
      >
        Pular para o conteúdo
      </a>

      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-5 px-5 sm:px-8 lg:px-12">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            aria-label="Raiz Produtos Alimentícios — início"
          >
            <span className="flex size-14 items-center justify-center bg-primary p-1.5">
              <img src={logoRaiz} alt="" width={500} height={250} className="h-auto w-full" />
            </span>
            <span className="hidden sm:block">
              <span className="block font-display text-xl font-bold leading-none tracking-wide">
                RAIZ
              </span>
              <span className="mt-1 block text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Produtos Alimentícios
              </span>
            </span>
          </Link>

          <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={navClass}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <Button
              asChild
              variant="ghost"
              size="icon"
              aria-label="Abrir Instagram da Raiz em nova aba"
            >
              <a href={SITE_LINKS.instagram} target="_blank" rel="noopener noreferrer">
                <Instagram className="size-5" aria-hidden="true" />
              </a>
            </Button>
            <Button
              asChild
              className="min-h-11 rounded-none px-5 font-bold uppercase tracking-wide"
            >
              <a href={SITE_LINKS.loja} target="_blank" rel="noopener noreferrer">
                <ShoppingBag className="size-4" aria-hidden="true" />
                Loja online
                <ArrowUpRight className="size-4" aria-hidden="true" />
                <span className="sr-only">(abre em nova aba)</span>
              </a>
            </Button>
          </div>

          <Sheet open={menuAberto} onOpenChange={setMenuAberto}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="rounded-none md:hidden"
                aria-label="Abrir menu"
              >
                <Menu className="size-5" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="flex w-full flex-col bg-background p-0 sm:max-w-sm"
            >
              <SheetHeader className="border-b border-border px-6 py-6 text-left">
                <SheetTitle className="font-display text-2xl">Menu Raiz</SheetTitle>
                <SheetDescription>Conheça nossa história e nossos sabores.</SheetDescription>
              </SheetHeader>
              <nav aria-label="Menu móvel" className="flex flex-col px-6 py-5">
                {navItems.map((item) => (
                  <SheetClose asChild key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) =>
                        cn(
                          'flex min-h-14 items-center border-b border-border text-lg font-bold',
                          isActive
                            ? 'underline decoration-2 underline-offset-8'
                            : 'text-muted-foreground',
                        )
                      }
                    >
                      {item.label}
                    </NavLink>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-auto space-y-3 border-t border-border p-6">
                <Button
                  asChild
                  className="min-h-12 w-full rounded-none font-bold uppercase tracking-wide"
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
                  className="min-h-12 w-full rounded-none font-bold"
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

      <footer className="paper-grain bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.1fr_0.7fr_1fr] lg:px-12">
          <div>
            <Link
              to="/"
              className="inline-flex bg-white p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              aria-label="Raiz Produtos Alimentícios — início"
            >
              <img
                src={logoRaiz}
                alt=""
                width={500}
                height={250}
                className="h-auto w-40"
                loading="lazy"
                decoding="async"
              />
            </Link>
            <p className="mt-5 max-w-sm leading-relaxed text-primary-foreground/70">
              Torresmo, geleias e delícias da casa. Produção artesanal, com qualidade!
            </p>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.18em]">Explore</h2>
            <nav aria-label="Rodapé" className="mt-4 flex flex-col items-start gap-3">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="min-h-7 text-primary-foreground/75 underline-offset-4 hover:text-primary-foreground hover:underline"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.18em]">Onde encontrar</h2>
            <p className="mt-4 leading-relaxed text-primary-foreground/75">
              Bragança Paulista e Vargem/SP
              <br />
              Vendas online para todo o Brasil.
            </p>
            <a
              href={SITE_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-primary-foreground underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Instagram className="size-5" aria-hidden="true" />
              @raizprodutosalimenticios
              <span className="sr-only">(abre em nova aba)</span>
            </a>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-sm text-primary-foreground/60 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
            <p>© {new Date().getFullYear()} Raiz Produtos Alimentícios.</p>
            <p>O sabor autêntico da tradição.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
