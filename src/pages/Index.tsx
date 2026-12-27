import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Flame,
  HandHeart,
  Instagram,
  MapPin,
  ShoppingBag,
  Wheat,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import logoRaiz from '@/assets/raiz-logo.svg'
import { SITE_IMAGES, SITE_LINKS } from '@/lib/site'

const valores = [
  {
    icon: Flame,
    title: 'Feito em pequenos lotes',
    text: 'Cuidado em cada preparo para entregar sabor, textura e aquele jeito autêntico de fazer.',
  },
  {
    icon: HandHeart,
    title: 'Receitas com memória',
    text: 'Produtos que carregam afeto, mesa compartilhada e o respeito pelas boas tradições.',
  },
  {
    icon: Wheat,
    title: 'Qualidade de verdade',
    text: 'Ingredientes escolhidos e produção artesanal, sem abrir mão de capricho em nenhum detalhe.',
  },
]

const Index = () => {
  useEffect(() => {
    document.title = 'Raiz Produtos Alimentícios | Sabor autêntico da tradição'
  }, [])

  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="mx-auto grid min-h-[calc(100svh-5rem)] max-w-7xl lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative z-10 flex items-center px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
            <div className="max-w-2xl">
              <div className="mb-8 inline-flex bg-primary p-3 shadow-2xl sm:p-4">
                <img
                  src={logoRaiz}
                  alt="Raiz Produtos Alimentícios, tacho com chamas"
                  width={500}
                  height={250}
                  className="h-auto w-48 sm:w-56"
                  fetchPriority="high"
                />
              </div>

              <p className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                <MapPin className="size-4" aria-hidden="true" />
                Bragança Paulista e Vargem/SP
              </p>
              <h1 className="font-display text-5xl font-semibold leading-[0.94] tracking-tight text-foreground sm:text-6xl lg:text-7xl xl:text-8xl">
                O sabor autêntico da tradição.
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
                Torresmo, geleias e delícias da casa. Produção artesanal, com qualidade e sabor que
                reúne todo mundo à mesa.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="min-h-12 rounded-none px-7 text-base font-bold uppercase tracking-wide"
                >
                  <a href={SITE_LINKS.loja} target="_blank" rel="noopener noreferrer">
                    <ShoppingBag className="size-5" aria-hidden="true" />
                    Visitar loja online
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                    <span className="sr-only">(abre em nova aba)</span>
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="min-h-12 rounded-none border-foreground/60 bg-transparent px-7 text-base font-bold uppercase tracking-wide hover:bg-secondary"
                >
                  <a href={SITE_LINKS.instagram} target="_blank" rel="noopener noreferrer">
                    <Instagram className="size-5" aria-hidden="true" />
                    Instagram
                    <span className="sr-only">@raizprodutosalimenticios (abre em nova aba)</span>
                  </a>
                </Button>
              </div>
            </div>
          </div>

          <div className="relative min-h-[28rem] overflow-hidden border-l border-border lg:min-h-full">
            <img
              src={SITE_IMAGES.hero}
              alt="Produtos artesanais sobre uma mesa rústica de madeira"
              width={1200}
              height={1400}
              className="absolute inset-0 h-full w-full object-cover grayscale"
              fetchPriority="high"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent lg:bg-gradient-to-r lg:from-background/45 lg:via-transparent lg:to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-0 left-0 right-0 border-t border-white/20 bg-black/75 p-5 backdrop-blur-sm sm:p-7">
              <p className="font-display text-2xl font-semibold text-white sm:text-3xl">
                Da nossa casa para a sua.
              </p>
              <p className="mt-1 text-sm text-white/80">Vendas online para todo o Brasil.</p>
            </div>
          </div>
        </div>
      </section>

      <section
        className="paper-grain bg-primary py-20 text-primary-foreground sm:py-24"
        aria-labelledby="essencia-title"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary-foreground/70">
                Nossa essência
              </p>
              <h2
                id="essencia-title"
                className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl"
              >
                Simples na origem.
                <br />
                Marcante no sabor.
              </h2>
              <Button
                asChild
                variant="link"
                className="mt-6 h-auto p-0 text-base font-bold text-primary-foreground underline-offset-8 hover:underline"
              >
                <Link to="/sobre">
                  Conheça a história da Raiz
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>

            <ul
              role="list"
              className="grid gap-px overflow-hidden border border-primary-foreground/25 bg-primary-foreground/25 md:grid-cols-3"
            >
              {valores.map(({ icon: Icon, title, text }) => (
                <li key={title} className="bg-primary p-7 sm:p-8">
                  <Icon className="size-8" strokeWidth={1.5} aria-hidden="true" />
                  <h3 className="mt-7 font-display text-2xl font-semibold">{title}</h3>
                  <p className="mt-3 leading-relaxed text-primary-foreground/75">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24" aria-labelledby="sabores-title">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 border-b border-border pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground">
                Delícias da casa
              </p>
              <h2
                id="sabores-title"
                className="mt-3 font-display text-4xl font-semibold sm:text-5xl"
              >
                Sabores para compartilhar
              </h2>
            </div>
            <Button
              asChild
              variant="outline"
              className="min-h-11 self-start rounded-none sm:self-auto"
            >
              <Link to="/produtos">
                Ver catálogo completo
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-12">
            <article className="group relative min-h-[28rem] overflow-hidden border border-border md:col-span-7">
              <img
                src={SITE_IMAGES.torresmo}
                alt="Torresmo crocante servido em cenário rústico"
                width={960}
                height={720}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover grayscale transition-transform duration-300 motion-safe:group-hover:scale-[1.02]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-0 left-0 right-0 p-7 text-white sm:p-9">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/75">
                  O clássico da casa
                </p>
                <h3 className="mt-2 font-display text-4xl font-semibold">Torresmo artesanal</h3>
                <p className="mt-2 max-w-md text-white/80">
                  Crocância, sabor e preparo cuidadoso em cada lote.
                </p>
              </div>
            </article>

            <div className="grid gap-5 sm:grid-cols-2 md:col-span-5 md:grid-cols-1">
              <article className="group relative min-h-56 overflow-hidden border border-border">
                <img
                  src={SITE_IMAGES.cachaca}
                  alt="Garrafa de cachaça artesanal sobre madeira"
                  width={960}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover grayscale transition-transform duration-300 motion-safe:group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-black/55" aria-hidden="true" />
                <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/75">
                    275ml
                  </p>
                  <h3 className="mt-1 font-display text-3xl font-semibold">Cachaça artesanal</h3>
                </div>
              </article>
              <article className="group relative min-h-56 overflow-hidden border border-border">
                <img
                  src={SITE_IMAGES['kit-presente']}
                  alt="Kit de produtos artesanais em caixa de madeira"
                  width={960}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover grayscale transition-transform duration-300 motion-safe:group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-black/55" aria-hidden="true" />
                <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/75">
                    Para presentear
                  </p>
                  <h3 className="mt-1 font-display text-3xl font-semibold">Kits Raiz</h3>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section
        className="border-y border-border bg-secondary py-16 sm:py-20"
        aria-labelledby="cta-title"
      >
        <div className="mx-auto flex max-w-5xl flex-col items-center px-5 text-center sm:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Raiz Produtos Alimentícios
          </p>
          <h2
            id="cta-title"
            className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl"
          >
            Leve a tradição para a sua mesa.
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Escolha seus sabores na loja online e receba em qualquer lugar do Brasil.
          </p>
          <Button
            asChild
            size="lg"
            className="mt-8 min-h-12 rounded-none px-8 font-bold uppercase tracking-wide"
          >
            <a href={SITE_LINKS.loja} target="_blank" rel="noopener noreferrer">
              Comprar na loja online
              <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only">(abre em nova aba)</span>
            </a>
          </Button>
        </div>
      </section>
    </>
  )
}

export default Index
