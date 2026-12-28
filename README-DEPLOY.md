# Como publicar o site da Raiz Alimentos na sua hospedagem (cPanel / FTP)

Este guia é para quem **não é programador**: ele explica, passo a passo, como colocar o site no ar
na sua hospedagem própria (o painel cPanel da sua empresa de hospedagem, ou qualquer servidor
Apache via FTP).

O site é um "site estático": ele é gerado como um conjunto de arquivos (`.html`, `.css`, `.js`,
imagens) que você sobe para a hospedagem. Não precisa instalar nada no servidor.

---

## Passo 1 — Gerar os arquivos do site (o "build")

O build de produção já vem pronto na pasta `dist/` do projeto, gerada pelo comando:

```bash
npm install
npm run build
```

> Se você não tem Node.js no computador, peça o conteúdo da pasta `dist/` para quem desenvolveu o
> site — é esse conteúdo exato que vai para a hospedagem.

Ao terminar, a pasta `dist/` conterá:

- `index.html` — a página principal;
- uma pasta `assets/` — os arquivos de CSS, JavaScript e as fotos;
- `.htaccess` — as regras que fazem as páginas `/produtos`, `/sobre` e `/cadastrar` funcionarem
  (explicado no passo 3).

---

## Passo 2 — Acessar o gerenciador de arquivos do cPanel

1. Entre no cPanel da sua hospedagem (o endereço, usuário e senha vêm no e-mail da hospedagem).
2. Abra o **Gerenciador de Arquivos** (File Manager).
3. Entre na pasta **`public_html`** — é ali que o site fica visível no seu domínio.

Se o seu domínio é, por exemplo, `raizalimentos.com.br`, tudo o que estiver dentro de
`public_html` aparece em `https://raizalimentos.com.br`.

---

## Passo 3 — Subir os arquivos

1. No cPanel, dentro de `public_html`, clique em **Enviar** (Upload) e mande **todo o conteúdo de
   dentro da pasta `dist/`** — ou seja, o `index.html`, a pasta `assets/` e o `.htaccess`.
   - **Importante:** envie o _conteúdo_ da pasta `dist/`, não a pasta `dist/` em si. O
     `index.html` precisa ficar direto dentro de `public_html`.
2. Se preferir usar **FTP** (FileZilla, WinSCP etc.): conecte com os dados da hospedagem e arraste
   o conteúdo de `dist/` para dentro de `public_html`.
3. Confirme que o arquivo **`.htaccess`** foi enviado. Por arquivos que começam com ponto ficarem
   "ocultos" em alguns gerenciadores, use no File Manager a opção **Configurações → Mostrar
   arquivos ocultos (dotfiles)** para vê-lo.

### Para que serve o `.htaccess`?

O site tem várias páginas (Início, `/produtos`, `/sobre` e `/cadastrar`), mas no servidor existe
apenas um arquivo `index.html`. O `.htaccess` diz ao servidor Apache: "quando alguém pedir
`/produtos` ou `/sobre`, e esse arquivo não existir, entregue o `index.html`".

**Sem esse arquivo**, recarregar a página, por exemplo, `https://seusite.com.br/produtos`
(pressionar F5, ou abrir o link direto) daria um **erro 404**. Com o `.htaccess` no lugar, tudo
funciona normalmente.

O `.htaccess` serve para servidores **Apache** (o mais comum em hospedagens brasileiras/cPanel).
Em outras plataformas o arquivo é diferente:

- **LiteSpeed** (comum em cPanel também): o mesmo `.htaccess` funciona.
- **Nginx**: em vez do `.htaccess`, configure `try_files $uri $uri/ /index.html;`.
- **Vercel / Netlify / Cloudflare Pages**: não use o `.htaccess`; essas plataformas já fazem o
  redirecionamento de SPA automaticamente (tudo cai no `index.html`).

---

## Passo 4 — Pronto, teste

Abra `https://seusite.com.br` no navegador. Depois teste:

- clicar em **Produtos** e **Sobre** no menu;
- recarregar a página (F5) dentro de `/produtos` — não pode dar 404;
- o formulário de **/cadastrar** (detalhes abaixo).

Se a página abrir "em branco", o mais comum é ter enviado a pasta `dist/` inteira em vez do
conteúdo dela — veja o Passo 3.

---

## Sobre o banco de dados (importante)

Duas páginas do site leem informações do **banco de dados da Skip Cloud**:

- **/produtos** — a lista completa de produtos;
- **/cadastrar** — o formulário de cadastro de novos produtos.

Isso **funciona normalmente com o site na sua hospedagem**: o site já está configurado para falar
diretamente com o banco na Skip Cloud, que fica acessível publicamente na internet, de onde o site
estiver. Ou seja:

- ✅ você cadastra um produto novo em `https://seusite.com.br/cadastrar`;
- ✅ ele aparece na hora (ou no próximo carregamento) em `https://seusite.com.br/produtos`;
- ✅ a home (`/`) **não depende do banco**: a seção "Preferidos da casa" é fixa no código, então
  abre mesmo se a internet ou o banco estiverem fora do ar.

Não é preciso configurar nada no cPanel para isso — é tudo resolvido no próprio site.

---

## E se eu quiser um site 100% estático, sem banco?

É possível. Aí o site não lê nem grava nada em banco nenhum:

1. Na home, nada muda — a seção "Preferidos da casa" já é fixa no código.
2. A página **/produtos** passaria a precisar da lista de produtos escrita direto no código (como a
   home já faz), e o cadastro em **/cadastrar** deixaria de existir (ou viraria apenas um botão de
   WhatsApp/e-mail para pedidos).
3. Para isso, é só pedir ao desenvolvedor: "deixe o site 100% estático, sem banco". O resto da
   publicação (passos deste guia) é exatamente igual.

---

## Resumo rápido

| O que            | Onde                                           |
| ---------------- | ---------------------------------------------- |
| Build do site    | pasta `dist/` (gerada com `npm run build`)     |
| Onde subir       | `public_html` do cPanel (conteúdo de `dist/`)  |
| Arquivo especial | `.htaccess` (vem junto na pasta `dist/`)       |
| Banco de dados   | Skip Cloud, acessado automaticamente pelo site |
| Precisa instalar | Nada no servidor                               |
