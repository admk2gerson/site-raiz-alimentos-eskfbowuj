migrate(
  (app) => {
    const collection = new Collection({
      name: 'produtos',
      type: 'base',
      listRule: '',
      viewRule: '',
      createRule: null,
      updateRule: null,
      deleteRule: null,
      fields: [
        { name: 'nome', type: 'text', required: true, min: 2, max: 120, presentable: true },
        { name: 'slug', type: 'text', required: true, min: 2, max: 120, pattern: '^[a-z0-9-]+$' },
        { name: 'descricao', type: 'text', required: true, min: 10, max: 500 },
        { name: 'preco', type: 'number', required: false, min: 0, max: 99999 },
        {
          name: 'categoria',
          type: 'select',
          required: true,
          values: ['Petiscos', 'Bebidas', 'Presentes', 'Mercearia', 'Doces', 'Molhos'],
          maxSelect: 1,
        },
        {
          name: 'foto',
          type: 'select',
          required: true,
          values: ['torresmo', 'cachaca', 'kit-presente', 'farinha', 'geleia', 'molho-pimenta'],
          maxSelect: 1,
        },
        { name: 'destaque', type: 'bool' },
        { name: 'ordem', type: 'number', required: false, min: 0, max: 999, onlyInt: true },
        { name: 'created', type: 'autodate', onCreate: true, onUpdate: false },
        { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true },
      ],
      indexes: [
        'CREATE UNIQUE INDEX idx_produtos_slug ON produtos (slug)',
        'CREATE INDEX idx_produtos_ordem ON produtos (ordem)',
      ],
    })

    app.save(collection)
  },
  (app) => {
    const collection = app.findCollectionByNameOrId('produtos')
    app.delete(collection)
  },
)
