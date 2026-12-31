# Como publicar o site da Raiz Alimentos no cPanel (passo a passo)

Este guia é para quem **não é programador**. Ele mostra, passo a passo, como colocar o site no ar
na hospedagem da Raiz Alimentos usando o **cPanel** (o painel de controle da hospedagem).

O frontend é gerado como arquivos estáticos (`.html`, `.css`, `.js` e fotos), mas este site também
usa uma API PHP e um banco MySQL no cPanel. Para a publicação funcionar por completo, envie o
pacote com o frontend, a pasta `api/` e o instalador.

Há três etapas:

1. **Gerar o pacote cPanel** pelo workflow do GitHub (ou executar o build e montar o pacote);
2. **Enviar e extrair** o `.zip` em `public_html`;
3. **Configurar o MySQL** na primeira instalação e testar.

> **Importante:** o ZIP que contém somente a pasta `dist/` não inclui a API PHP nem o instalador.
> Para produção, siga a seção **Publicação no cPanel** abaixo ou baixe o artefato dos workflows
> `Build do pacote cPanel` / `Gerar pacote cPanel (manual)`.
> As etapas de build/compactação abaixo mostram o frontend isolado; não use aquele ZIP isolado
> para substituir o pacote completo da hospedagem.

---

## Etapa 1 — Gerar os arquivos do site (o "build")

Esta etapa é feita no seu computador. Você só precisa fazer de novo quando o site for alterado.

### 1.1 Baixar o projeto pelo GitHub

1. Abra o endereço do projeto no GitHub (peça o link a quem desenvolveu o site).
2. Clique no botão verde **Code**.
3. Clique em **Download ZIP**.
4. Quando o download terminar, descompacte o arquivo ZIP. Você terá uma pasta com o nome do
   projeto, cheia de arquivos.

### 1.2 Instalar o Node.js

O Node.js é um programa que gera o site. Ele é gratuito.

1. Acesse **nodejs.org**.
2. Baixe a versão **LTS** (a recomendada) e instale, avançando em todas as telas com **Próximo / Next**.
3. Reinicie o computador depois de instalar.

### 1.3 Gerar o site

1. Abra a pasta do projeto que você descompactou.
2. Abra o **terminal** dentro dessa pasta:
   - **Windows:** clique na barra de endereço da pasta (no Explorador de Arquivos), apague o texto,
     digite `cmd` e pressione **Enter**;
   - **Mac:** abra o aplicativo **Terminal**, digite `cd ` (com espaço), arraste a pasta do projeto
     para dentro da janela e pressione **Enter**.
3. No terminal, digite o comando abaixo e pressione **Enter**. Ele pode levar alguns minutos:

   ```bash
   npm install
   ```

4. Quando terminar, digite o próximo comando e pressione **Enter**:

   ```bash
   npm run build
   ```

5. Ao final, aparece uma pasta nova chamada **`dist`** dentro da pasta do projeto. **Ela é o site
   pronto.** Dentro dela deve haver:
   - `index.html` — a página principal;
   - a pasta `assets/` — com os estilos, os programas e as fotos;
   - `.htaccess` — um arquivo oculto com as regras das páginas (veja o item 1.4).

> Se o terminal mostrar algum erro, copie a mensagem e envie para quem desenvolveu o site.

### 1.4 Conferir o arquivo `.htaccess`

O `.htaccess` é um arquivo **oculto** (o nome começa com ponto). Ele diz ao servidor para entregar
a página principal quando alguém acessa um endereço como `/produtos` ou `/cadastrar`. Sem ele, essas
páginas dão erro 404 ao serem abertas diretamente ou recarregadas (F5).

Confira se ele está dentro de `dist/`:

- **Windows:** no Explorador de Arquivos, clique em **Exibir** → marque **Itens ocultos**.
- **Mac:** dentro da pasta, pressione **Command + Shift + .** (ponto) para mostrar arquivos ocultos.

**Se o `.htaccess` não estiver em `dist/`**, crie um arquivo de texto chamado exatamente `.htaccess`
(use o Bloco de Notas, e salve como "Todos os arquivos" para o nome não ganhar `.txt`) com este
conteúdo, e coloque-o dentro de `dist/`:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

---

## Etapa 2 — Compactar a pasta `dist/` em um `.zip`

Você vai compactar **o conteúdo** da pasta `dist/` (não a pasta `dist/` em si). Dentro do `.zip`
precisam ficar, direto na raiz: `index.html`, a pasta `assets/` e o `.htaccess`.

1. Entre na pasta `dist/`.
2. Selecione **tudo** o que está dentro dela, **incluindo o `.htaccess`** (use **Ctrl + A** no
   Windows ou **Command + A** no Mac, com os itens ocultos visíveis, para não esquecer o arquivo oculto).
3. Clique com o botão direito e escolha:
   - **Windows:** **Enviar para** → **Pasta compactada (zipada)**;
   - **Mac:** **Comprimir** (ou "Compress").
4. Renomeie o arquivo para algo como `raiz-alimentos-site.zip`.

> Confira abrindo o `.zip`: o `index.html`, a pasta `assets/` e o `.htaccess` devem aparecer
> logo na primeira tela, sem uma pasta `dist` em volta deles.

---

## Etapa 3 — Enviar e extrair no cPanel

### 3.1 Entrar no cPanel

1. Entre no endereço do cPanel da sua hospedagem (ele costuma ser algo como
   `seusite.com.br/cpanel`, ou o link enviado no e-mail da hospedagem).
2. Digite o **usuário** e a **senha** que estão no e-mail da hospedagem.

### 3.2 Abrir o Gerenciador de Arquivos

1. Na tela inicial do cPanel, clique em **Gerenciador de Arquivos** (ou **File Manager**).
2. No menu da esquerda, clique em **public_html**. É dentro dessa pasta que o site fica visível
   no seu domínio: tudo o que estiver em `public_html` aparece em `https://seudominio.com.br`.

### 3.3 Atualizar arquivos existentes (se houver)

Para uma atualização do site, extraia o pacote novo por cima dos arquivos existentes. **Não apague
a pasta `api/`, o arquivo `api/config.php` ou o banco de dados**: o `config.php` contém as
credenciais MySQL e não faz parte do ZIP. Em uma instalação nova, extraia normalmente.

Se for necessário remover arquivos do frontend antigos, remova somente os arquivos de build após
confirmar que `api/config.php` e quaisquer arquivos do cPanel que você não reconhece serão
preservados.

### 3.4 Enviar o `.zip`

1. Dentro de `public_html`, clique em **Enviar** (ou **Upload**).
2. Escolha o arquivo `raiz-alimentos-site.zip` do seu computador.
3. Espere a barra de progresso chegar a 100%. Depois clique em **Voltar para public_html**
   (ou **Go Back**).

### 3.5 Extrair o `.zip` dentro de `public_html`

1. Clique com o botão direito no arquivo `raiz-alimentos-site.zip` (ou selecione-o e clique no
   botão **Extrair** / **Extract**).
2. Confirme que a extração vai para **`public_html`** (o caminho exibido deve ser
   `/public_html`). Clique em **Extrair arquivo(s)**.
3. Depois de extrair, você pode apagar o `.zip` para não deixá-lo público: selecione-o e clique em
   **Excluir**.

---

## Etapa 4 — Conferir os arquivos (incluindo o `.htaccess`)

O `.htaccess` é oculto, então o cPanel não mostra por padrão. Para vê-lo:

1. No Gerenciador de Arquivos, dentro de `public_html`, procure no canto superior direito o botão
   **Configurações** (ou **Settings**).
2. Marque **Mostrar arquivos ocultos (dotfiles)** e clique em **Salvar**.
3. Volte para a lista de arquivos. Agora devem aparecer, dentro de `public_html`:
   - `index.html`;
   - a pasta `assets/`;
   - o arquivo **`.htaccess`**.

Se o `.htaccess` não aparecer, o ZIP provavelmente foi gerado sem ele. Volte à etapa 1.4, confira se
ele está em `dist/` (e avise quem desenvolveu o site se não estiver), gere o `.zip` de novo e repita a etapa 3.

---

## Etapa 5 — Teste final

Abra o navegador (de preferência em uma aba anônima) e teste:

1. Abra **`https://seudominio.com.br`**. A página inicial deve aparecer, com o logo e as fotos.
2. Clique em **Produtos** no menu. A página deve abrir e mostrar a lista de produtos.
3. Com a página **/produtos** aberta, aperte **F5** (recarregar). **Não pode aparecer erro 404.**
4. Abra **`https://seudominio.com.br/cadastrar`** diretamente pela barra de endereço. O formulário
   deve aparecer. Também não pode dar 404.
5. Confira se as **fotos carregam** em todas as páginas (elas ficam dentro da pasta `assets/`, já
   incluídas no build).

Se a página abrir **em branco**, quase sempre o problema é que a pasta `dist/` inteira foi enviada
em vez do **conteúdo** dela. Refaça a etapa 2 e a etapa 3.

Se aparecer **erro 404** só ao recarregar `/produtos` ou `/cadastrar`, o `.htaccess` não foi
extraído: volte à etapa 4.

---

## Fonte de dados (arquitetura atual)

O site atual usa exclusivamente a API PHP e o MySQL do cPanel para produtos, categorias e login.
Builds novos não têm seleção entre PocketBase e cPanel. As migrations antigas em
`pocketbase/migrations/` são históricas e não são executadas pelo build nem pelo instalador PHP.

O `npm run build` gera o frontend. O pacote de deploy também precisa conter a pasta `api/` e o
`instalar.php`; sem eles, o navegador não consegue consultar o catálogo MySQL.

---

## Publicação no cPanel (passo a passo)

O banco e o admin só precisam ser configurados na primeira instalação.

### Parte A — Gerar o site

1. Siga a **Etapa 1** (baixar o projeto, instalar o Node.js, `npm install`) até o passo 4 do
   item 1.3 e rode o build normal:

   ```bash
   npm run build
   ```

2. `dist/` contém apenas o frontend. Para publicar, ela precisa ser empacotada junto com `api/` e
   `public_html/instalar.php`, como na Parte B.

### Parte B — Subir o site E a pasta api/ para o cPanel

Além do conteúdo normal da `dist/`, a migração precisa de duas coisas que ficam no projeto:

- a pasta **`api/`** (arquivos `produtos.php`, `categorias.php`, `preferidos.php`, `auth.php`,
  `_bootstrap.php`, `redefinir-senha-cli.php` e `.htaccess`) — é o "programa do servidor" que
  conversa com o banco MySQL;
- o arquivo **`instalar.php`** — que cria as tabelas e cadastra o admin.

**Fazendo pelo workflow do GitHub** (recomendado): baixe o artefato `raiz-alimentos-site.zip`
produzido por `Build do pacote cPanel` ou `Gerar pacote cPanel (manual)`. Os dois workflows geram
um `.zip` com `dist/`, `api/` e `instalar.php` na raiz — basta extrair na `public_html`.

**Fazendo manualmente:** monte o `.zip` assim, tudo na raiz dele:

```text
raiz-alimentos-site.zip
├── index.html
├── assets/
├── .htaccess
├── api/            ← endpoints, recuperação CLI e .htaccess copiados do projeto
└── instalar.php    ← copiado do projeto (pasta public_html do projeto)
```

Envie e extraia na `public_html` como nas etapas 3 e 4. No final, a `public_html` deve ficar assim:

```text
public_html/
├── index.html
├── assets/
├── .htaccess
├── api/            ← endpoints PHP, _bootstrap.php, redefinir-senha-cli.php e .htaccess
└── instalar.php
```

### Parte C — Criar o banco MySQL no cPanel

1. No cPanel, abra **Bases de Dados → Manage My Databases** (ou "Bancos de Dados MySQL").
2. Em **Create New Database**, digite um nome curto, ex.: `raiz`, e clique em **Create Database**.
   O cPanel cria algo como `seuusuario_raiz` — **esse nome completo com prefixo** é o que você
   vai usar.
3. Ainda na mesma tela, em **MySQL Users → Add New User**, crie um usuário (ex.: `raiz`) e uma
   **senha forte** (anote!). O usuário também sai com prefixo, ex.: `seuusuario_raiz`.
4. Em **Add User To Database**, escolha o usuário criado e o banco criado, e clique em **Add**.
   Na tela seguinte, marque **ALL PRIVILEGES** e confirme.

### Parte D — Rodar o instalador (uma única vez)

1. No navegador, acesse **`https://seudominio.com.br/instalar.php`**.
2. Preencha o formulário:
   - **Servidor MySQL (host):** deixe `localhost` (é o certo na esmagadora maioria das hospedagens);
   - **Nome do banco:** o nome completo com prefixo, ex.: `seuusuario_raiz`;
   - **Usuário do banco:** também com prefixo, ex.: `seuusuario_raiz`;
   - **Senha do banco:** a senha que você anotou no passo C-3;
   - **Senha do admin do site:** uma senha de pelo menos 8 caracteres para o login de `/cadastrar`
     (o e-mail desse admin é fixo: `comercial@raizalimentos.com.br`). Digite duas vezes.
3. Clique em **Instalar**. A tela de confirmação mostra as 6 categorias e os 6 produtos gravados.
   O instalador é de uso inicial: cria tabelas ausentes, só insere os dados iniciais em tabelas
   vazias e não altera uma conta admin já existente. Ele se apaga após a instalação.
4. Confirme que `instalar.php` foi removido (o próprio script tenta se apagar; se ainda estiver
   presente, apague-o manualmente pelo Gerenciador de Arquivos).
5. Faça o login em **`/cadastrar`** com `comercial@raizalimentos.com.br` e a senha que você
   definiu. Pode trocar a senha depois na própria página.

### Parte E — Conferir

- ✅ `https://seudominio.com.br` abre com os "Preferidos da casa" (torresmo, cachaça e kit presente);
- ✅ `/produtos` mostra os 6 produtos e o filtro por categoria funciona;
- ✅ `/cadastrar` pede login e, dentro, permite criar/editar produtos e categorias;
- ✅ um produto criado em `/cadastrar` aparece na hora em `/produtos` (são o mesmo banco).

### Recuperar a senha do administrador

Se o login retornar **401**, `password_verify()` rejeitou a senha informada ou não encontrou a
conta. O instalador não redefine a senha de uma conta que já existe. Não apague `api/config.php`
nem reexecute o instalador para corrigir o login.

No **Terminal do cPanel**, entre na pasta da instalação e execute:

```bash
cd ~/public_html
php api/redefinir-senha-cli.php
```

Digite a nova senha duas vezes no prompt. A senha é atualizada com `password_hash()` no mesmo banco
configurado em `api/config.php`; o script não aceita execução via navegador e a lista permitida do
`api/.htaccess` bloqueia seu acesso HTTP. Depois, entre em `/cadastrar` com
`comercial@raizalimentos.com.br` e a nova senha.

### Diagnóstico do catálogo e do MySQL

Abra `https://raizalimentos.com.br/api/produtos.php` no navegador. A resposta esperada é um array
JSON com os produtos. Se vier erro HTTP 500, confira `api/config.php`, os privilégios do usuário
MySQL no banco e o `error_log` PHP do cPanel. Se o endpoint retornar os produtos, mas os cards
continuarem invisíveis, publique novamente o pacote atualizado e faça uma recarga forçada do
navegador; a versão atual também revela cards inseridos depois da resposta assíncrona da API.

Ao atualizar arquivos no cPanel, **não apague `api/config.php` nem o banco**. O ZIP de deploy não
inclui credenciais; a extração preserva a configuração existente.

---

## Atualizando o site depois

Sempre que o site for alterado pelo desenvolvedor:

1. Gere os arquivos de novo (etapa 1) — ou peça a versão nova;
2. Apague o conteúdo antigo de `public_html` (etapa 3.3);
3. Envie e extraia o novo `.zip` (etapa 3.4 e 3.5);
4. Refaça o teste final (etapa 5).

---

## Resumo rápido

| O que          | Onde                                                         |
| -------------- | ------------------------------------------------------------ |
| Gerar o site   | Workflows `Build do pacote cPanel` ou `Gerar pacote cPanel (manual)` |
| Compactar      | Conteúdo de `dist/` + pasta `api/` + `instalar.php` num `.zip` |
| Enviar         | cPanel → Gerenciador de Arquivos → `public_html`             |
| Arquivo oculto | `.htaccess` (ativar "Mostrar arquivos ocultos" para ver)     |
| Banco de dados | MySQL do próprio cPanel, criado inicialmente pelo `instalar.php` |
