import { useEffect } from 'react'
import {
  ArrowUpRight,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShoppingBag,
  Sprout,
  Star,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { CONTATOS, LOGO_RAIZ, SITE_IMAGES, SITE_LINKS } from '@/lib/site'

import { useReveal } from '@/hooks/use-reveal'

const VALORES = [
  {
    icone: Sprout,
    titulo: 'Artesanal de verdade',
    texto:
      'Nada de produção em série: cada lote passa pelas nossas mãos, do preparo ao engarrafamento.',
  },
  {
    icone: Star,
    titulo: 'Receita de família',
    texto:
      'O ponto do torresmo, o tempo da cachaça e a doçura da geleia vêm de receitas guardadas há gerações.',
  },
  {
    icone: MapPin,
    titulo: 'Raiz no interior',
    texto: 'Somos de Vargem/SP — e levamos esse sabor para todo o Brasil pela loja online.',
  },
]

export default function Sobre() {
  const rootRef = useReveal<HTMLDivElement>()

  useEffect(() => {
    document.title = 'Sobre | Raiz Produtos Alimentícios'
  }, [])

  return (
    <div ref={rootRef}>
      {/* Cabeçalho com o logo em placa preta */}
      <section className="relative overflow-hidden bg-linho pb-16 pt-36 md:pb-20 md:pt-44">
        <div className="textura-linho absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-12">
          <div>
            <span className="carimbo inline-flex text-xs text-oliva">Nossa história</span>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl lg:text-6xl">
              Uma cozinha de tacho,
              <br />
              <span className="italic text-terracota">com raiz no interior</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              A Raiz nasceu na cozinha de casa, em Vargem/SP. Do torresmo frito no tacho às geleias
              engarrafadas à mão, tudo o que produzimos carrega o mesmo cuidado: fazer devagar,
              fazer bem, fazer com alma.
            </p>
          </div>
          <div className="fita-kraft mx-auto w-fit rounded-2xl border-[1.5px] border-foreground/60 bg-linho px-6 py-8 shadow-elevation">
            <img
              src={LOGO_RAIZ}
              alt="Logo da Raiz: tacho sobre chamas com a palavra RAIZ"
              width={1206}
              height={1309}
              className="block h-auto w-56 select-none mix-blend-multiply sm:w-72"
              loading="eager"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* Narrativa com imagem */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-2 lg:px-12">
        <div className="reveal">
          <p className="font-carimbo text-[0.65rem] text-terracota">Como tudo começou</p>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
            O tacho que virou marca
          </h2>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            O tacho passava gerações na família, sempre no fogo, sempre cheio. Foi nele que o
            primeiro torresmo da Raiz foi feito — e é ele que estampa o nosso logo até hoje. O que
            começou como receita de domingo entre vizinhos virou uma cozinha de produção artesanal,
            com os mesmos gestos e o mesmo capricho.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Hoje o catálogo cresceu: cachaça artesanal, kit presente, farinha de mandioca, geleias e
            molhos — todos preparados em pequenos lotes, com a calma que o artesanato pede.
          </p>
        </div>
        <div className="relative reveal">
          <img
            src={SITE_IMAGES.hero}
            alt="Tacho vazio de duas alças, visto de cima, sobre fundo claro"
            width={1200}
            height={900}
            loading="lazy"
            decoding="async"
            className="borda-viva mix-blend-multiply aspect-[5/6] w-full rounded-2xl object-cover"
          />
          <div className="fita-kraft absolute -bottom-5 right-8 rounded-lg bg-white px-5 py-3 shadow-elevation">
            <p className="font-carimbo text-[0.65rem] text-foreground/70">Desde o primeiro lote</p>
          </div>
        </div>
      </section>

      {/* Valores artesanais */}
      <section aria-labelledby="titulo-valores" className="bg-kraft py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-2xl text-center reveal">
            <p className="font-carimbo text-[0.65rem] text-terracota">O que não muda</p>
            <h2
              id="titulo-valores"
              className="mt-3 font-display text-3xl font-semibold text-foreground sm:text-4xl"
            >
              Nossos valores
            </h2>
          </div>
          <ul className="mt-14 grid gap-8 md:grid-cols-3">
            {VALORES.map((valor) => (
              <li
                key={valor.titulo}
                className="reveal borda-viva rounded-2xl bg-card p-8 text-center"
              >
                <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-oliva/10 text-oliva">
                  <valor.icone className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-semibold text-foreground">
                  {valor.titulo}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{valor.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Região de vendas */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24 lg:px-12">
        <div className="borda-viva relative overflow-hidden rounded-2xl bg-linho">
          <div className="textura-linho absolute inset-0" aria-hidden="true" />
          <div className="relative grid gap-10 p-10 md:grid-cols-[1fr_auto] md:items-center md:p-14">
            <div>
              <p className="font-carimbo text-[0.65rem] text-oliva">Onde encontrar</p>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
                Do interior de São Paulo para o Brasil
              </h2>
              <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
                Produzimos em Vargem/SP. Quem está perto encontra nossos produtos na região; quem
                está longe compra pela loja online e recebe em casa, em qualquer estado do país.
              </p>
              <p className="mt-6 flex items-center gap-2 font-carimbo text-[0.65rem] text-foreground/70">
                <ShoppingBag className="size-4 text-terracota" aria-hidden="true" />
                Vendas online para todo o Brasil.
              </p>
              <address className="mt-8 grid gap-4 text-sm not-italic text-foreground/80 sm:grid-cols-2">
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
                <p className="flex items-start gap-2 sm:col-span-2">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-oliva" aria-hidden="true" />
                  {CONTATOS.endereco}
                </p>
              </address>
            </div>
            <span
              className="carimbo hidden border-oliva text-oliva md:inline-flex"
              aria-hidden="true"
            >
              Envio Nacional
            </span>
          </div>
        </div>
      </section>

      {/* Contato */}
      <section aria-labelledby="titulo-contato" className="bg-terracota py-16 text-creme md:py-20">
        <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
          <h2 id="titulo-contato" className="font-display text-3xl font-semibold sm:text-4xl">
            Vamos conversar?
          </h2>
          <p className="mt-4 text-creme/85">
            Encomendas, revenda ou só um alô: chame no WhatsApp, escreva um e-mail ou acompanhe o
            dia a dia da cozinha no Instagram.
          </p>
          <p className="mt-6 flex flex-col items-center gap-3 text-sm text-creme/90">
            <a
              href={CONTATOS.whatsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border-[1.5px] border-creme/70 px-6 font-carimbo text-xs hover:bg-creme/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-creme focus-visible:ring-offset-2 focus-visible:ring-offset-terracota"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              WhatsApp {CONTATOS.whatsExibicao}
              <span className="sr-only">(abre em nova aba)</span>
            </a>
            <span>
              {CONTATOS.telefoneExibicao} ·{' '}
              <a
                href={`mailto:${CONTATOS.email}`}
                className="underline underline-offset-4 hover:text-creme"
              >
                {CONTATOS.email}
              </a>
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="size-4" aria-hidden="true" />
              {CONTATOS.endereco}
            </span>
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="min-h-14 rounded-full bg-creme px-8 font-carimbo text-xs text-terracota hover:bg-creme/90"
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
              className="min-h-14 rounded-full border-[1.5px] border-creme bg-transparent px-8 font-carimbo text-xs text-creme hover:bg-creme/10"
            >
              <a
                href={SITE_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @raizprodutosalimenticios (abre em nova aba)"
              >
                <Instagram className="size-5" aria-hidden="true" />
                Instagram
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
