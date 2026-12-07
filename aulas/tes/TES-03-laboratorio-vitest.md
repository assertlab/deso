---
id: TES-03
titulo: "Laboratório de testes com Vitest"
tipo: qui
publico: aluno
status: ativo
blocos: 2
pre_requisitos: [FUN-03, ARQ-06]
stakeholder: nao
entregaveis:
  - "Vitest e supertest configurados no repositório da equipe, com npm test verde"
  - "Testes de função pura, de caso de borda e de rota no projeto da equipe"
fontes:
  - "Garcia, Engenharia de Software em Dimensões — Cap. 9 (seções 9.1–9.4): Testes: tipos, pirâmide, cobertura"
  - "Valente, Engenharia de Software Moderna — Cap. 8 — Testes: unidade, integração, cobertura"
  - "Documentação oficial do Vitest (vitest.dev) e do supertest (github.com/ladjs/supertest)"
---

# TES-03 — Laboratório

## Laboratório de testes com Vitest

**CIN0136: Desenvolvimento de Software | CIn-UFPE**

---

Neste laboratório você escreve testes automatizados em JavaScript, do primeiro `expect` até o relatório de cobertura. Você começa num exemplo pequeno e completo, o **Compasso** (registro de horas por projeto), e termina com o Vitest funcionando no repositório da sua equipe.

São dois blocos de 50 minutos, em dupla. Cada fase termina com um comando e o resultado esperado: se a sua tela mostra o mesmo, siga em frente.

---

## Objetivos

Ao final do laboratório, você será capaz de:

1. Configurar Vitest e supertest num projeto Node.js com Express
2. Escrever testes no padrão Arrange–Act–Assert, com nomes que descrevem o comportamento esperado
3. Escolher casos de borda (limites, entradas inválidas, listas vazias) para uma função
4. Testar uma rota Express sem subir o servidor, usando supertest
5. Ler um relatório de cobertura e escrever o teste que falta para uma linha não coberta

---

## Pré-requisitos

- **[FUN-03 (Nivelamento JavaScript e ambiente Node/Express)](../fun/FUN-03-nivelamento-javascript-node-express.md):** funções, objetos, módulos `import`/`export` e uma rota Express.
- **[ARQ-06 (Workshop de arquitetura: camadas e princípios no projeto real)](../arq/ARQ-06-workshop-arquitetura.md):** o backend da equipe separado em rotas, serviços e repositórios. É essa separação que deixa o código testável.
- **No computador:** Node.js 22.13 ou mais recente (uma versão LTS), npm, Git e VS Code. O repositório da equipe clonado e rodando.

Este laboratório funciona antes ou depois de [TES-01 (Por que testar? Tipos de teste, pirâmide e cobertura)](TES-01-fundamentos-de-teste.md) e de [TES-02 (Testes de aceitação, BDD e Gherkin)](TES-02-aceitacao-bdd-gherkin.md). TES-01 dá nome e lugar na pirâmide aos testes que você escreve aqui: as fases 1 e 2 são testes de unidade; a fase 3 é um teste de integração.

---

## Preparação (antes do laboratório)

Confira as versões no terminal:

```bash
node --version
npm --version
```

Resultado esperado: `node` mostra `v22.13.0` ou um número maior; `npm` mostra `10` ou mais. Se o Node for mais antigo, instale a versão LTS em [nodejs.org](https://nodejs.org) antes do laboratório. O Vitest não roda em versões antigas.

---

## Como trabalhar em dupla (pair testing)

Uma pessoa digita (**piloto**); a outra lê, pergunta e procura o caso que falta (**navegador**). Troquem de papel a cada fase. O navegador tem uma pergunta fixa: *"que entrada faria este código quebrar?"*

---

## Bloco 1 (50 min) — Do zero ao primeiro teste

### Abertura (5 min)

O professor abre com uma pergunta sobre o projeto: quando foi a última vez que uma mudança quebrou algo que já funcionava? Formem as duplas e decidam quem começa como piloto.

### Passo 0 — Preparar o Compasso (10 min)

O Compasso registra horas trabalhadas: o colaborador informa projeto, início e fim, e o sistema calcula a duração. O exemplo tem a mesma organização em camadas do projeto da equipe, numa versão mínima e sem banco de dados.

A pasta [`TES-03-compasso-lab`](TES-03-compasso-lab/) do repositório da disciplina traz o Compasso pronto: configuração, código e uma pasta `tests/` vazia, que você vai preencher. Copie a pasta para o seu computador, fora do repositório da disciplina e do repositório da equipe, e instale as dependências:

```bash
git clone --depth 1 https://github.com/assertlab/deso.git
cp -R deso/aulas/tes/TES-03-compasso-lab .
cd TES-03-compasso-lab
npm install
```

> No Windows (PowerShell), troque a segunda linha por `Copy-Item -Recurse deso/aulas/tes/TES-03-compasso-lab .`

O `npm install` lê o `package.json` e baixa as dependências. O Express fica em `dependencies`, porque a aplicação precisa dele para rodar. Vitest, `@vitest/coverage-v8` e supertest ficam em `devDependencies`: só servem para desenvolver e testar. O comando termina com `found 0 vulnerabilities`.

Confira que a aplicação sobe:

```bash
npm start
```

Resultado esperado:

```
Compasso ouvindo em http://localhost:3000
```

Pare o servidor com `Ctrl+C`. Você não vai precisar dele rodando para os testes: esse é o ponto da fase 3.

Antes de testar, leia com a dupla os dois arquivos que vocês vão exercitar: `src/services/horas.js` (as regras de negócio) e `src/app.js` (as rotas). O código de todos os arquivos está também no bloco abaixo.

<details>
<summary><strong>Alternativa: montar o Compasso à mão</strong> (se não conseguir copiar a pasta)</summary>

Crie a pasta e as subpastas:

```bash
mkdir TES-03-compasso-lab
cd TES-03-compasso-lab
mkdir -p src/services src/repositories tests
```

> No Windows (PowerShell), troque a última linha por `mkdir src/services, src/repositories, tests`.

Crie os arquivos abaixo, com o caminho indicado acima de cada um. Depois, volte para "Confira que a aplicação sobe".

**Arquivo:** `TES-03-compasso-lab/package.json`

```json
{
  "name": "tes-03-compasso-lab",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "start": "node src/server.js",
    "test": "vitest run",
    "test:watch": "vitest",
    "coverage": "vitest run --coverage"
  }
}
```

Instale as dependências:

```bash
npm install express
npm install --save-dev vitest @vitest/coverage-v8 supertest
```


**Arquivo:** `TES-03-compasso-lab/vitest.config.js`

```js
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    reporters: ['verbose'],
    coverage: {
      provider: 'v8',
      include: ['src/**/*.js'],
      exclude: ['src/server.js'],
      reporter: ['text', 'html'],
    },
  },
});
```

**Arquivo:** `TES-03-compasso-lab/src/services/horas.js`

```js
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
```

**Arquivo:** `TES-03-compasso-lab/src/repositories/entradas.js`

```js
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
```

**Arquivo:** `TES-03-compasso-lab/src/app.js`

```js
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
```

**Arquivo:** `TES-03-compasso-lab/src/server.js`

```js
// Ponto de entrada: só este arquivo abre a porta.
import { app } from './app.js';

const porta = process.env.PORT ?? 3000;
app.listen(porta, (erro) => {
  if (erro) throw erro; // por exemplo, porta ocupada (EADDRINUSE)
  console.log(`Compasso ouvindo em http://localhost:${porta}`);
});
```

</details>

### Fase 1 — O primeiro teste: uma função pura (15 min)

Uma **função pura** recebe dados e devolve um resultado, sem banco, rede ou relógio. É o tipo mais fácil de testar, e por isso o primeiro.

Todo teste deste laboratório segue três passos:

- **Arrange:** prepara os dados de entrada.
- **Act:** chama o código que está sendo testado.
- **Assert:** confere o resultado com `expect`.

O nome do teste segue o padrão `deve <resultado> quando <condição>`. Quem lê o nome entende o que quebrou sem abrir o código.

**Arquivo:** `TES-03-compasso-lab/tests/horas.test.js`

```js
import { describe, it, expect } from 'vitest';
import { calcularDuracaoMinutos } from '../src/services/horas.js';

describe('calcularDuracaoMinutos', () => {
  it('deve retornar 90 quando a entrada vai de 09:00 a 10:30', () => {
    // Arrange: prepara os dados
    const inicio = '09:00';
    const fim = '10:30';

    // Act: executa o que está sendo testado
    const duracao = calcularDuracaoMinutos(inicio, fim);

    // Assert: confere o resultado
    expect(duracao).toBe(90);
  });
});
```

Rode:

```bash
npm test
```

Resultado esperado (o tempo ao lado de cada teste varia):

```
 ✓ tests/horas.test.js > calcularDuracaoMinutos > deve retornar 90 quando a entrada vai de 09:00 a 10:30 1ms

 Test Files  1 passed (1)
      Tests  1 passed (1)
```

**Veja o teste falhar.** Um teste que nunca falhou pode estar testando nada. Troque `toBe(90)` por `toBe(60)` e rode de novo:

```
 FAIL  tests/horas.test.js > calcularDuracaoMinutos > deve retornar 90 quando a entrada vai de 09:00 a 10:30
AssertionError: expected 90 to be 60 // Object.is equality

- Expected
+ Received

- 60
+ 90
```

O Vitest mostra o valor esperado, o valor recebido e a linha do `expect`. Volte para `toBe(90)` e confira que o teste passa de novo.

> **Sua vez 1.** No mesmo arquivo, crie um `describe('totalPorProjeto', ...)` com um teste: duas entradas do mesmo projeto (90 e 60 minutos) devem somar 150. Dica: `totalPorProjeto` devolve um objeto, então use `toEqual({ ... })`, não `toBe`.

### Fase 2 — Casos de borda: onde os bugs moram (20 min)

O teste da fase 1 cobre o caminho feliz. Bugs costumam aparecer nas bordas:

- **Limites:** o menor e o maior valor aceitos.
- **Valores iguais:** início igual ao fim.
- **Entradas inválidas:** formato errado, valor fora da faixa.
- **Vazio:** lista sem itens.

O Compasso tem uma regra de negócio: uma entrada não atravessa a meia-noite. O fim precisa ser depois do início, no mesmo dia. Os testes abaixo documentam essa regra.

**Arquivo:** `TES-03-compasso-lab/tests/horas-limites.test.js`

```js
import { describe, it, expect } from 'vitest';
import { calcularDuracaoMinutos, totalPorProjeto } from '../src/services/horas.js';

describe('calcularDuracaoMinutos: casos de borda', () => {
  it('deve retornar 1439 quando a entrada vai de 00:00 a 23:59', () => {
    expect(calcularDuracaoMinutos('00:00', '23:59')).toBe(1439);
  });

  it('deve lançar erro quando o fim é igual ao início', () => {
    expect(() => calcularDuracaoMinutos('14:00', '14:00')).toThrow('O fim precisa ser depois do início.');
  });

  it('deve lançar erro quando o fim é antes do início', () => {
    expect(() => calcularDuracaoMinutos('18:00', '09:00')).toThrow('O fim precisa ser depois do início.');
  });

  it('deve lançar erro quando a hora não tem dois dígitos', () => {
    expect(() => calcularDuracaoMinutos('9:00', '10:00')).toThrow(/Hora inválida/);
  });
});

describe('totalPorProjeto: casos de borda', () => {
  it('deve retornar objeto vazio quando não há entradas', () => {
    expect(totalPorProjeto([])).toEqual({});
  });
});
```

Repare em `expect(() => ...)`: para testar um erro, a chamada vai dentro de uma função. Sem a seta, o erro estoura antes de o `expect` conseguir capturá-lo.

Rode `npm test`. Resultado esperado: `Tests  6 passed (6)`, mais os testes que você escreveu no "Sua vez".

> **Dica:** `npm run test:watch` deixa o Vitest rodando e repete os testes a cada arquivo salvo. Saia com `q`.

> **Sua vez 2** *(opcional se o tempo apertar)*. Escreva mais dois testes de borda: (a) a hora 24 não existe no formato HH:MM e deve ser recusada; (b) `totalPorProjeto` separa os totais de projetos diferentes. Antes de rodar, combine com a dupla qual resultado esperam.

---

## Bloco 2 (50 min) — Rotas, cobertura e o projeto da equipe

### Fase 3 — Testando uma rota Express com supertest (20 min)

Até aqui você testou funções isoladas. Agora você testa a rota inteira: o JSON entra, passa pela validação, pelo serviço e pelo repositório, e volta uma resposta HTTP. É um teste de **integração**: várias partes trabalhando juntas.

O supertest envia requisições direto para o objeto `app`, sem abrir porta. Por isso o `app.js` exporta a aplicação e só o `server.js` chama `listen()`. Se o teste importasse o `server.js`, cada execução tentaria abrir a porta 3000.

**Arquivo:** `TES-03-compasso-lab/tests/time-entry.test.js`

```js
import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import { app } from '../src/app.js';
import { limpar } from '../src/repositories/entradas.js';

describe('POST /time-entry', () => {
  beforeEach(() => {
    limpar(); // cada teste começa com o repositório vazio
  });

  it('deve responder 201 com a duração quando a entrada é válida', async () => {
    const resposta = await request(app)
      .post('/time-entry')
      .send({ projeto: 'Compasso', inicio: '09:00', fim: '10:30' });

    expect(resposta.status).toBe(201);
    expect(resposta.body).toMatchObject({ id: 1, projeto: 'Compasso', minutos: 90 });
  });

  it('deve responder 400 quando falta o projeto', async () => {
    const resposta = await request(app)
      .post('/time-entry')
      .send({ inicio: '09:00', fim: '10:30' });

    expect(resposta.status).toBe(400);
    expect(resposta.body.erros).toContain('projeto é obrigatório');
  });
});

describe('GET /time-entry/totais', () => {
  beforeEach(() => {
    limpar();
  });

  it('deve somar os minutos por projeto', async () => {
    await request(app).post('/time-entry').send({ projeto: 'Compasso', inicio: '09:00', fim: '10:00' });
    await request(app).post('/time-entry').send({ projeto: 'Compasso', inicio: '14:00', fim: '14:30' });

    const resposta = await request(app).get('/time-entry/totais');

    expect(resposta.status).toBe(200);
    expect(resposta.body).toEqual({ Compasso: 90 });
  });
});
```

Três detalhes:

- **`await`** em toda requisição. Sem ele, o teste termina antes da resposta chegar e passa sem verificar nada.
- **`beforeEach(limpar)`** zera o repositório. Testes que dependem da ordem em que rodam quebram de forma imprevisível.
- **`toMatchObject`** confere só os campos listados. A resposta também traz `inicio`, `fim` e `descricao`, que este teste não precisa fixar.

Rode `npm test`. Resultado esperado, sem contar os seus testes extras:

```
 Test Files  3 passed (3)
      Tests  9 passed (9)
```

> **Sua vez 3.** Escreva o teste de rota para uma entrada com fim antes do início. Qual status a API deve devolver? Qual mensagem vem em `erros`?

### Fase 4 — Cobertura: o que os testes ainda não tocam (10 min)

```bash
npm run coverage
```

Resultado esperado, só com os testes do roteiro (sem os "Sua vez"):

```
File              | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
------------------|---------|----------|---------|---------|-------------------
All files         |    91.3 |    78.94 |     100 |   95.34 |
 src              |   92.85 |      100 |     100 |   92.85 |
  app.js          |   92.85 |      100 |     100 |   92.85 | 22
 src/services     |    87.5 |       75 |     100 |   95.23 |
  horas.js        |    87.5 |       75 |     100 |   95.23 | 37
```

A última coluna aponta as linhas que nenhum teste executou. A linha 22 de `app.js` é a resposta 400 para um horário inválido; se você fez o "Sua vez 3", ela já aparece coberta. A linha 37 de `horas.js` é a regra do limite da descrição.

Arquivos com 100% de cobertura não aparecem na tabela de texto. Para ver tudo, abra `coverage/index.html` no navegador: as linhas em vermelho nunca rodaram.

> **Sua vez 4** *(opcional se o tempo apertar)*. Escreva o teste que cobre a linha 37 de `horas.js`. Depois escreva mais um, para uma descrição com **exatamente** 200 caracteres. A cobertura mudou com o segundo teste? O que isso diz sobre usar cobertura como meta?

Cobertura mostra o que **não** foi testado. Ela não mostra se o que foi testado está certo: uma linha executada por um teste sem `expect` conta como coberta.

### Fase 5 — Vitest no projeto da equipe (20 min)

Agora a dupla leva o que fez para o repositório da equipe. Trabalhe numa branch e abra um pull request.

1. Crie a branch:

   ```bash
   git switch -c test/configura-vitest
   ```

2. Na pasta do backend, instale as ferramentas de teste:

   ```bash
   npm install --save-dev vitest @vitest/coverage-v8 supertest
   ```

3. Acrescente ao `package.json` do backend os scripts `test`, `test:watch` e `coverage`, iguais aos do Compasso. Se o projeto usa `require` em vez de `import`, veja "Problemas comuns".
4. Copie o `vitest.config.js` da pasta `TES-03-compasso-lab` e ajuste `include` e `exclude` para os caminhos do projeto. O `exclude` deve apontar para o arquivo que chama `listen()`.
5. Se `listen()` está no mesmo arquivo que cria o `app`, separe os dois como no Compasso: `app.js` exporta, `server.js` escuta.
6. Escreva, no mínimo:
   - um teste de função de um serviço (caminho feliz);
   - um teste de caso de borda dessa função;
   - um teste de rota com supertest.
7. Acrescente `coverage/` ao `.gitignore` e uma seção "Como rodar os testes" no README.
8. Rode `npm test`, faça o commit e abra o pull request.

Se o repositório do projeto usa SQLite, o teste de rota grava no banco. Use um banco só para teste: um arquivo separado ou o banco em memória (`:memory:`), escolhido por variável de ambiente. Nunca rode testes contra o banco que vai para a demonstração.

**Fechamento (2 min, no fim da fase).** O professor anuncia a regra que passa a valer nas sessões de desenvolvimento ([PRJ-04 (Sessão de desenvolvimento do sprint)](../prj/PRJ-04-sessao-desenvolvimento-sprint.md)): *nenhuma feature está pronta sem pelo menos um teste.* O escriba a acrescenta à Definition of Done em `docs/qualidade.md`, com uma linha no histórico.

---

## Entregável

No repositório da equipe, um pull request com:

- Vitest, `@vitest/coverage-v8` e supertest em `devDependencies`
- scripts `test` e `coverage` no `package.json`
- `vitest.config.js`
- pelo menos um teste de função, um de caso de borda e um de rota, todos passando
- `coverage/` no `.gitignore`
- a seção "Como rodar os testes" no README

A meta da equipe é chegar a pelo menos 10 testes no projeto, contando os deste laboratório. O professor combina o prazo.

---

## Critérios de conclusão

- [ ] `npm test` passa no Compasso, com os testes do roteiro e os "Sua vez" 1 e 3 (2 e 4, se houve tempo)
- [ ] Vi um teste falhar de propósito e li a mensagem do Vitest
- [ ] Sei explicar por que o `app.js` não chama `listen()`
- [ ] `npm run coverage` roda e sei ler a coluna "Uncovered Line #s"
- [ ] `npm test` passa no repositório da equipe, com pelo menos um teste de rota
- [ ] O pull request está aberto, com o README explicando como rodar os testes

---

## Problemas comuns

| Sintoma | Causa provável | Solução |
|---|---|---|
| `SyntaxError: Cannot use import statement outside a module` | Falta `"type": "module"` no `package.json` | Acrescente a linha, como no Compasso |
| O projeto usa `require` e `module.exports` | Projeto em CommonJS | Mantenha o código como está e use `import` só nos arquivos de teste: o Vitest aceita os dois estilos |
| Erro de versão ao instalar ou rodar o Vitest | Node.js antigo | Instale a versão LTS e confira com `node --version` |
| `No test files found` | Nome de arquivo fora do padrão | Termine os nomes em `.test.js` |
| `EADDRINUSE` ou o teste não termina | O teste importa o arquivo que chama `listen()` | Importe o `app`; deixe `listen()` só no `server.js` |
| O teste passa sozinho e falha com os outros | Estado compartilhado entre testes | Limpe o repositório ou o banco em `beforeEach` |
| A rota responde 400 e `req.body` chega `undefined` | Falta `app.use(express.json())` | Acrescente antes das rotas |
| O teste de rota passa, mas devia falhar | Falta `await` na requisição | Use `async` no teste e `await` em cada `request(app)` |
| `toBe` falha com dois objetos iguais | `toBe` compara identidade, não conteúdo | Use `toEqual` (ou `toMatchObject` para comparar parte) |
| Um arquivo some da tabela de cobertura | Está com 100%, ou nenhum teste o importa | Abra `coverage/index.html`; confira `include` no `vitest.config.js` |

---

## Para ir além

- **Teste antes do código.** Escreva primeiro o teste de uma regra nova: "uma entrada não pode passar de 12 horas". Veja o teste falhar, implemente a regra em `calcularDuracaoMinutos` e veja o teste passar. Esse ciclo vermelho-verde é a base do TDD.
- **Frontend.** O Vitest também testa componentes React, com outro ambiente (`jsdom`) e a Testing Library. Veja a documentação do Vitest.

---

## Referências

- Garcia, V. C. *Engenharia de Software em Dimensões*. ASSERT Lab, 2025. Cap. 9, seções 9.1–9.4.
- Valente, M. T. *Engenharia de Software Moderna*. Cap. 8 — Testes. [engsoftmoderna.info](https://engsoftmoderna.info)
- [Vitest — Getting Started](https://vitest.dev/guide/) e [Coverage](https://vitest.dev/guide/coverage)
- [supertest](https://github.com/ladjs/supertest)
- Exercício relacionado: [EI3 — Testes em JavaScript](../../exercicios/EI3-testes-js.md)

---

## Espaço para anotações

&nbsp;

---

*CIN0136 — Desenvolvimento de Software · CIn-UFPE*
