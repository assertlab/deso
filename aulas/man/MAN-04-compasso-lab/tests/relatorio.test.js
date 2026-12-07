import { describe, it, expect } from 'vitest';
import { rel } from '../src/services/relatorio.js';

// Contrato usado em quase todos os testes.
const contrato = { projeto: 'Compasso', valorHora: 100, inicioHoraExtra: '18:00', fatorHoraExtra: 1.5 };

// Monta a chamada a partir do contrato.
function relatorio(entradas, c = contrato) {
  return rel(entradas, c.projeto, c.valorHora, c.inicioHoraExtra, c.fatorHoraExtra);
}

describe('relatório de faturamento', () => {
  it('deve cobrar 100 quando há 60 minutos antes das 18:00', () => {
    const entradas = [{ projeto: 'Compasso', inicio: '09:00', minutos: 60 }];

    expect(relatorio(entradas)).toEqual({
      projeto: 'Compasso',
      normal: { minutos: 60, valor: 100 },
      extra: { minutos: 0, valor: 0 },
      total: { minutos: 60, valor: 100 },
    });
  });

  it('deve cobrar 60 minutos quando a entrada tem 50 (blocos de 15, para cima)', () => {
    const entradas = [{ projeto: 'Compasso', inicio: '09:00', minutos: 50 }];

    expect(relatorio(entradas).normal).toEqual({ minutos: 60, valor: 100 });
  });

  it('deve cobrar 15 minutos quando a entrada tem 1 minuto', () => {
    const entradas = [{ projeto: 'Compasso', inicio: '09:00', minutos: 1 }];

    expect(relatorio(entradas).normal).toEqual({ minutos: 15, valor: 25 });
  });

  it('deve cobrar como hora normal quando a entrada começa às 17:59', () => {
    const entradas = [{ projeto: 'Compasso', inicio: '17:59', minutos: 1 }];

    expect(relatorio(entradas).normal.minutos).toBe(15);
    expect(relatorio(entradas).extra.minutos).toBe(0);
  });

  it('deve cobrar 150 por hora quando a entrada começa às 18:00', () => {
    const entradas = [{ projeto: 'Compasso', inicio: '18:00', minutos: 60 }];

    expect(relatorio(entradas).extra).toEqual({ minutos: 60, valor: 150 });
  });

  it('deve somar hora normal e hora extra no total', () => {
    const entradas = [
      { projeto: 'Compasso', inicio: '09:00', minutos: 50 },
      { projeto: 'Compasso', inicio: '19:00', minutos: 30 },
    ];

    expect(relatorio(entradas).total).toEqual({ minutos: 90, valor: 175 });
  });

  it('deve ignorar entradas de outros projetos', () => {
    const entradas = [
      { projeto: 'Compasso', inicio: '09:00', minutos: 60 },
      { projeto: 'Bússola', inicio: '09:00', minutos: 120 },
    ];

    expect(relatorio(entradas).total.minutos).toBe(60);
  });

  it('deve devolver zeros quando o projeto não tem entradas', () => {
    expect(relatorio([])).toEqual({
      projeto: 'Compasso',
      normal: { minutos: 0, valor: 0 },
      extra: { minutos: 0, valor: 0 },
      total: { minutos: 0, valor: 0 },
    });
  });
});

describe('relatório de faturamento: entradas inválidas', () => {
  it('deve lançar erro quando o valor-hora é zero', () => {
    expect(() => relatorio([], { ...contrato, valorHora: 0 })).toThrow('O valor-hora precisa ser maior que zero.');
  });

  it('deve lançar erro quando o valor-hora não é informado', () => {
    expect(() => relatorio([], { ...contrato, valorHora: undefined })).toThrow('O valor-hora precisa ser maior que zero.');
  });

  it('deve lançar erro quando as entradas não são uma lista', () => {
    expect(() => relatorio(null)).toThrow('As entradas precisam ser uma lista.');
  });
});
