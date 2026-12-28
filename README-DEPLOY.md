# Como publicar o site da Raiz Alimentos no cPanel (passo a passo)

Este guia é para quem **não é programador**. Ele mostra, passo a passo, como colocar o site no ar
na hospedagem da Raiz Alimentos usando o **cPanel** (o painel de controle da hospedagem).

O site é "estático": depois de gerado, ele é só um conjunto de arquivos (`.html`, `.css`, `.js` e
fotos). Você não precisa instalar nada no servidor — só enviar esses arquivos para a pasta certa.

Há três etapas:

1. **Gerar os arquivos do site** (uma vez, no seu computador);
2. **Compactar** esses arquivos em um `.zip`;
3. **Enviar e extrair** o `.zip` no cPanel, e testar.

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

### 3.3 Apagar o conteúdo antigo (se houver)

Se já existir algum arquivo antigo dentro de `public_html` (por exemplo, uma página de teste ou
um `index.html` anterior):

1. Marque os arquivos antigos (ou clique no botão **Selecionar tudo**).
2. Clique em **Excluir** (ou **Delete**) e confirme.

> Se houver uma pasta chamada `cgi-bin` ou arquivos que você não reconhece, **não apague** — deixe
> como está.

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

## Dois modos de funcionamento

O site pode funcionar de **duas maneiras**, e quem escolhe é o **modo do build** (um ajuste feito na
hora de gerar os arquivos, na Etapa 1):

| Modo          | Onde ficam produtos e categorias                | Para quem é                                    |
| ------------- | ----------------------------------------------- | ---------------------------------------------- |
| **pocketbase** (padrão) | No banco da Skip Cloud, já configurado  | O site de testes (preview)                     |
| **cpanel**    | No **banco MySQL do seu próprio cPanel**        | O site definitivo, na sua hospedagem           |

No modo **pocketbase** não é preciso configurar nada no cPanel: produtos, categorias e o login de
`/cadastrar` funcionam direto, sem banco próprio. É o modo com que o `npm run build` simples já
gera o site.

No modo **cpanel**, o site passa a usar o banco de dados **do seu cPanel**: o cadastro de
`/cadastrar`, a página `/produtos` e os "Preferidos da casa" da página inicial leem e gravam
nessas tabelas MySQL. É preciso rodar o instalador uma única vez (Parte D do bloco abaixo) para
criar as tabelas e colocar os produtos atuais dentro delas.

**Regra de ouro:** o modo é definido no build e não muda sozinho. Um site gerado em modo
`pocketbase` continua lendo da Skip Cloud mesmo dentro do seu cPanel; um site gerado em modo
`cpanel` usa **apenas** o banco do cPanel (não há retorno automático para a Skip Cloud, que
estaria desatualizada em relação ao que você cadastrou).

---

## Migração para o cPanel (modo cpanel, passo a passo)

Esta é a mudança definitiva para o site passar a usar o **seu próprio banco de dados**. É feita
**uma única vez**; depois, os produtos e categorias que você cadastrar em `/cadastrar` ficam
gravados no MySQL da sua hospedagem.

### Parte A — Gerar o site no modo cpanel

1. Siga a **Etapa 1** (baixar o projeto, instalar o Node.js, `npm install`) até o passo 4 do
   item 1.3.
2. No lugar de rodar `npm run build` direto, rode este comando (a única diferença é o texto
   `VITE_API_MODE=cpanel` antes do comando, que diz ao site para usar o banco do cPanel):

   ```bash
   VITE_API_MODE=cpanel npm run build
   ```

   (No Windows, se o comando acima não funcionar, use:

   ```bash
   set VITE_API_MODE=cpanel&& npm run build
   ```

   na mesma linha, ou gere o site pelo **workflow do GitHub** na opção **modo_api: cpanel** —
   aí você baixa o `.zip` pronto e pula as partes A e B inteiras.)

3. A pasta `dist/` gerada é o site no modo cpanel. **Não rode `npm run build` de novo** sem o
   prefixo, ou o site volta para o modo pocketbase.

### Parte B — Subir o site E a pasta api/ para o cPanel

Além do conteúdo normal da `dist/`, a migração precisa de duas coisas que ficam no projeto:

- a pasta **`api/`** (arquivos `produtos.php`, `categorias.php`, `preferidos.php`, `auth.php`,
  `_bootstrap.php` e `.htaccess`) — é o "programa do servidor" que conversa com o banco MySQL;
- o arquivo **`instalar.php`** — que cria as tabelas e cadastra o admin.

**Fazendo pelo workflow do GitHub** (recomendado): gere o site no modo cpanel pelo workflow; o
`.zip` já sai **com a pasta `api/` e o `instalar.php` dentro** — basta extrair na `public_html`.

**Fazendo manualmente:** monte o `.zip` assim, tudo na raiz dele:

```text
raiz-alimentos-site.zip
├── index.html
├── assets/
├── .htaccess
├── api/            ← copiada do projeto (6 arquivos, incluindo o .htaccess interno)
└── instalar.php    ← copiado do projeto (pasta public_html do projeto)
```

Envie e extraia na `public_html` como nas etapas 3 e 4. No final, a `public_html` deve ficar assim:

```text
public_html/
├── index.html
├── assets/
├── .htaccess
├── api/            ← produtos.php, categorias.php, preferidos.php, auth.php, _bootstrap.php, .htaccess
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
   - **Senha do admin do site:** uma senha de pelo menos 8 letras para o login de `/cadastrar`
     (o e-mail desse admin é fixo: `comercial@raizalimentos.com.br`). Digite duas vezes.
3. Clique em **Instalar**. A tela de confirmação mostra as 6 categorias e os 6 produtos gravados.
   Você pode rodar de novo sem medo: nada é duplicado (tabelas com `IF NOT EXISTS`, dados só
   entram em tabelas vazias e o admin não é recriado).
4. **Apague o `instalar.php`** do servidor pelo Gerenciador de Arquivos (ele contém o acesso ao
   banco e não pode ficar público). Se um dia precisar rodar de novo, é só subir o arquivo de novo.
5. Faça o login em **`/cadastrar`** com `comercial@raizalimentos.com.br` e a senha que você
   definiu. Pode trocar a senha depois na própria página.

### Parte E — Conferir

- ✅ `https://seudominio.com.br` abre com os "Preferidos da casa" (torresmo, cachaça e kit presente);
- ✅ `/produtos` mostra os 6 produtos e o filtro por categoria funciona;
- ✅ `/cadastrar` pede login e, dentro, permite criar/editar produtos e categorias;
- ✅ um produto criado em `/cadastrar` aparece na hora em `/produtos` (são o mesmo banco).

Se `/produtos` abrir mas a lista vier vazia ou der erro ao cadastrar, quase sempre é
`api/config.php` errado: rode o `instalar.php` de novo marcando **"Substituir config.php"**.

---

## Voltar para o modo pocketbase (se precisar)

Para gerar de novo o site que usa o banco da Skip Cloud (por exemplo, para o preview), basta
rodar `npm run build` **sem** o prefixo `VITE_API_MODE=cpanel` — ou gerar pelo workflow do GitHub
com **modo_api: pocketbase**. Nada no cPanel precisa ser desfeito.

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
| Gerar o site   | Pasta `dist/` (`npm run build`, com o modo desejado)         |
| Compactar      | Conteúdo de `dist/` + pasta `api/` + `instalar.php` num `.zip` |
| Enviar         | cPanel → Gerenciador de Arquivos → `public_html`             |
| Arquivo oculto | `.htaccess` (ativar "Mostrar arquivos ocultos" para ver)     |
| Banco de dados | Modo **pocketbase**: Skip Cloud (nada a configurar). Modo **cpanel**: MySQL do próprio cPanel, criado pelo `instalar.php` |
