import { useEffect, useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import type { Categoria } from '@/services/categorias'
import {
  excluirProduto,
  listarProdutos,
  vincularCategoria,
  type Produto,
} from '@/services/produtos'

interface Props {
  categorias: Categoria[]
  revisao: number
  onEditar: (produto: Produto) => void
  onExcluirConfirmado: (id: string) => void
}

/** Lista os produtos cadastrados e permite escolher a categoria de cada um. */
export function VincularCategorias({ categorias, revisao, onEditar, onExcluirConfirmado }: Props) {
  const [produtos, setProdutos] = useState<Produto[] | null>(null)
  const [erro, setErro] = useState<string | null>(null)
  const [mensagem, setMensagem] = useState<string | null>(null)
  const [salvando, setSalvando] = useState<string | null>(null)
  const [excluindo, setExcluindo] = useState<string | null>(null)

  useEffect(() => {
    let ativo = true
    setErro(null)
    listarProdutos()
      .then((lista) => {
        if (ativo) setProdutos(lista)
      })
      .catch(() => {
        if (ativo) setErro('Não foi possível carregar os produtos agora.')
      })
    return () => {
      ativo = false
    }
  }, [revisao])

  async function onExcluir(produto: Produto) {
    if (!window.confirm(`Excluir o produto “${produto.nome}”? Esta ação não pode ser desfeita.`)) {
      return
    }

    const indice = produtos?.findIndex((p) => p.id === produto.id) ?? -1
    setProdutos((lista) => lista?.filter((p) => p.id !== produto.id) ?? lista)
    setExcluindo(produto.id)
    setErro(null)
    setMensagem(null)
    onExcluirConfirmado(produto.id)

    try {
      await excluirProduto(produto.id)
      setMensagem(`Produto “${produto.nome}” excluído.`)
    } catch {
      setProdutos((lista) => {
        if (!lista || lista.some((p) => p.id === produto.id)) return lista
        const restaurados = [...lista]
        restaurados.splice(Math.min(indice, restaurados.length), 0, produto)
        return restaurados
      })
      setErro(`Não foi possível excluir “${produto.nome}”. Tente de novo.`)
    } finally {
      setExcluindo(null)
    }
  }

  async function onMudarCategoria(produto: Produto, categoriaId: string) {
    setSalvando(produto.id)
    setErro(null)
    setMensagem(null)
    try {
      const atualizado = await vincularCategoria(produto.id, categoriaId)
      setProdutos((lista) => lista?.map((p) => (p.id === atualizado.id ? atualizado : p)) ?? lista)
      const nome = categorias.find((c) => c.id === categoriaId)?.nome
      setMensagem(
        nome
          ? `“${produto.nome}” agora está em ${nome}.`
          : `“${produto.nome}” ficou sem categoria.`,
      )
    } catch {
      setErro(`Não foi possível salvar a categoria de “${produto.nome}”. Tente de novo.`)
    } finally {
      setSalvando(null)
    }
  }

  return (
    <div className="space-y-6">
      {produtos === null && !erro && (
        <p role="status" className="text-sm text-muted-foreground">
          Carregando produtos…
        </p>
      )}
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
      {produtos && produtos.length === 0 && (
        <p className="text-sm text-muted-foreground">Nenhum produto cadastrado ainda.</p>
      )}

      <ul className="space-y-3">
        {produtos?.map((produto) => (
          <li
            key={produto.id}
            className="borda-viva flex flex-col gap-3 rounded-xl bg-card px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <span className="font-medium text-foreground">{produto.nome}</span>
            <div className="flex flex-wrap items-center gap-3">
              <Label htmlFor={`categoria-${produto.id}`} className="text-sm text-muted-foreground">
                Categoria
              </Label>
              <select
                id={`categoria-${produto.id}`}
                value={produto.categoriaRel}
                disabled={salvando === produto.id || excluindo !== null}
                onChange={(e) => onMudarCategoria(produto, e.target.value)}
                className="h-10 rounded-md border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-60"
              >
                <option value="">
                  {produto.categoriaRel
                    ? 'Sem categoria'
                    : `Sem vínculo (${produto.categoriaNome})`}
                </option>
                {categorias.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nome}
                  </option>
                ))}
              </select>
              <span className="flex shrink-0 gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => onEditar(produto)}
                  disabled={excluindo !== null}
                  aria-label={`Editar produto ${produto.nome}`}
                >
                  <Pencil className="size-4" aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => onExcluir(produto)}
                  disabled={excluindo !== null}
                  aria-label={`Excluir produto ${produto.nome}`}
                >
                  <Trash2 className="size-4" aria-hidden="true" />
                </Button>
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
