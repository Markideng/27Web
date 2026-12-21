// Configuração do site. SITE_URL e SITE_BASE vêm do workflow, que lê o endereço do GitHub Pages.
// Prévia:  SITE_URL=https://markideng.github.io     SITE_BASE=/27Web
// Domínio: SITE_URL=https://www.markideng.com        SITE_BASE=/
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = process.env.SITE_URL || 'https://markideng.github.io';
const base = process.env.SITE_BASE || '/27Web';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  markdown: { syntaxHighlight: false }, // o site não tem blocos de código; o Shiki usaria estilos em linha, incompatíveis com a CSP
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  // Política de segurança (CSP): o Astro põe numa <meta> o hash de cada script e estilo do site.
  // Só roda o que foi gerado pelo build; um script injetado por terceiros é bloqueado pelo navegador.
  // O GitHub Pages não permite cabeçalhos HTTP próprios, por isso a CSP vai na <meta>.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        // Formulário de contato: o Google Apps Script responde em script.google.com e redireciona
        // para script.googleusercontent.com. Se não usar o formulário, pode tirar estes dois.
        "connect-src 'self' https://script.google.com https://script.googleusercontent.com",
        "frame-src 'self'", // /tools/matriz/ mostra a ferramenta Valia Board num iframe do próprio site
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
      // Atributos style="..." (ex.: posição no livro 3D) não têm como ter hash; <style> segue com hash.
      styleDirective: { resources: [{ resource: "'self'", kind: 'element' }, { resource: "'unsafe-inline'", kind: 'attribute' }] },
    },
  },
});
