import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Flame, Instagram, MapPin, ShoppingBag } from 'lucide-react'

import { Button } from '@/components/ui/button'
import logoRaiz from '@/assets/raiz-logo.svg'
import { SITE_IMAGES, SITE_LINKS } from '@/lib/site'
import { useReveal } from '@/hooks/use-reveal'

const frasesMarquee = [
  'Torresmo artesanal',
  'Cachaça de raiz',
  'Kits presente',
  'Farinha de mandioca',
  'Geleia da casa',
  'Molho de pimenta',
]

const pilaresHome = [
  {
    numero: '01',
    titulo: 'Fogo de verdade',
    texto:
      'Tudo começa no tacho de ferro: calor forte, tempo certo e o ponto que só a prática alcança.',
  },
  {
    numero: '02',
    titulo: 'Receita de raiz',
    texto: 'Receitas que atravessam gerações, feitas em pequenos lotes, sem pressa e sem atalhos.',
  },
  {
    numero: '03',
    titulo: 'Mesa compartilhada',
    texto:
      'Comida boa chama gente: nossos produtos existem para reunir família e amigo ao redor da mesa.',
  },
]

const marquee = [...frasesMarquee, ...frasesMarquee]

const Index = () => {
  const raizRef = useReveal<HTMLDivElement>()

  useEffect(() => {
    document.title = 'Raiz Produtos Alimentícios | O sabor autêntico da tradição'
  }, [])

  return (
    <div ref={raizRef}>
      {/* HERO — tela cheia, logo em destaque sobre o escuro */}
      <section className="grain relative flex min-h-dvh items-center overflow-hidden bg-coal pt-20">
        <img
          src={SITE_IMAGES.hero}
          alt=""
          aria-hidden="true"
          width={1200}
          height={1400}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover opacity-25 grayscale motion-safe:animate-ember-pulse"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-coal/85 via-coal/70 to-background"
          aria-hidden="true"
        />
        {/* brasa ao fundo */}
        <div
          className="absolute -bottom-40 left-1/2 h-96 w-[42rem] max-w-full -translate-x-1/2 rounded-full bg-flame/20 blur-[120px]"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
          <div className="reveal is-visible grid items-center gap-12 lg:grid-cols-[auto_1fr]">
            {/* placa clara para o logo branco sobre preto ler por inteiro */}
            <div className="justify-self-center bg-ash p-6 shadow-[0_0_80px_rgba(255,120,40,0.15)] sm:p-8 lg:justify-self-start">
              <img
                src={logoRaiz}
                alt="Raiz Produtos Alimentícios — tacho de ferro com chamas"
                width={500}
                height={250}
                className="h-40 w-auto sm:h-52 lg:h-60"
                fetchPriority="high"
              />
            </div>

            <div className="max-w-2xl">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.4em] text-flame">
                Produtos alimentícios artesanais
              </p>
              <h1 className="mt-5 font-display text-6xl uppercase leading-[0.9] tracking-tight text-foreground sm:text-7xl lg:text-8xl">
                O sabor
                <br />
                autêntico
                <br />
                <span className="text-flame">da tradição</span>
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-foreground/70">
                Torresmo, cachaça, geleias e delícias da casa. Feitos no fogo, em pequenos lotes, do
                jeito que a tradição manda.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="min-h-14 bg-flame px-8 text-base font-bold uppercase tracking-widest text-background hover:bg-flame/90"
                >
                  <a href={SITE_LINKS.loja} target="_blank" rel="noopener noreferrer">
                    <ShoppingBag className="size-5" aria-hidden="true" />
                    Comprar na loja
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
        </div>

        <p className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 font-mono text-[0.6rem] uppercase tracking-[0.35em] text-foreground/40">
          Role para conhecer
        </p>
      </section>

      {/* MARQUEE — separador de sabores */}
      <div className="overflow-hidden border-y border-border bg-char py-4" aria-hidden="true">
        <div className="flex w-max animate-marquee gap-10 motion-reduce:animate-none">
          {marquee.map((frase, i) => (
            <span
              key={`${frase}-${i}`}
              className="flex items-center gap-10 whitespace-nowrap font-display text-xl uppercase tracking-wide text-foreground/70"
            >
              {frase}
              <Flame className="size-4 text-flame" />
            </span>
          ))}
        </div>
      </div>

      {/* NARRATIVA DA MARCA */}
      <section className="relative py-24 sm:py-32" aria-labelledby="marca-title">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="reveal grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <div>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.4em] text-flame">
                A marca
              </p>
              <h2
                id="marca-title"
                className="mt-5 font-display text-5xl uppercase leading-[0.95] sm:text-6xl"
              >
                Direto do tacho para a sua mesa
              </h2>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-foreground/70">
                A Raiz nasceu em Bragança Paulista com um propósito simples: manter vivas as
                receitas de raiz, feitas à mão e sem pressa. Do torresmo que estala à cachaça que
                aquece, cada produto carrega o cuidado de quem faz por amor e o sabor de quem faz
                bem-feito.
              </p>
              <Link
                to="/sobre"
                className="mt-9 inline-flex min-h-11 items-center gap-3 font-mono text-sm font-semibold uppercase tracking-[0.25em] text-flame underline-offset-8 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Conheça nossa história
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>

            <ul role="list" className="grid gap-px border border-border bg-border">
              {pilaresHome.map((pilar) => (
                <li key={pilar.numero} className="bg-card p-8 sm:p-10">
                  <p className="font-mono text-xs text-flame">{pilar.numero}</p>
                  <h3 className="mt-4 font-display text-3xl uppercase">{pilar.titulo}</h3>
                  <p className="mt-3 leading-relaxed text-foreground/70">{pilar.texto}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PRODUTOS EM DESTAQUE */}
      <section
        className="border-y border-border bg-char py-24 sm:py-32"
        aria-labelledby="destaques-title"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="reveal flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.4em] text-flame">
                Destaques da casa
              </p>
              <h2
                id="destaques-title"
                className="mt-5 font-display text-5xl uppercase leading-[0.95] sm:text-6xl"
              >
                Sabores que
                <br />
                não saem de cena
              </h2>
            </div>
            <Button
              asChild
              variant="outline"
              className="min-h-12 self-start border-foreground/40 bg-transparent px-6 font-bold uppercase tracking-widest hover:border-flame hover:text-flame sm:self-auto"
            >
              <Link to="/produtos">
                Ver catálogo
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="reveal mt-14 grid gap-6 md:grid-cols-12">
            <article className="group relative min-h-[26rem] overflow-hidden border border-border md:col-span-7">
              <img
                src={SITE_IMAGES.torresmo}
                alt="Torresmo artesanal crocante sobre madeira"
                width={960}
                height={720}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover grayscale transition duration-500 motion-safe:group-hover:scale-[1.03]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-coal via-coal/30 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-8 sm:p-10">
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.3em] text-flame">
                  O clássico
                </p>
                <h3 className="mt-3 font-display text-4xl uppercase text-white sm:text-5xl">
                  Torresmo artesanal
                </h3>
                <p className="mt-3 max-w-md text-white/75">
                  500g de crocância em pequenos lotes — R$ 30 na loja online.
                </p>
              </div>
            </article>

            <div className="grid gap-6 md:col-span-5">
              <article className="group relative min-h-60 overflow-hidden border border-border">
                <img
                  src={SITE_IMAGES.cachaca}
                  alt="Garrafa de cachaça artesanal de 275ml"
                  width={960}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover grayscale transition duration-500 motion-safe:group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-coal/55" aria-hidden="true" />
                <div className="absolute inset-0 flex flex-col justify-end p-7">
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.3em] text-flame">
                    275ml
                  </p>
                  <h3 className="mt-2 font-display text-3xl uppercase text-white">
                    Cachaça artesanal
                  </h3>
                </div>
              </article>
              <article className="group relative min-h-60 overflow-hidden border border-border">
                <img
                  src={SITE_IMAGES['kit-presente']}
                  alt="Kit presente Raiz em caixa rústica"
                  width={960}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover grayscale transition duration-500 motion-safe:group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-coal/55" aria-hidden="true" />
                <div className="absolute inset-0 flex flex-col justify-end p-7">
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.3em] text-flame">
                    Para presentear
                  </p>
                  <h3 className="mt-2 font-display text-3xl uppercase text-white">Kits Raiz</h3>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* REGIÃO DE VENDAS */}
      <section className="py-24 sm:py-32" aria-labelledby="regiao-title">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:px-12">
          <div className="reveal relative aspect-[4/5] max-h-[34rem] overflow-hidden border border-border">
            <img
              src={SITE_IMAGES.ingredientes}
              alt="Ingredientes artesanais sobre mesa de madeira"
              width={900}
              height={1100}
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
              Onde estamos
            </p>
            <h2
              id="regiao-title"
              className="mt-5 font-display text-5xl uppercase leading-[0.95] sm:text-6xl"
            >
              Perto de você
            </h2>
            <div className="mt-9 space-y-px border border-border bg-border">
              <div className="flex items-start gap-4 bg-card p-6 sm:p-7">
                <MapPin className="mt-1 size-6 shrink-0 text-flame" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-2xl uppercase">Vendas presenciais</h3>
                  <p className="mt-1 leading-relaxed text-foreground/70">
                    Bragança Paulista e Vargem, no interior de São Paulo.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 bg-card p-6 sm:p-7">
                <ShoppingBag className="mt-1 size-6 shrink-0 text-flame" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-2xl uppercase">Loja online</h3>
                  <p className="mt-1 leading-relaxed text-foreground/70">
                    Vendas para todo o Brasil, com entrega pelo correio.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section
        className="grain relative overflow-hidden border-t border-border bg-coal py-24 sm:py-32"
        aria-labelledby="cta-title"
      >
        <div
          className="absolute -bottom-40 left-1/2 h-96 w-[42rem] max-w-full -translate-x-1/2 rounded-full bg-flame/20 blur-[120px]"
          aria-hidden="true"
        />
        <div className="reveal relative z-10 mx-auto flex max-w-5xl flex-col items-center px-5 text-center sm:px-8">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.4em] text-flame">
            Raiz Produtos Alimentícios
          </p>
          <h2
            id="cta-title"
            className="mt-5 font-display text-5xl uppercase leading-[0.95] sm:text-7xl"
          >
            Leve a tradição
            <br />
            para a sua mesa
          </h2>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="min-h-14 bg-flame px-8 text-base font-bold uppercase tracking-widest text-background hover:bg-flame/90"
            >
              <a href={SITE_LINKS.loja} target="_blank" rel="noopener noreferrer">
                <ShoppingBag className="size-5" aria-hidden="true" />
                Ir para a loja online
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
                Seguir no Instagram
                <span className="sr-only">(abre em nova aba)</span>
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Index
