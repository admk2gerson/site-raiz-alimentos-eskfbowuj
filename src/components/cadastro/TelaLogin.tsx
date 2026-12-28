import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Eye, EyeOff, Loader2, LogIn } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { entrar, type Admin } from '@/services/auth'

const formSchemaLogin = z.object({
  email: z.email('Informe um e-mail no formato nome@exemplo.com'),
  senha: z.string().min(1, 'Informe sua senha'),
})

type FormLogin = z.infer<typeof formSchemaLogin>

interface Props {
  /** Chamado após o login dar certo, com a conta autenticada. */
  aoEntrar: (admin: Admin) => void
}

/** Tela de login da área interna: e-mail + senha contra o PocketBase. */
export function TelaLogin({ aoEntrar }: Props) {
  const [erroServidor, setErroServidor] = useState<string | null>(null)
  const [visible, setVisible] = useState(false)

  const form = useForm<FormLogin>({
    resolver: zodResolver(formSchemaLogin),
    mode: 'onTouched',
    defaultValues: { email: '', senha: '' },
  })
  const { isSubmitting } = form.formState

  async function onSubmit(values: FormLogin) {
    setErroServidor(null)
    try {
      const admin = await entrar(values.email.trim(), values.senha)
      aoEntrar(admin)
    } catch {
      setErroServidor('E-mail ou senha incorretos. Confira os dados e tente de novo.')
    }
  }

  return (
    <div className="min-h-dvh bg-background">
      <section
        aria-labelledby="titulo-login"
        className="relative flex min-h-dvh items-center overflow-hidden bg-linho py-24"
      >
        <div className="textura-linho absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-md px-5 sm:px-8">
          <span className="carimbo inline-flex text-xs text-oliva">Área interna</span>
          <h1
            id="titulo-login"
            className="mt-6 font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl"
          >
            Login do <span className="italic text-terracota">administrador</span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Entre para gerenciar os produtos e categorias do catálogo.
          </p>

          {erroServidor && (
            <p
              role="alert"
              className="borda-viva mt-8 rounded-2xl bg-card p-4 text-sm text-muted-foreground"
            >
              {erroServidor}
            </p>
          )}

          <Form {...form}>
            <form
              noValidate
              onSubmit={(e) => (isSubmitting ? e.preventDefault() : form.handleSubmit(onSubmit)(e))}
              className="mt-8 space-y-5"
            >
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      E-mail <span aria-hidden="true">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        autoComplete="username"
                        spellCheck={false}
                        enterKeyHint="next"
                        placeholder="nome@exemplo.com"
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
                name="senha"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Senha <span aria-hidden="true">*</span>
                    </FormLabel>
                    <div className="relative">
                      <FormControl>
                        <Input
                          type={visible ? 'text' : 'password'}
                          autoComplete="current-password"
                          enterKeyHint="go"
                          placeholder="Sua senha"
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
                        aria-label={visible ? 'Ocultar senha' : 'Mostrar senha'}
                        aria-pressed={visible}
                        onClick={() => setVisible((v) => !v)}
                      >
                        {visible ? (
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

              <Button
                type="submit"
                aria-disabled={isSubmitting}
                className="min-h-12 w-full rounded-full bg-terracota font-carimbo text-xs text-creme hover:bg-terracota/90"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                    Entrando…
                  </>
                ) : (
                  <>
                    <LogIn className="size-4" aria-hidden="true" />
                    Entrar
                  </>
                )}
              </Button>
            </form>
          </Form>
        </div>
      </section>
    </div>
  )
}
