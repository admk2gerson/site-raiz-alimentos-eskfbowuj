/**
 * Cadastro de produto — fonte de dados em duas fases (veja api-client.ts):
 * - pocketbase (default): cria na coleção `produtos` da Skip;
 * - cpanel: POST em /api/produtos.php (o slug/ordem são resolvidos lá).
 */

import pb from '@/lib/pocketbase/client'
import {
  chamarPhp,
  comFallback,
  produtoPhpParaProduto,
  type ProdutoPhp,
} from '@/services/api-client'
import { slugify } from '@/lib/produto-form'
import { paraProduto, type Produto, type ProdutoRecord } from './produtos'

export interface NovoProduto {
  nome: string
  descricao: string
  preco: number
  /** Id de uma categoria do banco (vínculo real). Vazio quando usa o texto antigo. */
  categoriaId: string
  /** Texto antigo da categoria, usado só sem vínculo. */
  categoria: string
  foto: string
}

/**
 * Cadastra um produto na fonte ativa.
 * No PocketBase, o slug é gerado a partir do nome e, se já existir, ganha
 * sufixo numérico; o novo produto entra no fim do catálogo (ordem + 1).
 */
export async function cadastrarProduto(dados: NovoProduto): Promise<Produto> {
  return comFallback<Produto>(
    async () => {
      const r = await chamarPhp<ProdutoPhp>('produtos.php', {
        method: 'POST',
        body: JSON.stringify({
          nome: dados.nome,
          descricao: dados.descricao,
          preco: dados.preco,
          categoria: dados.categoria,
          categoriaId: dados.categoriaId === '' ? null : dados.categoriaId,
          foto: dados.foto,
          destaque: false,
          ordem: 0,
        }),
      })
      return produtoPhpParaProduto(r)
    },
    async () => {
      const base = slugify(dados.nome) || `produto-${Date.now()}`
      let slug = base
      for (let i = 2; i <= 50; i++) {
        try {
          await pb.collection('produtos').getFirstListItem(`slug = "${slug}"`)
          slug = `${base}-${i}`
        } catch {
          break // slug livre
        }
      }

      const ultima = await pb.collection('produtos').getList<ProdutoRecord>(1, 1, {
        sort: '-ordem',
      })
      const ordem = (ultima.items[0]?.ordem ?? 0) + 1

      const rec = await pb.collection('produtos').create<ProdutoRecord>({
        nome: dados.nome,
        slug,
        descricao: dados.descricao,
        preco: dados.preco,
        categoria: dados.categoria,
        categoria_rel: dados.categoriaId,
        foto: dados.foto,
        destaque: false,
        ordem,
      })

      return paraProduto(rec)
    },
  )
}
