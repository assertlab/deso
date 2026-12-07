---
id: TES-04
titulo: "Laboratório de testes de aceitação com Playwright"
tipo: qui
publico: aluno
status: ativo
blocos: 2
pre_requisitos: [TES-02, TES-03]
stakeholder: nao
entregaveis:
  - "Playwright configurado na pasta e2e/ do repositório da equipe, com npm test verde"
  - "Pelo menos 3 cenários BDD de TES-02 automatizados, com pelo menos um cenário de falha (sem frontend: os cenários de rota GET automatizados e os de tela como cartões)"
  - "Pull requests com merge e a main pronta para a demonstração da Sprint Review"
fontes:
  - "Garcia, Engenharia de Software em Dimensões — Cap. 9 (seções 9.1–9.4): Testes: tipos, pirâmide, cobertura, aceitação"
  - "Valente, Engenharia de Software Moderna — Cap. 8 — Testes: unidade, integração, sistema"
  - "Documentação oficial do Playwright (playwright.dev)"
---

# TES-04 — Laboratório

## Laboratório de testes de aceitação com Playwright

**CIN0136: Desenvolvimento de Software | CIn-UFPE**

---

Neste laboratório os cenários Gherkin viram testes que rodam num navegador de verdade. O Playwright abre a página, preenche os campos, clica e confere o que aparece na tela, como faria uma pessoa usando o sistema.

Você começa no **Compasso** (registro de horas por projeto), agora com uma página, e termina com pelo menos três cenários do seu projeto automatizados e a `main` pronta para a demonstração.

São dois blocos de 50 minutos, em dupla. Cada fase termina com um comando e o resultado esperado: se a sua tela mostra o mesmo, siga em frente.

---

## Objetivos

Ao final do laboratório, você será capaz de:

1. Configurar o Playwright para subir a aplicação e rodar testes num navegador
2. Traduzir um cenário Gherkin em teste Playwright, um passo por vez
3. Localizar elementos da página pelo que o usuário vê (rótulo, papel, texto)
4. Automatizar um cenário de falha, conferindo a mensagem e a ausência de efeito
5. Usar os testes de aceitação para decidir o que vai para a demonstração

---

## Pré-requisitos

- **[TES-02 (Testes de aceitação, BDD e Gherkin)](TES-02-aceitacao-bdd-gherkin.md):** você escreveu cenários BDD para duas user stories do projeto, com sucesso e falha. Eles são a matéria-prima da fase 4.
- **[TES-03 (Laboratório de testes com Vitest)](TES-03-laboratorio-vitest.md):** você já escreveu testes com Arrange–Act–Assert, nomes `deve … quando …` e `expect`. O Compasso deste laboratório é o mesmo, com uma página na frente.
- **No computador:** Node.js 22.13 ou mais recente, npm, Git e VS Code. O repositório da equipe clonado, com o backend rodando (e o frontend, se a equipe já tem um).

---

## Preparação (antes do laboratório)

O Playwright baixa um navegador próprio, o Chromium: cerca de 300 MB de download e 600 MB no disco. Faça o download em casa: a rede do laboratório não aguenta a turma inteira baixando ao mesmo tempo.

Copie a pasta [`TES-04-compasso-lab`](TES-04-compasso-lab/) do repositório da disciplina para o seu computador, fora do repositório da disciplina e do repositório da equipe:

```bash
git clone --depth 1 https://github.com/assertlab/deso.git
cp -R deso/aulas/tes/TES-04-compasso-lab .
cd TES-04-compasso-lab
npm install
npx playwright install chromium
```

> No Windows (PowerShell), troque a segunda linha por `Copy-Item -Recurse deso/aulas/tes/TES-04-compasso-lab .`

O `npm install` termina com `found 0 vulnerabilities`. O segundo comando baixa o Chromium; confira que deu certo:

```bash
npx playwright --version
```

Resultado esperado:

```
Version 1.65.1
```

Traga também os cenários BDD que a equipe escreveu em TES-02.

---

## Como trabalhar em dupla

Como em TES-03: uma pessoa digita (**piloto**), a outra lê o cenário em voz alta e confere se cada passo virou uma linha de código (**navegador**). Troquem de papel a cada fase. A pergunta fixa do navegador: *"que passo do cenário este código ainda não verifica?"*

---

## Bloco 1 (50 min) — Do cenário ao teste, no Compasso

### Abertura (5 min)

O professor abre com uma pergunta: o que vocês clicam, à mão, antes de cada demonstração para ter certeza de que nada quebrou? Formem as duplas e decidam quem começa como piloto.

### Passo 0 — O Compasso com página (5 min)

O Compasso é o mesmo de TES-03, com duas mudanças:

- a pasta `public/` tem uma página (`index.html`) com um formulário de registro de horas e uma tabela de totais por projeto;
- o `src/app.js` serve essa página com `express.static`.

Suba a aplicação:

```bash
npm start
```

Resultado esperado:

```
Compasso ouvindo em http://localhost:3000
```

Abra `http://localhost:3000` no navegador e faça à mão o cenário da fase 1, com os dados do Gherkin: preencha os campos e clique em **Registrar**. A mensagem e a tabela devem mostrar `90 min`. Depois pare o servidor com `Ctrl+C`: o Playwright sobe o Compasso sozinho.

Leia com a dupla o `playwright.config.js`:

```js
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  // O Playwright sobe o Compasso antes dos testes e o derruba no fim.
  webServer: {
    command: 'npm start',
    url: 'http://localhost:3000',
    reuseExistingServer: false,
  },
});
```

- **`testDir`:** os testes ficam em `e2e/` e terminam em `.spec.js`.
- **`baseURL`:** com ela, `page.goto('/')` abre `http://localhost:3000/`.
- **`webServer`:** o comando que sobe a aplicação e o endereço que o Playwright espera responder antes de começar.
- **`trace`:** quando um teste falha, o Playwright guarda um registro passo a passo da execução.
- **`reuseExistingServer: false`:** se já houver um servidor aberto na porta 3000, o Playwright para com erro em vez de usá-lo. Um backend esquecido aberto, com os dados da demonstração, faria os testes rodarem contra ele sem aviso.

### Fase 1 — O primeiro cenário: sucesso (20 min)

Este é o cenário, no formato de TES-02:

```gherkin
Funcionalidade: Registro de horas
  Como voluntária da ONG Raízes Urbanas
  Quero registrar as horas que trabalhei em cada projeto
  Para que a ONG preste contas das horas doadas

  Cenário: Entrada válida
    Dado que estou na página do Compasso
    Quando preencho o projeto "Horta da Praça", o início "09:00" e o fim "10:30"
      E clico em "Registrar"
    Então vejo a mensagem "Entrada registrada: 90 min"
      E o total de "Horta da Praça" é "90 min"
```

Cada passo vira uma ou mais linhas de código. Copie o passo como comentário e escreva o código logo abaixo: quem lê o teste reconhece o cenário.

**Arquivo:** `TES-04-compasso-lab/e2e/registro-horas.spec.js`

```js
import { test, expect } from '@playwright/test';

test.describe('Funcionalidade: Registro de horas', () => {
  test('deve mostrar a duração e o total quando a entrada é válida', async ({ page }) => {
    // Dado que estou na página do Compasso
    await page.goto('/');

    // Quando preencho o projeto "Horta da Praça", o início "09:00" e o fim "10:30"
    await page.getByLabel('Projeto').fill('Horta da Praça');
    await page.getByLabel('Início').fill('09:00');
    await page.getByLabel('Fim').fill('10:30');
    //   E clico em "Registrar"
    await page.getByRole('button', { name: 'Registrar' }).click();

    // Então vejo a mensagem "Entrada registrada: 90 min"
    await expect(page.getByRole('status')).toHaveText('Entrada registrada: 90 min');
    //   E o total de "Horta da Praça" é "90 min"
    await expect(page.getByRole('row', { name: 'Horta da Praça' })).toContainText('90 min');
  });
});
```

Três ideias novas:

- **`page`** é a aba do navegador. O Playwright entrega uma aba limpa para cada teste.
- **Localizadores pelo que o usuário vê.** `getByLabel('Projeto')` acha o campo pelo rótulo; `getByRole('button', { name: 'Registrar' })` acha o botão pelo texto. Se alguém trocar o `id` ou a classe CSS, o teste continua passando. Se o rótulo sumir da tela, ele quebra, e deve quebrar.
- **`await expect(...)` espera.** `toHaveText` tenta de novo por até 5 segundos, até a mensagem aparecer. Você não escreve pausas (`sleep`) no teste.

Rode:

```bash
npx playwright test
```

Resultado esperado (os tempos variam):

```
Running 1 test using 1 worker

  ✓  1 [chromium] › e2e/registro-horas.spec.js:4:3 › Funcionalidade: Registro de horas › deve mostrar a duração e o total quando a entrada é válida (222ms)

  1 passed (998ms)
```

**Veja o teste falhar.** Troque `'90 min'` por `'60 min'` na última linha e rode de novo:

```
  ✘  1 [chromium] › e2e/registro-horas.spec.js:4:3 › Funcionalidade: Registro de horas › deve mostrar a duração e o total quando a entrada é válida (5.2s)

    Error: expect(locator).toContainText(expected) failed

    Locator: getByRole('row', { name: 'Horta da Praça' })
    Expected substring: "60 min"
    Received string:    "Horta da Praça90 min"
    Timeout: 5000ms
    (...)
    > 18 |     await expect(page.getByRole('row', { name: 'Horta da Praça' })).toContainText('60 min');
         |                                                                     ^
```

O Playwright mostra o localizador, o valor esperado, o que recebeu e a linha do `expect`. Repare no `Timeout: 5000ms`: ele esperou 5 segundos antes de desistir, a chance de a tela mudar. Na pasta `test-results/` fica o registro da execução (`trace.zip`). Volte para `'90 min'` e confira que o teste passa.

**Veja o navegador trabalhando.** Rode com a janela aberta:

```bash
npx playwright test --headed
```

O Chromium abre, preenche o formulário e fecha, rápido demais para acompanhar. É o mesmo teste: sem `--headed`, ele roda sem mostrar a janela.

### Fase 2 — Cenário de falha e isolamento (20 min)

Em TES-02, cada cenário de sucesso ganhou um par de falha. Este é o do Compasso:

```gherkin
  Cenário: Fim antes do início
    Dado que estou na página do Compasso
    Quando preencho o projeto "Mutirão de Plantio", o início "18:00" e o fim "09:00"
      E clico em "Registrar"
    Então vejo a mensagem "O fim precisa ser depois do início."
      E "Mutirão de Plantio" não aparece nos totais
```

Acrescente o teste dentro do mesmo `test.describe`, depois do primeiro:

```js
  test('deve mostrar o erro e não somar horas quando o fim é antes do início', async ({ page }) => {
    // Dado que estou na página do Compasso
    await page.goto('/');

    // Quando preencho o projeto "Mutirão de Plantio", o início "18:00" e o fim "09:00"
    await page.getByLabel('Projeto').fill('Mutirão de Plantio');
    await page.getByLabel('Início').fill('18:00');
    await page.getByLabel('Fim').fill('09:00');
    //   E clico em "Registrar"
    await page.getByRole('button', { name: 'Registrar' }).click();

    // Então vejo a mensagem "O fim precisa ser depois do início."
    await expect(page.getByRole('status')).toHaveText('O fim precisa ser depois do início.');
    //   E "Mutirão de Plantio" não aparece nos totais
    await expect(page.getByRole('row', { name: 'Mutirão de Plantio' })).toHaveCount(0);
  });
```

O último passo confere uma **ausência**: a entrada recusada não pode ter sido gravada. Um cenário de falha que só confere a mensagem deixa passar o bug "mostra o erro, mas grava assim mesmo".

Rode `npx playwright test`. Resultado esperado:

```
Running 2 tests using 1 worker

  ✓  1 [chromium] › e2e/registro-horas.spec.js:4:3 › Funcionalidade: Registro de horas › deve mostrar a duração e o total quando a entrada é válida (137ms)
  ✓  2 [chromium] › e2e/registro-horas.spec.js:21:3 › Funcionalidade: Registro de horas › deve mostrar o erro e não somar horas quando o fim é antes do início (117ms)

  2 passed (931ms)
```

**Por que cada cenário usa um projeto diferente?** Os testes não sobem um Compasso por cenário. O servidor é um só, e as entradas ficam na memória enquanto ele roda. Se os dois cenários usassem `Horta da Praça`, o total dependeria da ordem em que rodaram. Cada cenário cria os próprios dados e confere só os próprios dados.

> **Sua vez 1.** Automatize o cenário abaixo, com um projeto que nenhum outro teste usa.

```gherkin
  Cenário: Duas entradas do mesmo projeto
    Dado que estou na página do Compasso
    Quando registro o projeto "Compostagem" de "09:00" a "10:30"
      E registro o projeto "Compostagem" de "14:00" a "15:00"
    Então o total de "Compostagem" é "150 min"
```

> Dica: depois do primeiro clique em **Registrar**, espere a mensagem `Entrada registrada: 90 min` antes de preencher de novo. A página limpa o formulário quando a resposta chega; sem a espera, ela apaga o segundo preenchimento.

> **Sua vez 2** *(opcional se o tempo apertar)*. Escreva o cenário em Gherkin e o teste para um registro sem projeto (início e fim preenchidos). Que mensagem a página mostra? Antes de rodar, combine com a dupla o resultado esperado.

---

## Bloco 2 (50 min) — Os cenários do projeto e a `main` pronta

### Fase 3 — Playwright no projeto da equipe (10 min)

Reúnam as duas duplas da equipe num computador com o repositório do projeto. Os testes de aceitação ficam numa pasta própria, `e2e/`, na raiz do repositório, com o seu próprio `package.json`. Assim eles não se misturam com os testes do Vitest do backend.

1. Crie a branch e a pasta:

   ```bash
   git switch main
   git pull
   git switch -c test/aceitacao-playwright
   mkdir e2e
   cd e2e
   npm init -y
   npm pkg set type=module scripts.test="playwright test"
   npm install --save-dev @playwright/test
   mkdir tests
   ```

   Se o Chromium foi baixado na preparação, ele já está no computador. Se não, rode `npx playwright install chromium`.

2. Crie `e2e/playwright.config.js`. O modelo abaixo supõe o backend em `../backend`, na porta 3000, e o frontend em `../frontend`, com Vite, na porta 5173. Troque pelos caminhos, comandos e portas do projeto:

   ```js
   import { defineConfig, devices } from '@playwright/test';

   export default defineConfig({
     testDir: './tests',
     reporter: 'list',
     use: {
       baseURL: 'http://localhost:5173', // endereço do frontend
       trace: 'retain-on-failure',
     },
     projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
     // Sobe o backend e o frontend antes dos testes.
     webServer: [
       {
         command: 'npm run dev',
         cwd: '../backend',
         port: 3000,
         reuseExistingServer: false,
       },
       {
         command: 'npm run dev',
         cwd: '../frontend',
         url: 'http://localhost:5173',
         reuseExistingServer: false,
       },
     ],
   });
   ```

   O backend usa `port` em vez de `url`: o Playwright só espera a porta abrir, sem pedir uma página que o backend talvez não tenha. Os dois itens usam `reuseExistingServer: false` pelo mesmo motivo do Compasso: com um backend esquecido aberto, os testes rodariam contra os dados da demonstração sem aviso.

3. Crie `e2e/.gitignore`:

   ```
   node_modules/
   test-results/
   playwright-report/
   ```

Se o backend da equipe grava num banco, os testes criam registros nele. Confiram como o backend escolhe o banco. Se o caminho vem de uma variável de ambiente, passem um banco só para os testes no item do backend, com `env: { ... }` e a variável que o backend já lê. Se não dá para escolher o banco, os testes rodam só depois da demonstração, e a separação vira cartão no backlog. Nunca rode os testes contra o banco da demonstração. Se o backend guarda os dados num array, em memória, nada disso é preciso: os dados somem a cada vez que o servidor sobe, e cada rodada dos testes começa do zero.

#### Se a equipe ainda não tem frontend

O Playwright funciona do mesmo jeito: o navegador abre as rotas `GET` do backend, como na demonstração de um produto ainda sem tela ([PRJ-02 (Sprint Review com o stakeholder)](../prj/PRJ-02-sprint-review-stakeholder.md)). Na configuração, o `webServer` sobe só o backend, e a `baseURL` passa a ser o endereço dele:

```js
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:3000', // endereço do backend
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  // Sobe só o backend antes dos testes.
  webServer: {
    command: 'npm run dev',
    cwd: '../backend',
    port: 3000,
    reuseExistingServer: false,
  },
});
```

O **Dado** prepara os dados pela API, com `request`, que faz a chamada HTTP sem abrir página. O **Quando** abre a rota no navegador, e o **Então** confere um texto da resposta. No exemplo, o backend é o do Compasso:

```js
import { test, expect } from '@playwright/test';

test.describe('Funcionalidade: Totais por projeto', () => {
  test('deve mostrar o total do projeto quando há uma entrada registrada', async ({ page, request }) => {
    // Dado que a entrada de "Horta da Praça" das "09:00" às "10:30" foi registrada
    await request.post('/time-entry', {
      data: { projeto: 'Horta da Praça', inicio: '09:00', fim: '10:30' },
    });

    // Quando abro os totais no navegador
    await page.goto('/time-entry/totais');

    // Então vejo "Horta da Praça" com 90 minutos
    await expect(page.locator('body')).toContainText('"Horta da Praça":90');
  });
});
```

Resultado esperado de `npm test`:

```
  ✓  1 [chromium] › tests/totais.spec.js:4:3 › Funcionalidade: Totais por projeto › deve mostrar o total do projeto quando há uma entrada registrada (207ms)

  1 passed (988ms)
```

Na fase 4, viram teste os cenários que o backend já responde numa rota `GET`. Os que dependem de tela (preencher um formulário, clicar num botão) viram cartões no backlog, com o cenário Gherkin na descrição, para automatizar quando a tela existir.

### Fase 4 — Os cenários de TES-02 viram testes (25 min)

Escolham **três** cenários dos que a equipe escreveu em TES-02, com pelo menos **um de falha**. Prefiram os das user stories que vão para a demonstração da Sprint Review.

Para cada cenário, em `e2e/tests/<funcionalidade>.spec.js`:

1. Copie o cenário como comentários, um passo por linha.
2. Escreva o código de cada passo logo abaixo do comentário.
3. Use dados que só aquele cenário usa (um nome de pet, de produto ou de voluntário próprio).
4. Rode `npm test` dentro de `e2e/`. Quando passar, troque um valor esperado e veja falhar.

Se um campo não tem rótulo e `getByLabel` não o acha, acrescente o `<label>` no componente. O teste fica mais legível, e a página fica acessível para quem usa leitor de tela. Se não der para mudar a tela agora, use `getByPlaceholder` ou `getByText`.

Se o cenário de TES-02 não vira teste ("Então o sistema funciona"), o problema está no cenário: reescrevam o **Então** com o que aparece na tela.

Por fim, acrescente ao README a seção "Como rodar os testes de aceitação":

````markdown
## Como rodar os testes de aceitação

```bash
cd e2e
npm install
npx playwright install chromium
npm test
```

O Playwright sobe o backend (e o frontend, se houver) sozinho.
````

Façam o commit e abram o pull request.

### Fase 5 — Merge e preparação da demonstração (15 min)

1. **Revisão e merge (7 min).** Revisem o PR do Playwright e os PRs de features que vão para a demonstração. Só entra o que cumpre a Definition of Done da equipe. O que não ficar pronto agora não entra na demonstração.
2. **A `main` num computador limpo (3 min).** Uma pessoa que não escreveu as últimas features atualiza a `main` e roda os testes de aceitação:

   ```bash
   git switch main
   git pull
   cd backend && npm install && cd ..
   cd frontend && npm install && cd ..
   cd e2e && npm install && npm test
   ```

   Sem frontend, pule a linha do `frontend`. Se os cenários passam, o caminho que eles cobrem pode ir para a demonstração. Se um falha, a equipe corrige agora ou tira esse caminho do roteiro.
3. **Roteiro da demonstração (5 min).** Preencham a parte "Antes da sessão" de [PRJ-02 (Sprint Review com o stakeholder)](../prj/PRJ-02-sprint-review-stakeholder.md): quem demonstra, quais cartões em **Feito** e em que ordem, e o que foi planejado e não ficou pronto.

---

## Entregável

No repositório da equipe, com merge na `main`:

- a pasta `e2e/` com `package.json` (Playwright em `devDependencies` e script `test`), `playwright.config.js` e `.gitignore`
- pelo menos três cenários de TES-02 automatizados em `e2e/tests/`, com pelo menos um de falha, todos passando
  - sem frontend: os cenários que o backend responde numa rota `GET` automatizados (pelo menos um), e cada cenário que depende de tela registrado como cartão no backlog, até somar três
- cada teste com os passos do cenário em comentários
- a seção "Como rodar os testes de aceitação" no README

E, em `docs/sprints/sprint-N.md`, o roteiro da demonstração (PRJ-02).

---

## Critérios de conclusão

- [ ] `npx playwright test` passa no Compasso, com os testes do roteiro e o "Sua vez" 1 (e o 2, se houve tempo)
- [ ] Vi um teste do Playwright falhar de propósito e li a mensagem
- [ ] Sei explicar por que cada cenário usa dados próprios
- [ ] Sei dizer o que o cenário de falha confere além da mensagem
- [ ] `npm test` passa em `e2e/` no repositório da equipe, com três cenários (sem frontend: pelo menos um cenário de rota `GET`, e os de tela registrados como cartões)
- [ ] O PR tem merge e a `main` passou nos testes de aceitação num computador limpo
- [ ] O roteiro da demonstração está preenchido

---

## Problemas comuns

| Sintoma | Causa provável | Solução |
|---|---|---|
| `Executable doesn't exist` ao rodar os testes | O Chromium não foi baixado | Rode `npx playwright install chromium` |
| `Host system is missing dependencies` (Linux) | Faltam bibliotecas do sistema para o navegador | Rode `npx playwright install-deps chromium` (pede senha de administrador) ou use outro computador |
| `Timed out waiting 60000ms from config.webServer.` | A aplicação não subiu: comando, pasta ou porta errados no `webServer` | Rode o mesmo `command` à mão, na pasta do `cwd`, e confira a porta que aparece |
| `Error: http://localhost:3000 is already used, make sure that nothing is running on the port/url or set reuseExistingServer:true in config.webServer.` | Um `npm start` ou `npm run dev` antigo continua aberto em outro terminal | Pare o servidor antigo (`Ctrl+C` no outro terminal) e rode de novo. Não troque para `reuseExistingServer: true` |
| `strict mode violation: ... resolved to 2 elements` | O localizador acha mais de um elemento | Use um nome mais específico ou dados próprios do cenário |
| `getByLabel` não acha o campo | O campo não tem `<label>` | Acrescente o rótulo no componente, ou use `getByPlaceholder` |
| O teste falha só às vezes | Falta `await` num passo, ou o teste preenche o formulário antes da resposta anterior chegar | `await` em todo `page...` e em todo `expect` de página; espere a mensagem antes do passo seguinte |
| O Vitest do backend tenta rodar os `.spec.js` | Os testes do Playwright estão dentro da pasta do backend | Mantenha o Playwright em `e2e/`, com o próprio `package.json` |

---

## Para ir além

- **Modo interativo.** `npx playwright test --ui` abre uma janela com a lista de testes, a linha do tempo de cada passo e a página em cada momento. Ajuda a entender um teste que falha.
- **Gravar para começar.** `npx playwright codegen http://localhost:3000` abre o navegador e escreve o código enquanto você clica. O código gravado é um rascunho: troque os localizadores frágeis e acrescente os `expect` do **Então**, que o gravador não sabe quais são.

---

## Referências

- Garcia, V. C. *Engenharia de Software em Dimensões*. ASSERT Lab, 2025. Cap. 9, seção 9.2.4 (Testes de aceitação).
- Valente, M. T. *Engenharia de Software Moderna*. Cap. 8 — Testes. [engsoftmoderna.info](https://engsoftmoderna.info)
- [Playwright — Writing tests](https://playwright.dev/docs/writing-tests), [Locators](https://playwright.dev/docs/locators) e [Web server](https://playwright.dev/docs/test-webserver)
- Exercício relacionado: [EI3 — Testes em JavaScript](../../exercicios/EI3-testes-js.md)

---

## Espaço para anotações

&nbsp;

---

*CIN0136 — Desenvolvimento de Software · CIn-UFPE*
