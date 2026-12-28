import { z } from 'zod'

/** Categorias aceitas pela coleção `produtos` (campo select). */
export const CATEGORIAS_PRODUTO = [
  'Petiscos',
  'Bebidas',
  'Presentes',
  'Mercearia',
  'Doces',
  'Molhos',
] as const

/** Chaves de foto aceitas pela coleção `produtos` (campo select). */
export const FOTOS_PRODUTO = [
  'torresmo',
  'cachaca',
  'kit-presente',
  'farinha',
  'geleia',
  'molho-pimenta',
] as const

/** Rotula cada chave de foto com o nome que o usuário entende. */
export const FOTOS_PRODUTO_LABEL: Record<(typeof FOTOS_PRODUTO)[number], string> = {
  torresmo: 'Torresmo',
  cachaca: 'Cachaça',
  'kit-presente': 'Kit presente',
  farinha: 'Farinha',
  geleia: 'Geleia',
  'molho-pimenta': 'Molho de pimenta',
}

/** Preço digitado em reais (aceita vírgula) → número. */
export function precoParaNumero(valor: string): number {
  return Number(valor.replace(/\./g, '').replace(',', '.'))
}

/** Título → slug (idem regra do PocketBase: minúsculas, hífen). */
export function slugify(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export const formSchemaProduto = z.object({
  nome: z.string().trim().min(2, 'Informe o nome do produto (mínimo 2 letras)'),
  descricao: z.string().trim().min(10, 'Descreva o produto com pelo menos 10 letras'),
  preco: z
    .string()
    .min(1, 'Informe o preço em reais')
    .refine((v) => /^\d+(?:[.,]\d{1,2})?$/.test(v.trim()), 'Use apenas números, ex.: 24,90')
    .refine((v) => precoParaNumero(v) > 0, 'O preço deve ser maior que zero'),
  categoria: z.enum(CATEGORIAS_PRODUTO, { message: 'Escolha uma categoria' }),
  foto: z.enum(FOTOS_PRODUTO, { message: 'Escolha uma foto' }),
})

export type FormProduto = z.infer<typeof formSchemaProduto>
