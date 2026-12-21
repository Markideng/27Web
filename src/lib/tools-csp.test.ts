import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
// @ts-expect-error módulo .mjs sem tipos
import { toolPages, currentCsp, expectedCsp } from '../../scripts/tool-csp.mjs';

const pages: string[] = toolPages();

describe('Ferramentas (public/projects): política de segurança', () => {
  it('encontra as ferramentas', () => {
    expect(pages.length).toBeGreaterThanOrEqual(3);
  });

  for (const file of pages) {
    const name = file.split('/').slice(-2)[0];
    const html = readFileSync(file, 'utf8');

    it(`${name}: a CSP lista o hash de todos os scripts (se falhar, rode: npm run csp)`, () => {
      expect(currentCsp(html), 'página sem CSP: rode npm run csp').not.toBeNull();
      expect(currentCsp(html)).toBe(expectedCsp(html));
    });

    it(`${name}: não carrega nada de endereço externo`, () => {
      const resources = [
        ...html.matchAll(/<(?:script|img|iframe|source|audio|video)\b[^>]*\ssrc\s*=\s*["']?(https?:)?\/\//gi),
        ...html.matchAll(/<link\b[^>]*\shref\s*=\s*["']?(https?:)?\/\//gi),
        ...html.matchAll(/@import\s+(?:url\()?["']?https?:/gi),
        ...html.matchAll(/url\(\s*["']?https?:/gi),
        ...html.matchAll(/<script type="importmap">[^<]*https?:/gi),
      ].map((m) => m[0].slice(0, 80));
      expect(resources).toEqual([]);
    });

    it(`${name}: sem manipulador de evento em linha nem eval`, () => {
      expect(html).not.toMatch(/<[a-z][^>]*\son(?:click|load|error|change|input|submit|mouse\w+|key\w+|pointer\w+)\s*=/i);
      expect(html).not.toMatch(/\beval\(|new Function\(/);
    });
  }
});
