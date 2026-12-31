import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Eye, EyeOff, KeyRound, Loader2 } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { trocarSenha } from '@/services/auth'

const formSchemaTroca = z
  .object({
    senhaAtual: z.string().min(1, 'Informe a senha atual'),
    nova: z.string().min(8, 'A nova senha deve ter pelo menos 8 caracteres'),
    confirma: z.string().min(1, 'Confirme a nova senha'),
  })
  .refine((v) => v.nova === v.confirma, {
    path: ['confirma'],
    message: 'As duas senhas não são iguais',
  })

type FormTroca = z.infer<typeof formSchemaTroca>

interface Props {
  /** Chamado quando a senha é trocada (a sessão é renovada em seguida). */
  aoTrocar: () => void
}

/** Diálogo para o administrador trocar a própria senha. */
export function TrocarSenha({ aoTrocar }: Props) {
  const [aberto, setAberto] = useState(false)
  const [erroServidor, setErroServidor] = useState<string | null>(null)
  const [visible, setVisible] = useState({ atual: false, nova: false })

  const form = useForm<FormTroca>({
    resolver: zodResolver(formSchemaTroca),
    mode: 'onTouched',
    defaultValues: { senhaAtual: '', nova: '', confirma: '' },
  })
  const { isSubmitting } = form.formState

  function fechar() {
    setAberto(false)
    setErroServidor(null)
    setVisible({ atual: false, nova: false })
    form.reset()
  }

  async function onSubmit(values: FormTroca) {
    setErroServidor(null)
    try {
      await trocarSenha(values.senhaAtual, values.nova)
      fechar()
      aoTrocar()
    } catch {
      setErroServidor('Não foi possível trocar a senha. Confira a senha atual e tente de novo.')
    }
  }

  return (
    <Dialog
      open={aberto}
      onOpenChange={(v) => {
        if (!v) fechar()
        else setAberto(true)
      }}
    >
      <DialogTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="rounded-full border-[1.5px] border-foreground/50 font-carimbo text-xs"
        >
          <KeyRound className="size-4" aria-hidden="true" />
          Trocar senha
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-background sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl text-foreground">Trocar senha</DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Use pelo menos 8 caracteres. Você continua logado após a troca.
          </DialogDescription>
        </DialogHeader>

        {erroServidor && (
          <p
            role="alert"
            className="borda-viva rounded-2xl bg-card p-4 text-sm text-muted-foreground"
          >
            {erroServidor}
          </p>
        )}

        <Form {...form}>
          <form
            noValidate
            onSubmit={(e) => (isSubmitting ? e.preventDefault() : form.handleSubmit(onSubmit)(e))}
            className="space-y-5"
          >
            <FormField
              control={form.control}
              name="senhaAtual"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Senha atual <span aria-hidden="true">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="password"
                      autoComplete="current-password"
                      enterKeyHint="next"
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
              name="nova"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Nova senha <span aria-hidden="true">*</span>
                  </FormLabel>
                  <div className="relative">
                    <FormControl>
                      <Input
                        type={visible.nova ? 'text' : 'password'}
                        autoComplete="new-password"
                        enterKeyHint="next"
                        required
                        className="pr-10"
                        {...field}
                      />
                    </FormControl>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-0 top-0"
                      aria-label={visible.nova ? 'Ocultar nova senha' : 'Mostrar nova senha'}
                      aria-pressed={visible.nova}
                      onClick={() => setVisible((v) => ({ ...v, nova: !v.nova }))}
                    >
                      {visible.nova ? (
                        <EyeOff className="size-4" aria-hidden="true" />
                      ) : (
                        <Eye className="size-4" aria-hidden="true" />
                      )}
                    </Button>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="confirma"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Confirmar nova senha <span aria-hidden="true">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      type={visible.nova ? 'text' : 'password'}
                      autoComplete="new-password"
                      enterKeyHint="done"
                      required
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
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                    Salvando…
                  </>
                ) : (
                  <>
                    <KeyRound className="size-4" aria-hidden="true" />
                    Salvar nova senha
                  </>
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={fechar}
                className="min-h-11 rounded-full"
              >
                Cancelar
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
