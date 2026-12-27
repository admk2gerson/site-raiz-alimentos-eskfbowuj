import { useEffect, useState } from 'react'
import { ArrowUpRight, PackageOpen, RefreshCw, ShoppingBag } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { getProductImage, SITE_LINKS } from '@/lib/site'
import { listarProdutos, type Produto } from '@/services/produtos'

const formatarPreco = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

function CatalogoSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
      {Array.from({ length: 6 }, (_, index) => (
        <div key={index} className="overflow-hidden border border-border bg-card">
          <Skeleton className="aspect-[4/3] w-full rounded-none" />
          <div className="space-y-4 p-6">
            <Skeleton className="h-5 w-24 rounded-none" />
            <Skeleton className="h-8 w-4/5 rounded-none" />
            <Skeleton className="h-16 w-full rounded-none" />
            <Skeleton className="h-7 w-28 rounded-none" />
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
    <>
      <section className="paper-grain border-b border-border bg-primary py-16 text-primary-foreground sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary-foreground/65">
            Catálogo Raiz
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl font-semibold leading-[0.95] sm:text-6xl lg:text-7xl">
            Sabores feitos para ficar na memória.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/75">
            Conheça nossa seleção de petiscos, bebidas e delícias artesanais. Para comprar, escolha
            seus favoritos e visite a loja online.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20" aria-labelledby="catalogo-title">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mb-9 flex flex-col gap-4 border-b border-border pb-7 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground">
                Produção artesanal
              </p>
              <h2 id="catalogo-title" className="mt-2 font-display text-4xl font-semibold">
                Nosso catálogo
              </h2>
            </div>
            {!carregando && !erro && (
              <p className="text-sm text-muted-foreground">
                {produtos.length} produtos disponíveis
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
              <h2 className="mt-5 font-display text-3xl font-semibold">O catálogo não carregou</h2>
              <p className="mt-3 max-w-md text-muted-foreground">
                Não foi possível buscar os produtos agora. Verifique sua conexão e tente novamente.
              </p>
              <Button
                type="button"
                variant="outline"
                className="mt-6 min-h-11 rounded-none"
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
              <h2 className="mt-5 font-display text-3xl font-semibold">Novidades em preparo</h2>
              <p className="mt-3 text-muted-foreground">Nosso catálogo será atualizado em breve.</p>
            </div>
          )}

          {!carregando && !erro && produtos.length > 0 && (
            <ul role="list" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {produtos.map((produto) => (
                <li key={produto.id}>
                  <article className="group flex h-full flex-col overflow-hidden border border-border bg-card transition-transform duration-200 motion-safe:hover:-translate-y-1">
                    <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                      <img
                        src={getProductImage(produto.foto)}
                        alt={`${produto.nome} em apresentação rústica`}
                        width={960}
                        height={720}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover grayscale transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
                      />
                      {produto.destaque && (
                        <Badge className="absolute left-4 top-4 rounded-none bg-primary px-3 py-1 text-primary-foreground hover:bg-primary">
                          Destaque da casa
                        </Badge>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
                        {produto.categoria}
                      </p>
                      <h3 className="mt-2 font-display text-3xl font-semibold leading-tight">
                        {produto.nome}
                      </h3>
                      <p className="mt-4 flex-1 leading-relaxed text-muted-foreground">
                        {produto.descricao}
                      </p>
                      <p className="mt-6 border-t border-border pt-5 font-display text-3xl font-semibold">
                        {formatarPreco.format(produto.preco)}
                      </p>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section
        className="border-y border-border bg-secondary py-14"
        aria-labelledby="comprar-title"
      >
        <div className="mx-auto flex max-w-5xl flex-col items-start gap-7 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 id="comprar-title" className="font-display text-3xl font-semibold sm:text-4xl">
              Gostou de algum sabor?
            </h2>
            <p className="mt-2 text-muted-foreground">
              Compre pela loja online. Enviamos para todo o Brasil.
            </p>
          </div>
          <Button
            asChild
            size="lg"
            className="min-h-12 shrink-0 rounded-none px-7 font-bold uppercase tracking-wide"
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

      <p className="mx-auto max-w-7xl px-5 py-6 text-sm leading-relaxed text-muted-foreground sm:px-8 lg:px-12">
        Valores sujeitos a alteração na loja online. A venda e o consumo de bebidas alcoólicas são
        permitidos somente para maiores de 18 anos.
      </p>
    </>
  )
}

export default Produtos
