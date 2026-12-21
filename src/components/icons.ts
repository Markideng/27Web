// Ícones de traço, herdam a cor do texto.
const s = (d: string) => `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;

export const ICONS = {
  book: s('<path d="M8 8h14a4 4 0 0 1 4 4v28a3 3 0 0 0-3-3H8z"/><path d="M40 8H26a4 4 0 0 0-4 4v28a3 3 0 0 1 3-3h15z"/><path d="M31 15l3-4 3 4-3 5z"/>'),
  tools: s('<rect x="6" y="18" width="36" height="12" rx="2"/><path d="M12 18v5M18 18v3M24 18v5M30 18v3M36 18v5"/><path d="M14 36l-4 6M34 36l4 6M24 36v6"/><path d="M24 6l4 6h-8z"/>'),
  projects: s('<circle cx="24" cy="24" r="15"/><path d="M24 9a15 15 0 0 0 0 30a9 15 0 0 1 0-30z" fill="currentColor" opacity=".35"/><path d="M6 42l8-8M42 6l-6 6"/>'),
  author: s('<circle cx="24" cy="16" r="7"/><path d="M10 41c1.5-8 7-12 14-12s12.5 4 14 12"/><path d="M36 9l3-3M38 15h4"/>'),
  ruler: s('<rect x="4" y="18" width="40" height="12" rx="2"/><path d="M10 18v6M16 18v4M22 18v6M28 18v4M34 18v6M40 18v4"/>'),
  matriz: s('<rect x="6" y="6" width="36" height="36" rx="3"/><path d="M6 18h36M6 30h36M18 6v36M30 6v36"/><path d="M6 36h36" stroke-dasharray="2 3"/>'),
  index: s('<path d="M8 38h32"/><path d="M12 38V26M20 38V18M28 38V22M36 38V12"/><path d="M8 24h32" stroke-dasharray="3 3"/>'),
};
