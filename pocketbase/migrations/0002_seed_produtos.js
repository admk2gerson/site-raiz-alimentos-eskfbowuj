migrate(
  (app) => {
    const collection = app.findCollectionByNameOrId('produtos')
    const produtos = [
      {
        id: 'raiztorresmo001',
        nome: 'Torresmo artesanal 500g',
        slug: 'torresmo-artesanal-500g',
        descricao:
          'Crocante por fora, macio por dentro e preparado em pequenos lotes para preservar o sabor da receita da casa.',
        preco: 30,
        categoria: 'Petiscos',
        foto: 'torresmo',
        destaque: true,
        ordem: 1,
      },
      {
        id: 'raizcachaca0001',
        nome: 'Cachaça artesanal 275ml',
        slug: 'cachaca-artesanal-275ml',
        descricao:
          'Uma dose da tradição brasileira em garrafa de 275ml, selecionada para acompanhar bons encontros e sabores da roça.',
        preco: 24.9,
        categoria: 'Bebidas',
        foto: 'cachaca',
        destaque: true,
        ordem: 2,
      },
      {
        id: 'raizkitpres0001',
        nome: 'Kit presente Raiz',
        slug: 'kit-presente-raiz',
        descricao:
          'Seleção de delícias artesanais em uma caixa com apresentação rústica, pronta para surpreender em qualquer ocasião.',
        preco: 79.9,
        categoria: 'Presentes',
        foto: 'kit-presente',
        destaque: true,
        ordem: 3,
      },
      {
        id: 'raizfarinha0001',
        nome: 'Farinha de mandioca 500g',
        slug: 'farinha-de-mandioca-500g',
        descricao:
          'Farinha de mandioca artesanal, soltinha e saborosa, ideal para acompanhar refeições, churrascos e receitas de família.',
        preco: 14.9,
        categoria: 'Mercearia',
        foto: 'farinha',
        destaque: false,
        ordem: 4,
      },
      {
        id: 'raizgeleia00001',
        nome: 'Geleia artesanal 240g',
        slug: 'geleia-artesanal-240g',
        descricao:
          'Geleia produzida artesanalmente, com textura generosa e sabor de fruta para cafés, tábuas e sobremesas.',
        preco: 22,
        categoria: 'Doces',
        foto: 'geleia',
        destaque: false,
        ordem: 5,
      },
      {
        id: 'raizpimenta0001',
        nome: 'Molho de pimenta 150ml',
        slug: 'molho-de-pimenta-150ml',
        descricao:
          'Molho artesanal de aroma marcante e picância equilibrada para levar personalidade a cada prato.',
        preco: 18,
        categoria: 'Molhos',
        foto: 'molho-pimenta',
        destaque: false,
        ordem: 6,
      },
    ]

    produtos.forEach((produto) => {
      try {
        app.findRecordById('produtos', produto.id)
        return
      } catch (_) {
        const record = new Record(collection)
        record.set('id', produto.id)
        record.set('nome', produto.nome)
        record.set('slug', produto.slug)
        record.set('descricao', produto.descricao)
        record.set('preco', produto.preco)
        record.set('categoria', produto.categoria)
        record.set('foto', produto.foto)
        record.set('destaque', produto.destaque)
        record.set('ordem', produto.ordem)
        app.save(record)
      }
    })
  },
  (app) => {
    const ids = [
      'raiztorresmo001',
      'raizcachaca0001',
      'raizkitpres0001',
      'raizfarinha0001',
      'raizgeleia00001',
      'raizpimenta0001',
    ]

    ids.forEach((id) => {
      try {
        const record = app.findRecordById('produtos', id)
        app.delete(record)
      } catch (_) {}
    })
  },
)
