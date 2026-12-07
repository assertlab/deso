import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import { app } from '../src/app.js';
import { limpar } from '../src/repositories/entradas.js';

describe('GET /relatorio/:projeto', () => {
  beforeEach(() => {
    limpar(); // cada teste começa com o repositório vazio
  });

  it('deve responder 200 com o relatório do projeto', async () => {
    await request(app).post('/time-entry').send({ projeto: 'Compasso', inicio: '09:00', fim: '09:50' });
    await request(app).post('/time-entry').send({ projeto: 'Compasso', inicio: '19:00', fim: '19:30' });

    const resposta = await request(app).get('/relatorio/Compasso');

    expect(resposta.status).toBe(200);
    expect(resposta.body).toEqual({
      projeto: 'Compasso',
      normal: { minutos: 60, valor: 100 },
      extra: { minutos: 30, valor: 75 },
      total: { minutos: 90, valor: 175 },
    });
  });

  it('deve responder 404 quando o projeto não tem contrato', async () => {
    const resposta = await request(app).get('/relatorio/Desconhecido');

    expect(resposta.status).toBe(404);
    expect(resposta.body.erros).toEqual(['projeto sem contrato']);
  });
});
