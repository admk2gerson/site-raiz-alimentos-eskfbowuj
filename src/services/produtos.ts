/**
 * Produtos — API PHP (cPanel/MySQL) com fallback para PocketBase.
 */

import pb from '@/lib/pocketbase/client'
import { API_BASE } from '@/lib/site'
import {
  ApiErroPhp,
  chamarPhp,
  comFallback,
  nomeCategoria,
  produtoPhpParaProduto,
  produtoParaPhp,
  type ProdutoPhp,
  type ProdutoPhpEntrada,
} from '@/services/api-client'

/** Produto como o site usa (mesmo formato nos dois backends). */
export interface Produto {
  id: string
  nome: string
  slug: string
  descricao: export
}
