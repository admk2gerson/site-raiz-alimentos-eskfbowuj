// Protege a escrita em produtos e categorias: create/update/delete passam a
// exigir usuário autenticado (login em /cadastrar). A leitura (list/view)
// continua pública — o site precisa listar produtos e categorias sem login.
// Idempotente: define as regras sempre com o mesmo valor.
migrate(
  (app) => {
    ;['categorias', 'produtos'].forEach((nome) => {
      const colecao = app.findCollectionByNameOrId(nome)
      colecao.createRule = "@request.auth.id != ''"
      colecao.updateRule = "@request.auth.id != ''"
      if (nome === 'categorias') {
        colecao.deleteRule = "@request.auth.id != ''"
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
