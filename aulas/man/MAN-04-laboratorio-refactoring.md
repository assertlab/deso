---
id: MAN-04
titulo: "Laboratório de refactoring com testes verdes"
tipo: qui
publico: aluno
status: ativo
blocos: 2
pre_requisitos: [MAN-01, TES-03]
stakeholder: nao
entregaveis:
  - "Compasso refatorado em cinco passos, com um commit por passo e npm test verde em todos"
  - "Pull request de refatoração no repositório da equipe, com o smell, a refatoração e a saída de npm test antes e depois"
fontes:
  - "Garcia, Engenharia de Software em Dimensões — Cap. 19 (seções 19.2, 19.3.1): Refactoring, Regra do Escoteiro"
  - "Valente, Engenharia de Software Moderna — Cap. 9 — Refactoring: catálogo, code smells, prática"
  - "Documentação oficial do Vitest (vitest.dev)"
---

# MAN-04 — Laboratório

## Laboratório de refactoring com testes verdes

**CIN0136: Desenvolvimento de Software | CIn-UFPE**

---

Neste laboratório você refatora um código que funciona, tem testes e ninguém quer mexer. É o relatório de faturamento do **Compasso** (registro de horas por projeto). Em cinco passos pequenos, cada um com um smell e a refatoração correspondente, ele fica legível sem mudar o que faz. Depois a dupla faz o mesmo num trecho do projeto da equipe.

São dois blocos de 50 minutos, em dupla. A regra vale para todos os passos:

```
1. Testes verdes → 2. Refatorar → 3. Testes verdes → 4. Commit → 5. Repetir
```

Cada passo termina com `npm test` e o resultado esperado: `Tests  13 passed (13)`. Se a sua tela mostra outra coisa, desfaça o passo e tente de novo, menor.

---

## Objetivos

Ao final do laboratório, você será capaz de:

1. Nomear os smells de um trecho de código e associar cada um a uma refatoração do catálogo
2. Refatorar em passos pequenos, com `npm test` verde e um commit a cada passo
3. Aplicar cinco refatorações: renomear, trocar números mágicos por constantes, trocar ifs aninhados por cláusulas de guarda, extrair função para eliminar duplicação e introduzir objeto de parâmetro
4. Reconhecer quando uma mudança alterou o comportamento, pelo teste que fica vermelho
5. Abrir no projeto da equipe um pull request só de refatoração, com os testes verdes antes e depois

---

## Pré-requisitos

- **[MAN-01 (Refactoring: melhorar sem quebrar)](MAN-01-refactoring.md):** a definição de refactoring, o catálogo de code smells e a demonstração com a função `proc`. O catálogo da seção 3 é a tabela de consulta deste laboratório.
- **[TES-03 (Laboratório de testes com Vitest)](../tes/TES-03-laboratorio-vitest.md):** `npm test`, a leitura de um teste que falha e o Vitest configurado no repositório da equipe. O Compasso daqui é o mesmo de TES-03, com um serviço a mais.
- **No computador:** Node.js 22.13 ou mais recente, npm, Git e VS Code. O repositório da equipe clonado, com `npm test` rodando.

Este laboratório funciona antes ou depois de [MAN-02 (Manutenção, evolução e dívida técnica)](MAN-02-manutencao-divida-tecnica.md). Nos termos de MAN-02, tudo o que você faz aqui é manutenção preventiva: o código já funciona, e a mudança serve para as próximas mudanças.

---

## Preparação (antes do laboratório)

Confira as versões e a identidade do Git:

```bash
node --version
git config user.name
git config user.email
```

Resultado esperado: `node` mostra `v22.13.0` ou um número maior; as duas linhas do Git mostram o seu nome e o seu e-mail. Se alguma vier vazia, configure com `git config --global user.name "Seu Nome"` e `git config --global user.email "seu@email"`. Sem isso, o primeiro commit do laboratório falha.

No repositório da equipe, rode `npm test` na pasta do backend e confira que está verde. Se algum teste falha na `main`, a equipe corrige antes do laboratório: refatorar exige partir do verde.

---

## Como trabalhar em dupla (pair refactoring)

Uma pessoa digita (**piloto**); a outra acompanha o catálogo e os testes (**navegador**). Troquem de papel a cada passo. O navegador tem duas perguntas fixas:

- *"isto muda o que o código faz?"*
- *"já rodamos os testes?"*

Quem é navegador também escreve a mensagem do commit.

---

## Bloco 1 (50 min) — Ler, nomear e começar pelos passos simples

### Abertura (5 min)

O professor abre com uma pergunta sobre o projeto: qual arquivo do backend ninguém da equipe quer abrir? Formem as duplas e decidam quem começa como piloto.

### Passo 0 — Preparar o Compasso (10 min)

A pasta [`MAN-04-compasso-lab`](MAN-04-compasso-lab/) do repositório da disciplina traz o Compasso com o serviço de relatório e os testes prontos. Copie a pasta para o seu computador, fora do repositório da disciplina e do repositório da equipe:

```bash
git clone --depth 1 https://github.com/assertlab/deso.git
cp -R deso/aulas/man/MAN-04-compasso-lab .
cd MAN-04-compasso-lab
npm install
```

> No Windows (PowerShell), troque a segunda linha por `Copy-Item -Recurse deso/aulas/man/MAN-04-compasso-lab .`

O comando termina com `found 0 vulnerabilities`. Rode os testes:

```bash
npm test
```

Resultado esperado (o tempo ao lado de cada teste varia):

```
 ✓ tests/relatorio.test.js > relatório de faturamento > deve cobrar 100 quando há 60 minutos antes das 18:00 1ms
 ✓ tests/relatorio.test.js > relatório de faturamento > deve cobrar 60 minutos quando a entrada tem 50 (blocos de 15, para cima) 0ms
 ✓ tests/relatorio.test.js > relatório de faturamento > deve cobrar 15 minutos quando a entrada tem 1 minuto 0ms
 ✓ tests/relatorio.test.js > relatório de faturamento > deve cobrar como hora normal quando a entrada começa às 17:59 0ms
 ✓ tests/relatorio.test.js > relatório de faturamento > deve cobrar 150 por hora quando a entrada começa às 18:00 0ms
 ✓ tests/relatorio.test.js > relatório de faturamento > deve somar hora normal e hora extra no total 0ms
 ✓ tests/relatorio.test.js > relatório de faturamento > deve ignorar entradas de outros projetos 0ms
 ✓ tests/relatorio.test.js > relatório de faturamento > deve devolver zeros quando o projeto não tem entradas 0ms
 ✓ tests/relatorio.test.js > relatório de faturamento: entradas inválidas > deve lançar erro quando o valor-hora é zero 0ms
 ✓ tests/relatorio.test.js > relatório de faturamento: entradas inválidas > deve lançar erro quando o valor-hora não é informado 0ms
 ✓ tests/relatorio.test.js > relatório de faturamento: entradas inválidas > deve lançar erro quando as entradas não são uma lista 0ms
 ✓ tests/relatorio-rota.test.js > GET /relatorio/:projeto > deve responder 200 com o relatório do projeto 13ms
 ✓ tests/relatorio-rota.test.js > GET /relatorio/:projeto > deve responder 404 quando o projeto não tem contrato 1ms

 Test Files  2 passed (2)
      Tests  13 passed (13)
```

Esses 13 testes são a rede de segurança. Você não vai mudar nenhum `expect` durante o laboratório.

Agora transforme a pasta num repositório Git, para ter um commit por passo:

```bash
git init
git add .
git commit -m "chore: código inicial do laboratório"
```

O `.gitignore` da pasta já deixa `node_modules/` de fora.

### Fase 1 — Ler e nomear os smells (10 min)

O Compasso cobra as horas de cada projeto conforme um **contrato**: valor da hora, horário a partir do qual a hora vira extra e o fator da hora extra. As regras de cobrança estão nos testes:

- cada entrada é cobrada em blocos de 15 minutos, arredondando para cima (50 minutos viram 60);
- a entrada que começa no horário da hora extra, ou depois, vale o valor da hora vezes o fator;
- o relatório separa hora normal, hora extra e total, em minutos e em reais.

Abra `src/services/relatorio.js`:

```js
// Relatório de faturamento de um projeto.
// Funciona e tem testes. Ninguém quer mexer.

export function rel(es, p, vh, he, fx) {
  if (Array.isArray(es)) {
    if (vh > 0) {
      let m1 = 0;
      let v1 = 0;
      for (let i = 0; i < es.length; i++) {
        if (es[i].projeto === p) {
          if (es[i].inicio < he) {
            let m = Math.ceil(es[i].minutos / 15) * 15;
            m1 = m1 + m;
            v1 = v1 + (m / 60) * vh;
          }
        }
      }
      let m2 = 0;
      let v2 = 0;
      for (let i = 0; i < es.length; i++) {
        if (es[i].projeto === p) {
          if (es[i].inicio >= he) {
            let m = Math.ceil(es[i].minutos / 15) * 15;
            m2 = m2 + m;
            v2 = v2 + (m / 60) * vh * fx;
          }
        }
      }
      return {
        projeto: p,
        normal: { minutos: m1, valor: Math.round(v1 * 100) / 100 },
        extra: { minutos: m2, valor: Math.round(v2 * 100) / 100 },
        total: { minutos: m1 + m2, valor: Math.round((v1 + v2) * 100) / 100 },
      };
    } else {
      throw new Error('O valor-hora precisa ser maior que zero.');
    }
  } else {
    throw new Error('As entradas precisam ser uma lista.');
  }
}
```

Abra também `src/app.js` (a rota `GET /relatorio/:projeto`, que chama `rel`) e `tests/relatorio.test.js` (a função `relatorio`, no topo, monta a chamada a partir de um contrato).

Com a dupla, sem mexer no código, preencham a tabela usando o catálogo de [MAN-01](MAN-01-refactoring.md), seção 3. Anotem a linha em que cada smell aparece.

| Smell | Onde aparece | Refatoração do catálogo |
|---|---|---|
| Mysterious Name | | |
| Magic Number | | |
| Nested Conditionals | | |
| Duplicate Code | | |
| Long Parameter List | | |

Os cinco passos seguem essa ordem, do mais simples ao que muda a assinatura da função.

### Passo 1 — Renomear (10 min)

**Smell:** Mysterious Name. **Refatoração:** Rename Variable/Function.

Use o renomear do VS Code, não o localizar e substituir: clique no nome, aperte `F2`, digite o novo nome e `Enter`. O VS Code troca o nome em todos os arquivos que o usam, inclusive em `app.js` e nos testes.

| Antes | Depois |
|---|---|
| `rel` | `gerarRelatorio` |
| `es` | `entradas` |
| `p` | `projeto` |
| `vh` | `valorHora` |
| `he` | `inicioHoraExtra` |
| `fx` | `fatorHoraExtra` |
| `m1`, `v1` | `minutosNormais`, `valorNormal` |
| `m2`, `v2` | `minutosExtras`, `valorExtra` |
| `m` (nos dois laços) | `minutosCobrados` |

No `return`, `projeto: p` vira `projeto: projeto`. Pode encurtar para `projeto`: em JavaScript, os dois são iguais.

Rode `npm test` a cada dois ou três nomes, não só no fim. Resultado esperado: `Tests  13 passed (13)`. Confira que nenhum `rel` sobrou:

```bash
grep -rnw "rel" src tests
```

Resultado esperado: nenhuma linha. No Windows sem Git Bash, use a busca do VS Code (`Ctrl+Shift+F`) com a opção "Palavra inteira" (`Alt+W`).

Faça o commit:

```bash
git commit -am "refactor: renomear rel e suas variáveis"
```

### Passo 2 — Constantes no lugar de números mágicos (5 min)

**Smell:** Magic Number. **Refatoração:** Replace Magic Number with Constant.

O `15` aparece quatro vezes, e o `60`, duas. Acrescente duas constantes antes da função e troque cada número pela constante:

```js
const MINUTOS_POR_BLOCO = 15;
const MINUTOS_POR_HORA = 60;
```

Os laços ficam assim:

```js
let minutosCobrados = Math.ceil(entradas[i].minutos / MINUTOS_POR_BLOCO) * MINUTOS_POR_BLOCO;
```

```js
valorNormal = valorNormal + (minutosCobrados / MINUTOS_POR_HORA) * valorHora;
```

O `100` de `Math.round(valor * 100) / 100` também é um número mágico. Ele ganha nome no passo 4, dentro de uma função.

Rode `npm test` (`Tests  13 passed (13)`) e faça o commit:

```bash
git commit -am "refactor: substituir números mágicos por constantes"
```

### Passo 3 — Cláusulas de guarda (10 min)

**Smell:** Nested Conditionals. **Refatoração:** Guard Clauses.

Hoje o caminho principal está dois níveis para dentro, e cada erro fica longe da condição que o causa. Uma **cláusula de guarda** testa o caso inválido no começo, lança o erro e sai. O resto da função fica no nível de fora.

Troque o começo e o fim da função para que fique assim. O meio (os dois laços e o `return`) sobe um nível de indentação e não muda:

```js
export function gerarRelatorio(entradas, projeto, valorHora, inicioHoraExtra, fatorHoraExtra) {
  if (!Array.isArray(entradas)) {
    throw new Error('As entradas precisam ser uma lista.');
  }
  if (!(valorHora > 0)) {
    throw new Error('O valor-hora precisa ser maior que zero.');
  }

  let minutosNormais = 0;
  let valorNormal = 0;
  // ... os dois laços e o return, sem os else do fim
}
```

Repare na ordem: a lista é conferida antes do valor-hora, como no original. Repare também na condição: `!(valorHora > 0)`, a negação exata de `valorHora > 0`.

Rode `npm test` (`Tests  13 passed (13)`).

> **Sua vez 1.** Troque `!(valorHora > 0)` por `valorHora <= 0`, que parece dizer o mesmo, e rode `npm test`. Qual teste falha? Por que `undefined <= 0` e `!(undefined > 0)` dão resultados diferentes? Discuta com a dupla e volte para `!(valorHora > 0)`.

Resultado esperado no "Sua vez 1":

```
 FAIL  tests/relatorio.test.js > relatório de faturamento: entradas inválidas > deve lançar erro quando o valor-hora não é informado
AssertionError: expected [Function] to throw an error

 Test Files  1 failed | 1 passed (2)
      Tests  1 failed | 12 passed (13)
```

Inverter uma condição é o lugar onde o refactoring mais muda comportamento sem querer. O teste que pegou o erro foi escrito antes de você chegar.

Com os 13 testes verdes de novo, faça o commit:

```bash
git commit -am "refactor: trocar ifs aninhados por cláusulas de guarda"
```

---

## Bloco 2 (50 min) — Duplicação, objeto de parâmetro e o projeto da equipe

### Passo 4 — Extrair função e eliminar a duplicação (15 min)

**Smell:** Duplicate Code. **Refatoração:** Extract Function.

O passo tem duas partes, cada uma com o seu commit.

**4a. Extrair os arredondamentos.** Crie duas funções depois das constantes e use-as nos lugares em que o cálculo se repete:

```js
function arredondarParaBloco(minutos) {
  return Math.ceil(minutos / MINUTOS_POR_BLOCO) * MINUTOS_POR_BLOCO;
}

function arredondarCentavos(valor) {
  return Math.round(valor * 100) / 100;
}
```

Os dois laços passam a ter `let minutosCobrados = arredondarParaBloco(entradas[i].minutos);`, e o `return` passa a usar `arredondarCentavos(valorNormal)`, `arredondarCentavos(valorExtra)` e `arredondarCentavos(valorNormal + valorExtra)`.

Rode `npm test` (`Tests  13 passed (13)`) e faça o commit:

```bash
git commit -am "refactor: extrair arredondarParaBloco e arredondarCentavos"
```

**4b. Unificar os dois laços.** Os laços só diferem em duas coisas: quais entradas entram (antes ou depois do horário da hora extra) e o fator (1 ou `fatorHoraExtra`). Extraia uma função que soma uma faixa e chame-a duas vezes. O arquivo fica assim:

```js
// Relatório de faturamento de um projeto.

const MINUTOS_POR_BLOCO = 15;
const MINUTOS_POR_HORA = 60;

function arredondarParaBloco(minutos) {
  return Math.ceil(minutos / MINUTOS_POR_BLOCO) * MINUTOS_POR_BLOCO;
}

function arredondarCentavos(valor) {
  return Math.round(valor * 100) / 100;
}

function somarFaixa(entradas, valorHora, fator) {
  let minutos = 0;
  let valor = 0;
  for (const entrada of entradas) {
    const minutosCobrados = arredondarParaBloco(entrada.minutos);
    minutos = minutos + minutosCobrados;
    valor = valor + (minutosCobrados / MINUTOS_POR_HORA) * valorHora * fator;
  }
  return { minutos, valor };
}

export function gerarRelatorio(entradas, projeto, valorHora, inicioHoraExtra, fatorHoraExtra) {
  if (!Array.isArray(entradas)) {
    throw new Error('As entradas precisam ser uma lista.');
  }
  if (!(valorHora > 0)) {
    throw new Error('O valor-hora precisa ser maior que zero.');
  }

  const doProjeto = entradas.filter((entrada) => entrada.projeto === projeto);
  const normal = somarFaixa(doProjeto.filter((entrada) => entrada.inicio < inicioHoraExtra), valorHora, 1);
  const extra = somarFaixa(doProjeto.filter((entrada) => entrada.inicio >= inicioHoraExtra), valorHora, fatorHoraExtra);

  return {
    projeto,
    normal: { minutos: normal.minutos, valor: arredondarCentavos(normal.valor) },
    extra: { minutos: extra.minutos, valor: arredondarCentavos(extra.valor) },
    total: { minutos: normal.minutos + extra.minutos, valor: arredondarCentavos(normal.valor + extra.valor) },
  };
}
```

A conta dentro de `somarFaixa` é a mesma dos laços originais, na mesma ordem. Isso importa: trocar a ordem de somas e multiplicações com números decimais pode mudar o último centavo. O comentário "Ninguém quer mexer" saiu: deixou de ser verdade.

Rode `npm test` (`Tests  13 passed (13)`) e faça o commit:

```bash
git commit -am "refactor: unificar os dois laços em somarFaixa"
```

> **Sua vez 2** *(opcional se o tempo apertar)*. O `return` ainda repete `{ minutos: ..., valor: arredondarCentavos(...) }` para a hora normal e a hora extra. Extraia uma função para isso. Testes verdes, commit.

### Passo 5 — Introduzir objeto de parâmetro (10 min)

**Smell:** Long Parameter List. **Refatoração:** Introduce Parameter Object.

`gerarRelatorio` recebe cinco parâmetros, e quatro deles sempre andam juntos: são o contrato do projeto. Veja como a rota chama a função:

```js
const relatorio = gerarRelatorio(
  repositorio.listar(),
  contrato.projeto,
  contrato.valorHora,
  contrato.inicioHoraExtra,
  contrato.fatorHoraExtra,
);
```

O objeto `contrato` já existe. A rota o desmonta em quatro peças, e a função o monta de novo na cabeça de quem lê. O teste precisou de uma função só para isso (`relatorio`, no topo de `tests/relatorio.test.js`).

Mude a assinatura para receber o contrato inteiro. Em `src/services/relatorio.js`:

```js
export function gerarRelatorio(entradas, contrato) {
  if (!Array.isArray(entradas)) {
    throw new Error('As entradas precisam ser uma lista.');
  }
  const { projeto, valorHora, inicioHoraExtra, fatorHoraExtra } = contrato;
  if (!(valorHora > 0)) {
    throw new Error('O valor-hora precisa ser maior que zero.');
  }
  // ... o resto não muda
```

Mudar a assinatura obriga a mudar quem chama. Em `src/app.js`, a rota fica:

```js
  return res.json(gerarRelatorio(repositorio.listar(), contrato));
```

Em `tests/relatorio.test.js`, a função do topo fica:

```js
function relatorio(entradas, c = contrato) {
  return gerarRelatorio(entradas, c);
}
```

Nos testes, só a chamada muda. Nenhum `expect` muda. Rode `npm test` (`Tests  13 passed (13)`) e faça o commit:

```bash
git commit -am "refactor: introduzir o contrato como objeto de parâmetro"
```

Confira o histórico:

```bash
git log --oneline
```

Resultado esperado (os códigos à esquerda variam):

```
f8d1247 refactor: introduzir o contrato como objeto de parâmetro
370fc39 refactor: unificar os dois laços em somarFaixa
4519ebd refactor: extrair arredondarParaBloco e arredondarCentavos
76cea15 refactor: trocar ifs aninhados por cláusulas de guarda
7b217c9 refactor: substituir números mágicos por constantes
3005b8c refactor: renomear rel e suas variáveis
717311e chore: código inicial do laboratório
```

Se você fez o "Sua vez 2", há um commit a mais. Cada linha é um passo pequeno que terminou verde: se algo quebrar depois, o histórico mostra em qual passo procurar.

> **Sua vez 3.** Compare o primeiro e o último commit com `git diff <código do primeiro commit> -- src/services/relatorio.js`. Responda com a dupla: se o bloco de cobrança passar de 15 para 30 minutos, quantos lugares mudam em cada versão? E se surgir uma terceira faixa (plantão, com outro fator)?

### Fase 6 — Uma refatoração no projeto da equipe (25 min)

Agora a dupla aplica o mesmo processo num trecho do backend da equipe. Se a equipe apontou um trecho com smells em [MAN-01](MAN-01-refactoring.md) ou em [MAN-02](MAN-02-manutencao-divida-tecnica.md), comecem por ele. Se não, escolham agora o arquivo que a equipe evita abrir.

Quando a equipe tem duas duplas, cada uma escolhe um arquivo diferente. Duas refatorações no mesmo arquivo viram conflito no merge.

1. Atualize a `main` e crie a branch:

   ```bash
   git switch main
   git pull
   git switch -c refactor/<o-que-muda>
   ```

2. Rode `npm test` e guarde a saída. É o "antes".
3. Confira se algum teste passa pelo trecho escolhido. Se nenhum passa, escreva primeiro um **teste de caracterização**: um teste que fixa o que o código faz hoje, mesmo que pareça estranho. Ele entra num commit próprio (`test: caracterizar <trecho>`), antes de qualquer refatoração.
4. Nomeiem o smell e a refatoração do catálogo. Uma refatoração basta; se sobrar tempo, outra, em outro commit.
5. Refatorem em passos pequenos, com `npm test` a cada passo e um commit `refactor:` a cada passo verde.
6. Rode `npm test` de novo e guarde a saída. É o "depois".
7. Faça o push e abra o pull request, com o título `refactor: <o que muda>` e esta descrição:

   ```markdown
   ## Refatoração

   - **Smell:** (nome do catálogo) em `caminho/do/arquivo.js`
   - **Refatoração:** (nome do catálogo)
   - **Comportamento:** nenhum comportamento muda.

   ## npm test antes

   (cole o resumo: Test Files e Tests)

   ## npm test depois

   (cole o resumo: Test Files e Tests)
   ```

8. Peça a revisão a alguém da outra dupla. Quem revisa roda `npm test` na branch antes de aprovar.

Se, no meio do caminho, a dupla encontra um bug ou tem vontade de "aproveitar para melhorar" uma mensagem ou uma regra: anote num cartão e deixe para outro PR. Um PR de refatoração não muda comportamento.

**Fechamento (2 min, no fim da fase).** O professor anuncia a regra que passa a valer nas sessões de desenvolvimento ([PRJ-04 (Sessão de desenvolvimento do sprint)](../prj/PRJ-04-sessao-desenvolvimento-sprint.md)): *refatoração em PR próprio, sem mudança de comportamento, com `npm test` verde antes e depois.*

---

## Entregável

1. **No Compasso:** o histórico com um commit por passo (`git log --oneline` com os seis commits de refatoração) e `npm test` verde no último. Mostre ao professor ou ao monitor antes da fase 6.
2. **No repositório da equipe:** pelo menos um pull request de refatoração por equipe, com:
   - título `refactor: ...` e só commits de refatoração (mais o teste de caracterização, se precisou);
   - o smell e a refatoração nomeados na descrição;
   - a saída de `npm test` antes e depois, ambas verdes e com o mesmo número de testes (ou mais, se entrou teste de caracterização);
   - revisão de alguém da outra dupla.

---

## Critérios de conclusão

- [ ] Preenchi a tabela de smells do Compasso com a dupla
- [ ] Fiz os cinco passos, com `npm test` verde e um commit em cada um
- [ ] Vi um teste ficar vermelho no "Sua vez 1" e sei explicar por quê
- [ ] Não mudei nenhum `expect` dos testes do Compasso
- [ ] Sei explicar por que o passo 5 mudou a rota e o teste, e por que isso ainda é refactoring
- [ ] O pull request de refatoração da equipe está aberto, com a saída de `npm test` antes e depois

---

## Problemas comuns

| Sintoma | Causa provável | Solução |
|---|---|---|
| `Author identity unknown` no primeiro commit | Git sem nome e e-mail | `git config --global user.name "Seu Nome"` e `git config --global user.email "seu@email"` |
| `fatal: not a git repository` no `git commit -am` | Faltou o `git init` do passo 0 | Rode o `git init`, o `git add .` e o primeiro commit |
| O teste de rota falha com `expected 500 to be 200` | A chamada em `app.js` ficou com o nome antigo (passo 1) ou com cinco argumentos (passo 5) | No passo 1, renomeie com `F2`, não com localizar e substituir. No passo 5, procure as chamadas com `grep -rn "gerarRelatorio(" src tests` e passe o contrato |
| Um teste falha depois das cláusulas de guarda | Condição invertida com `<=` em vez de `!( > )`, ou ordem das guardas trocada | Volte para `!(valorHora > 0)` e confira a lista antes do valor-hora |
| Muitos testes vermelhos de uma vez | Passo grande demais | `git checkout -- .` desfaz tudo desde o último commit; refaça em pedaços menores |
| A dupla mudou um `expect` para o teste passar | O comportamento mudou | Desfaça a mudança no teste e no código; o teste estava certo |
| `npm test` não roda no projeto da equipe | Vitest ainda não configurado | Veja a fase 5 de [TES-03](../tes/TES-03-laboratorio-vitest.md) |
| O trecho escolhido não tem nenhum teste | Código sem rede de segurança | Teste de caracterização primeiro, num commit `test:` antes da refatoração |
| Conflito no merge entre as duas duplas | As duas mexeram no mesmo arquivo | Uma faz o merge primeiro; a outra atualiza a branch, resolve e roda `npm test` de novo |

---

## Para ir além

- **Agora, a mudança de comportamento.** Com o código limpo, acrescente uma regra nova: contratos com `minutosMinimos` cobram pelo menos esse tanto por entrada. Escreva o teste primeiro, veja-o falhar e implemente. O commit é `feat:`, separado dos `refactor:`. Compare onde a regra entra na versão original e na final.
- **Feature Envy.** Se alguma função do projeto da equipe lê mais campos de outro objeto do que dos próprios, a refatoração do catálogo é Move Function.
- **SonarLint.** A extensão do VS Code aponta smells enquanto você escreve. Rode no arquivo original do Compasso e compare com a sua tabela da fase 1.

---

## Referências

- Garcia, V. C. *Engenharia de Software em Dimensões*. ASSERT Lab, 2025. Cap. 19, seções 19.2 e 19.3.1.
- Valente, M. T. *Engenharia de Software Moderna*. Cap. 9 — Refactoring. [engsoftmoderna.info](https://engsoftmoderna.info)
- [Vitest — Getting Started](https://vitest.dev/guide/)
- [VS Code — Rename Symbol](https://code.visualstudio.com/docs/editing/editingevolved#_rename-symbol)

---

## Espaço para anotações

&nbsp;

---

*CIN0136 — Desenvolvimento de Software · CIn-UFPE*
