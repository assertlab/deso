// Monta a aplicação Express, mas NÃO chama listen().
// Assim o supertest consegue testar as rotas sem abrir uma porta de rede.
import express from 'express';
import { calcularDuracaoMinutos, totalPorProjeto, validarEntrada } from './services/horas.js';
import * as repositorio from './repositories/entradas.js';

export const app = express();
app.use(express.json());

app.post('/time-entry', (req, res) => {
  const erros = validarEntrada(req.body);
  if (erros.length > 0) {
    return res.status(400).json({ erros });
  }

  const { projeto, inicio, fim, descricao = '' } = req.body;
  try {
    const minutos = calcularDuracaoMinutos(inicio, fim);
    const entrada = repositorio.salvar({ projeto, inicio, fim, descricao, minutos });
    return res.status(201).json(entrada);
  } catch (erro) {
    return res.status(400).json({ erros: [erro.message] });
  }
});

app.get('/time-entry/totais', (req, res) => {
  res.json(totalPorProjeto(repositorio.listar()));
});
