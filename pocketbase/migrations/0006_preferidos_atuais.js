// Marca como preferidos da casa (campo `destaque`) os três produtos que a home
// mostrava fixos no código: torresmo, cachaça e kit presente.
// Assim a troca do dado fixo para o banco é invisível para o visitante.
// Idempotente: só grava quando o produto existir e ainda não estiver marcado.
migrate(
  (app) => {
    const slugs = ['torresmo-artesanal-500g', 'cachaca-artesanal-275ml', 'kit-presente-raiz']
    slugs.forEach((slug) => {
      let registros
      try {
        registros = app.findRecordsByFilter('produtos', `slug = '${slug}'`, '', 1, 0)
      } catch (_) {
        registros = []
      }
      registros.forEach((registro) => {
        if (!registro.getBool('destaque')) {
          registro.set('destaque', true)
          app.save(registro)
        }
      })
    })
  },
  (app) => {
    // Não desfaz: os preferidos podem ter sido alterados pelo painel depois.
  },
)
