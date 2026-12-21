# Publicar o site — passo a passo

O site novo fica no repositório **Markideng/27web**. O site atual (currículo) fica no **Markideng/web** e não é editado.

---

## Parte 1 — Pôr a prévia no ar (hoje)

1. Abra **github.com/Markideng/27web → Settings → Pages**.
2. Em **Build and deployment → Source**, escolha **GitHub Actions**.
3. Abra a aba **Actions**. O fluxo **Deploy** roda sozinho a cada envio para a `main` (ou clique em **Run workflow**).
4. Quando ficar verde, a prévia está em **https://markideng.github.io/27Web/**.
   - Inglês: `/27web/` · Português: `/27web/pt/`.
5. Confira a lista da Parte 3.

O `markideng.com` continua mostrando o site antigo enquanto isso.

---

## Parte 2 — Trocar o domínio para www.markideng.com (até 30/12)

O site já se ajusta sozinho ao endereço: o build lê o domínio das configurações do Pages.
Não precisa criar variáveis. Um domínio só pode estar num repositório por vez, então faça na ordem.

1. **Conferir o DNS** (no painel onde o domínio markideng.com foi registrado):
   - `www` → registro **CNAME** apontando para `markideng.github.io`
   - raiz (`@`) → registros **A** para `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   Se os dois já existem, não mexa em nada.
2. **Markideng/web → Settings → Pages → Custom domain → Remove.**
   O site antigo continua inteiro em **https://markideng.github.io/web/** (sem link a partir do site novo).
3. **Markideng/27Web → Settings → Pages → Custom domain:** digite `www.markideng.com` → **Save**.
   Espere o "DNS check successful" ficar verde. O GitHub passa a mandar `markideng.com` para `www.markideng.com`.
4. **Markideng/27Web → Actions → Deploy → Run workflow → Run workflow.**
   Em 1 ou 2 minutos o site é gerado com o endereço novo.
5. Quando o certificado sair (minutos, às vezes até 1 hora), marque **Enforce HTTPS** em Settings → Pages.
6. Teste: `https://www.markideng.com`, `https://markideng.com` (deve ir para o www), `https://www.markideng.com/pt/` e `https://markideng.github.io/web/`.

**Para desfazer:** apague o domínio no 27Web, devolva `markideng.com` ao repositório `web` e rode o Deploy de novo.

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
npm run dev        # abre em http://localhost:4321/27Web/
npm test           # confere as contas do Índice com os números do livro
npm run build      # gera a pasta dist/
```
