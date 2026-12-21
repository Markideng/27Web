import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// cleanFlow vive dentro de public/projects/miragi-flow/index.html (página única).
// Aqui extraímos esse trecho e o rodamos isolado, sem navegador.
const html = readFileSync(join(process.cwd(), 'public/projects/miragi-flow/index.html'), 'utf8');
const pick = (re: RegExp) => {
  const m = html.match(re);
  if (!m) throw new Error(`Miragi Flow: não achei ${re}. O trecho foi renomeado? Atualize este teste.`);
  return m[0];
};
const body = html.slice(html.indexOf('/* [cleanFlow:início]'), html.indexOf('/* [cleanFlow:fim] */'));
if (!body) throw new Error('Miragi Flow: marcadores [cleanFlow:início]/[cleanFlow:fim] não encontrados.');
const consts = ['T', 'LC', 'DIST', 'ARROW', 'STYLE'].map((n) => pick(new RegExp(`^const ${n}=.*$`, 'm'))).join('\n');
// eslint-disable-next-line no-new-func
const cleanFlow = new Function(`${consts}\n${body}\nreturn cleanFlow;`)() as (j: unknown) => any;

const flow = () => ({
  meta: { title: 'Compras', sub: '', ver: 'v1', owner: 'TI' },
  lanes: [{ id: 'L0', name: 'Área', color: '#2457d6', h: 140 }],
  cols: [{ id: 'C0', name: 'Fase', w: 240 }],
  nodes: [
    { id: 's1', type: 'start', label: 'Início', lane: 'L0', col: 'C0', x: 40, y: 70, w: 40, h: 40, tone: '', desc: '', sim: { arr: 'exp', mean: 45, unit: 'min', lim: '' } },
    { id: 't1', type: 'task', label: 'Fazer', lane: 'L0', col: 'C0', x: 160, y: 70, w: 130, h: 64, tone: 'warn', desc: 'obs', sim: { dist: 'tri', a: 5, b: 10, c: 20, unit: 'min', res: 'Analista', qty: 1, cap: 1 } },
  ],
  edges: [{ id: 'e1', from: { node: 's1', port: 'rm' }, to: { node: 't1', port: 'lm' }, label: 'ok', style: 'ortho', arrow: 'end', dash: false, prob: 30 }],
});
const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v));

describe('Miragi Flow: cleanFlow', () => {
  it('mantém um fluxo legítimo sem perder nada', () => {
    expect(clone(cleanFlow(clone(flow())))).toEqual(flow());
  });

  it('troca cor com código por uma cor da paleta', () => {
    const j = flow(); j.lanes[0].color = 'red" onload="alert(1)" x="';
    expect(cleanFlow(j).lanes[0].color).toBe('#2457d6');
    const k = flow(); (k.lanes[0] as any).color = ['#aaaaaa'];
    expect(cleanFlow(k).lanes[0].color).toBe('#2457d6');
  });

  it('descarta nós, arestas e portas com identificador malicioso', () => {
    const j = flow(); j.nodes[1].id = 't1" onmouseover="x" y="';
    const r = cleanFlow(j);
    expect(r.nodes.map((n: any) => n.id)).toEqual(['s1']);
    expect(r.edges).toEqual([]); // a aresta apontava para o nó descartado
    const k = flow(); k.edges[0].id = 'e" x="';
    expect(cleanFlow(k).edges).toEqual([]);
    const m = flow(); m.edges[0].from.port = 'rm" x="';
    expect(cleanFlow(m).edges).toEqual([]);
  });

  it('rejeita o arquivo se raia ou fase tiver identificador malicioso', () => {
    const j = flow(); j.lanes[0].id = 'a"><script>';
    expect(cleanFlow(j)).toBeNull();
    const k = flow(); k.cols[0].id = 'C0" onclick="x';
    expect(cleanFlow(k)).toBeNull();
  });

  it('só aceita números onde há números', () => {
    const j = flow(); (j.nodes[1] as any).x = '0" onfocus="x'; (j.cols[0] as any).w = '1" onclick="x';
    const r = cleanFlow(j);
    expect(typeof r.nodes[1].x).toBe('number');
    expect(r.cols[0].w).toBe(240);
  });

  it('ignora tipo, traçado, seta e simulação fora da lista', () => {
    const j = flow(); (j.nodes[1] as any).type = '__proto__'; (j.edges[0] as any).style = '__proto__'; (j.edges[0] as any).arrow = 'x';
    const r = cleanFlow(j);
    expect(r.nodes.some((n: any) => n.id === 't1')).toBe(false);
    const k = flow(); (k.edges[0] as any).style = '__proto__'; (k.edges[0] as any).arrow = 'x';
    const rk = cleanFlow(k);
    expect(rk.edges[0].style).toBe('ortho');
    expect(rk.edges[0].arrow).toBe('end');
    const m = flow(); (m.nodes[1] as any).sim = { dist: 'zzz', unit: '<img>', a: { x: 1 }, b: '7' };
    const rm = cleanFlow(m).nodes[1].sim;
    expect(rm).toEqual({ b: '7' });
  });

  it('recusa estruturas inválidas ou grandes demais', () => {
    for (const v of [null, [], 'x', 1, {}, { lanes: [], cols: [], nodes: [], edges: [] }]) expect(cleanFlow(v)).toBeNull();
    const j = flow(); (j as any).nodes = new Array(3001).fill(0);
    expect(cleanFlow(j)).toBeNull();
  });
});
