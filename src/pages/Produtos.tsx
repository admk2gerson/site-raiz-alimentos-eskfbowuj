import { useEffect, useMemo, useState } from 'react'
import { ArrowUpRight, Beer, ShoppingBag, TriangleAlert } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { AVISO_18, SITE_LINKS, getProductImage } from '@/lib/site'
import { listarProdutos, type Produto } from '@/services/produtos'
import { listarCategorias, type Categoria } from '@/services/categorias'
import { useReveal } from '@/hooks/use-reveal'

const brl = (valor: number) => valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

const ehAlcoolico = (produto: Produto) => produto.slug === 'cachaca-artesanal-275ml'

export default function Produtos() {
  const rootRef = useReveal<HTMLDivElement>()
  const [produtos, setProdutos] = useState<Produto[] | null>(null)
  const [erro, setErro] = useState(false)
  const [categoriasBanco, setCategoriasBanco] = useState<Categoria[]>([])

  useEffect(() => {
    document.title = 'Produtos | Raiz Produtos Alimentícios'
  }, [])

  useEffect(() => {
    let ativo = true
    listarProdutos()
      .then((lista) => {
        if (ativo) setProdutos(lista)
      })
      .catch(() => {
        if (ativo) setErro(true)
      })
    return () => {
      ativo = false
    }
  }, [])

  useEffect(() => {
    let ativo = true
    listarCategorias()
      .then((lista) => {
        if (ativo) setCategoriasBanco(lista)
      })
      .catch(() => {
        if (ativo) setCategoriasBanco([])
      })
    return () => {
      ativo = false
    }
  }, [])

  // Filtros: categorias do banco (na ordem cadastrada) que têm produtos; textos antigos ao final.
  const filtros = useMemo(() => {
    const presentes = new Set((produtos ?? []).map((p) => p.categoriaNome))
    const doBanco = categoriasBanco.map((c) => c.nome).filter((nome) => presentes.has(nome))
    const extras = [...presentes].filter((nome) => !doBanco.includes(nome))
    return ['Todos', ...doBanco, ...extras]
  }, [produtos, categoriasBanco])
  const [categoria, setCategoria] = useState('Todos')

  const visiveis = useMemo(() => {
    if (!produtos) return []
    return categoria === 'Todos' ? produtos : produtos.filter((p) => p.categoriaNome === categoria)
  }, [produtos, categoria])

  return (
    <div ref={rootRef}>
      {/* Cabeçalho claro e respirado */}
      <section className="relative overflow-hidden bg-linho pb-16 pt-36 md:pb-20 md:pt-44">
        <div className="textura-linho absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <span className="carimbo inline-flex text-xs text-oliva">Feitos à mão</span>
          <h1 className="mt-6 font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl lg:text-6xl">
            Do tacho e da roça,
            <br />
            <span className="italic text-terracota">para a sua casa</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Cada item é preparado em pequenos lotes, com receita de família e ingredientes de
            verdade. Escolha o seu e finalize na loja online.
          </p>
          <div className="onda mt-10 max-w-xs" aria-hidden="true" />
        </div>
      </section>

      {/* Catálogo */}
      <section
        aria-label="Catálogo de produtos"
        className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20 lg:px-12"
      >
        {/* Filtro por categoria (estilo etiquetas de feira) */}
        <div
          className="flex flex-wrap items-center gap-3"
          role="group"
          aria-label="Filtrar por categoria"
        >
          {filtros.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoria(cat)}
              aria-pressed={categoria === cat}
              className={`min-h-10 rounded-full border-[1.5px] px-5 font-carimbo text-[0.65rem] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                categoria === cat
                  ? 'border-terracota bg-terracota text-creme'
                  : 'border-foreground/40 bg-transparent text-foreground/70 hover:border-terracota hover:text-terracota'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {produtos === null && !erro && (
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="borda-viva rounded-2xl bg-card p-4">
                <Skeleton className="aspect-[4/3] w-full rounded-xl" />
                <Skeleton className="mt-5 h-5 w-2/3" />
                <Skeleton className="mt-3 h-4 w-full" />
              </div>
            ))}
          </div>
        )}

        {erro && (
          <p className="mt-12 rounded-2xl bg-card p-6 text-muted-foreground" role="alert">
            Não foi possível carregar o catálogo agora. Recarregue a página em alguns instantes.
          </p>
        )}

        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {visiveis.map((produto) => (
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
                    <Badge
                      variant="outline"
                      className="font-carimbo text-[0.6rem] text-foreground/60"
                    >
                      {produto.categoriaNome}
                    </Badge>
                    {ehAlcoolico(produto) && (
                      <span className="font-carimbo text-[0.6rem] text-terracota" title={AVISO_18}>
                        +18
                      </span>
                    )}
                  </div>
                  <h2 className="mt-4 font-display text-xl font-semibold text-foreground">
                    {produto.nome}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {produto.descricao}
                  </p>

                  {ehAlcoolico(produto) && (
                    <p className="mt-4 flex items-start gap-2 rounded-lg bg-kraft px-3 py-2 text-[0.7rem] leading-snug text-foreground/70">
                      <TriangleAlert
                        className="mt-0.5 size-3.5 shrink-0 text-terracota"
                        aria-hidden="true"
                      />
                      {AVISO_18}
                    </p>
                  )}

                  <div className="mt-6 flex items-center justify-between gap-4">
                    <p className="font-display text-2xl font-semibold text-terracota">
                      {brl(produto.preco)}
                    </p>
                    <Button
                      asChild
                      size="sm"
                      className="rounded-full bg-terracota font-carimbo text-[0.65rem] text-creme hover:bg-terracota/90"
                    >
                      <a
                        href={SITE_LINKS.loja}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Comprar ${produto.nome} na loja (abre em nova aba)`}
                      >
                        <ShoppingBag className="size-4" aria-hidden="true" />
                        Comprar
                      </a>
                    </Button>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>

        {/* Aviso geral de bebida alcoólica */}
        <p className="mt-12 flex items-center justify-center gap-3 text-center font-carimbo text-[0.65rem] text-foreground/60">
          <Beer className="size-4 text-oliva" aria-hidden="true" />
          Bebida alcoólica: {AVISO_18.toLowerCase()}
        </p>
      </section>

      {/* CTA loja */}
      <section className="bg-kraft py-16 md:py-20">
        <div className="mx-auto flex max-w-3xl flex-col items-center px-5 text-center sm:px-8">
          <h2 className="font-display text-3xl font-semibold text-foreground sm:text-4xl">
            Pronto para provar?
          </h2>
          <p className="mt-4 max-w-md text-muted-foreground">
            Todo o catálogo está disponível na nossa loja online, com entrega para todo o Brasil.
          </p>
          <Button
            asChild
            size="lg"
            className="mt-8 min-h-14 rounded-full bg-terracota px-8 font-carimbo text-xs text-creme hover:bg-terracota/90"
          >
            <a href={SITE_LINKS.loja} target="_blank" rel="noopener noreferrer">
              <ShoppingBag className="size-5" aria-hidden="true" />
              Ir à loja online
              <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only">(abre em nova aba)</span>
            </a>
          </Button>
        </div>
      </section>
    </div>
  )
}
