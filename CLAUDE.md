# CLAUDE.md — markideng.com (repositório 27web)

Site do livro *Eu, Dis or Valia* / *Eu, Dis ou Valia*, de Marki Deng Schatzmann (selo Markideng).
Feito em Astro, publicado no GitHub Pages por GitHub Actions. Versão 1 montada em 21/12/2026.

## Regras de trabalho

1. **Todo arquivo novo vai para este repositório.**
2. **O site antigo não é editado.** Ele está em `Markideng/web` e continuará em `markideng.github.io/web/` como currículo quase oculto. Única ação permitida lá: remover o domínio no dia da troca (`docs/PUBLICAR.md`, Parte 2), com o "ok" do autor.
   Exceção autorizada pelo autor em 21/12/2026 (auditoria de segurança): limpar dados pessoais do site antigo (endereço, celular, QR do WhatsApp, PDFs de currículo, GPS das fotos) e pôr `noindex`.
3. **Não inventar** números, depoimentos, casos, fórmulas ou regras. Faltou → perguntar ao autor.
4. Depois de qualquer mudança: `npm test` e `npm run build`. Os dois precisam passar.
5. Mexeu num script de `public/projects/*/index.html`? Rode `npm run csp` antes de testar: a política de segurança de cada ferramenta lista o hash do script, e o teste falha se estiver desatualizado.
6. Nada de recurso externo (fontes, scripts, imagens) no site nem nas ferramentas: tudo fica neste repositório (`public/projects/fonts/`, `public/projects/moon-phases/vendor/`). O teste confere as ferramentas.

## Objetivos (em ordem)

1. Vender o livro: botão de compra visível sem interação em toda página.
2. Mostrar projetos e artefatos (ferramentas do livro, Fases da Lua, Miragi Flow…).
3. Currículo de forma indireta: o site antigo fica em `markideng.github.io/web/`, **sem nenhum link** a partir deste site (decisão de 21/12/2026).

Links do autor apontam para a empresa: LinkedIn `linkedin.com/company/markideng/`, e-mail `markideng@markideng.com`.

## Idiomas

Inglês na raiz (`/`), português em `/pt/`, mesmos caminhos. Termos: EN "Valia Yardstick", "Valia Matrix" e "Valia Index"; PT "Matriz Valia" e "Índice Valia" (decisões do autor de 21/12/2026; "Matrix" no inglês). Ficam em `TERMS`, em `src/data/site.ts`.

## Onde está cada coisa

| Arquivo | O que tem |
|---|---|
| `src/data/site.ts` | Lojas e links (ASINs do KDP), termos, projetos, contato. **O autor edita aqui.** |
| `src/data/book-content.ts` | Glossário, sumário, "O que levar deste livro", "Sobre o autor" (fonte: K17) |
| `src/lib/valia.ts` | Contas do Índice (Apêndice B): freio `P = 2x/(1+x)`, fases, produto, raiz, sensibilidade, CIV |
| `src/lib/valia.test.ts` | Testes com os números do livro (Cap. 17: 1,40 · 1,20 · 0,96 → 1,61 → 1,17) |
| `src/views/*.astro` | Páginas (uma view serve EN e PT) |
| `src/pages/` e `src/pages/pt/` | Rotas finas que chamam as views |
| `src/components/` | Cabeçalho, rodapé, botões de compra, livro 3D, carrossel 3D |
| `.github/workflows/deploy.yml` | Build e publicação; o endereço vem das configurações do Pages (`configure-pages`); variáveis `SITE_URL`/`SITE_BASE` têm prioridade |
| `docs/PUBLICAR.md` | Passo a passo da prévia e da troca de domínio |
| `docs/contact-form.gs` | Google Apps Script do formulário de contato |
| `scripts/tool-csp.mjs` | Calcula a CSP das ferramentas (`npm run csp`) |
| `public/projects/fonts/` | Fontes das ferramentas (sem Google Fonts); `README.md` da pasta diz a origem e as licenças |

## Regras das ferramentas (do livro)

- **Régua (Cap. 7):** Valia declarada antes (o quê, para quem, até quando), tolerância (0 = sim/não). Abaixo = Disvalia mesmo que tenha melhorado em relação ao passado. Acima = Euvalia buscada; só é Euvalia depois de verificada.
- **Matriz Valia (Cap. 16):** colunas = esferas; linhas fixas +5…+1 e −1…−5; Valia entre +1 e −1, sem linha; cada célula é texto; −5 interrompe, não entra em média; toda Euvalia buscada tem a sua Disvalia na mesma coluna (aviso); assinada e datada antes de imprimir; versão de bolso +2…−2.
- **Valia Index (Cap. 17 e Apêndice B):** portão do −5 primeiro; vetor antes do agregado; fase abaixo de 1 aparece mesmo com Índice acima de 1; retorno negativo fica fora; sensibilidade ±20% nas referências; CIV à parte, fora do Índice. Pesos (B.4), faixa-alvo (B.5) e cenário (B.6) ainda não: dependem das equações exatas do autor.

## Regras de conteúdo

- Sem depoimentos até haver endosso real.
- Não expor empresas ou pessoas com quem o autor trabalhou. Exemplo de empresa = hipótese.
- Matriz e Índice = proposta do autor, ainda não validada em campo (aviso em todas as ferramentas).
- "Valor" com V maiúsculo quando for o conceito; valores de exemplo em USD; apartes entre travessões (—).

## Pendências

- [x] Link da UICLAP (loja.uiclap.com/titulo/ua240561).
- [ ] URL do formulário de contato.
- [ ] Títulos dos capítulos em inglês: conferir com a edição em inglês (`CONTENTS.en`).
- [ ] Textos de chamada (home e página do livro) são rascunho: o autor aprova ou troca.
- [x] Miragi Flow copiado para `public/projects/miragi-flow/`.
- [x] Fases da Lua copiado para `public/projects/moon-phases/`.
- [x] ValiaMatrix copiado para `public/projects/valia-matrix/` (fonte: `Markideng/Projects`, pasta ValiaMatrix); é a ferramenta da página `/tools/matriz/` (decisão de 21/12/2026). A cópia aceita `?lang=pt|en`.
- [ ] Troca de domínio até 30/12 (`docs/PUBLICAR.md`, Parte 2).
- [ ] Segurança, a fazer pelo autor (auditoria de 21/12/2026):
  - DNS no registrador: TXT `_github-pages-challenge-Markideng` (verificar o domínio no GitHub Pages), TXT `_dmarc` (`v=DMARC1; p=none; rua=mailto:markideng@markideng.com`), CAA.
  - GitHub: verificação em duas etapas na conta, "Enforce HTTPS" no Pages, proteção da `main`, alertas do Dependabot e secret scanning ligados.
  - Formulário: ao publicar `docs/contact-form.gs`, usar "Nova versão" da implantação existente (a URL não muda) e colar a URL em `CONTACT_ENDPOINT`.
  - Site antigo (`Markideng/web`): aplicar `limpeza-site-antigo.patch` com `git am --keep-cr` (ou dar acesso de escrita ao app Claude nesse repositório).
