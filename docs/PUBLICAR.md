# Publicar o site — passo a passo

O site novo fica no repositório **Markideng/27web**. O site atual (currículo) fica no **Markideng/web** e não é editado.

---

## Parte 1 — Pôr a prévia no ar (hoje)

1. Abra **github.com/Markideng/27web → Settings → Pages**.
2. Em **Build and deployment → Source**, escolha **GitHub Actions**.
3. Abra a aba **Actions**. O fluxo **Deploy** roda sozinho a cada envio para a `main` (ou clique em **Run workflow**).
4. Quando ficar verde, a prévia está em **https://markideng.github.io/27web/**.
   - Inglês: `/27web/` · Português: `/27web/pt/`.
5. Confira a lista da Parte 3.

O `markideng.com` continua mostrando o site antigo enquanto isso.

---

## Parte 2 — Trocar o domínio (até 30/12)

Um domínio só pode estar num repositório por vez. Faça na ordem.

1. **Markideng/web → Settings → Pages → Custom domain → Remove.**
   O GitHub apaga o arquivo `CNAME` desse repositório. O `index.html` e as imagens não mudam.
   O site antigo passa a abrir em **https://markideng.github.io/web/**.
2. **Markideng/27web → Settings → Secrets and variables → Actions → aba Variables → New repository variable.** Crie duas:
   - `SITE_URL` = `https://markideng.com`
   - `SITE_BASE` = `/`
3. **Markideng/27web → Settings → Pages → Custom domain:** digite `markideng.com` e clique **Save**. Espere a verificação de DNS ficar verde.
4. **Markideng/27web → Actions → Deploy → Run workflow** (para gerar o site com o endereço novo).
5. Quando o certificado sair (pode levar alguns minutos), marque **Enforce HTTPS** em Settings → Pages.
6. Teste: `markideng.com`, `markideng.com/pt/`, `markideng.github.io/web/`.

DNS: não mexa. Os registros atuais já apontam para o GitHub.

**Para desfazer:** remova o domínio do 27web, apague as duas variáveis e devolva `markideng.com` ao repositório `web` (Settings → Pages → Custom domain).

---

## Parte 3 — Lista de conferência

- [ ] Botões da Amazon abrem a página certa (Kindle EN, capa comum, capa dura, Kindle PT).
- [ ] O carrossel 3D gira com o mouse, com o dedo e com as setas do teclado.
- [ ] Régua, Matriz Valia e Valia Index funcionam no celular.
- [ ] O exemplo do Capítulo 17 dá 1,40 · 1,20 · 0,96 → 1,61 → 1,17.
- [ ] A prévia do link no LinkedIn mostra a imagem do livro (LinkedIn Post Inspector).
- [ ] O site antigo abre completo em `markideng.github.io/web/`.

---

## Parte 4 — O que você preenche em `src/data/site.ts`

| Item | Onde |
|---|---|
| Link do livro na UICLAP | `BOOK.pt.stores` → segundo item, campo `href` |
| Capas reais | Salve `cover-en.jpg` e `cover-pt.jpg` em `public/img/` e escreva o nome em `coverImage` |
| Miragi Flow público | `PROJECTS` → `miragi-flow` → `url` |
| Formulário de contato | Publique `docs/contact-form.gs` e cole a URL em `CONTACT_ENDPOINT` |
| Títulos dos capítulos em inglês | `src/data/book-content.ts` → `CONTENTS.en` |

Depois de editar: envie para a `main`. O site se atualiza sozinho em 1 ou 2 minutos.

---

## Rodar no seu computador

```bash
npm install
npm run dev        # abre em http://localhost:4321/27web/
npm test           # confere as contas do Índice com os números do livro
npm run build      # gera a pasta dist/
```
