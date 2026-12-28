import { useEffect, useState } from 'react'

import { Label } from '@/components/ui/label'
import type { Categoria } from '@/services/categorias'
import { listarProdutos, vincularCategoria, type Produto } from '@/services/produtos'

interface Props {
  categorias: Categoria[]
}

/** Lista os produtos cadastrados e permite escolher a categoria de cada um. */
export function VincularCategorias({ categorias }: Props) {
  const [produtos, setProdutos] = useState<Produto[] | null>(null)
  const [erro, setErro] = useState<string | null>(null)
  const [mensagem, setMensagem] = useState<string | null>(null)
  const [salvando, setSalvando] = useState<string | null>(null)

  useEffect(() => {
    let ativo = true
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
  }, [])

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
            <div className="flex items-center gap-3">
              <Label htmlFor={`categoria-${produto.id}`} className="text-sm text-muted-foreground">
                Categoria
              </Label>
              <select
                id={`categoria-${produto.id}`}
                value={produto.categoriaRel}
                disabled={salvando === produto.id}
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
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
