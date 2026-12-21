// Contas do Método Valia — Capítulo 17 e Apêndice B do livro.
// As equações do Apêndice B estão em imagem no manuscrito; as formas abaixo
// reproduzem todos os exemplos numéricos do próprio apêndice (ver valia.test.ts).

export type PhaseKey = 'market' | 'internal' | 'function';

/** Freio (B.2): prende a razão entre 0 e 2, com o empate em 1. */
export function brake(x: number): number {
  if (!Number.isFinite(x)) return x > 0 ? 2 : 0;
  if (x <= 0) return 0;
  return (2 * x) / (1 + x);
}

/** Freio escrito com valor obtido A e referência B. */
export function brakeAB(A: number, B: number, higherIsBetter = true): number {
  if (A + B === 0) return NaN;
  return higherIsBetter ? (2 * A) / (A + B) : (2 * B) / (A + B);
}

export interface PhaseResult {
  ok: boolean;
  error?: 'range' | 'negative' | 'zero-ref' | 'missing';
  x?: number;
  P?: number;
  diff?: number; // só na fase 1: a − b
}

const isNum = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);

/** Fase 1 — mercado ("quem quer"): razão de chances entre a e b. */
export function phaseMarket(a: number, b: number): PhaseResult {
  if (!isNum(a) || !isNum(b)) return { ok: false, error: 'missing' };
  if (a < 0 || a > 1 || b <= 0 || b >= 1) return { ok: false, error: 'range' };
  if (a === 1) return { ok: true, x: Infinity, P: 2, diff: a - b };
  const x = (a / (1 - a)) / (b / (1 - b));
  return { ok: true, x, P: brake(x), diff: a - b };
}

/** Fase 2 — interna ("o que rende"): retorno ÷ retorno mínimo, na mesma base. */
export function phaseInternal(r: number, rmin: number): PhaseResult {
  if (!isNum(r) || !isNum(rmin)) return { ok: false, error: 'missing' };
  if (r < 0) return { ok: false, error: 'negative' };
  if (rmin <= 0) return { ok: false, error: 'zero-ref' };
  const x = r / rmin;
  return { ok: true, x, P: brake(x) };
}

/** Fase 3 — função ("o que entrega"): (W ÷ C) ÷ (W0 ÷ C0). */
export function phaseFunction(W: number, C: number, W0: number, C0: number): PhaseResult {
  if (![W, C, W0, C0].every(isNum)) return { ok: false, error: 'missing' };
  if (W < 0 || C <= 0 || W0 <= 0 || C0 <= 0) return { ok: false, error: 'range' };
  const x = (W / C) / (W0 / C0);
  return { ok: true, x, P: brake(x) };
}

/** B.3: produto das fases e Índice = raiz n-ésima (3 fases → cúbica). */
export function valiaIndex(Ps: number[]): { product: number; index: number } {
  if (Ps.length === 0) return { product: NaN, index: NaN };
  const product = Ps.reduce((acc, p) => acc * p, 1);
  if (Ps.some((p) => p === 0)) return { product: 0, index: 0 };
  return { product, index: Math.pow(product, 1 / Ps.length) };
}

export interface IndexInputs {
  use: Record<PhaseKey, boolean>;
  a: number; b: number;
  r: number; rmin: number;
  W: number; C: number; W0: number; C0: number;
}

export interface IndexResult {
  phases: Partial<Record<PhaseKey, PhaseResult>>;
  ok: boolean;
  product?: number;
  index?: number;
}

export function computeIndex(i: IndexInputs): IndexResult {
  const phases: IndexResult['phases'] = {};
  if (i.use.market) phases.market = phaseMarket(i.a, i.b);
  if (i.use.internal) phases.internal = phaseInternal(i.r, i.rmin);
  if (i.use.function) phases.function = phaseFunction(i.W, i.C, i.W0, i.C0);
  const list = Object.values(phases) as PhaseResult[];
  const ok = list.length > 0 && list.every((p) => p.ok);
  if (!ok) return { phases, ok };
  const { product, index } = valiaIndex(list.map((p) => p.P as number));
  return { phases, ok, product, index };
}

/** B.7: varia cada referência (b, rmin, W0/C0) em −20%, 0 e +20% e devolve a faixa do Índice. */
export function sensitivity(i: IndexInputs, pct = 0.2): { min: number; max: number } | null {
  const base = computeIndex(i);
  if (!base.ok) return null;
  const f = [1 - pct, 1, 1 + pct];
  let min = Infinity;
  let max = -Infinity;
  for (const fb of f) for (const fr of f) for (const fw of f) {
    const v = computeIndex({
      ...i,
      b: Math.min(0.999, Math.max(0.001, i.b * fb)),
      rmin: i.rmin * fr,
      W0: i.W0 * fw,
    });
    if (v.ok && v.index !== undefined) {
      min = Math.min(min, v.index);
      max = Math.max(max, v.index);
    }
  }
  return { min, max };
}

/** Diagnóstico por função (CIV): IV = importância (%) ÷ custo alocado (%). Não entra no Índice. */
export function functionValueIndex(importance: number, costShare: number): number {
  if (!isNum(importance) || !isNum(costShare) || costShare <= 0) return NaN;
  return importance / costShare;
}

/** Leitura de uma fase ou do Índice contra a referência 1. */
export function reading(p: number, eps = 0.005): 'below' | 'tie' | 'above' {
  if (Math.abs(p - 1) < eps) return 'tie';
  return p < 1 ? 'below' : 'above';
}
