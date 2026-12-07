// Repositório em memória. No projeto da equipe, este é o arquivo que fala com o SQLite.
// O resto do código não sabe a diferença: só chama salvar, listar e limpar.

let entradas = [];
let proximoId = 1;

export function salvar(entrada) {
  const salva = { id: proximoId++, ...entrada };
  entradas.push(salva);
  return salva;
}

export function listar() {
  return [...entradas];
}

export function limpar() {
  entradas = [];
  proximoId = 1;
}
