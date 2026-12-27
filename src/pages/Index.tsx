import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Instagram, Leaf, MapPin, ShoppingBag, Sprout, Star } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { AVISO_18, LOGO_RAIZ, SITE_IMAGES, SITE_LINKS, getProductImage } from '@/lib/site'
import { listarProdutos, type Produto } from '@/services/produtos'
import { useReveal } from '@/hooks/use-reveal'

const PILARES = [
  {
    icone: Sprout,
    titulo: 'Feito à mão',
    texto: 'Receitas de família preparadas em pequenos lotes, do jeito que a roça ensina.',
  },
  {
    icone: Star,
    titulo: 'Sem pressa, sem atalhos',
    texto: 'Cada tacho, garrafa e pote recebe o tempo que o artesanato pede.',
  },
  {
    icone: Leaf,
    titulo: 'Da terra para a mesa',
    texto: 'Ingredientes de verdade, com o sabor que só a tradição guarda.',
  },
]

const DESTAQUES_FALLBACK = [
  {
    id: 'fallback-torresmo',
    nome: 'Torresmo artesanal 500g',
    descricao: 'Crocante por fora, macio por dentro — a receita da casa em pequenos lotes.',
    preco: 30,
    categoria: 'Petiscos',
    foto: 'torresmo',
    slug: 'torresmo-artesanal-500g',
    destaque: true,
    ordem: 1,
  },
  {
    id: 'fallback-kit',
    nome: 'Kit presente Raiz',
    descricao: 'Delícias artesanais em caixa de apresentação rústica, pronta para presentear.',
    preco: 79.9,
    categoria: 'Presentes',
    foto: 'kit-presente',
    slug: 'kit-presente-raiz',
    destaque: true,
    ordem: 3,
  },
  {
    id: 'fallback-geleia',
    nome: 'Geleia artesanal 240g',
    descricao: 'Textura generosa e sabor de fruta para cafés, tábuas e sobremesas.',
    preco: 22,
    categoria: 'Doces',
    foto: 'geleia',
    slug: 'geleia-artesanal-240g',
    destaque: false,
    ordem: 5,
  },
]

const brl = (valor: number) => valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export default function Index() {
  const rootRef = useReveal<HTMLDivElement>()

  useEffect(() => {
    document.title = 'Raiz Produtos Alimentícios | O sabor autêntico da tradição'
  }, [])

  return (
    <div ref={rootRef} className="bg-background">
      {/* ── Hero: claro, respirado, com o logo original em placa de linho ── */}
      <section className="relative overflow-hidden bg-linho">
        <div className="textura-linho absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-36 sm:px-8 md:grid-cols-[1.1fr_0.9fr] md:pb-28 md:pt-44 lg:px-12">
          <div className="relative">
            <span className="carimbo inline-flex text-xs text-oliva">
              <Leaf className="size-4" aria-hidden="true" />
              Artesanal de verdade
            </span>

            <h1 className="mt-8 font-display text-5xl font-semibold leading-[1.05] text-foreground sm:text-6xl lg:text-7xl">
              O sabor autêntico
              <br />
              <span className="italic text-terracota">da tradição</span>
            </h1>

            <p className="mt-7 max-w-md text-lg leading-relaxed text-muted-foreground">
              Torresmo, cachaça e delícias da casa, feitas à mão em Bragança Paulista e Vargem/SP —
              e enviadas para todo o Brasil.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="min-h-14 rounded-full bg-terracota px-8 font-carimbo text-xs text-creme shadow-artesanato hover:bg-terracota/90"
              >
                <a href={SITE_LINKS.loja} target="_blank" rel="noopener noreferrer">
                  <ShoppingBag className="size-5" aria-hidden="true" />
                  Conhecer a loja
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                  <span className="sr-only">(abre em nova aba)</span>
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="borda-viva min-h-14 rounded-full bg-transparent px-8 font-carimbo text-xs text-foreground hover:bg-foreground/5"
              >
                <a
                  href={SITE_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram @raizprodutosalimenticios (abre em nova aba)"
                >
                  <Instagram className="size-5" aria-hidden="true" />
                  Seguir o Instagram
                </a>
              </Button>
            </div>

            <p className="mt-8 flex items-center gap-2 font-carimbo text-[0.65rem] text-foreground/60">
              <MapPin className="size-4 text-oliva" aria-hidden="true" />
              Bragança Paulista e Vargem/SP · enviamos para todo o Brasil
            </p>
          </div>

          <div className="relative">
            {/* Placa de linho com o logo original do cliente (fundo branco, funde com a placa) */}
            <div className="fita-kraft mx-auto w-fit rounded-2xl border-[1.5px] border-foreground/60 bg-white px-10 py-12 shadow-elevation sm:px-14">
              <img
                src={LOGO_RAIZ}
                alt="Logo da Raiz: tacho de ferro sobre chamas com a palavra RAIZ"
                width={500}
                height={250}
                className="h-auto w-64 mix-blend-multiply sm:w-80"
                fetchPriority="high"
              />
              <p className="mt-4 text-center font-carimbo text-[0.65rem] text-foreground/60">
                Produtos Alimentícios
              </p>
            </div>
            <span
              className="carimbo absolute -right-2 top-6 hidden rotate-6 border-oliva text-oliva sm:inline-flex"
              aria-hidden="true"
            >
              Da roça
            </span>
            <span
              className="carimbo absolute -left-3 bottom-10 hidden -rotate-3 border-terracota text-terracota sm:inline-flex"
              aria-hidden="true"
            >
              Desde o tacho
            </span>
          </div>
        </div>
        <div className="onda relative z-10" aria-hidden="true" />
      </section>

      {/* ── Pilares artesanais ── */}
      <section aria-labelledby="titulo-pilares" className="relative bg-background py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-2xl text-center reveal">
            <h2
              id="titulo-pilares"
              className="font-display text-3xl font-semibold text-foreground sm:text-4xl"
            >
              O que faz um sabor ter <span className="italic text-terracota">raiz</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Três cuidados que atravessam tudo o que sai da nossa cozinha.
            </p>
          </div>

          <ul className="mt-14 grid gap-8 md:grid-cols-3">
            {PILARES.map((pilar) => (
              <li
                key={pilar.titulo}
                className="reveal borda-viva rounded-2xl bg-card p-8 text-center"
              >
                <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-oliva/10 text-oliva">
                  <pilar.icone className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-semibold text-foreground">
                  {pilar.titulo}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{pilar.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Destaques da loja (dados do PocketBase, com reserva local) ── */}
      <section aria-labelledby="titulo-destaques" className="bg-kraft py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-6 reveal">
            <div>
              <p className="font-carimbo text-[0.65rem] text-terracota">Direto da cozinha</p>
              <h2
                id="titulo-destaques"
                className="mt-3 font-display text-3xl font-semibold text-foreground sm:text-4xl"
              >
                Preferidos da casa
              </h2>
            </div>
            <Button
              asChild
              variant="link"
              className="h-auto p-0 font-carimbo text-xs text-terracota hover:text-terracota/80"
            >
              <Link to="/produtos">
                Ver todos os produtos
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <ListaDestaques />
        </div>
      </section>

      {/* ── Narrativa: tacho, fogo e região ── */}
      <section className="relative overflow-hidden bg-linho py-20 md:py-28">
        <div className="textura-linho absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:px-12">
          <div className="relative reveal">
            <img
              src={SITE_IMAGES.bancada}
              alt="Mãos trabalhando de forma artesanal sobre bancada de madeira"
              width={900}
              height={1100}
              loading="lazy"
              decoding="async"
              className="borda-viva aspect-[4/5] w-full rounded-2xl object-cover"
            />
            <div className="fita-kraft absolute -bottom-5 left-8 rounded-lg bg-white px-5 py-3 shadow-elevation">
              <p className="font-carimbo text-[0.65rem] text-foreground/70">
                Lotes pequenos, sempre
              </p>
            </div>
          </div>

          <div className="reveal">
            <p className="font-carimbo text-[0.65rem] text-oliva">Nossa cozinha</p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
              Do tacho de ferro direto para a sua mesa
            </h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Na Raiz, nada corre contra o relógio. O torresmo frita em tacho de ferro como manda a
              receita da família, a cachaça descansa em barris e as geleias engarrafam o sabor da
              fruta da estação. É assim desde o primeiro lote — do jeito artesanal, em Bragança
              Paulista e Vargem, no interior de São Paulo.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Hoje, quem está longe também prova: a loja online entrega em todo o Brasil.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button
                asChild
                className="min-h-12 rounded-full bg-terracota px-7 font-carimbo text-xs text-creme hover:bg-terracota/90"
              >
                <a href={SITE_LINKS.loja} target="_blank" rel="noopener noreferrer">
                  <ShoppingBag className="size-5" aria-hidden="true" />
                  Ir à loja
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                  <span className="sr-only">(abre em nova aba)</span>
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="borda-viva min-h-12 rounded-full bg-transparent px-7 font-carimbo text-xs hover:bg-foreground/5"
              >
                <Link to="/sobre">Conhecer a história</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA final em kraft ── */}
      <section className="bg-terracota py-20 text-creme md:py-24">
        <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
          <span className="carimbo inline-flex border-creme text-creme">
            <Instagram className="size-4" aria-hidden="true" />
            @raizprodutosalimenticios
          </span>
          <h2 className="mt-8 font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Traga a tradição para a sua mesa
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-creme/85">
            Visite a loja online, siga o Instagram e acompanhe cada lote que sai do tacho.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="min-h-14 rounded-full bg-creme px-8 font-carimbo text-xs text-terracota hover:bg-creme/90"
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
              className="min-h-14 rounded-full border-[1.5px] border-creme bg-transparent px-8 font-carimbo text-xs text-creme hover:bg-creme/10"
            >
              <a
                href={SITE_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @raizprodutosalimenticios (abre em nova aba)"
              >
                <Instagram className="size-5" aria-hidden="true" />
                Seguir no Instagram
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

/** Carrossel/grade de destaques: busca no PocketBase com reserva local em caso de erro. */
function ListaDestaques() {
  const [produtos, setProdutos] = useState<Produto[] | null>(null)

  useEffect(() => {
    let ativo = true
    listarProdutos()
      .then((todos) => {
        if (!ativo) return
        const destacados = todos.filter((p) => p.destaque)
        setProdutos(destacados.length > 0 ? destacados : todos.slice(0, 3))
      })
      .catch(() => {
        if (ativo) setProdutos(DESTAQUES_FALLBACK)
      })
    return () => {
      ativo = false
    }
  }, [])

  if (produtos === null) {
    return (
      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="borda-viva rounded-2xl bg-card p-4">
            <div className="aspect-[4/3] w-full animate-pulse rounded-xl bg-kraft" />
            <div className="mt-5 h-5 w-2/3 animate-pulse rounded bg-kraft" />
            <div className="mt-3 h-4 w-full animate-pulse rounded bg-kraft" />
          </div>
        ))}
      </div>
    )
  }

  return (
    <ul className="mt-12 grid gap-8 md:grid-cols-3">
      {produtos.slice(0, 3).map((produto) => (
        <li key={produto.id} className="reveal">
          <article className="fita-kraft borda-viva group flex h-full flex-col rounded-2xl bg-card pt-4">
            <img
              src={getProductImage(produto)}
              alt={produto.nome}
              width={1000}
              height={750}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full rounded-xl object-cover"
            />
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center justify-between gap-3">
                <Badge variant="outline" className="font-carimbo text-[0.6rem] text-foreground/60">
                  {produto.categoria}
                </Badge>
                {produto.slug === 'cachaca-artesanal-275ml' && (
                  <span className="font-carimbo text-[0.6rem] text-terracota">+18</span>
                )}
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-foreground">
                {produto.nome}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {produto.descricao}
              </p>
              <p className="mt-5 font-display text-2xl font-semibold text-terracota">
                {brl(produto.preco)}
              </p>
            </div>
          </article>
        </li>
      ))}
    </ul>
  )
}
