// Abre a API para o cadastro público de /cadastrar (site estático, sem login):
// categorias podem ser criadas, editadas e excluídas, e produtos podem ser
// criados e ter a categoria (relação `categoria_rel`) trocada.
// Idempotente: define as regras sempre com o mesmo valor.
migrate(
  (app) => {
    ;['categorias', 'produtos'].forEach((nome) => {
      const colecao = app.findCollectionByNameOrId(nome)
      colecao.createRule = ''
      colecao.updateRule = ''
      if (nome === 'categorias') {
        colecao.deleteRule = ''
      }
      app.save(colecao)
    })
  },
  (app) => {
    ;['categorias', 'produtos'].forEach((nome) => {
      const colecao = app.findCollectionByNameOrId(nome)
      colecao.createRule = null
      colecao.updateRule = null
      if (nome === 'categorias') {
        colecao.deleteRule = null
      }
      app.save(colecao)
    })
  },
)
