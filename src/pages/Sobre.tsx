import { useEffect } from 'react'
import {
  ArrowUpRight,
  Flame,
  HandHeart,
  Instagram,
  MapPin,
  PackageCheck,
  ShoppingBag,
  Sparkles,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { SITE_IMAGES, SITE_LINKS } from '@/lib/site'

const pilares = [
  {
    icon: HandHeart,
    title: 'Feito com cuidado',
    text: 'Cada receita recebe atenção de perto, do preparo à apresentação.',
  },
  {
    icon: Flame,
    title: 'Tradição viva',
    text: 'Valorizamos sabores conhecidos e o jeito artesanal de fazer bem-feito.',
  },
  {
    icon: Sparkles,
    title: 'Qualidade sempre',
    text: 'Capricho, bons ingredientes e consistência em tudo o que leva o nome Raiz.',
  },
]

const Sobre = () => {
  useEffect(() => {
    document.title = 'Sobre a Raiz | Produtos artesanais'
  }, [])

  return (
    <>
      <section className="overflow-hidden border-b border-border">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
          <div className="flex items-center px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground">
                Nossa história
              </p>
              <h1 className="mt-4 font-display text-5xl font-semibold leading-[0.95] sm:text-6xl lg:text-7xl">
                Sabor que vem da origem.
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
                A Raiz nasceu do desejo de manter vivas as receitas que atravessam encontros,
                cozinhas e gerações. Produzimos torresmo, geleias e delícias da casa com o cuidado
                de quem acredita que comida boa tem história.
              </p>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
                Nosso trabalho une simplicidade, qualidade e identidade. É comida artesanal feita
                para chegar à mesa com presença — e para transformar qualquer ocasião em um bom
                motivo para compartilhar.
              </p>
            </div>
          </div>
          <div className="relative min-h-[30rem] overflow-hidden border-l border-border">
            <img
              src={SITE_IMAGES.bancada}
              alt="Cozinha rústica com bancada de madeira para produção artesanal"
              width={1200}
              height={900}
              className="absolute inset-0 h-full w-full object-cover grayscale"
              fetchPriority="high"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"
              aria-hidden="true"
            />
            <blockquote className="absolute bottom-0 left-0 right-0 p-7 font-display text-3xl font-semibold leading-tight text-white sm:p-10 sm:text-4xl">
              “O sabor autêntico da tradição.”
            </blockquote>
          </div>
        </div>
      </section>

      <section
        className="paper-grain bg-primary py-20 text-primary-foreground sm:py-24"
        aria-labelledby="valores-title"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary-foreground/65">
              O que nos guia
            </p>
            <h2 id="valores-title" className="mt-3 font-display text-4xl font-semibold sm:text-5xl">
              Artesanal em cada detalhe
            </h2>
          </div>
          <ul
            role="list"
            className="mt-10 grid gap-px border border-primary-foreground/25 bg-primary-foreground/25 md:grid-cols-3"
          >
            {pilares.map(({ icon: Icon, title, text }) => (
              <li key={title} className="bg-primary p-7 sm:p-9">
                <Icon className="size-9" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-8 font-display text-3xl font-semibold">{title}</h3>
                <p className="mt-3 leading-relaxed text-primary-foreground/75">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 sm:py-24" aria-labelledby="onde-title">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16 lg:px-12">
          <div className="relative aspect-[4/5] overflow-hidden border border-border">
            <img
              src={SITE_IMAGES.ingredientes}
              alt="Ingredientes artesanais organizados sobre uma mesa de madeira"
              width={900}
              height={1100}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover grayscale"
            />
            <div className="absolute bottom-0 left-0 right-0 border-t border-white/20 bg-black/80 p-6 text-white backdrop-blur-sm">
              <p className="font-display text-2xl font-semibold">
                Produção artesanal, com qualidade.
              </p>
            </div>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground">
              De onde somos
            </p>
            <h2
              id="onde-title"
              className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl"
            >
              Perto de casa.
              <br />
              Ao alcance do Brasil.
            </h2>
            <div className="mt-8 space-y-4">
              <div className="flex gap-4 border border-border bg-card p-5 sm:p-6">
                <MapPin className="mt-1 size-6 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <h3 className="font-display text-2xl font-semibold">Atuação local</h3>
                  <p className="mt-1 leading-relaxed text-muted-foreground">
                    Bragança Paulista e Vargem, no interior de São Paulo.
                  </p>
                </div>
              </div>
              <div className="flex gap-4 border border-border bg-card p-5 sm:p-6">
                <PackageCheck
                  className="mt-1 size-6 shrink-0"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-2xl font-semibold">Loja online</h3>
                  <p className="mt-1 leading-relaxed text-muted-foreground">
                    Vendas online com envio para todo o Brasil.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="border-y border-border bg-secondary py-16 sm:py-20"
        aria-labelledby="contato-title"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-9 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground">
                Contato
              </p>
              <h2
                id="contato-title"
                className="mt-3 font-display text-4xl font-semibold sm:text-5xl"
              >
                Vamos conversar?
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                Acompanhe as novidades pelo Instagram ou acesse a loja online para conhecer sabores,
                kits e disponibilidade.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Button
                asChild
                size="lg"
                className="min-h-12 rounded-none px-7 font-bold uppercase tracking-wide"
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
                size="lg"
                variant="outline"
                className="min-h-12 rounded-none px-7 font-bold uppercase tracking-wide"
              >
                <a href={SITE_LINKS.instagram} target="_blank" rel="noopener noreferrer">
                  <Instagram className="size-5" aria-hidden="true" />
                  @raizprodutosalimenticios
                  <span className="sr-only">(abre em nova aba)</span>
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Sobre
