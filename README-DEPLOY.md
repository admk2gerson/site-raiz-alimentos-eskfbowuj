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

## Sobre o banco de dados

As páginas **/produtos** (lista de produtos) e **/cadastrar** (cadastro de novos produtos) leem e
gravam dados no banco da Skip Cloud. O site já está configurado com o endereço desse banco, então
**não é preciso configurar nada no cPanel** para isso.

- ✅ um produto cadastrado em `/cadastrar` aparece em `/produtos`;
- ✅ a página inicial (`/`) não depende do banco: a seção "Preferidos da casa" é fixa no código.

---

## Atualizando o site depois

Sempre que o site for alterado pelo desenvolvedor:

1. Gere os arquivos de novo (etapa 1) — ou peça a versão nova;
2. Apague o conteúdo antigo de `public_html` (etapa 3.3);
3. Envie e extraia o novo `.zip` (etapa 3.4 e 3.5);
4. Refaça o teste final (etapa 5).

---

## Resumo rápido

| O que          | Onde                                                       |
| -------------- | ---------------------------------------------------------- |
| Gerar o site   | Pasta `dist/` (com `npm install` e `npm run build`)        |
| Compactar      | Conteúdo de `dist/` (incluindo o `.htaccess`) em um `.zip` |
| Enviar         | cPanel → Gerenciador de Arquivos → `public_html`           |
| Arquivo oculto | `.htaccess` (ativar "Mostrar arquivos ocultos" para ver)   |
| Banco de dados | Skip Cloud, acessado automaticamente pelo site             |
