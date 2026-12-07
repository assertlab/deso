// Monta a aplicação Express, mas NÃO chama listen().
// Assim o supertest consegue testar as rotas sem abrir uma porta de rede.
import express from 'express';
import { calcularDuracaoMinutos, validarEntrada } from './services/horas.js';
import { rel } from './services/relatorio.js';
import * as repositorio from './repositories/entradas.js';
import * as contratos from './repositories/contratos.js';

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

app.get('/relatorio/:projeto', (req, res) => {
  const contrato = contratos.buscar(req.params.projeto);
  if (!contrato) {
    return res.status(404).json({ erros: ['projeto sem contrato'] });
  }

  const relatorio = rel(
    repositorio.listar(),
    contrato.projeto,
    contrato.valorHora,
    contrato.inicioHoraExtra,
    contrato.fatorHoraExtra,
  );
  return res.json(relatorio);
});
