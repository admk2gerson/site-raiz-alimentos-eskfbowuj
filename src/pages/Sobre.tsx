import { useEffect } from 'react'
import { ArrowUpRight, Flame, Instagram, MapPin, PackageCheck, ShoppingBag } from 'lucide-react'

import { Button } from '@/components/ui/button'
import logoRaiz from '@/assets/raiz-logo.svg'
import { SITE_IMAGES, SITE_LINKS } from '@/lib/site'
import { useReveal } from '@/hooks/use-reveal'

const pilares = [
  {
    numero: '01',
    titulo: 'Feito com cuidado',
    texto:
      'Cada receita recebe atenção de perto, do preparo à apresentação. Nada sai da casa sem estar no ponto.',
  },
  {
    numero: '02',
    titulo: 'Tradição viva',
    texto:
      'Valorizamos os sabores que todo mundo conhece e o jeito artesanal de fazer bem-feito, no tempo certo.',
  },
  {
    numero: '03',
    titulo: 'Qualidade sempre',
    texto: 'Capricho, bons ingredientes e consistência em tudo o que leva o nome Raiz.',
  },
]

const Sobre = () => {
  const raizRef = useReveal<HTMLDivElement>()

  useEffect(() => {
    document.title = 'Sobre a Raiz | Produtos artesanais'
  }, [])

  return (
    <div ref={raizRef}>
      {/* ABERTURA — história */}
      <section className="grain relative overflow-hidden border-b border-border bg-coal pb-20 pt-40 sm:pb-24 sm:pt-48">
        <div
          className="absolute -top-24 left-1/4 h-80 w-[36rem] max-w-full rounded-full bg-flame/15 blur-[120px]"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <p className="reveal is-visible font-mono text-[0.7rem] uppercase tracking-[0.4em] text-flame">
            Nossa história
          </p>
          <h1 className="reveal is-visible mt-5 max-w-5xl font-display text-6xl uppercase leading-[0.9] sm:text-7xl lg:text-8xl">
            Sabor que vem
            <br />
            da origem
          </h1>
          <div className="reveal is-visible mt-9 max-w-2xl space-y-5 text-lg leading-relaxed text-foreground/70">
            <p>
              A Raiz nasceu do desejo de manter vivas as receitas que atravessam encontros, cozinhas
              e gerações. Produzimos torresmo, cachaça, geleias e delícias da casa com o cuidado de
              quem acredita que comida boa tem história.
            </p>
            <p>
              Nosso trabalho une simplicidade, qualidade e identidade. É comida artesanal feita para
              chegar à mesa com presença — e para transformar qualquer ocasião em um bom motivo para
              compartilhar.
            </p>
          </div>
        </div>
      </section>

      {/* MANIFESTO COM LOGO */}
      <section
        className="border-b border-border bg-char py-24 sm:py-32"
        aria-labelledby="manifesto-title"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[auto_1fr] lg:gap-20 lg:px-12">
          <div className="reveal bg-ash p-8 sm:p-10">
            <img
              src={logoRaiz}
              alt="Raiz Produtos Alimentícios — tacho de ferro com chamas"
              width={500}
              height={250}
              loading="lazy"
              decoding="async"
              className="h-40 w-auto sm:h-52"
            />
          </div>
          <div className="reveal">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.4em] text-flame">
              O que nos guia
            </p>
            <h2
              id="manifesto-title"
              className="mt-5 font-display text-5xl uppercase leading-[0.95] sm:text-6xl"
            >
              Artesanal
              <br />
              em cada detalhe
            </h2>
            <blockquote className="mt-8 border-l-2 border-flame pl-6 font-display text-2xl uppercase leading-snug text-foreground/90 sm:text-3xl">
              “O sabor autêntico da tradição.”
            </blockquote>
          </div>
        </div>
      </section>

      {/* PILARES */}
      <section className="py-24 sm:py-32" aria-labelledby="pilares-title">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <ul
            role="list"
            className="reveal grid gap-px border border-border bg-border md:grid-cols-3"
          >
            {pilares.map((pilar) => (
              <li key={pilar.numero} className="bg-card p-8 sm:p-10">
                <p className="font-mono text-xs text-flame">{pilar.numero}</p>
                <h3 className="mt-4 font-display text-3xl uppercase">{pilar.titulo}</h3>
                <p className="mt-3 leading-relaxed text-foreground/70">{pilar.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* REGIÃO E VENDAS */}
      <section
        className="border-y border-border bg-char py-24 sm:py-32"
        aria-labelledby="onde-title"
      >
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:px-12">
          <div className="reveal relative aspect-[4/5] max-h-[34rem] overflow-hidden border border-border">
            <img
              src={SITE_IMAGES.bancada}
              alt="Cozinha rústica com bancada de madeira para produção artesanal"
              width={1200}
              height={900}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover grayscale"
            />
            <div className="absolute bottom-0 left-0 right-0 border-t border-border bg-coal/85 p-6 backdrop-blur-sm">
              <p className="font-display text-2xl uppercase text-white">
                Produção artesanal, com qualidade
              </p>
            </div>
          </div>

          <div className="reveal">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.4em] text-flame">
              De onde somos
            </p>
            <h2
              id="onde-title"
              className="mt-5 font-display text-5xl uppercase leading-[0.95] sm:text-6xl"
            >
              Perto de casa
              <br />
              ao alcance do Brasil
            </h2>
            <div className="mt-9 space-y-px border border-border bg-border">
              <div className="flex items-start gap-4 bg-card p-6 sm:p-7">
                <MapPin className="mt-1 size-6 shrink-0 text-flame" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-2xl uppercase">Atuação local</h3>
                  <p className="mt-1 leading-relaxed text-foreground/70">
                    Bragança Paulista e Vargem, no interior de São Paulo.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 bg-card p-6 sm:p-7">
                <PackageCheck className="mt-1 size-6 shrink-0 text-flame" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-2xl uppercase">Loja online</h3>
                  <p className="mt-1 leading-relaxed text-foreground/70">
                    Vendas online com envio para todo o Brasil.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section className="py-24 sm:py-32" aria-labelledby="contato-title">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="reveal grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.4em] text-flame">
                Contato
              </p>
              <h2
                id="contato-title"
                className="mt-5 font-display text-5xl uppercase leading-[0.95] sm:text-6xl"
              >
                Vamos conversar?
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-foreground/70">
                Acompanhe as novidades pelo Instagram ou acesse a loja online para conhecer sabores,
                kits e disponibilidade.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
              <Button
                asChild
                size="lg"
                className="min-h-14 bg-flame px-8 text-base font-bold uppercase tracking-widest text-background hover:bg-flame/90"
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
                className="min-h-14 border-foreground/40 bg-transparent px-8 text-base font-bold uppercase tracking-widest hover:border-flame hover:text-flame"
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
    </div>
  )
}

export default Sobre
