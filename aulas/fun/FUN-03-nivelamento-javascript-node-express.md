---
id: FUN-03
titulo: "Nivelamento JavaScript e ambiente Node/Express"
tipo: qui
publico: aluno
status: ativo
blocos: 2
pre_requisitos: []
stakeholder: nao
entregaveis:
  - "Node.js, npm, Git e VS Code instalados e conferidos"
  - "Pasta fun03-nivelamento com os quatro exercícios rodando e npm run lint sem erros"
  - "Mini-servidor Express com duas rotas JSON respondendo no navegador"
fontes:
  - "MDN Web Docs — Guia de JavaScript (developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide)"
  - "Documentação oficial do Node.js (nodejs.org), do Express (expressjs.com), do ESLint (eslint.org) e do Prettier (prettier.io)"
---

# FUN-03 — Laboratório

## Nivelamento JavaScript e ambiente Node/Express

**CIN0136: Desenvolvimento de Software | CIn-UFPE**

---

O projeto da disciplina é escrito em JavaScript: React no navegador, Express no servidor. Este laboratório prepara o seu computador e o seu JavaScript para isso. Você sai com o ambiente pronto, quatro exercícios curtos resolvidos, o ESLint e o Prettier vigiando o código e um mini-servidor que responde JSON.

São dois blocos de 50 minutos. Cada pessoa monta o próprio ambiente, sentada com a equipe. Quem termina uma fase antes ajuda alguém da equipe: o projeto só anda quando todos os computadores funcionam.

Cada passo termina com um comando e o resultado esperado. Se a sua tela mostra o mesmo, siga em frente.

---

## Objetivos

Ao final do laboratório, você será capaz de:

1. Criar um projeto Node.js com npm e rodar um arquivo JavaScript no terminal
2. Usar `const`, `let`, template literals, funções e arrow functions
3. Manipular arrays e objetos com `map`, `filter`, `reduce`, desestruturação e spread
4. Dividir o código em módulos com `import` e `export`
5. Configurar ESLint e Prettier e corrigir o que eles apontam
6. Subir um servidor Express com duas rotas que respondem JSON

---

## Pré-requisitos

- **Programação:** lógica de programação em Python ou C (variáveis, funções, listas, laços). O laboratório compara JavaScript com Python quando ajuda.
- **No computador:** Node.js 22.13 ou mais recente (uma versão LTS), npm, Git e VS Code.

---

## Preparação (antes do laboratório)

Instale o Node.js (versão LTS) em [nodejs.org](https://nodejs.org), o Git em [git-scm.com](https://git-scm.com) e o VS Code em [code.visualstudio.com](https://code.visualstudio.com). O npm vem junto com o Node.

Confira as versões no terminal:

```bash
node --version
npm --version
git --version
```

Resultado esperado: `node` mostra `v22.13.0` ou um número maior; `npm` mostra `10` ou mais; `git` mostra uma versão qualquer. Se o Node for mais antigo, instale a versão LTS antes do laboratório: o ESLint não roda em versões antigas.

---

## Bloco 1 (50 min) — JavaScript para quem vem de Python ou C

### Abertura (5 min)

O professor mostra o que você vai ter no fim do Bloco 2: um endereço no navegador que devolve os mutirões da ONG Raízes Urbanas em JSON. A ONG organiza voluntários, recebe doações e promove mutirões de plantio. Os exercícios de hoje usam os mutirões como dados.

### Passo 0 — Criar o projeto (5 min)

Crie uma pasta fora de qualquer repositório e inicie um projeto Node:

```bash
mkdir fun03-nivelamento
cd fun03-nivelamento
npm init -y
npm pkg set type=module
mkdir exercicios src
```

> No Windows (PowerShell), troque a última linha por `mkdir exercicios, src`.

O `npm init -y` cria o `package.json`, o arquivo que descreve o projeto. O `npm pkg set type=module` avisa o Node que o projeto usa `import` e `export`. Confira o fim do arquivo:

```json
  "license": "ISC",
  "type": "module"
}
```

Abra a pasta no VS Code (`code .` ou **File → Open Folder**). Os arquivos dos exercícios ficam em `exercicios/`; o código reaproveitável fica em `src/`.

### Exercício 1 — Variáveis, tipos e template literals (8 min)

**Arquivo:** `fun03-nivelamento/exercicios/01-variaveis.js`

```js
// Exercício 1: variáveis, tipos e template literals
const nome = 'Plantio na Jaqueira';
const vagas = 20;
let inscritos = 12;

inscritos = inscritos + 3; // let pode receber outro valor; const não

const restantes = vagas - inscritos;
console.log(`${nome}: ${inscritos} inscritos, ${restantes} vagas restantes`);

console.log(typeof vagas, typeof nome);
console.log(5 == '5', 5 === '5');
```

Rode:

```bash
node exercicios/01-variaveis.js
```

Resultado esperado:

```
Plantio na Jaqueira: 15 inscritos, 5 vagas restantes
number string
true false
```

Três diferenças em relação a Python:

- **`const` e `let`.** Use `const` por padrão e `let` só quando o valor muda. Não use `var`: é a forma antiga e tem regras de escopo que confundem.
- **Template literals.** A crase (`` ` ``) com `${...}` faz o papel da f-string do Python.
- **`===` e não `==`.** O `==` converte os tipos antes de comparar, por isso `5 == '5'` dá `true`. Use sempre `===`.

**Veja o erro.** Troque `let inscritos` por `const inscritos` e rode de novo:

```
inscritos = inscritos + 3; // let pode receber outro valor; const não
          ^

TypeError: Assignment to constant variable.
```

O Node mostra a linha e o motivo. Volte para `let` e confira que o arquivo roda de novo.

> **Sua vez 1.** No fim do arquivo, imprima a ocupação do mutirão em porcentagem, arredondada: `Ocupação: 75%`. Dica: `Math.round(...)`.

### Exercício 2 — Funções e arrow functions (8 min)

**Arquivo:** `fun03-nivelamento/exercicios/02-funcoes.js`

```js
// Exercício 2: funções e arrow functions

// Função declarada: equivale ao def do Python
function vagasRestantes(vagas, inscritos) {
  return vagas - inscritos;
}

// Arrow function: a mesma ideia, escrita curta.
// Com uma expressão só, o return fica implícito.
const estaLotado = (vagas, inscritos) => inscritos >= vagas;

// Parâmetro com valor padrão
const confirmacao = (pessoa, mutirao = 'Plantio na Jaqueira') =>
  `Olá, ${pessoa}! Inscrição confirmada: ${mutirao}.`;

console.log(vagasRestantes(20, 15));
console.log(estaLotado(10, 10), estaLotado(30, 8));
console.log(confirmacao('Ana'));
console.log(confirmacao('Bruno', 'Limpeza do Capibaribe'));
```

Rode `node exercicios/02-funcoes.js`. Resultado esperado:

```
5
true false
Olá, Ana! Inscrição confirmada: Plantio na Jaqueira.
Olá, Bruno! Inscrição confirmada: Limpeza do Capibaribe.
```

Você vai ver arrow functions o tempo todo no Express e no React, quase sempre passadas como argumento para outra função.

> **Sua vez 2.** Escreva a arrow function `podeInscrever(vagas, inscritos, pessoas)`, que diz se cabem mais `pessoas` no mutirão. Se `pessoas` não for informado, vale 1. Confira: `podeInscrever(20, 15, 5)` dá `true`; `podeInscrever(20, 15, 6)` e `podeInscrever(10, 10)` dão `false`.

### Exercício 3 — Objetos e JSON (10 min)

Um objeto JavaScript é parecido com um dicionário do Python, mas os campos são acessados com ponto.

**Arquivo:** `fun03-nivelamento/exercicios/03-objetos.js`

```js
// Exercício 3: objetos e JSON
const mutirao = {
  id: 1,
  nome: 'Plantio na Jaqueira',
  local: 'Parque da Jaqueira',
  vagas: 20,
  inscritos: 15,
};

console.log(mutirao.nome); // acesso com ponto
console.log(mutirao['vagas']); // acesso com colchetes

mutirao.inscritos += 1; // const impede trocar o objeto, não mudar o conteúdo

const { nome, vagas } = mutirao; // desestruturação: tira campos para variáveis
console.log(`${nome} tem ${vagas} vagas`);

const lotado = { ...mutirao, inscritos: 20 }; // cópia com um campo trocado
console.log(mutirao.inscritos, lotado.inscritos);

console.log(JSON.stringify(lotado));
```

Rode `node exercicios/03-objetos.js`. Resultado esperado:

```
Plantio na Jaqueira
20
Plantio na Jaqueira tem 20 vagas
16 20
{"id":1,"nome":"Plantio na Jaqueira","local":"Parque da Jaqueira","vagas":20,"inscritos":20}
```

Repare em três coisas:

- **`const` com objeto.** O `const` impede que `mutirao` aponte para outro objeto, mas deixa mudar os campos.
- **Spread (`...`).** `{ ...mutirao, inscritos: 20 }` cria um objeto novo e não mexe no original: `mutirao.inscritos` continua 16.
- **JSON.** A última linha é texto no formato JSON. É isso que o servidor do Bloco 2 envia ao navegador.

> **Sua vez 3.** Crie o objeto `voluntaria` com `nome`, `email` e `mutiroes` (um array com os ids `1` e `3`). Use desestruturação para imprimir `Ana está inscrita em 2 mutirões`. Dica: arrays têm `.length`.

### Exercício 4 — Arrays e módulos (14 min)

Agora os dados e as funções vão para um módulo em `src/`, que o servidor do Bloco 2 também vai usar.

**Arquivo:** `fun03-nivelamento/src/mutiroes.js`

```js
// Dados e funções dos mutirões da ONG Raízes Urbanas.
// export deixa outros arquivos usarem o que está aqui.

export const mutiroes = [
  { id: 1, nome: 'Plantio na Jaqueira', vagas: 20, inscritos: 15 },
  { id: 2, nome: 'Horta da Escola Municipal', vagas: 10, inscritos: 10 },
  { id: 3, nome: 'Limpeza do Capibaribe', vagas: 30, inscritos: 8 },
];

export function nomes(lista) {
  return lista.map((m) => m.nome);
}

export function comVagas(lista) {
  return lista.filter((m) => m.inscritos < m.vagas);
}

export function totalInscritos(lista) {
  return lista.reduce((soma, m) => soma + m.inscritos, 0);
}

export function buscarPorId(lista, id) {
  return lista.find((m) => m.id === id);
}
```

**Arquivo:** `fun03-nivelamento/exercicios/04-arrays.js`

```js
// Exercício 4: arrays e módulos
import { mutiroes, nomes, comVagas, totalInscritos, buscarPorId } from '../src/mutiroes.js';

console.log(nomes(mutiroes));
console.log(nomes(comVagas(mutiroes)));
console.log(totalInscritos(mutiroes));
console.log(buscarPorId(mutiroes, 3));
console.log(buscarPorId(mutiroes, 99));
```

Rode `node exercicios/04-arrays.js`. Resultado esperado:

```
[
  'Plantio na Jaqueira',
  'Horta da Escola Municipal',
  'Limpeza do Capibaribe'
]
[ 'Plantio na Jaqueira', 'Limpeza do Capibaribe' ]
33
{ id: 3, nome: 'Limpeza do Capibaribe', vagas: 30, inscritos: 8 }
undefined
```

Os quatro métodos de array, comparados com Python:

| JavaScript | O que faz | Em Python |
|---|---|---|
| `lista.map((m) => m.nome)` | transforma cada item | `[m['nome'] for m in lista]` |
| `lista.filter((m) => m.inscritos < m.vagas)` | mantém os itens que passam no teste | `[m for m in lista if m['inscritos'] < m['vagas']]` |
| `lista.reduce((soma, m) => soma + m.inscritos, 0)` | acumula um valor, começando de `0` | `sum(m['inscritos'] for m in lista)` |
| `lista.find((m) => m.id === id)` | devolve o primeiro item que passa no teste, ou `undefined` | `next((m for m in lista if m['id'] == id), None)` |

No `import`, o caminho começa com `../` (sobe uma pasta, de `exercicios/` para a raiz) e termina com `.js`. Sem a extensão, o Node não encontra o arquivo.

> **Sua vez 4.** Em `src/mutiroes.js`, escreva e exporte `vagasAbertas(lista)`, que soma as vagas que ainda restam em todos os mutirões. Use `reduce`. Importe a função em `04-arrays.js` e imprima o resultado: `27`.

---

## Bloco 2 (50 min) — Ferramentas e o primeiro servidor

### Fase 5 — ESLint e Prettier (20 min)

São duas ferramentas de **análise estática**: leem o código sem executá-lo.

- **ESLint** procura erros: variável que não existe, variável criada e nunca usada.
- **Prettier** cuida da formatação: espaços, aspas, quebras de linha. A equipe para de discutir estilo e o diff mostra só o que mudou de verdade.

Instale as duas como dependências de desenvolvimento:

```bash
npm install --save-dev eslint @eslint/js globals prettier eslint-config-prettier
```

O comando termina com `found 0 vulnerabilities`. O `eslint-config-prettier` desliga as regras do ESLint que brigam com o Prettier.

**Arquivo:** `fun03-nivelamento/eslint.config.js`

```js
import js from '@eslint/js';
import globals from 'globals';
import eslintConfigPrettier from 'eslint-config-prettier/flat';

export default [
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.node,
    },
  },
  eslintConfigPrettier,
];
```

**Arquivo:** `fun03-nivelamento/.prettierrc.json`

```json
{
  "singleQuote": true,
  "printWidth": 100
}
```

**Arquivo:** `fun03-nivelamento/.gitignore`

```
node_modules/
```

No `package.json`, troque o bloco `"scripts"` por:

```json
  "scripts": {
    "lint": "eslint .",
    "format": "prettier --write ."
  },
```

Rode:

```bash
npm run lint
```

Resultado esperado: duas linhas que começam com `>` (o nome do script e o comando `eslint .`) e nenhuma mensagem de erro. Silêncio é bom sinal.

**Veja o ESLint trabalhar.** No fim de `exercicios/04-arrays.js`, acrescente duas linhas com problemas de propósito:

```js
const limite = 10;
console.log(totalInscrito(mutiroes));
```

Rode `npm run lint` de novo. Antes das linhas de erro, o ESLint mostra o caminho completo do arquivo, que termina em `exercicios/04-arrays.js`:

```
  10:7   error  'limite' is assigned a value but never used  no-unused-vars
  11:13  error  'totalInscrito' is not defined               no-undef

✖ 2 problems (2 errors, 0 warnings)
```

O ESLint aponta a linha, a coluna e o nome da regra. O segundo erro é um erro de digitação (falta o `s`) que só apareceria quando o programa chegasse àquela linha. Apague as duas linhas e confira que `npm run lint` volta ao silêncio.

**Veja o Prettier trabalhar.** Em `exercicios/02-funcoes.js`, bagunce de propósito a linha do `estaLotado`:

```js
const estaLotado = (vagas,inscritos)=>inscritos>=vagas
```

Rode:

```bash
npm run format
```

Resultado esperado (os tempos variam):

```
.prettierrc.json 12ms (unchanged)
eslint.config.js 4ms (unchanged)
exercicios/01-variaveis.js 4ms (unchanged)
exercicios/02-funcoes.js 3ms
exercicios/03-objetos.js 2ms (unchanged)
exercicios/04-arrays.js 1ms (unchanged)
package-lock.json 5ms (unchanged)
package.json 0ms (unchanged)
src/mutiroes.js 2ms (unchanged)
```

Só o arquivo sem `(unchanged)` foi reescrito. Abra-o: a linha voltou a ser `const estaLotado = (vagas, inscritos) => inscritos >= vagas;`. Se você já fez os "Sua vez", outros arquivos também podem aparecer sem `(unchanged)`.

> **Dica.** No VS Code, instale as extensões **ESLint** e **Prettier**. O editor passa a sublinhar os erros enquanto você digita.

### Fase 6 — Mini-servidor Express com duas rotas JSON (25 min)

O Express é a biblioteca que o projeto usa no servidor. Ele recebe uma requisição HTTP, escolhe a função que trata aquele endereço (a **rota**) e devolve a resposta.

Instale o Express. Ele vai para `dependencies`, e não para `devDependencies`, porque o servidor precisa dele para rodar:

```bash
npm install express
```

**Arquivo:** `fun03-nivelamento/src/server.js`

```js
// Mini-servidor da ONG Raízes Urbanas: duas rotas que respondem JSON.
import express from 'express';
import { mutiroes, buscarPorId } from './mutiroes.js';

const app = express();

// Rota 1: lista todos os mutirões
app.get('/mutiroes', (req, res) => {
  res.json(mutiroes);
});

// Rota 2: um mutirão pelo id, ou 404 se não existir
app.get('/mutiroes/:id', (req, res) => {
  const id = Number(req.params.id); // parâmetros da URL chegam como texto
  const mutirao = buscarPorId(mutiroes, id);
  if (!mutirao) {
    return res.status(404).json({ erro: 'Mutirão não encontrado' });
  }
  return res.json(mutirao);
});

const porta = process.env.PORT ?? 3000;
app.listen(porta, (erro) => {
  if (erro) throw erro; // por exemplo, porta ocupada (EADDRINUSE)
  console.log(`Raízes Urbanas ouvindo em http://localhost:${porta}`);
});
```

Acrescente dois scripts ao bloco `"scripts"` do `package.json`, que fica assim:

```json
  "scripts": {
    "lint": "eslint .",
    "format": "prettier --write .",
    "start": "node src/server.js",
    "dev": "node --watch src/server.js"
  },
```

Suba o servidor:

```bash
npm start
```

Resultado esperado:

```
Raízes Urbanas ouvindo em http://localhost:3000
```

Deixe esse terminal aberto. Abra [http://localhost:3000/mutiroes](http://localhost:3000/mutiroes) no navegador: aparece a lista dos três mutirões em JSON. Depois, abra [http://localhost:3000/mutiroes/3](http://localhost:3000/mutiroes/3).

Para ver as respostas no terminal, abra um **segundo** terminal e use o `curl`:

```bash
curl http://localhost:3000/mutiroes/3
```

> No Windows (PowerShell), escreva `curl.exe` no lugar de `curl`.

Resultado esperado:

```
{"id":3,"nome":"Limpeza do Capibaribe","vagas":30,"inscritos":8}
```

Peça um mutirão que não existe, com `-i` para ver também o status HTTP:

```bash
curl -i http://localhost:3000/mutiroes/99
```

Resultado esperado (a primeira e a última linha; os cabeçalhos do meio foram omitidos):

```
HTTP/1.1 404 Not Found
...
{"erro":"Mutirão não encontrado"}
```

O `if (erro) throw erro` faz o servidor parar com uma mensagem de erro quando não consegue abrir a porta. Sem essa linha, ele anunciaria que está ouvindo mesmo sem ouvir nada.

O `res.json(...)` transforma o objeto em JSON, como o `JSON.stringify` do exercício 3, e avisa o navegador que a resposta é JSON. O `res.status(404)` muda o código de status: 404 quer dizer "não encontrado".

**Por que o `Number(...)`?** Tudo o que vem na URL chega como texto. Sem a conversão, `buscarPorId` compararia `'3' === 3`, que dá `false`: toda busca responderia 404. Se quiser ver isso, tire o `Number(...)`, reinicie o servidor e peça o mutirão 3 de novo.

Pare o servidor com `Ctrl+C`. Durante o desenvolvimento, use `npm run dev`: o servidor reinicia sozinho a cada arquivo salvo e mostra de novo `Raízes Urbanas ouvindo em http://localhost:3000`.

Por fim, rode `npm run lint`. Se ele apontar algo no `server.js`, corrija antes de seguir.

> **Sua vez 5** *(opcional se o tempo apertar)*. Crie a rota `GET /mutiroes/com-vagas`, que devolve só os mutirões com vaga (use `comVagas`). Escreva a rota **depois** da rota `/mutiroes/:id` e teste. A resposta é `{"erro":"Mutirão não encontrado"}`. Por quê? Mova a rota para **antes** da `/mutiroes/:id` e teste de novo.

### Fechamento (5 min)

Mostre ao professor ou ao monitor, no seu computador:

1. `npm run lint` sem erros;
2. as duas rotas respondendo no navegador.

Guarde a pasta `fun03-nivelamento`: ela serve de consulta quando o projeto da equipe começar a ter código.

---

## Entregável

No seu computador, a pasta `fun03-nivelamento` com:

- os quatro exercícios rodando com `node`, com os "Sua vez" 1 a 4;
- ESLint e Prettier configurados, com `npm run lint` sem erros;
- o mini-servidor com as rotas `GET /mutiroes` e `GET /mutiroes/:id`, que responde 404 quando o mutirão não existe.

A conferência é feita no fechamento do Bloco 2.

---

## Critérios de conclusão

- [ ] `node --version` mostra 22.13 ou mais recente
- [ ] Os quatro exercícios rodam e mostram o resultado esperado
- [ ] Sei explicar a diferença entre `const` e `let`, e entre `==` e `===`
- [ ] Usei `map`, `filter` e `reduce` e sei dizer o que cada um devolve
- [ ] Importei uma função de outro arquivo com `import`
- [ ] Vi o ESLint apontar um erro e o Prettier corrigir uma formatação
- [ ] As duas rotas respondem no navegador, e um id inexistente devolve 404

---

## Problemas comuns

| Sintoma | Causa provável | Solução |
|---|---|---|
| `node: command not found` ou `'node' não é reconhecido` | Node não instalado, ou terminal aberto antes da instalação | Instale a versão LTS e abra um terminal novo |
| Erro de versão ao rodar `npm run lint` | Node mais antigo que 22.13 | Instale a versão LTS e confira com `node --version` |
| `SyntaxError: Cannot use import statement outside a module` | O `package.json` não tem `"type": "module"` | Rode `npm pkg set type=module` |
| `Cannot find module '.../src/mutiroes'` | Falta a extensão no `import` | Escreva o caminho completo, terminado em `.js` |
| `SyntaxError: The requested module ... does not provide an export named ...` | A função não tem `export`, ou o nome está diferente | Confira o `export` em `src/mutiroes.js` e a grafia no `import` |
| `npm run lint` mostra `'console' is not defined` | Falta `globals.node` no `eslint.config.js` | Copie o arquivo do roteiro |
| `Error: listen EADDRINUSE: address already in use :::3000` | Já há um servidor rodando na porta 3000 | Pare o outro com `Ctrl+C`, ou rode na porta 3001: `PORT=3001 npm start` (no PowerShell: `$env:PORT=3001; npm start`) |
| `/mutiroes/3` responde 404 | O `id` chega como texto e é comparado com `===` | Converta com `Number(req.params.id)` |
| O navegador mostra "Cannot GET /mutiroes" | Rota escrita com outro nome, ou servidor antigo ainda rodando | Confira o caminho no `app.get` e reinicie o servidor (ou use `npm run dev`) |
| `curl` no PowerShell mostra uma tabela em vez do JSON | No PowerShell, `curl` é outro comando | Use `curl.exe` |

---

## Para ir além

- **Rota com filtro por query string.** Faça `GET /mutiroes?comVagas=true` devolver só os mutirões com vaga. O valor chega em `req.query.comVagas`, também como texto.
- **`async` e `await`.** O servidor do projeto vai ler dados de um banco, o que leva tempo. Leia sobre `Promise`, `async` e `await` no guia de JavaScript da MDN, nas referências.

---

## Referências

- [MDN — Guia de JavaScript](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide), em especial "Funções", "Coleções indexadas" e "Trabalhando com objetos"
- [Node.js — Introdução](https://nodejs.org/pt/learn/getting-started/introduction-to-nodejs)
- [Express — Hello world e roteamento](https://expressjs.com/en/starter/hello-world.html)
- [ESLint — Getting Started](https://eslint.org/docs/latest/use/getting-started) e [Prettier — Install](https://prettier.io/docs/install)
- Laboratório que continua o ambiente: [TES-03 (Laboratório de testes com Vitest)](../tes/TES-03-laboratorio-vitest.md)

---

## Espaço para anotações

&nbsp;

---

*CIN0136 — Desenvolvimento de Software · CIn-UFPE*
