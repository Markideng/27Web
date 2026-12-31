// =====================================================================
// DADOS DO SITE — o autor edita aqui. Uma linha muda o site inteiro.
// =====================================================================

export type Lang = 'en' | 'pt';

export const AUTHOR = 'Marki Deng Schatzmann';
export const IMPRINT = 'Markideng';
export const YEAR = 2026;

/** Termos autorais. EN: "Valia Matrix" e "Valia Index" (decisões do autor de 21/12/2026). */
export const TERMS = {
  en: { matriz: 'Valia Matrix', index: 'Valia Index', method: 'Valia Method' },
  pt: { matriz: 'Matriz Valia', index: 'Índice Valia', method: 'Método Valia' },
} as const;

/** Lojas. Os links usam o ASIN do painel do KDP (formato amazon.com/dp/ASIN). */
/** best: destaque (botão dourado com brilho e selo). */
export interface StoreLink { label: string; href: string; note?: string; best?: boolean; flag?: 'us' }

export const BOOK = {
  en: {
    title: 'Eu, Dis or Valia',
    subtitle: 'The spectrum of Value in human decisions',
    release: 'December 31, 2026',
    stores: [
      { label: 'Kindle eBook', href: 'https://www.amazon.com/dp/B0HWZJ3K3K' },
      { label: 'Paperback', href: 'https://www.amazon.com/dp/B0HX4BN3K7' },
      { label: 'Hardcover', href: 'https://www.amazon.com/dp/B0HX23F4Z5' },
    ] as StoreLink[],
    /** Imagens em /public/img. Vazio = capa desenhada em CSS. */
    coverImage: 'cover-en.jpg',  // frente (da capa dura em inglês)
    backImage: 'back-en.jpg',    // contracapa
    spineImage: 'spine-en.jpg',  // lombada
  },
  pt: {
    title: 'Eu, Dis ou Valia',
    subtitle: 'O espectro do Valor nas decisões humanas',
    release: '31 de dezembro de 2026',
    stores: [
      // Impresso pela UICLAP (ISBN 978-65-02-60627-8): em destaque, sem selo (autor, 31/12/2026).
      { label: 'Livro físico (UICLAP)', href: 'https://loja.uiclap.com/titulo/ua240561', best: true },
      { label: 'E-book Kindle', href: 'https://www.amazon.com.br/dp/B0HWZ9H6RW' },
      // Capa comum pelo KDP: o ASIN é o ISBN-10 (650260627X = 978-65-02-60627-8). Painel do KDP de 23/12/2026.
      // Vendido na amazon.com (EUA): não entrega no Brasil. Selo com bandeira (autor, 31/12/2026).
      { label: 'Capa comum', href: 'https://www.amazon.com/dp/650260627X', note: 'Amazon.com · EUA', flag: 'us' },
    ] as StoreLink[],
    // Mesma capa nas duas línguas (decisão do autor, 21/12/2026).
    coverImage: 'cover-en.jpg',
    backImage: 'back-en.jpg',
    spineImage: 'spine-en.jpg',
    isbnPrint: '978-65-02-60627-8',
  },
};

/** A outra edição, mostrada como linha secundária. */
export const OTHER_EDITION = {
  en: { label: 'Também em português', href: BOOK.pt.stores.find((s) => s.label.includes('Kindle'))!.href },
  pt: { label: 'Also in English', href: BOOK.en.stores[0].href },
};

export const LINKS = {
  /** Todo link do autor aponta para a empresa (decisão de 21/12/2026). */
  linkedin: 'https://www.linkedin.com/company/markideng/',
  email: 'markideng@markideng.com',
};

/**
 * Formulário de contato: URL do Google Apps Script publicado (ver docs/contact-form.gs).
 * Vazio = o site mostra só o botão do LinkedIn.
 */
export const CONTACT_ENDPOINT = '';

export const PROJECTS = [
  {
    slug: 'moon-phases',
    // Cópia local em public/projects/moon-phases/ (independente do claude.ai).
    url: '/projects/moon-phases/',
    en: {
      name: 'Moon Phase Simulator',
      blurb: 'Simulates the phases of the Moon for a chosen location.',
    },
    pt: {
      name: 'Simulador de Fases da Lua',
      blurb: 'Simula as fases da Lua para a localização escolhida.',
    },
    tags: ['Astronomy', 'Simulation'],
  },
  {
    slug: 'miragi-flow',
    // Cópia local em public/projects/miragi-flow/ (independente do claude.ai).
    url: '/projects/miragi-flow/',
    en: {
      name: 'Miragi Flow',
      blurb: 'Process flow editor with swimlanes by area, columns by phase, BPMN elements and snapping connectors.',
    },
    pt: {
      name: 'Miragi Flow',
      blurb: 'Editor de fluxos de processo com raias por área, colunas por fase, elementos BPMN e conectores com encaixe.',
    },
    tags: ['Process', 'BPMN'],
  },
  {
    slug: 'valia-matrix',
    // Cópia local em public/projects/valia-matrix/ (fonte: Markideng/Projects, pasta ValiaMatrix).
    url: '/projects/valia-matrix/',
    en: {
      name: 'Valia Matrix Board',
      blurb: 'Interactive board for the Valia Matrix: spheres as columns, scale from +5 to −5, draggable cards, Backlog, JSON save and PDF export.',
    },
    pt: {
      name: 'Quadro da Matriz Valia',
      blurb: 'Quadro interativo da Matriz Valia: esferas nas colunas, escala de +5 a −5, cartões arrastáveis, Backlog, salvar em JSON e exportar PDF.',
    },
    tags: ['Valia Matrix', 'Board'],
  },
];

/**
 * Verificação do Google Search Console e do Bing Webmaster Tools.
 * Cole aqui só o código do "content" da meta tag que eles mostram (sem aspas extras).
 */
export const SEARCH_VERIFICATION = { google: '', bing: '' };
