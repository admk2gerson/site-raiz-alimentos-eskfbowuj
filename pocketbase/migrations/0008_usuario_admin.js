// Login de administrador: a tela de login em /cadastrar valida e-mail e senha
// contra a coleção de autenticação do PocketBase (`users`).
// Idempotente: cria a conta comercial@raizalimentos.com.br apenas se ela ainda
// não existir. A senha inicial é aleatória (nunca fixa no código).
migrate(
  (app) => {
    const EMAIL = 'comercial@raizalimentos.com.br'
    try {
      app.findAuthRecordByEmail('_pb_users_auth_', EMAIL)
      return // já existe — nada a fazer
    } catch (_) {
      // não existe: cria
    }

    const users = app.findCollectionByNameOrId('_pb_users_auth_')
    const record = new Record(users)
    record.setEmail(EMAIL)
    record.setPassword($security.randomString(32))
    record.setVerified(true)
    record.set('name', 'Raiz — Administrador')
    app.save(record)
  },
  (app) => {
    try {
      const record = app.findAuthRecordByEmail('_pb_users_auth_', 'comercial@raizalimentos.com.br')
      app.delete(record)
    } catch (_) {}
  },
)
