// Liga `produtos` à coleção `categorias` por relação (`categoria_rel`).
// O campo texto `categoria` deixa de ser obrigatório (continua só como histórico).
// Backfill: cada produto recebe a categoria cujo nome é igual ao texto antigo.
// Idempotente: só adiciona o campo se faltar e só preenche produtos sem relação.
migrate(
  (app) => {
    const categorias = app.findCollectionByNameOrId('categorias')
    const produtos = app.findCollectionByNameOrId('produtos')

    if (!produtos.fields.getByName('categoria_rel')) {
      produtos.fields.add(
        new RelationField({
          name: 'categoria_rel',
          collectionId: categorias.id,
          maxSelect: 1,
          cascadeDelete: false,
          required: false,
        }),
      )
    }

    const campoAntigo = produtos.fields.getByName('categoria')
    if (campoAntigo) {
      campoAntigo.required = false
    }
    app.save(produtos)

    let registros
    try {
      registros = app.findRecordsByFilter('produtos', "id != ''", '', 1000, 0)
    } catch (_) {
      registros = []
    }

    registros.forEach((registro) => {
      if (registro.getString('categoria_rel') !== '') return
      const nomeAntigo = registro.getString('categoria')
      let destino
      try {
        destino = app.findFirstRecordByFilter('categorias', 'nome = {:nome}', { nome: nomeAntigo })
      } catch (_) {
        destino = null
      }
      if (destino) {
        registro.set('categoria_rel', destino.id)
        app.save(registro)
      }
    })
  },
  (app) => {
    const produtos = app.findCollectionByNameOrId('produtos')
    const campo = produtos.fields.getByName('categoria_rel')
    if (campo) {
      produtos.fields.removeByName('categoria_rel')
    }
    const campoAntigo = produtos.fields.getByName('categoria')
    if (campoAntigo) {
      campoAntigo.required = true
    }
    app.save(produtos)
  },
)
