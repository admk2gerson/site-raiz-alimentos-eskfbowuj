import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Loader2, Pencil, Save, Trash2, X } from 'lucide-react'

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
import { formSchemaCategoria, type FormCategoria } from '@/lib/categoria-form'
import {
  atualizarCategoria,
  criarCategoria,
  excluirCategoria,
  type Categoria,
} from '@/services/categorias'

interface Props {
  categorias: Categoria[]
  /** Chamado após criar, editar ou excluir, para recarregar a lista. */
  onMudou: () => void
}

const FORM_VAZIO: FormCategoria = { nome: '', ordem: '' }

/** Cadastro de categorias: formulário (nome + ordem) e lista com editar/excluir. */
export function GerenciarCategorias({ categorias, onMudou }: Props) {
  const [editando, setEditando] = useState<Categoria | null>(null)
  const [mensagem, setMensagem] = useState<string | null>(null)
  const [erro, setErro] = useState<string | null>(null)

  const form = useForm<FormCategoria>({
    resolver: zodResolver(formSchemaCategoria),
    mode: 'onTouched',
    defaultValues: FORM_VAZIO,
  })
  const { isSubmitting } = form.formState

  function iniciarEdicao(categoria: Categoria) {
    setEditando(categoria)
    setErro(null)
    setMensagem(null)
    form.reset({ nome: categoria.nome, ordem: String(categoria.ordem) })
  }

  function cancelarEdicao() {
    setEditando(null)
    form.reset(FORM_VAZIO)
  }

  async function onSubmit(values: FormCategoria) {
    setErro(null)
    setMensagem(null)
    const ordemTexto = values.ordem.trim()
    const dados = {
      nome: values.nome,
      ordem: ordemTexto === '' ? null : Number(ordemTexto),
    }
    try {
      if (editando) {
        const salva = await atualizarCategoria(editando.id, dados)
        setMensagem(`Categoria “${salva.nome}” atualizada.`)
      } else {
        const criada = await criarCategoria(dados)
        setMensagem(`Categoria “${criada.nome}” criada.`)
      }
      cancelarEdicao()
      onMudou()
    } catch {
      setErro('Não foi possível salvar a categoria. Tente de novo em alguns instantes.')
    }
  }

  async function onExcluir(categoria: Categoria) {
    if (
      !window.confirm(
        `Excluir a categoria “${categoria.nome}”? Os produtos dela ficam sem categoria.`,
      )
    ) {
      return
    }
    setErro(null)
    setMensagem(null)
    try {
      await excluirCategoria(categoria.id)
      if (editando?.id === categoria.id) cancelarEdicao()
      setMensagem(`Categoria “${categoria.nome}” excluída.`)
      onMudou()
    } catch {
      setErro('Não foi possível excluir a categoria agora. Tente de novo.')
    }
  }

  return (
    <div className="space-y-8">
      {mensagem && (
        <p role="status" className="borda-viva rounded-2xl bg-card p-4 text-sm text-foreground">
          {mensagem}
        </p>
      )}
      {erro && (
        <p role="alert" className="rounded-2xl bg-card p-4 text-sm text-muted-foreground">
          {erro}
        </p>
      )}

      <div className="grid gap-10 md:grid-cols-[1fr_1.2fr]">
        <div className="borda-viva rounded-2xl bg-card p-6">
          <h3 className="font-display text-2xl font-semibold text-foreground">
            {editando ? 'Editar categoria' : 'Nova categoria'}
          </h3>
          <Form {...form}>
            <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="mt-6 space-y-5">
              <FormField
                control={form.control}
                name="nome"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Nome da categoria <span aria-hidden="true">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input autoComplete="off" placeholder="Ex.: Cafés" required {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="ordem"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Ordem na página</FormLabel>
                    <FormDescription>
                      Menor número aparece primeiro. Deixe em branco para o final.
                    </FormDescription>
                    <FormControl>
                      <Input
                        inputMode="numeric"
                        autoComplete="off"
                        placeholder="Ex.: 7"
                        className="max-w-[10ch]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex flex-wrap gap-3">
                <Button
                  type="submit"
                  aria-disabled={isSubmitting}
                  className="min-h-11 rounded-full bg-terracota font-carimbo text-xs text-creme hover:bg-terracota/90"
                >
                  {isSubmitting ? (
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Save className="size-4" aria-hidden="true" />
                  )}
                  {editando ? 'Salvar alterações' : 'Adicionar categoria'}
                </Button>
                {editando && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={cancelarEdicao}
                    className="min-h-11 rounded-full"
                  >
                    <X className="size-4" aria-hidden="true" />
                    Cancelar edição
                  </Button>
                )}
              </div>
            </form>
          </Form>
        </div>

        <div>
          <h3 className="font-display text-2xl font-semibold text-foreground">
            Categorias cadastradas
          </h3>
          {categorias.length === 0 ? (
            <p className="mt-6 text-sm text-muted-foreground">
              Nenhuma categoria cadastrada ainda.
            </p>
          ) : (
            <ul className="mt-6 space-y-3">
              {categorias.map((categoria) => (
                <li
                  key={categoria.id}
                  className="borda-viva flex items-center justify-between gap-3 rounded-xl bg-card px-4 py-3"
                >
                  <span className="text-foreground">
                    <span className="font-medium">{categoria.nome}</span>{' '}
                    <span className="text-xs text-muted-foreground">ordem {categoria.ordem}</span>
                  </span>
                  <span className="flex shrink-0 gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => iniciarEdicao(categoria)}
                      aria-label={`Editar categoria ${categoria.nome}`}
                    >
                      <Pencil className="size-4" aria-hidden="true" />
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => onExcluir(categoria)}
                      aria-label={`Excluir categoria ${categoria.nome}`}
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                    </Button>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
