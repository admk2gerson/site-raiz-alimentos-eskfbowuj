import { z } from 'zod'

export const formSchemaCategoria = z.object({
  nome: z
    .string()
    .trim()
    .min(2, 'Informe o nome da categoria (mínimo 2 letras)')
    .max(60, 'Use no máximo 60 letras'),
  ordem: z
    .string()
    .refine(
      (v) => v.trim() === '' || /^\d{1,3}$/.test(v.trim()),
      'Use um número de 0 a 999, ou deixe em branco',
    ),
})

export type FormCategoria = z.infer<typeof formSchemaCategoria>
