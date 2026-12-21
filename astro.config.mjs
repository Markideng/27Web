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
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
});
