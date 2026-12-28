// Ajusta o preço da cachaça artesanal 275ml para R$ 15,00 (pedido do cliente).
// Idempotente: só grava quando o registro existir com outro valor.
migrate(
  (app) => {
    const precoCorreto = 15
    let registros
    try {
      registros = app.findRecordsByFilter('produtos', "slug = 'cachaca-artesanal-275ml'", '', 10, 0)
    } catch (_) {
      registros = []
    }
    registros.forEach((registro) => {
      if (registro.getFloat('preco') !== precoCorreto) {
        registro.set('preco', precoCorreto)
        app.save(registro)
      }
    })
  },
  (app) => {
    const precoAnterior = 24.9
    let registros
    try {
      registros = app.findRecordsByFilter('produtos', "slug = 'cachaca-artesanal-275ml'", '', 10, 0)
    } catch (_) {
      registros = []
    }
    registros.forEach((registro) => {
      if (registro.getFloat('preco') === 15) {
        registro.set('preco', precoAnterior)
        app.save(registro)
      }
    })
  },
)
