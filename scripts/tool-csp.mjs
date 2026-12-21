// Política de segurança (CSP) das ferramentas em public/projects/*/index.html.
//
// Cada ferramenta é uma página única, com o script dentro dela. A CSP vai numa <meta> e só deixa rodar
// os scripts cujo hash (SHA-256) está listado. Por isso, SEMPRE que você mudar um script de uma
// ferramenta, rode:
//
//     npm run csp
//
// O comando recalcula os hashes e reescreve a <meta>. O teste (npm test) avisa se você esquecer.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const PROJECTS_DIR = join(ROOT, 'public', 'projects');

const META_RE = /<meta\s+http-equiv=["']Content-Security-Policy["'][^>]*>/i;
const CHARSET_RE = /<meta\s+charset=[^>]*>/i;
// Script em linha = <script ...> sem atributo src. (Inclui o importmap, que a CSP também confere.)
const INLINE_SCRIPT_RE = /<script\b(?![^>]*\bsrc\s*=)[^>]*>([\s\S]*?)<\/script>/gi;

export function inlineScriptHashes(html) {
  const hashes = new Set();
  for (const m of html.matchAll(INLINE_SCRIPT_RE)) {
    hashes.add(`'sha256-${createHash('sha256').update(m[1], 'utf8').digest('base64')}'`);
  }
  return [...hashes];
}

/** A política esperada para uma página, a partir dos scripts que ela tem hoje. */
export function expectedCsp(html) {
  const usesModules = /<script\b[^>]*\btype=["']module["']/i.test(html);
  const script = [...(usesModules ? ["'self'"] : []), ...inlineScriptHashes(html)].join(' ');
  return [
    "default-src 'none'",
    `script-src ${script}`,
    "style-src 'self' 'unsafe-inline'",
    "font-src 'self'",
    "img-src 'self' data: blob:",
    "connect-src 'none'",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
  ].join('; ');
}

export function metaTag(html) {
  return `<meta http-equiv="Content-Security-Policy" content="${expectedCsp(html)}">`;
}

export function currentCsp(html) {
  const m = html.match(META_RE);
  const c = m && m[0].match(/content=("([^"]*)"|'([^']*)')/i);
  return c ? (c[2] ?? c[3]) : null;
}

export function toolPages() {
  return readdirSync(PROJECTS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(join(PROJECTS_DIR, d.name, 'index.html')))
    .map((d) => join(PROJECTS_DIR, d.name, 'index.html'));
}

export function withCsp(html) {
  const tag = metaTag(html);
  if (META_RE.test(html)) return html.replace(META_RE, () => tag);
  if (CHARSET_RE.test(html)) return html.replace(CHARSET_RE, (m) => `${m}\n${tag}`);
  throw new Error('Página sem <meta charset>: não sei onde pôr a CSP.');
}

// Rodando direto (npm run csp): reescreve as páginas.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  let changed = 0;
  for (const file of toolPages()) {
    const before = readFileSync(file, 'utf8');
    const after = withCsp(before);
    if (after !== before) { writeFileSync(file, after); changed++; console.log('CSP atualizada:', file.replace(ROOT + '/', '')); }
  }
  console.log(changed ? `${changed} página(s) atualizada(s).` : 'CSP já estava em dia.');
}
