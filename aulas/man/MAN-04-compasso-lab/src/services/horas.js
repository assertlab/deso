// Regras de negócio do Compasso: horas trabalhadas por projeto.
// Funções puras: recebem dados, devolvem resultado, não tocam em banco nem em HTTP.

const FORMATO_HORA = /^([01]\d|2[0-3]):([0-5]\d)$/;
const LIMITE_DESCRICAO = 200;

export function paraMinutos(hora) {
  const partes = FORMATO_HORA.exec(hora);
  if (!partes) {
    throw new Error(`Hora inválida: "${hora}". Use o formato HH:MM.`);
  }
  return Number(partes[1]) * 60 + Number(partes[2]);
}

export function calcularDuracaoMinutos(inicio, fim) {
  const duracao = paraMinutos(fim) - paraMinutos(inicio);
  if (duracao <= 0) {
    throw new Error('O fim precisa ser depois do início.');
  }
  return duracao;
}

export function totalPorProjeto(entradas) {
  const totais = {};
  for (const entrada of entradas) {
    totais[entrada.projeto] = (totais[entrada.projeto] ?? 0) + entrada.minutos;
  }
  return totais;
}

export function validarEntrada(dados) {
  const erros = [];
  if (!dados?.projeto) erros.push('projeto é obrigatório');
  if (!dados?.inicio) erros.push('inicio é obrigatório');
  if (!dados?.fim) erros.push('fim é obrigatório');
  if (dados?.descricao && dados.descricao.length > LIMITE_DESCRICAO) {
    erros.push(`descricao passa de ${LIMITE_DESCRICAO} caracteres`);
  }
  return erros;
}
