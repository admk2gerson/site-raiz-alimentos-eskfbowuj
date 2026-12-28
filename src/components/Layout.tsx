import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  ArrowUpRight,
  Instagram,
  Leaf,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShoppingBag,
} from 'lucide-react'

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
import { CONTATOS, LOGO_RAIZ, SITE_LINKS } from '@/lib/site'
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
      'relative flex min-h-11 items-center font-carimbo text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
      isActive
        ? 'text-terracota after:absolute after:-bottom-1 after:left-0 after:h-[3px] after:w-full after:rounded-full after:bg-terracota after:content-[""]'
        : 'text-foreground/70 hover:text-terracota',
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
          'fixed inset-x-0 top-0 z-50 transition-all duration-300',
          rolou ? 'border-b border-border bg-linho/95 backdrop-blur-md' : 'bg-transparent',
        )}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
          <Link
            to="/"
            className="flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Raiz Produtos Alimentícios — início"
          >
            {/* Logo original do cliente: fundo branco, funde com a superfície clara */}
            <img
              src={LOGO_RAIZ}
              alt="Raiz Produtos Alimentícios"
              width={500}
              height={250}
              className="h-14 w-auto mix-blend-multiply sm:h-16"
              fetchPriority="high"
            />
          </Link>

          <nav aria-label="Principal" className="hidden items-center gap-9 md:flex">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={linkClasse}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-5 md:flex">
            <a
              href={SITE_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da Raiz @raizprodutosalimenticios (abre em nova aba)"
              className="flex size-11 items-center justify-center rounded-full border-[1.5px] border-foreground/60 text-foreground/70 transition-colors hover:border-terracota hover:text-terracota focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Instagram className="size-4" aria-hidden="true" />
            </a>
            <Button
              asChild
              className="min-h-11 rounded-full bg-terracota px-6 font-carimbo text-xs text-creme hover:bg-terracota/90"
            >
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
              className="flex w-full flex-col border-l border-border bg-linho p-0 sm:max-w-sm"
            >
              <SheetHeader className="border-b border-border px-7 py-7 text-left">
                <SheetTitle className="font-display text-3xl text-foreground">Menu</SheetTitle>
                <SheetDescription className="font-carimbo text-xs text-foreground/60">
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
                          'flex min-h-16 items-center gap-5 border-b border-border/60 font-display text-3xl',
                          isActive ? 'text-terracota' : 'text-foreground/80',
                        )
                      }
                    >
                      <span className="font-carimbo text-[0.65rem] text-foreground/40">
                        0{i + 1}
                      </span>
                      {item.label}
                    </NavLink>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-auto space-y-3 border-t border-border p-7">
                <Button
                  asChild
                  className="min-h-12 w-full rounded-full bg-terracota font-carimbo text-xs text-creme hover:bg-terracota/90"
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
                  className="min-h-12 w-full rounded-full border-[1.5px] border-foreground/50 font-carimbo text-xs"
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

      <footer className="bg-kraft">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.2fr_0.6fr_0.6fr_1fr] lg:px-12">
          <div>
            <Link
              to="/"
              className="inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Raiz Produtos Alimentícios — início"
            >
              <img
                src={LOGO_RAIZ}
                alt="Raiz Produtos Alimentícios"
                width={500}
                height={250}
                className="h-16 w-auto mix-blend-multiply"
                loading="lazy"
                decoding="async"
              />
            </Link>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-foreground/70">
              O sabor autêntico da tradição — produção artesanal de torresmo, cachaça e delícias da
              casa.
            </p>
          </div>

          <div>
            <h2 className="font-carimbo text-[0.65rem] text-foreground/60">Navegar</h2>
            <nav aria-label="Rodapé" className="mt-5 flex flex-col items-start gap-3">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="min-h-6 text-sm font-medium text-foreground/80 underline-offset-4 hover:text-terracota hover:underline"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="font-carimbo text-[0.65rem] text-foreground/60">Seguir</h2>
            <a
              href={SITE_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-6 items-center gap-2 text-sm font-medium text-foreground/80 underline-offset-4 hover:text-terracota hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Instagram className="size-4" aria-hidden="true" />
              @raizprodutosalimenticios
              <span className="sr-only">(abre em nova aba)</span>
            </a>
          </div>

          <div>
            <h2 className="font-carimbo text-[0.65rem] text-foreground/60">Onde encontrar</h2>
            <p className="mt-5 text-sm leading-relaxed text-foreground/80">
              Vendas online para todo o Brasil.
            </p>
            <address className="mt-5 space-y-2 text-sm not-italic leading-relaxed text-foreground/80">
              <p className="flex items-center gap-2">
                <Phone className="size-4 shrink-0 text-terracota" aria-hidden="true" />
                <a
                  href={CONTATOS.telefoneLink}
                  className="underline-offset-4 hover:text-terracota hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {CONTATOS.telefoneExibicao}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MessageCircle className="size-4 shrink-0 text-oliva" aria-hidden="true" />
                <a
                  href={CONTATOS.whatsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 hover:text-terracota hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  WhatsApp {CONTATOS.whatsExibicao}
                  <span className="sr-only">(abre em nova aba)</span>
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="size-4 shrink-0 text-terracota" aria-hidden="true" />
                <a
                  href={`mailto:${CONTATOS.email}`}
                  className="break-all underline-offset-4 hover:text-terracota hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {CONTATOS.email}
                </a>
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-oliva" aria-hidden="true" />
                {CONTATOS.endereco}
              </p>
            </address>
          </div>
        </div>

        <div className="border-t border-foreground/15">
          <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8 lg:px-12">
            <div className="flex flex-col gap-3 font-carimbo text-[0.65rem] text-foreground/60 sm:flex-row sm:items-center sm:justify-between">
              <p>© {new Date().getFullYear()} Raiz Produtos Alimentícios</p>
              <p className="flex items-center gap-2">
                <Leaf className="size-3.5 text-oliva" aria-hidden="true" />
                Feito à mão, com raiz
              </p>
            </div>
            {/* Acesso discreto ao cadastro interno (fora da coluna Seguir) */}
            <Link
              to="/cadastrar"
              className="mt-3 inline-block text-[0.6rem] text-foreground/35 underline-offset-2 hover:text-foreground/60 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Cadastro de produtos
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
