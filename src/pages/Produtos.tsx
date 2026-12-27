import { useEffect, useState } from 'react'
import { ArrowUpRight, PackageOpen, RefreshCw, ShoppingBag } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { getProductImage, SITE_LINKS } from '@/lib/site'
import { listarProdutos, type Produto } from '@/services/produtos'
import { useReveal } from '@/hooks/use-reveal'

const formatarPreco = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

function CatalogoSkeleton() {
  return (
    <div
      className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3"
      aria-hidden="true"
    >
      {Array.from({ length: 6 }, (_, index) => (
        <div key={index} className="bg-card">
          <Skeleton className="aspect-[4/3] w-full rounded-none" />
          <div className="space-y-4 p-7">
            <Skeleton className="h-4 w-24 rounded-none" />
            <Skeleton className="h-9 w-4/5 rounded-none" />
            <Skeleton className="h-16 w-full rounded-none" />
            <Skeleton className="h-8 w-28 rounded-none" />
          </div>
        </div>
      ))}
    </div>
  )
}

const Produtos = () => {
  const [produtos, setProdutos] = useState<Produto[]>([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(false)
  const [tentativa, setTentativa] = useState(0)
  const raizRef = useReveal<HTMLDivElement>()

  useEffect(() => {
    document.title = 'Produtos artesanais | Raiz Produtos Alimentícios'
  }, [])

  useEffect(() => {
    let ativo = true
    setCarregando(true)
    setErro(false)

    listarProdutos()
      .then((dados) => {
        if (!ativo) return
        setProdutos(dados)
        setCarregando(false)
      })
      .catch(() => {
        if (!ativo) return
        setErro(true)
        setCarregando(false)
      })

    return () => {
      ativo = false
    }
  }, [tentativa])

  const status = carregando
    ? ''
    : erro
      ? 'Não foi possível carregar o catálogo.'
      : `${produtos.length} produtos encontrados.`

  return (
    <div ref={raizRef}>
      {/* CAPA */}
      <section className="grain relative overflow-hidden border-b border-border bg-coal pb-16 pt-40 sm:pb-20 sm:pt-48">
        <div
          className="absolute -top-24 right-0 h-80 w-[36rem] max-w-full rounded-full bg-flame/15 blur-[120px]"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <p className="reveal is-visible font-mono text-[0.7rem] uppercase tracking-[0.4em] text-flame">
            Catálogo Raiz
          </p>
          <h1 className="reveal is-visible mt-5 max-w-5xl font-display text-6xl uppercase leading-[0.9] sm:text-7xl lg:text-8xl">
            Sabores feitos
            <br />
            para ficar
          </h1>
          <p className="reveal is-visible mt-7 max-w-2xl text-lg leading-relaxed text-foreground/70">
            Petiscos, bebidas e delícias da casa, todos artesanais. Escolha seus favoritos e compre
            pela loja online — enviamos para todo o Brasil.
          </p>
        </div>
      </section>

      {/* CATÁLOGO */}
      <section className="py-20 sm:py-24" aria-labelledby="catalogo-title">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="reveal mb-10 flex flex-col gap-4 border-b border-border pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.4em] text-flame">
                Produção artesanal
              </p>
              <h2 id="catalogo-title" className="mt-4 font-display text-4xl uppercase sm:text-5xl">
                Nosso catálogo
              </h2>
            </div>
            {!carregando && !erro && (
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-foreground/50">
                {produtos.length} produtos
              </p>
            )}
          </div>

          <p role="status" className="sr-only">
            {status}
          </p>

          {carregando && <CatalogoSkeleton />}

          {erro && (
            <div
              role="alert"
              className="flex min-h-80 flex-col items-center justify-center border border-border bg-card px-6 py-12 text-center"
            >
              <PackageOpen
                className="size-10 text-muted-foreground"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <h2 className="mt-5 font-display text-3xl uppercase">O catálogo não carregou</h2>
              <p className="mt-3 max-w-md text-muted-foreground">
                Não foi possível buscar os produtos agora. Verifique sua conexão e tente novamente.
              </p>
              <Button
                type="button"
                variant="outline"
                className="mt-6 min-h-11 border-foreground/40 bg-transparent hover:border-flame hover:text-flame"
                onClick={() => setTentativa((valor) => valor + 1)}
              >
                <RefreshCw className="size-4" aria-hidden="true" />
                Tentar novamente
              </Button>
            </div>
          )}

          {!carregando && !erro && produtos.length === 0 && (
            <div className="flex min-h-80 flex-col items-center justify-center border border-border bg-card px-6 py-12 text-center">
              <PackageOpen
                className="size-10 text-muted-foreground"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <h2 className="mt-5 font-display text-3xl uppercase">Novidades em preparo</h2>
              <p className="mt-3 text-muted-foreground">Nosso catálogo será atualizado em breve.</p>
            </div>
          )}

          {!carregando && !erro && produtos.length > 0 && (
            <ul
              role="list"
              className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3"
            >
              {produtos.map((produto) => (
                <li key={produto.id}>
                  <article className="group flex h-full flex-col bg-card transition-colors duration-300 hover:bg-char">
                    <div className="relative aspect-[4/3] overflow-hidden bg-coal">
                      <img
                        src={getProductImage(produto)}
                        alt={`${produto.nome} em apresentação rústica`}
                        width={960}
                        height={720}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover grayscale transition duration-500 motion-safe:group-hover:scale-[1.03]"
                      />
                      {produto.destaque && (
                        <span className="absolute left-5 top-5 bg-flame px-3 py-1.5 font-mono text-[0.6rem] font-semibold uppercase tracking-[0.25em] text-background">
                          Destaque
                        </span>
                      )}
                      <span className="absolute bottom-5 right-5 bg-background/85 px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.25em] text-foreground backdrop-blur-sm">
                        {produto.categoria}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-7 sm:p-8">
                      <h3 className="font-display text-3xl uppercase leading-tight">
                        {produto.nome}
                      </h3>
                      <p className="mt-4 flex-1 leading-relaxed text-foreground/70">
                        {produto.descricao}
                      </p>
                      <div className="mt-7 flex items-center justify-between border-t border-border pt-6">
                        <p className="font-display text-3xl text-flame">
                          {formatarPreco.format(produto.preco)}
                        </p>
                        <a
                          href={SITE_LINKS.loja}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Comprar ${produto.nome} na loja online (abre em nova aba)`}
                          className="flex size-11 items-center justify-center border border-border text-foreground/70 transition-colors hover:border-flame hover:text-flame focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <ShoppingBag className="size-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* CTA LOJA */}
      <section
        className="grain relative overflow-hidden border-t border-border bg-coal py-20 sm:py-24"
        aria-labelledby="comprar-title"
      >
        <div
          className="absolute -bottom-32 left-1/2 h-72 w-[36rem] max-w-full -translate-x-1/2 rounded-full bg-flame/15 blur-[110px]"
          aria-hidden="true"
        />
        <div className="reveal relative z-10 mx-auto flex max-w-5xl flex-col items-start gap-8 px-5 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
          <div>
            <h2 id="comprar-title" className="font-display text-4xl uppercase sm:text-5xl">
              Gostou de algum sabor?
            </h2>
            <p className="mt-3 text-foreground/70">
              Compre pela loja online. Enviamos para todo o Brasil.
            </p>
          </div>
          <Button
            asChild
            size="lg"
            className="min-h-14 shrink-0 bg-flame px-8 text-base font-bold uppercase tracking-widest text-background hover:bg-flame/90"
          >
            <a href={SITE_LINKS.loja} target="_blank" rel="noopener noreferrer">
              <ShoppingBag className="size-5" aria-hidden="true" />
              Ir para a loja
              <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only">(abre em nova aba)</span>
            </a>
          </Button>
        </div>
      </section>

      <p className="mx-auto max-w-7xl px-5 py-8 font-mono text-[0.7rem] uppercase leading-relaxed tracking-[0.15em] text-foreground/40 sm:px-8 lg:px-12">
        Valores sujeitos a alteração na loja online. A venda e o consumo de bebidas alcoólicas são
        permitidos somente para maiores de 18 anos.
      </p>
    </div>
  )
}

export default Produtos
