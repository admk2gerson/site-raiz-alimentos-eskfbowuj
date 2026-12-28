// Cria a coleção `categorias` (gerenciada pelo painel de cadastro) e semeia as
// categorias que já existiam como texto no campo `produtos.categoria`.
// Idempotente: só cria a coleção se não existir e só insere o que faltar (por slug).
migrate(
  (app) => {
    let categorias
    try {
      categorias = app.findCollectionByNameOrId('categorias')
    } catch (_) {
      categorias = null
    }

    if (!categorias) {
      categorias = new Collection({
        name: 'categorias',
        type: 'base',
        listRule: '',
        viewRule: '',
        createRule: null,
        updateRule: null,
        deleteRule: null,
        fields: [
          { name: 'nome', type: 'text', required: true, min: 2, max: 60, presentable: true },
          { name: 'slug', type: 'text', required: true, min: 2, max: 60, pattern: '^[a-z0-9-]+$' },
          { name: 'ordem', type: 'number', required: false, min: 0, max: 999, onlyInt: true },
          { name: 'created', type: 'autodate', onCreate: true, onUpdate: false },
          { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true },
        ],
        indexes: ['CREATE UNIQUE INDEX idx_categorias_slug ON categorias (slug)'],
      })
      app.save(categorias)
    }

    const semeadas = [
      { nome: 'Petiscos', slug: 'petiscos', ordem: 1 },
      { nome: 'Bebidas', slug: 'bebidas', ordem: 2 },
      { nome: 'Presentes', slug: 'presentes', ordem: 3 },
      { nome: 'Mercearia', slug: 'mercearia', ordem: 4 },
      { nome: 'Doces', slug: 'doces', ordem: 5 },
      { nome: 'Molhos', slug: 'molhos', ordem: 6 },
    ]

    semeadas.forEach((cat) => {
      let existentes
      try {
        existentes = app.findRecordsByFilter('categorias', `slug = '${cat.slug}'`, '', 1, 0)
      } catch (_) {
        existentes = []
      }
      if (existentes.length === 0) {
        const registro = new Record(categorias)
        registro.set('nome', cat.nome)
        registro.set('slug', cat.slug)
        registro.set('ordem', cat.ordem)
        app.save(registro)
      }
    })
  },
  (app) => {
    try {
      const categorias = app.findCollectionByNameOrId('categorias')
      app.delete(categorias)
    } catch (_) {
      // já removida
    }
  },
)
