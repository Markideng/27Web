import { describe, expect, it } from 'vitest';
import {
  brake, brakeAB, phaseMarket, phaseInternal, phaseFunction,
  valiaIndex, computeIndex, sensitivity, functionValueIndex,
} from './valia';

// Números do Capítulo 17 e do Apêndice B (B.2 e B.3).
describe('freio', () => {
  it('vale 1 no empate e fica entre 0 e 2', () => {
    expect(brake(1)).toBe(1);
    expect(brake(0)).toBe(0);
    expect(brake(1e9)).toBeLessThan(2);
    expect(brake(Infinity)).toBe(2);
  });
  it('forma A/B: maior e menor é melhor', () => {
    expect(brakeAB(5, 5)).toBe(1);
    expect(brakeAB(0, 5)).toBe(0);
    expect(brakeAB(0, 5, false)).toBe(2);
  });
});

describe('exemplo do Capítulo 17', () => {
  it('fase 1: a = 0,7 e b = 0,5 dá P1 = 1,40', () => {
    expect(phaseMarket(0.7, 0.5).P).toBeCloseTo(1.4, 2);
  });
  it('fase 2: 18 ÷ 12 = 1,5 e P2 = 1,20', () => {
    const r = phaseInternal(18, 12);
    expect(r.x).toBeCloseTo(1.5, 6);
    expect(r.P).toBeCloseTo(1.2, 2);
  });
  it('fase 3: x3 ≈ 0,92 e P3 ≈ 0,96', () => {
    const r = phaseFunction(0.11, 0.12, 0.1, 0.1);
    expect(r.x).toBeCloseTo(0.92, 2);
    expect(r.P).toBeCloseTo(0.96, 2);
  });
  it('produto ≈ 1,61 e Índice ≈ 1,17', () => {
    const res = computeIndex({
      use: { market: true, internal: true, function: true },
      a: 0.7, b: 0.5, r: 18, rmin: 12, W: 0.11, C: 0.12, W0: 0.1, C0: 0.1,
    });
    expect(res.ok).toBe(true);
    expect(res.product).toBeCloseTo(1.61, 2);
    expect(res.index).toBeCloseTo(1.17, 2);
  });
});

describe('casos de borda (B.2 e B.7)', () => {
  it('com b = 0,5, P1 = 2a', () => {
    expect(phaseMarket(0.3, 0.5).P).toBeCloseTo(0.6, 6);
  });
  it('perto do teto: a = 0,95 e b = 0,90 dá P1 ≈ 1,36', () => {
    expect(phaseMarket(0.95, 0.9).P).toBeCloseTo(1.36, 2);
  });
  it('aceitação total: a = 1 dá P1 = 2', () => {
    expect(phaseMarket(1, 0.5).P).toBe(2);
  });
  it('qualquer fase zero zera o Índice', () => {
    expect(valiaIndex([1.2, 0, 1.1]).index).toBe(0);
  });
  it('retorno negativo fica fora do Índice', () => {
    expect(phaseInternal(-5, 12).ok).toBe(false);
  });
  it('duas fases: raiz quadrada; uma fase: a própria fase', () => {
    expect(valiaIndex([1.44, 1]).index).toBeCloseTo(1.2, 6);
    expect(valiaIndex([0.8]).index).toBeCloseTo(0.8, 6);
  });
  it('sensibilidade devolve faixa que contém o Índice', () => {
    const i = {
      use: { market: true, internal: true, function: true },
      a: 0.7, b: 0.5, r: 18, rmin: 12, W: 0.11, C: 0.12, W0: 0.1, C0: 0.1,
    };
    const s = sensitivity(i)!;
    const idx = computeIndex(i).index!;
    expect(s.min).toBeLessThanOrEqual(idx);
    expect(s.max).toBeGreaterThanOrEqual(idx);
  });
  it('CIV: importância 10% ÷ custo 20% = 0,5', () => {
    expect(functionValueIndex(10, 20)).toBe(0.5);
  });
});
