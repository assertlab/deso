// Confere as respostas do backend da Raízes Urbanas.
// Uso: com o servidor no ar (npm run dev), rode npm run conferir num segundo terminal.
// A refatoração não pode mudar nenhuma resposta: o resultado tem de ser "10 de 10 iguais".

const BASE = `http://localhost:${process.env.PORT ?? 3000}`;
const email = `voluntaria${Date.now()}@exemplo.org`; // novo a cada execução

const casos = [
  { metodo: 'GET', caminho: '/mutiroes', status: 200, texto: '3 mutirões' },
  { metodo: 'GET', caminho: '/mutiroes?comVagas=true', status: 200, texto: '2 mutirões' },
  { metodo: 'GET', caminho: '/mutiroes/3', status: 200, texto: 'Limpeza do Capibaribe' },
  { metodo: 'GET', caminho: '/mutiroes/99', status: 404, texto: 'Mutirão não encontrado' },
  {
    metodo: 'POST',
    caminho: '/mutiroes/1/inscricoes',
    corpo: { nome: 'Jo', email },
    status: 400,
    texto: 'Nome precisa ter pelo menos 3 letras',
  },
  {
    metodo: 'POST',
    caminho: '/mutiroes/1/inscricoes',
    corpo: { nome: 'Joana', email: 'joana.exemplo.org' },
    status: 400,
    texto: 'E-mail inválido',
  },
  {
    metodo: 'POST',
    caminho: '/mutiroes/99/inscricoes',
    corpo: { nome: 'Joana', email },
    status: 404,
    texto: 'Mutirão não encontrado',
  },
  {
    metodo: 'POST',
    caminho: '/mutiroes/2/inscricoes',
    corpo: { nome: 'Joana', email },
    status: 409,
    texto: 'Mutirão sem vagas',
  },
  {
    metodo: 'POST',
    caminho: '/mutiroes/3/inscricoes',
    corpo: { nome: 'Joana', email },
    status: 201,
    texto: 'inscrição criada',
  },
  {
    metodo: 'POST',
    caminho: '/mutiroes/3/inscricoes',
    corpo: { nome: 'Joana', email },
    status: 409,
    texto: 'E-mail já inscrito neste mutirão',
  },
];

function resumir(status, corpo) {
  if (Array.isArray(corpo)) return `${corpo.length} mutirões`;
  if (corpo.erro) return corpo.erro;
  if (status === 201) return 'inscrição criada';
  return corpo.nome;
}

let iguais = 0;
for (const caso of casos) {
  let resposta;
  try {
    resposta = await fetch(BASE + caso.caminho, {
      method: caso.metodo,
      headers: { 'Content-Type': 'application/json' },
      body: caso.corpo ? JSON.stringify(caso.corpo) : undefined,
    });
  } catch {
    console.error(`Servidor fora do ar em ${BASE}. Rode npm run dev em outro terminal.`);
    process.exit(1);
  }
  const texto = resumir(resposta.status, await resposta.json());
  const igual = resposta.status === caso.status && texto === caso.texto;
  if (igual) iguais++;
  const marca = igual ? 'igual    ' : 'DIFERENTE';
  console.log(
    `${marca} ${resposta.status} ${caso.metodo.padEnd(4)} ${caso.caminho.padEnd(25)} ${texto}`,
  );
  if (!igual) console.log(`          esperado: ${caso.status} ${caso.texto}`);
}

console.log(`\n${iguais} de ${casos.length} iguais`);
process.exitCode = iguais === casos.length ? 0 : 1;
