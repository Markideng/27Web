import type { Lang } from '../data/site';

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Caminho interno com o base do site. path começa com '/'. */
export function u(path: string): string {
  return `${BASE}${path}`;
}

/** Caminho no idioma pedido. path é o caminho em inglês ('/book/'). */
export function lp(lang: Lang, path: string): string {
  return lang === 'en' ? u(path) : u(`/pt${path}`);
}
