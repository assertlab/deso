---
id: ARQ-06
titulo: "Workshop de arquitetura: camadas e princípios no projeto real"
tipo: qui
publico: aluno
status: ativo
blocos: 2
pre_requisitos: [ARQ-01, ARQ-02, FUN-03]
stakeholder: nao
entregaveis:
  - "Backend da equipe separado em routes, controllers, services e repositories, com app.js e server.js, por pull request"
  - "docs/arquitetura.md com as camadas, o caminho de uma requisição e as violações encontradas"
  - "docs/adr/ADR-001-organizar-backend-em-camadas.md no formato Nygard"
fontes:
  - "Garcia, Engenharia de Software em Dimensões — Cap. 14 (seções 14.1.1–14.1.2): princípios de arquitetura e integração no design"
  - "Valente, Engenharia de Software Moderna — Cap. 5 — Princípios de Projeto: coesão, acoplamento, ocultamento de informação"
  - "Valente, Engenharia de Software Moderna — Cap. 7 — Arquitetura: camadas e MVC"
  - "Nygard, M. Documenting Architecture Decisions (2011)"
  - "Documentação oficial do Express: Routing e express.Router (expressjs.com)"
---

# ARQ-06 — Laboratório

## Workshop de arquitetura: camadas e princípios no projeto real

**CIN0136: Desenvolvimento de Software | CIn-UFPE**

---

Neste laboratório você leva as camadas e os princípios de design para o código. Primeiro, em dupla, você reorganiza um backend pequeno da ONG Raízes Urbanas, escrito todo num arquivo só. Depois, com a equipe, faz o mesmo no backend do projeto e registra a decisão num ADR.

São dois blocos de 50 minutos. Cada passo da refatoração termina com um comando que confere se o backend continua respondendo igual. Se a sua tela mostra o mesmo resultado do material, siga em frente.

---

## Objetivos

Ao final do laboratório, você será capaz de:

1. Identificar, num backend Express, o que pertence a cada camada (rotas, controllers, serviços, repositórios)
2. Nomear violações de separação de responsabilidades, coesão, acoplamento e nomes significativos em código real
3. Refatorar um backend em passos pequenos, conferindo a cada passo que o comportamento não mudou
4. Separar a montagem da aplicação (`app.js`) do ponto de entrada que abre a porta (`server.js`)
5. Registrar uma decisão de arquitetura num ADR no formato Nygard

---

## Pré-requisitos

- **[ARQ-01 (Introdução ao design e à arquitetura de software (3 camadas))](ARQ-01-introducao-arquitetura-web.md):** as três camadas (apresentação, lógica, dados) e o MVC na camada de lógica.
- **[ARQ-02 (O que são APIs + princípios de design)](ARQ-02-apis-principios-design.md):** routes → controllers → services → repositories, os quatro princípios, a estrutura de pastas e o ADR no formato Nygard (seção 7).
- **[FUN-03 (Nivelamento JavaScript e ambiente Node/Express)](../fun/FUN-03-nivelamento-javascript-node-express.md):** módulos `import`/`export`, uma rota Express e o `curl`. O exemplo deste laboratório continua os mutirões de FUN-03.
- **No computador:** Node.js 22.13 ou mais recente, npm, Git e VS Code. O repositório da equipe clonado, com o backend em `backend/` rodando.

---

## Preparação (antes do laboratório)

Confira as versões no terminal:

```bash
node --version
npm --version
```

Resultado esperado: `node` mostra `v22.13.0` ou um número maior; `npm` mostra `10` ou mais.

Com a equipe:

- [ ] Os pull requests prontos estão revisados e com merge na `main`. A refatoração mexe em quase todo o backend; PR antigo aberto vira conflito depois.
- [ ] Cada pessoa atualizou a `main` local (`git switch main` e `git pull`) e roda o backend com `npm run dev`.

---

## Como trabalhar em dupla

No Bloco 1, uma pessoa digita (**piloto**); a outra lê, pergunta e confere (**navegador**). Troquem de papel a cada passo. O navegador tem uma pergunta fixa: *"este trecho está na camada certa?"*

---

## Bloco 1 (50 min) — Do arquivo único às camadas

### Abertura (5 min)

O professor abre com uma pergunta sobre o projeto: no backend da sua equipe, onde está hoje a regra "não inscrever em mutirão lotado", ou a regra mais importante do produto de vocês? Formem as duplas e decidam quem começa como piloto.

### Passo 0 — Preparar o backend da Raízes Urbanas (5 min)

A pasta [`ARQ-06-raizes-lab`](ARQ-06-raizes-lab/) do repositório da disciplina traz um backend pequeno da ONG Raízes Urbanas: lista de mutirões e inscrição de voluntários. Ele funciona, mas está todo num arquivo, `src/server.js`. Copie a pasta para o seu computador, fora do repositório da disciplina e do repositório da equipe, e instale as dependências:

```bash
git clone --depth 1 https://github.com/assertlab/deso.git
cp -R deso/aulas/arq/ARQ-06-raizes-lab .
cd ARQ-06-raizes-lab
npm install
```

> No Windows (PowerShell), troque a segunda linha por `Copy-Item -Recurse deso/aulas/arq/ARQ-06-raizes-lab .`

O comando termina com `found 0 vulnerabilities`. Suba o servidor:

```bash
npm run dev
```

Resultado esperado:

```
Raízes Urbanas ouvindo em http://localhost:3000
```

Deixe esse terminal aberto. Com `npm run dev`, o servidor reinicia sozinho a cada arquivo salvo.

Num **segundo** terminal, na mesma pasta, rode a conferência:

```bash
npm run conferir
```

O `conferir.js` faz dez requisições ao servidor e compara cada resposta com a resposta original. Você não precisa ler o código dele. Resultado esperado:

```
igual     200 GET  /mutiroes                 3 mutirões
igual     200 GET  /mutiroes?comVagas=true   2 mutirões
igual     200 GET  /mutiroes/3               Limpeza do Capibaribe
igual     404 GET  /mutiroes/99              Mutirão não encontrado
igual     400 POST /mutiroes/1/inscricoes    Nome precisa ter pelo menos 3 letras
igual     400 POST /mutiroes/1/inscricoes    E-mail inválido
igual     404 POST /mutiroes/99/inscricoes   Mutirão não encontrado
igual     409 POST /mutiroes/2/inscricoes    Mutirão sem vagas
igual     201 POST /mutiroes/3/inscricoes    inscrição criada
igual     409 POST /mutiroes/3/inscricoes    E-mail já inscrito neste mutirão

10 de 10 iguais
```

Essa é a regra do laboratório: **refatorar é mudar a organização do código sem mudar o que ele faz.** Depois de cada passo, a conferência tem de continuar dando `10 de 10 iguais`.

<details>
<summary><strong>Alternativa: montar a pasta à mão</strong> (se não conseguir copiar a pasta)</summary>

Crie a pasta e entre nela:

```bash
mkdir ARQ-06-raizes-lab
cd ARQ-06-raizes-lab
mkdir src
```

Crie os arquivos abaixo, com o caminho indicado acima de cada um. Depois, rode `npm install` e volte para "Suba o servidor".

**Arquivo:** `ARQ-06-raizes-lab/package.json`

```json
{
  "name": "arq-06-raizes-lab",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "start": "node src/server.js",
    "dev": "node --watch src/server.js",
    "conferir": "node conferir.js"
  },
  "dependencies": {
    "express": "^5.3.0"
  }
}
```

**Arquivo:** `ARQ-06-raizes-lab/.gitignore`

```
node_modules/
```

**Arquivo:** `ARQ-06-raizes-lab/src/server.js` (o mesmo da Fase 1, abaixo)

**Arquivo:** `ARQ-06-raizes-lab/conferir.js`

```js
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
```

</details>

### Fase 1 — Diagnóstico: onde estão as camadas? (10 min)

Abra `src/server.js` no VS Code e leia com a dupla. Os números de linha aparecem à esquerda do editor.

**Arquivo:** `ARQ-06-raizes-lab/src/server.js`

```js
// Backend da ONG Raízes Urbanas: mutirões e inscrições de voluntários.
// Funciona, mas está tudo neste arquivo. É o ponto de partida do laboratório.
import express from 'express';

const app = express();
app.use(express.json());

const db = {
  mutiroes: [
    { id: 1, nome: 'Plantio na Jaqueira', vagas: 20, inscritos: 15 },
    { id: 2, nome: 'Horta da Escola Municipal', vagas: 10, inscritos: 10 },
    { id: 3, nome: 'Limpeza do Capibaribe', vagas: 30, inscritos: 8 },
  ],
  inscricoes: [],
};

app.get('/mutiroes', (req, res) => {
  if (req.query.comVagas === 'true') {
    return res.json(db.mutiroes.filter((m) => m.vagas - m.inscritos > 0));
  }
  return res.json(db.mutiroes);
});

app.get('/mutiroes/:id', (req, res) => {
  const m = db.mutiroes.find((x) => x.id === Number(req.params.id));
  if (!m) return res.status(404).json({ erro: 'Mutirão não encontrado' });
  return res.json(m);
});

app.post('/mutiroes/:id/inscricoes', (req, res) => {
  const b = req.body ?? {};
  if (!b.nome || b.nome.trim().length < 3) {
    return res.status(400).json({ erro: 'Nome precisa ter pelo menos 3 letras' });
  }
  if (!b.email || !b.email.includes('@')) {
    return res.status(400).json({ erro: 'E-mail inválido' });
  }
  const m = db.mutiroes.find((x) => x.id === Number(req.params.id));
  if (!m) return res.status(404).json({ erro: 'Mutirão não encontrado' });
  const x = m.vagas - m.inscritos;
  if (x <= 0) return res.status(409).json({ erro: 'Mutirão sem vagas' });
  if (db.inscricoes.some((i) => i.mutiraoId === m.id && i.email === b.email)) {
    return res.status(409).json({ erro: 'E-mail já inscrito neste mutirão' });
  }
  const i = { id: db.inscricoes.length + 1, mutiraoId: m.id, nome: b.nome.trim(), email: b.email };
  db.inscricoes.push(i);
  m.inscritos++;
  return res.status(201).json(i);
});

const porta = process.env.PORT ?? 3000;
app.listen(porta, (erro) => {
  if (erro) throw erro; // por exemplo, porta ocupada (EADDRINUSE)
  console.log(`Raízes Urbanas ouvindo em http://localhost:${porta}`);
});
```

Preencha a tabela com pelo menos quatro problemas. Use os nomes dos princípios de ARQ-02: separação de responsabilidades, coesão, acoplamento, nomes significativos.

| Linhas | O que o trecho faz | Camada a que pertence | Princípio violado |
|---|---|---|---|
| | | | |
| | | | |
| | | | |
| | | | |

Perguntas para guiar a leitura:

- O handler do `POST` (linhas 30 a 49) tem quantas razões para mudar?
- Quantos trechos conhecem o formato do objeto `db`? Se os dados fossem para um banco, quantos lugares mudariam?
- A regra "o mutirão tem vaga" aparece em quantos lugares? Ela está escrita do mesmo jeito em todos?
- O que querem dizer `m`, `x`, `b`, `i` e o número `3`?

### Fase 2 — Refatoração em três passos (25 min)

Você vai chegar à estrutura de pastas de ARQ-02:

```
src/
├── app.js            ← monta a aplicação: middlewares e rotas
├── server.js         ← abre a porta (só ele)
├── routes/           ← quais endereços existem
├── controllers/      ← traduz HTTP em chamadas ao serviço, e o resultado em HTTP
├── services/         ← as regras de negócio
└── repositories/     ← onde os dados ficam
```

A ordem é de baixo para cima: primeiro os dados, depois as regras, por fim as rotas. Cada camada só conhece a camada logo abaixo.

#### Passo 1 — Camada de dados (8 min)

Crie a pasta:

```bash
mkdir src/repositories
```

**Arquivo:** `ARQ-06-raizes-lab/src/repositories/mutiroes.js`

```js
// Camada de dados: só este arquivo sabe como mutirões e inscrições são guardados.
// Hoje é um array em memória. Com um banco de dados, só este arquivo muda.

const mutiroes = [
  { id: 1, nome: 'Plantio na Jaqueira', vagas: 20, inscritos: 15 },
  { id: 2, nome: 'Horta da Escola Municipal', vagas: 10, inscritos: 10 },
  { id: 3, nome: 'Limpeza do Capibaribe', vagas: 30, inscritos: 8 },
];
const inscricoes = [];

export function listarMutiroes() {
  return mutiroes;
}

export function buscarMutirao(id) {
  return mutiroes.find((mutirao) => mutirao.id === id);
}

export function buscarInscricao(mutiraoId, email) {
  return inscricoes.find(
    (inscricao) => inscricao.mutiraoId === mutiraoId && inscricao.email === email,
  );
}

export function salvarInscricao({ mutiraoId, nome, email }) {
  const inscricao = { id: inscricoes.length + 1, mutiraoId, nome, email };
  inscricoes.push(inscricao);
  buscarMutirao(mutiraoId).inscritos += 1;
  return inscricao;
}
```

Agora o `server.js` deixa de mexer nos arrays e passa a chamar o repositório. Substitua o arquivo inteiro:

**Arquivo:** `ARQ-06-raizes-lab/src/server.js`

```js
// Backend da ONG Raízes Urbanas: mutirões e inscrições de voluntários.
// Passo 1: os dados saíram daqui e foram para repositories/mutiroes.js.
import express from 'express';
import * as repositorio from './repositories/mutiroes.js';

const app = express();
app.use(express.json());

app.get('/mutiroes', (req, res) => {
  const mutiroes = repositorio.listarMutiroes();
  if (req.query.comVagas === 'true') {
    return res.json(mutiroes.filter((m) => m.vagas - m.inscritos > 0));
  }
  return res.json(mutiroes);
});

app.get('/mutiroes/:id', (req, res) => {
  const m = repositorio.buscarMutirao(Number(req.params.id));
  if (!m) return res.status(404).json({ erro: 'Mutirão não encontrado' });
  return res.json(m);
});

app.post('/mutiroes/:id/inscricoes', (req, res) => {
  const b = req.body ?? {};
  if (!b.nome || b.nome.trim().length < 3) {
    return res.status(400).json({ erro: 'Nome precisa ter pelo menos 3 letras' });
  }
  if (!b.email || !b.email.includes('@')) {
    return res.status(400).json({ erro: 'E-mail inválido' });
  }
  const m = repositorio.buscarMutirao(Number(req.params.id));
  if (!m) return res.status(404).json({ erro: 'Mutirão não encontrado' });
  const x = m.vagas - m.inscritos;
  if (x <= 0) return res.status(409).json({ erro: 'Mutirão sem vagas' });
  if (repositorio.buscarInscricao(m.id, b.email)) {
    return res.status(409).json({ erro: 'E-mail já inscrito neste mutirão' });
  }
  const i = repositorio.salvarInscricao({ mutiraoId: m.id, nome: b.nome.trim(), email: b.email });
  return res.status(201).json(i);
});

const porta = process.env.PORT ?? 3000;
app.listen(porta, (erro) => {
  if (erro) throw erro; // por exemplo, porta ocupada (EADDRINUSE)
  console.log(`Raízes Urbanas ouvindo em http://localhost:${porta}`);
});
```

Salve. O servidor reinicia sozinho. No segundo terminal, rode `npm run conferir`. Resultado esperado: `10 de 10 iguais`.

`import * as repositorio` junta tudo o que o arquivo exporta num objeto só. Quem lê `repositorio.buscarMutirao(...)` sabe de onde a função vem.

#### Passo 2 — Camada de lógica e controller (10 min)

Crie as pastas:

```bash
mkdir src/services src/controllers
```

> No Windows (PowerShell), separe as pastas com vírgula: `mkdir src/services, src/controllers`.

O serviço guarda as regras. Ele não conhece `req`, `res` nem status HTTP: quando uma regra falha, ele lança um erro com um **tipo**, e o controller decide o status.

**Arquivo:** `ARQ-06-raizes-lab/src/services/mutiroes.js`

```js
// Camada de lógica: as regras dos mutirões.
// Não sabe nada de HTTP (req, res, status) nem de como os dados são guardados.
import * as repositorio from '../repositories/mutiroes.js';

const TAMANHO_MINIMO_DO_NOME = 3;

// Erro de regra de negócio. O tipo diz o que deu errado; o controller escolhe o status HTTP.
function erroDeNegocio(tipo, mensagem) {
  const erro = new Error(mensagem);
  erro.tipo = tipo; // 'validacao', 'nao-encontrado' ou 'conflito'
  return erro;
}

export function temVagas(mutirao) {
  return mutirao.inscritos < mutirao.vagas;
}

export function listarMutiroes({ somenteComVagas = false } = {}) {
  const mutiroes = repositorio.listarMutiroes();
  return somenteComVagas ? mutiroes.filter(temVagas) : mutiroes;
}

export function buscarMutirao(id) {
  const mutirao = repositorio.buscarMutirao(id);
  if (!mutirao) throw erroDeNegocio('nao-encontrado', 'Mutirão não encontrado');
  return mutirao;
}

export function validarInscricao({ nome, email } = {}) {
  if (!nome || nome.trim().length < TAMANHO_MINIMO_DO_NOME) {
    return `Nome precisa ter pelo menos ${TAMANHO_MINIMO_DO_NOME} letras`;
  }
  if (!email || !email.includes('@')) return 'E-mail inválido';
  return null;
}

export function inscrever(mutiraoId, dados) {
  const problema = validarInscricao(dados);
  if (problema) throw erroDeNegocio('validacao', problema);

  const mutirao = buscarMutirao(mutiraoId);
  if (!temVagas(mutirao)) throw erroDeNegocio('conflito', 'Mutirão sem vagas');
  if (repositorio.buscarInscricao(mutiraoId, dados.email)) {
    throw erroDeNegocio('conflito', 'E-mail já inscrito neste mutirão');
  }

  return repositorio.salvarInscricao({ mutiraoId, nome: dados.nome.trim(), email: dados.email });
}
```

Repare em `temVagas`: a regra que aparecia em dois lugares, escrita de dois jeitos, agora tem um nome e um lugar só.

**Arquivo:** `ARQ-06-raizes-lab/src/controllers/mutiroes.js`

```js
// Controller: traduz a requisição HTTP numa chamada ao serviço
// e traduz o resultado (ou o erro) numa resposta HTTP.
import * as servico from '../services/mutiroes.js';

const STATUS_POR_TIPO_DE_ERRO = {
  validacao: 400,
  'nao-encontrado': 404,
  conflito: 409,
};

function responderErro(res, erro) {
  const status = STATUS_POR_TIPO_DE_ERRO[erro.tipo];
  if (!status) throw erro; // erro inesperado: o Express responde 500
  return res.status(status).json({ erro: erro.message });
}

export function listar(req, res) {
  const somenteComVagas = req.query.comVagas === 'true';
  res.json(servico.listarMutiroes({ somenteComVagas }));
}

export function buscar(req, res) {
  try {
    res.json(servico.buscarMutirao(Number(req.params.id)));
  } catch (erro) {
    responderErro(res, erro);
  }
}

export function inscrever(req, res) {
  try {
    const inscricao = servico.inscrever(Number(req.params.id), req.body);
    res.status(201).json(inscricao);
  } catch (erro) {
    responderErro(res, erro);
  }
}
```

O `try { ... } catch (erro) { ... }` executa o bloco do `try`; se alguma função lá dentro lançar um erro, a execução pula para o `catch`, com o erro na variável.

Substitua o `server.js` inteiro. Agora ele só liga cada endereço a uma função do controller:

**Arquivo:** `ARQ-06-raizes-lab/src/server.js`

```js
// Backend da ONG Raízes Urbanas: mutirões e inscrições de voluntários.
// Passo 2: as regras foram para services/ e o tratamento de HTTP para controllers/.
import express from 'express';
import * as controller from './controllers/mutiroes.js';

const app = express();
app.use(express.json());

app.get('/mutiroes', controller.listar);
app.get('/mutiroes/:id', controller.buscar);
app.post('/mutiroes/:id/inscricoes', controller.inscrever);

const porta = process.env.PORT ?? 3000;
app.listen(porta, (erro) => {
  if (erro) throw erro; // por exemplo, porta ocupada (EADDRINUSE)
  console.log(`Raízes Urbanas ouvindo em http://localhost:${porta}`);
});
```

Rode `npm run conferir`. Resultado esperado: `10 de 10 iguais`.

**Veja a conferência acusar.** Uma conferência que nunca acusou nada pode não estar conferindo. No controller, troque `conflito: 409` por `conflito: 400`, salve e rode `npm run conferir` de novo:

```
igual     200 GET  /mutiroes                 3 mutirões
igual     200 GET  /mutiroes?comVagas=true   2 mutirões
igual     200 GET  /mutiroes/3               Limpeza do Capibaribe
igual     404 GET  /mutiroes/99              Mutirão não encontrado
igual     400 POST /mutiroes/1/inscricoes    Nome precisa ter pelo menos 3 letras
igual     400 POST /mutiroes/1/inscricoes    E-mail inválido
igual     404 POST /mutiroes/99/inscricoes   Mutirão não encontrado
DIFERENTE 400 POST /mutiroes/2/inscricoes    Mutirão sem vagas
          esperado: 409 Mutirão sem vagas
igual     201 POST /mutiroes/3/inscricoes    inscrição criada
DIFERENTE 400 POST /mutiroes/3/inscricoes    E-mail já inscrito neste mutirão
          esperado: 409 E-mail já inscrito neste mutirão

8 de 10 iguais
```

A versão do npm pode acrescentar linhas de erro no fim, porque o comando terminou com falha. Volte para `conflito: 409` e confira os `10 de 10 iguais`.

#### Passo 3 — Rotas e ponto de entrada (7 min)

Crie a pasta:

```bash
mkdir src/routes
```

O `Router` do Express é um grupo de rotas. Os caminhos dentro dele são relativos ao endereço em que ele for montado: aqui, `'/'` vira `/mutiroes`.

**Arquivo:** `ARQ-06-raizes-lab/src/routes/mutiroes.js`

```js
// Rotas: dizem quais endereços existem e qual função do controller atende cada um. Só isso.
import { Router } from 'express';
import * as controller from '../controllers/mutiroes.js';

export const rotasMutiroes = Router();

rotasMutiroes.get('/', controller.listar);
rotasMutiroes.get('/:id', controller.buscar);
rotasMutiroes.post('/:id/inscricoes', controller.inscrever);
```

O `app.js` monta a aplicação, mas não abre a porta:

**Arquivo:** `ARQ-06-raizes-lab/src/app.js`

```js
// Monta a aplicação: middlewares e rotas. Não abre porta de rede.
import express from 'express';
import { rotasMutiroes } from './routes/mutiroes.js';

export const app = express();
app.use(express.json());

app.use('/mutiroes', rotasMutiroes);
```

O `server.js` fica só com a porta. Substitua o arquivo inteiro:

**Arquivo:** `ARQ-06-raizes-lab/src/server.js`

```js
// Ponto de entrada: só este arquivo abre a porta.
import { app } from './app.js';

const porta = process.env.PORT ?? 3000;
app.listen(porta, (erro) => {
  if (erro) throw erro; // por exemplo, porta ocupada (EADDRINUSE)
  console.log(`Raízes Urbanas ouvindo em http://localhost:${porta}`);
});
```

Rode `npm run conferir`. Resultado esperado: `10 de 10 iguais`.

Por que separar `app.js` e `server.js`? Montar a aplicação e abrir uma porta de rede são duas responsabilidades. Com a aplicação num arquivo que só exporta o `app`, outro código pode usá-la sem abrir porta nenhuma. É isso que permite testar as rotas sem subir o servidor, como no laboratório de testes ([TES-03 (Laboratório de testes com Vitest)](../tes/TES-03-laboratorio-vitest.md)).

Confira a estrutura final:

```
src/
├── app.js
├── controllers/mutiroes.js
├── repositories/mutiroes.js
├── routes/mutiroes.js
├── server.js
└── services/mutiroes.js
```

### Sua vez 1 (5 min)

A coordenação da ONG quer ver os nomes dos inscritos num mutirão: `GET /mutiroes/:id/inscricoes`. A resposta é uma lista de nomes, como `["Joana"]`. Para um mutirão que não existe, a resposta é `404` com `Mutirão não encontrado`.

Implemente a rota passando pelas quatro camadas, de baixo para cima. Antes de começar, combine com a dupla o que muda em cada arquivo.

Para testar, salve os arquivos e peça a lista:

```bash
curl http://localhost:3000/mutiroes/3/inscricoes
```

> No Windows (PowerShell), escreva `curl.exe` no lugar de `curl`.

Resultado esperado: `[]`. O servidor acabou de reiniciar e ninguém se inscreveu ainda. Rode `npm run conferir`: ele inscreve a voluntária Joana no mutirão 3, e as dez respostas antigas continuam iguais. Peça a lista de novo. Resultado esperado: `["Joana"]`.

> **Sua vez 2** *(opcional, se sobrar tempo)*. Desenhe em Mermaid o diagrama de sequência do `POST /mutiroes/2/inscricoes` (mutirão sem vagas), como o de ARQ-02. Quais participantes a requisição atravessa? Qual camada decide que a resposta é `409`?

---

## Bloco 2 (50 min) — O backend da equipe

Agora a equipe inteira trabalha junta no repositório do projeto. Junte as duplas num só grupo.

### Fase 3 — Mapear o projeto (10 min)

Abram o `backend/src/server.js` da equipe e respondam juntos, com as perguntas da Fase 1:

- Que rotas existem? Para cada uma, onde está a regra de negócio e onde estão os dados?
- Que violações vocês reconhecem? Anotem pelo menos três, com o princípio violado.
- Escolham uma rota do produto, ligada a uma história do backlog. Ela vai ser a primeira a passar pelas quatro camadas.

Antes de mexer no código, guardem as respostas atuais de duas ou três rotas, com `curl -i` (em PowerShell, `curl.exe -i`). Exemplo com a rota `GET /saude`:

```bash
curl -i http://localhost:3000/saude
```

Elas vão para a descrição do pull request da refatoração. Depois de refatorar, as respostas têm de ser as mesmas.

### Fase 4 — Refatorar e documentar (30 min)

A equipe se divide em dois grupos, que trabalham ao mesmo tempo.

**Grupo da refatoração (um par).** Durante esta fase, só este par mexe em `backend/src/`.

1. Crie a branch:

   ```bash
   git switch main
   git pull
   git switch -c refactor/camadas-backend
   ```

2. Separe `app.js` e `server.js`, como no Passo 3. O `server.js` fica só com o `listen()`.
3. Crie `routes/`, `controllers/`, `services/` e `repositories/` e leve para as camadas a rota escolhida na Fase 3, como nos Passos 1 a 3. Se o backend usa um banco de dados, o código que monta e roda as consultas vai para `repositories/`.
4. Leve as outras rotas, uma por vez, se houver tempo. A rota `GET /saude` não tem regra nem dados e pode ficar direto no `app.js`.
5. A cada rota levada, repita os `curl` da Fase 3 e rode `npm run lint` dentro de `backend/`.
6. Faça o commit e o push, e abra o pull request com as respostas da Fase 3 na descrição.

**Grupo da documentação (o resto da equipe).** Numa branch própria, `docs/arquitetura`, criada a partir da `main`:

1. Crie `docs/arquitetura.md` com o modelo de "O que registrar". Preencha as camadas, o caminho da rota escolhida e as violações da Fase 3.
2. Crie `docs/adr/ADR-001-organizar-backend-em-camadas.md` no formato Nygard, com o modelo de "O que registrar". O [ADR-002 do Compasso](../../exemplos/adr/ADR-002-usar-monolito-modular.md) registra uma decisão parecida e serve de referência de tamanho e tom.
3. Faça o commit e o push, e abra o pull request.

A refatoração toda pode não caber em 30 minutos. O mínimo é `app.js` separado do `server.js` e uma rota passando pelas quatro camadas. Cada rota que ficar para depois vira um cartão no quadro: "Levar a rota `<rota>` para as camadas".

### Fase 5 — Revisão e merge (10 min)

1. O grupo da documentação revisa o pull request da refatoração: roda o backend na branch, repete os `curl` e confere que as respostas batem com a descrição do PR.
2. O grupo da refatoração revisa o pull request da documentação: o ADR descreve o que foi feito no código? As violações listadas são as que vocês viram?
3. Merge dos dois pull requests. Cada pessoa atualiza a `main` local e roda o backend.

A partir daqui, código novo entra na camada certa: rota em `routes/`, tratamento de HTTP em `controllers/`, regra em `services/`, dados em `repositories/`. A sessão de desenvolvimento que segue costuma ter essa regra como regra do dia.

---

## O que registrar

### `docs/arquitetura.md`

Modelo (troque o texto entre `< >`):

```markdown
# Arquitetura

## Camadas

| Camada | Tecnologia | Onde fica no repositório |
|---|---|---|
| Apresentação | <ex.: React com Vite, ou "ainda não existe"> | <ex.: frontend/src/> |
| Lógica | Node.js com Express | backend/src/routes, controllers, services |
| Dados | <ex.: array em memória, SQLite> | backend/src/repositories |

## Caminho de uma requisição

História: "<título do cartão>"
Rota: `<MÉTODO /caminho>`

1. `routes/<arquivo>.js`: <qual rota>
2. `controllers/<arquivo>.js`: <qual função; que status devolve>
3. `services/<arquivo>.js`: <qual regra aplica>
4. `repositories/<arquivo>.js`: <que dado lê ou grava>

## Violações encontradas

| Onde | Princípio | O que fizemos |
|---|---|---|
| <arquivo e linhas> | <separação de responsabilidades, coesão, acoplamento ou nomes> | <corrigido no PR #N, ou cartão no quadro> |

## Decisões

- [ADR-001: Organizar o backend em camadas](adr/ADR-001-organizar-backend-em-camadas.md)
```

Exemplo do caminho de uma requisição, com o backend da Raízes Urbanas:

```markdown
História: "Inscrever-se num mutirão"
Rota: `POST /mutiroes/:id/inscricoes`

1. `routes/mutiroes.js`: liga `POST /:id/inscricoes` a `controller.inscrever`
2. `controllers/mutiroes.js`: `inscrever` lê o id e o corpo; responde 201, ou 400, 404 e 409 conforme o tipo do erro
3. `services/mutiroes.js`: `inscrever` valida nome e e-mail, confere a vaga e a inscrição repetida
4. `repositories/mutiroes.js`: `buscarMutirao`, `buscarInscricao` e `salvarInscricao`
```

### `docs/adr/ADR-001-organizar-backend-em-camadas.md`

O formato é o de ARQ-02 (seção 7): título e quatro seções. Modelo, com perguntas para guiar a escrita:

```markdown
# ADR-001: Organizar o backend em camadas

## Status

Aceito

## Contexto

<Como estava o backend antes? Que problemas a equipe encontrou na Fase 3?
Quantas pessoas mexem no backend ao mesmo tempo? Duas a quatro frases.>

## Decisão

Vamos organizar o backend em routes, controllers, services e repositories,
com app.js separado do server.js, porque <motivo principal>.
<Qual é a regra de dependência entre as camadas?>

## Consequências

**Mais fácil:** <pelo menos uma coisa>

**Mais difícil:** <pelo menos uma coisa. O que a equipe aceita perder?>
```

Como em ARQ-02, as consequências registram também o que se perde.

---

## Entregável

No repositório da equipe, com merge na `main`:

- `backend/src/app.js` e `backend/src/server.js` separados; só o `server.js` chama `listen()`
- `backend/src/routes/`, `controllers/`, `services/` e `repositories/`, com pelo menos uma rota do produto passando pelas quatro camadas
- as respostas das rotas, antes e depois, na descrição do pull request da refatoração
- `docs/arquitetura.md` com as camadas, o caminho de uma requisição e pelo menos três violações
- `docs/adr/ADR-001-organizar-backend-em-camadas.md`
- um cartão no quadro para cada rota que ainda não está nas camadas

---

## Critérios de conclusão

- [ ] No backend da Raízes Urbanas, `npm run conferir` dá `10 de 10 iguais` depois dos três passos
- [ ] Vi a conferência acusar uma mudança de comportamento e voltei ao `10 de 10`
- [ ] `GET /mutiroes/:id/inscricoes` funciona, passando pelas quatro camadas ("Sua vez 1")
- [ ] Sei dizer em que camada fica uma regra de negócio, e por quê
- [ ] No projeto da equipe, `npm run lint` passa e as rotas respondem como antes da refatoração
- [ ] Os dois pull requests da equipe tiveram revisão e merge

---

## Problemas comuns

| Sintoma | Causa provável | Solução |
|---|---|---|
| `Cannot find module '.../repositories/mutiroes'` | Falta o `.js` no fim do caminho do `import` | Escreva o caminho completo: `'./repositories/mutiroes.js'` |
| `does not provide an export named ...` | O nome importado não bate com o nome exportado, ou falta `export` | Confira o nome nos dois arquivos |
| `ReferenceError: repositorio is not defined` | Falta o `import * as repositorio` no arquivo | Acrescente o `import` no topo |
| `Servidor fora do ar em http://localhost:3000` | O `conferir` rodou sem o servidor no ar | Rode `npm run dev` noutro terminal, na mesma pasta |
| O servidor parou com erro depois de salvar | Erro de sintaxe no arquivo salvo; o `--watch` espera a correção | Leia a mensagem no terminal do servidor, corrija e salve de novo |
| `Cannot GET /mutiroes` depois do Passo 3 | O `app.use('/mutiroes', rotasMutiroes)` falta, ou o caminho foi repetido dentro do `Router` | No `Router`, use `'/'` e `'/:id'`; o prefixo fica só no `app.use` |
| A conferência dá `DIFERENTE` com status `500` | O serviço lançou um erro sem `tipo`, ou com um tipo que não está em `STATUS_POR_TIPO_DE_ERRO` | Use `erroDeNegocio` com um dos três tipos |
| `Error: listen EADDRINUSE` | Outro servidor já usa a porta 3000 | Pare o outro com `Ctrl+C`, ou use `PORT=3001 npm run dev` e `PORT=3001 npm run conferir` (no PowerShell: `$env:PORT=3001`) |
| O projeto da equipe usa `require` e `module.exports` | Projeto em CommonJS | Mantenha o estilo: `const { Router } = require('express')` e `module.exports = { ... }` |
| O pull request da refatoração tem conflito | Alguém mexeu em `backend/src/` durante a Fase 4 | Resolvam como em [PRA-04 (Laboratório de Git em equipe: branches, pull requests e conflitos)](../pra/PRA-04-laboratorio-git-equipe.md); quem mexeu adapta a própria branch depois do merge da refatoração |

---

## Para ir além

- **Banco de dados no repositório.** Troque o array de `repositories/mutiroes.js` por um banco, sem mudar o serviço nem o controller. Se a conferência continuar dando `10 de 10`, as camadas cumpriram o que prometem.
- **Uma regra nova.** A ONG quer limitar cada voluntário a três inscrições abertas. Em que camada fica essa regra? Que arquivos mudam? Escreva um ADR se a decisão tiver alternativas.

---

## Referências

- Garcia, V. C. *Engenharia de Software em Dimensões*. ASSERT Lab, 2025. Cap. 14, seções 14.1.1 e 14.1.2.
- Valente, M. T. *Engenharia de Software Moderna*. Cap. 5 — Princípios de Projeto; Cap. 7 — Arquitetura. [engsoftmoderna.info](https://engsoftmoderna.info)
- Nygard, M. *Documenting Architecture Decisions*, 2011.
- [Express — Routing](https://expressjs.com/en/guide/routing.html)
- Exemplos de ADR do Compasso: [ADR-001](../../exemplos/adr/ADR-001-usar-sqlite.md) e [ADR-002](../../exemplos/adr/ADR-002-usar-monolito-modular.md)

---

## Espaço para anotações

&nbsp;

---

*CIN0136 — Desenvolvimento de Software · CIn-UFPE*
