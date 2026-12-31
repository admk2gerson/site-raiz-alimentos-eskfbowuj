import { zodResolver } from '@hookform/resolvers/zod'
import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Loader2, LogOut, PackagePlus } from 'lucide-react'
import { useForm } from 'react-hook-form'

import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { SITE_IMAGES } from '@/lib/site'
import {
  CATEGORIAS_PRODUTO,
  FOTOS_PRODUTO,
  FOTOS_PRODUTO_LABEL,
  formSchemaProduto,
  precoParaNumero,
  type FormProduto,
} from '@/lib/produto-form'
import { cadastrarProduto } from '@/services/cadastrar-produto'
import { useReveal } from '@/hooks/use-reveal'
import { useSessao } from '@/hooks/use-sessao'
import { sair } from '@/services/auth'
import { GerenciarCategorias } from '@/components/cadastro/GerenciarCategorias'
import { VincularCategorias } from '@/components/cadastro/VincularCategorias'
import { TelaLogin } from '@/components/cadastro/TelaLogin'
import { TrocarSenha } from '@/components/cadastro/TrocarSenha'
import { listarCategorias, type Categoria } from '@/services/categorias'

export default function Cadastrar() {
  const { admin, atualizarConta } = useSessao()

  // Sem sessão de administrador, o que aparece é a tela de login — a área de
  // gerenciamento (produtos, categorias e vínculos) nem é montada.
  if (!admin) {
    return <TelaLogin aoEntrar={atualizarConta} />
  }

  return <PainelCadastro aoSair={() => atualizarConta(null)} />
}

/** Área de gerenciamento de produtos e categorias (só montada com sessão ativa). */
function PainelCadastro({ aoSair }: { aoSair: () => void }) {
  const rootRef = useReveal<HTMLDivElement>()
  const [cadastrado, setCadastrado] = useState<string | null>(null)
  const [erroServidor, setErroServidor] = useState<string | null>(null)
  const [categorias, setCategorias] = useState<Categoria[]>([])

  /** Recarrega as categorias do banco (na carga e após criar, editar ou excluir). */
  const carregarCategorias = useCallback(() => {
    listarCategorias()
      .then(setCategorias)
      .catch(() => setCategorias([]))
  }, [])

  useEffect(() => {
    carregarCategorias()
  }, [carregarCategorias])

  /** O select guarda o id de uma categoria do banco; sem banco, o nome da lista antiga. */
  const categoriaDoBanco = (valor: string) => categorias.some((c) => c.id === valor)

  const form = useForm<FormProduto>({
    resolver: zodResolver(formSchemaProduto),
    mode: 'onTouched',
    defaultValues: { nome: '', descricao: '', preco: '', categoria: '', foto: undefined },
  })

  useEffect(() => {
    document.title = 'Cadastrar produto | Raiz Produtos Alimentícios'
  }, [])

  const { isSubmitting } = form.formState

  async function onSubmit(values: FormProduto) {
    setErroServidor(null)
    try {
      const produto = await cadastrarProduto({
        nome: values.nome,
        descricao: values.descricao,
        preco: precoParaNumero(values.preco),
        categoriaId: categoriaDoBanco(values.categoria) ? values.categoria : '',
        categoria: categoriaDoBanco(values.categoria) ? '' : values.categoria,
        foto: values.foto,
      })
      setCadastrado(produto.nome)
      form.reset()
    } catch {
      setErroServidor(
        'Não foi possível salvar agora. Confira os campos e tente de novo em alguns instantes.',
      )
    }
  }

  async function encerrarSessao() {
    await sair()
    aoSair()
  }

  return (
    <div ref={rootRef} className="bg-background">
      {/* Cabeçalho */}
      <section className="relative overflow-hidden bg-linho pb-14 pt-36 md:pb-16 md:pt-44">
        <div className="textura-linho absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-3xl px-5 sm:px-8 lg:px-12">
          <span className="carimbo inline-flex text-xs text-oliva">Área interna</span>
          <h1 className="mt-6 font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
            Cadastrar <span className="italic text-terracota">produto</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Adicione um novo item ao catálogo. Ele aparece na página de produtos assim que for
            salvo.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <TrocarSenha aoTrocar={carregarCategorias} />
            <Button
              type="button"
              onClick={encerrarSessao}
              variant="outline"
              size="sm"
              className="rounded-full border-[1.5px] border-foreground/50 font-carimbo text-xs"
            >
              <LogOut className="size-4" aria-hidden="true" />
              Sair
            </Button>
          </div>
        </div>
      </section>

      {/* Formulário */}
      <section
        aria-label="Formulário de cadastro de produto"
        className="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20 lg:px-12"
      >
        {cadastrado && (
          <div
            role="status"
            className="borda-viva mb-10 flex items-start gap-3 rounded-2xl bg-card p-5"
          >
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-oliva" aria-hidden="true" />
            <div className="text-sm">
              <p className="font-display text-lg font-semibold text-foreground">
                “{cadastrado}” cadastrado!
              </p>
              <p className="mt-1 text-muted-foreground">
                Ele já está no catálogo —{' '}
                <Link
                  to="/produtos"
                  className="font-medium text-terracota underline-offset-4 hover:underline"
                >
                  ver na página de produtos
                </Link>
                .
              </p>
            </div>
          </div>
        )}

        {erroServidor && (
          <p role="alert" className="mb-10 rounded-2xl bg-card p-5 text-sm text-muted-foreground">
            {erroServidor}
          </p>
        )}

        <Form {...form}>
          <form
            noValidate
            onSubmit={(e) => (isSubmitting ? e.preventDefault() : form.handleSubmit(onSubmit)(e))}
            className="space-y-6"
          >
            <p className="font-carimbo text-[0.65rem] text-foreground/60">
              Campos com <span aria-hidden="true">*</span> são obrigatórios
            </p>

            <FormField
              control={form.control}
              name="nome"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Nome do produto <span aria-hidden="true">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      autoComplete="off"
                      placeholder="Ex.: Torresmo na banha 500g"
                      required
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="descricao"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Descrição <span aria-hidden="true">*</span>
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      required
                      placeholder="Como o produto é feito, o que acompanha, tamanho da embalagem…"
                      className="min-h-28 [field-sizing:content] max-h-60"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid gap-6 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="preco"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Preço (R$) <span aria-hidden="true">*</span>
                    </FormLabel>
                    <FormDescription>Use vírgula nos centavos, ex.: 24,90</FormDescription>
                    <FormControl>
                      <Input
                        inputMode="decimal"
                        autoComplete="off"
                        placeholder="0,00"
                        className="max-w-[12ch]"
                        required
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="categoria"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Categoria <span aria-hidden="true">*</span>
                    </FormLabel>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger ref={field.ref} className="w-full" aria-required="true">
                          <SelectValue placeholder="Escolher…" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {categorias.length > 0
                          ? categorias.map((cat) => (
                              <SelectItem key={cat.id} value={cat.id}>
                                {cat.nome}
                              </SelectItem>
                            ))
                          : CATEGORIAS_PRODUTO.map((cat) => (
                              <SelectItem key={cat} value={cat}>
                                {cat}
                              </SelectItem>
                            ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="foto"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Foto <span aria-hidden="true">*</span>
                  </FormLabel>
                  <FormDescription>
                    Escolha a imagem do catálogo mais próxima do produto.
                  </FormDescription>
                  <FormControl>
                    <fieldset className="sr-only">
                      <legend>Foto do produto</legend>
                    </fieldset>
                  </FormControl>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {FOTOS_PRODUTO.map((chave) => {
                      const selecionada = field.value === chave
                      return (
                        <button
                          key={chave}
                          type="button"
                          onClick={() => field.onChange(chave)}
                          aria-pressed={selecionada}
                          className={`focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-xl text-left transition-colors ${
                            selecionada ? 'ring-2 ring-terracota' : ''
                          }`}
                        >
                          <img
                            src={SITE_IMAGES[chave]}
                            alt={FOTOS_PRODUTO_LABEL[chave]}
                            width={1000}
                            height={750}
                            loading="lazy"
                            decoding="async"
                            className={`aspect-[4/3] w-full rounded-xl object-cover transition-opacity ${
                              selecionada ? 'opacity-100' : 'opacity-80 hover:opacity-100'
                            }`}
                          />
                          <span className="mt-2 block font-carimbo text-[0.6rem] text-foreground/70">
                            {FOTOS_PRODUTO_LABEL[chave]}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              aria-disabled={isSubmitting}
              className="min-h-12 w-full rounded-full bg-terracota font-carimbo text-xs text-creme hover:bg-terracota/90 sm:w-auto sm:px-10"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  Salvando…
                </>
              ) : (
                <>
                  <PackagePlus className="size-4" aria-hidden="true" />
                  Cadastrar produto
                </>
              )}
            </Button>
          </form>
        </Form>
      </section>

      {/* Categorias e vínculo dos produtos com elas */}
      <section className="mx-auto max-w-5xl space-y-16 px-5 pb-20 sm:px-8 lg:px-12">
        <div>
          <h2
            id="titulo-categorias"
            className="font-display text-3xl font-semibold text-foreground"
          >
            Categorias
          </h2>
          <p className="mt-3 max-w-xl text-muted-foreground">
            Crie, edite ou exclua as categorias do catálogo. Elas aparecem na página de produtos.
          </p>
          <div className="mt-8">
            <GerenciarCategorias categorias={categorias} onMudou={carregarCategorias} />
          </div>
        </div>

        <div>
          <h2 id="titulo-vincular" className="font-display text-3xl font-semibold text-foreground">
            Categoria dos produtos
          </h2>
          <p className="mt-3 max-w-xl text-muted-foreground">
            Escolha a categoria de cada produto cadastrado.
          </p>
          <div className="mt-8">
            <VincularCategorias categorias={categorias} />
          </div>
        </div>
      </section>
    </div>
  )
}
