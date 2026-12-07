---
id: PRJ-04
titulo: "Sessão de desenvolvimento do sprint"
tipo: qui
publico: aluno
status: ativo
blocos: 2
pre_requisitos: []
stakeholder: nao
entregaveis:
  - "Quadro da equipe atualizado: cada cartão em Fazendo tem dono, cada cartão em Em revisão tem pull request"
  - "Entrada da sessão em docs/sprints/sprint-N.md"
  - "Na primeira sessão: meta do sprint, cartões em A fazer e o backend inicial na main, por pull request"
fontes:
  - "Garcia, Engenharia de Software em Dimensões — Cap. 4 (seções 4.3–4.4): Scrum e Kanban"
  - "Garcia, Engenharia de Software em Dimensões — Cap. 3 (seções 3.1–3.3): gestão de configuração e Git"
  - "Documentação oficial do Node.js (nodejs.org), do Express (expressjs.com), do ESLint (eslint.org) e do Prettier (prettier.io)"
---

# PRJ-04 — Ritual do projeto

## Sessão de desenvolvimento do sprint

**CIN0136: Desenvolvimento de Software | CIn-UFPE**

---

## Para que serve

É o tempo da aula dedicado a construir o produto, com a equipe junta e o professor por perto. A sessão tem começo, meio e fim: a equipe abre combinando o que cada pessoa vai fazer, trabalha em pares e fecha com o quadro e o registro em dia. Assim o trabalho da aula aparece no repositório, e não só na memória de quem estava lá.

Cada sessão tem uma **regra do dia**, anunciada pelo professor na abertura. Ela costuma vir do laboratório que acabou de acontecer: depois do laboratório de qualidade, "todo cartão em Feito cumpre a Definition of Done"; depois do laboratório de testes, "nenhuma feature pronta sem pelo menos um teste".

As regras se acumulam. Quando uma regra nova aparece, ela entra na Definition of Done da equipe, em `docs/qualidade.md`, com uma linha no histórico, e continua valendo nas sessões seguintes. A regra do dia seguinte se soma às anteriores; não as substitui. Na sessão depois do laboratório de testes, por exemplo, um cartão só vai para **Feito** se cumprir a DoD **e** tiver pelo menos um teste.

São dois blocos de 50 minutos. A sessão se repete ao longo do projeto. A **primeira sessão** é diferente: a equipe planeja o primeiro sprint e cria o backend no repositório. O roteiro dela está em "Primeira sessão do projeto".

---

## Antes da sessão

Em toda sessão:

- [ ] Cada pessoa atualiza a `main` local (`git switch main` e `git pull`).
- [ ] O quadro mostra o estado real: cartões terminados em **Feito**, cartões parados de volta em **A fazer**.
- [ ] Cada pessoa sabe qual cartão vai pegar. Se não sabe, escolhe em **A fazer**, de cima para baixo.
- [ ] `docs/qualidade.md` está na `main`, com a Definition of Done da equipe.

Na primeira sessão, também:

- [ ] Node.js 22.13 ou mais recente (`node --version`), como em [FUN-03 (Nivelamento JavaScript e ambiente Node/Express)](../fun/FUN-03-nivelamento-javascript-node-express.md).
- [ ] A pasta `fun03-nivelamento` de [FUN-03 (Nivelamento JavaScript e ambiente Node/Express)](../fun/FUN-03-nivelamento-javascript-node-express.md) à mão, para copiar a configuração do ESLint e do Prettier.
- [ ] As histórias **Must** com critérios de aceitação no quadro, de [REQ-05 (Oficina de backlog: user stories, MoSCoW e recorte do MVP)](../req/REQ-05-oficina-backlog.md) e de [QUA-03 (Laboratório de qualidade: atributos prioritários e Definition of Done)](../qua/QUA-03-laboratorio-qualidade.md).

---

## Papéis na sessão

Os papéis seguem `docs/acordos.md`.

| Papel | O que faz durante a sessão |
|---|---|
| **Facilitador** | Conduz a abertura, o ponto de controle e o fechamento; cuida do tempo; anota a regra do dia |
| **Escriba** | Escreve a entrada da sessão em `docs/sprints/sprint-N.md`; no fechamento, confere o quadro |
| **Pares** | Todos. Cada par pega um cartão: uma pessoa digita (**piloto**), a outra lê e confere (**navegador**); trocam a cada meia hora |

Se a equipe tiver número ímpar, um trio trabalha junto ou uma pessoa revisa os pull requests dos outros.

---

## Como um cartão anda no quadro

1. O par move o cartão de **A fazer** para **Fazendo** e se põe como responsável (*assignee*).
2. O par cria uma branch a partir da `main` atualizada, com um nome que diga o que ela faz: `feat/inscricao-mutirao`, `fix/lista-vazia`.
3. Commits pequenos, com mensagem que diga o que mudou.
4. O par abre o pull request e cola na descrição o título do cartão e a Definition of Done como checklist, marcando o que já cumpriu.
5. O cartão vai para **Em revisão**. Outra pessoa da equipe revisa, confere os critérios de aceitação e a DoD.
6. Depois do merge, o cartão vai para **Feito**.

Nenhuma mudança entra na `main` sem pull request, como combinado em [PRA-04 (Laboratório de Git em equipe: branches, pull requests e conflitos)](../pra/PRA-04-laboratorio-git-equipe.md).

---

## Roteiro da sessão

### Bloco 1 (50 min)

**Abertura (10 min).**

| Momento | Tempo | O que acontece |
|---|---|---|
| Regra do dia | 2 min | O professor anuncia a regra; o facilitador anota na entrada da sessão |
| Rodada | 6 min | Cada pessoa diz, em até um minuto: que cartão vai pegar e o que pode atrapalhar |
| Meta do dia | 2 min | A equipe combina uma frase: o que estará em **Em revisão** ou **Feito** no fim da sessão |

**Trabalho em pares (40 min).** Os pares trabalham nos cartões. Quem travar por mais de 10 minutos pede ajuda: primeiro à equipe, depois ao professor ou ao monitor.

### Bloco 2 (50 min)

**Ponto de controle (5 min).** Cada par diz, numa frase, onde está. O quadro é atualizado. Se um par está travado, a equipe decide: troca de cartão, junta dois pares ou leva a dúvida ao professor. Se houver intervalo entre os blocos, o ponto de controle acontece logo depois dele.

**Trabalho em pares (30 min).**

**Fechamento (15 min).**

1. Cada par faz commit e push do que tem, mesmo incompleto, na sua branch. Trabalho que só existe num computador não existe para a equipe.
2. Os pull requests prontos ficam abertos, com a DoD na descrição, e cada um ganha um revisor.
3. O escriba confere o quadro: todo cartão em **Fazendo** tem dono; todo cartão em **Em revisão** tem pull request.
4. Se a regra do dia é nova, o escriba a acrescenta à DoD em `docs/qualidade.md`, com uma linha no histórico, num pull request.
5. O escriba completa a entrada da sessão. Cada pessoa diz o próximo passo até a próxima sessão.

---

## Primeira sessão do projeto

Na primeira sessão ainda não há sprint planejado nem código no repositório. Os blocos mudam:

### Bloco 1 (50 min) — Planejamento curto e backend

| Momento | Tempo | O que acontece |
|---|---|---|
| Abertura e regra do dia | 5 min | Regra do dia: todo cartão em **Feito** cumpre a Definition of Done de `docs/qualidade.md` |
| Planejamento curto do sprint | 10 min | Meta do sprint e cartões para **A fazer** (abaixo) |
| Setup do backend | 35 min | Um par cria o backend (abaixo); o resto da equipe prepara os primeiros cartões |

**Planejamento curto do sprint (10 min).**

1. Escrevam a **meta do sprint**: uma frase que diga o que o stakeholder vai poder ver na próxima demonstração. Por exemplo: *"A voluntária vê a lista de mutirões e se inscreve num deles."*
2. Movam de **Backlog** para **A fazer** as histórias **Must** que servem à meta, na ordem do backlog. Usem o campo **Estimativa**: é melhor terminar três histórias do que começar seis.
3. O escriba cria `docs/sprints/sprint-1.md` a partir do modelo em "O que registrar", com a meta e os cartões escolhidos.

A partir do segundo sprint, esse planejamento acontece na [PRJ-03 (Retrospectiva e planejamento do sprint)](PRJ-03-retrospectiva-planejamento-sprint.md), no fim de cada sprint.

**Enquanto o par cria o backend**, o resto da equipe lê os cartões em **A fazer**, confere que cada um tem os critérios de aceitação e escolhe quem pega qual cartão no Bloco 2.

### Setup do backend (35 min, um par)

O backend fica na pasta `backend/` do repositório da equipe. É o mesmo ponto de partida de FUN-03: Express, ESLint e Prettier, agora no projeto. A organização do código em camadas vem depois, no laboratório de arquitetura; por enquanto, um arquivo só.

1. Na raiz do repositório da equipe, crie a branch:

   ```bash
   git switch main
   git pull
   git switch -c chore/backend-inicial
   ```

   Resultado esperado: `Switched to a new branch 'chore/backend-inicial'`.

2. Crie a pasta do backend e o projeto Node:

   ```bash
   mkdir backend
   cd backend
   mkdir src
   npm init -y
   npm pkg set type=module
   ```

3. Instale o Express e as ferramentas de análise estática:

   ```bash
   npm install express
   npm install --save-dev eslint @eslint/js globals prettier eslint-config-prettier
   ```

   Os dois comandos terminam com `found 0 vulnerabilities`.

4. Copie da pasta `fun03-nivelamento` os arquivos `eslint.config.js` e `.prettierrc.json` para `backend/`. Se não tiver a pasta, crie os arquivos com o conteúdo abaixo.

   **Arquivo:** `backend/eslint.config.js`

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

   **Arquivo:** `backend/.prettierrc.json`

   ```json
   {
     "singleQuote": true,
     "printWidth": 100
   }
   ```

   **Arquivo:** `backend/.gitignore`

   ```
   node_modules/
   ```

5. Crie o servidor, com uma rota que só diz se ele está no ar. As rotas do produto chegam com os cartões.

   **Arquivo:** `backend/src/server.js`

   ```js
   // Ponto de partida do backend da equipe: uma rota que diz se o servidor está no ar.
   import express from 'express';

   const app = express();
   app.use(express.json()); // lê o corpo das requisições em JSON

   app.get('/saude', (req, res) => {
     res.json({ status: 'ok' });
   });

   const porta = process.env.PORT ?? 3000;
   app.listen(porta, (erro) => {
     if (erro) throw erro; // por exemplo, porta ocupada (EADDRINUSE)
     console.log(`Backend ouvindo em http://localhost:${porta}`);
   });
   ```

6. No `backend/package.json`, troque o bloco `"scripts"` por:

   ```json
     "scripts": {
       "lint": "eslint .",
       "format": "prettier --write .",
       "start": "node src/server.js",
       "dev": "node --watch src/server.js"
     },
   ```

7. Confira as ferramentas e o servidor:

   ```bash
   npm run lint
   ```

   Resultado esperado: as duas linhas que começam com `>` e nenhuma mensagem de erro.

   ```bash
   npm start
   ```

   Resultado esperado:

   ```
   Backend ouvindo em http://localhost:3000
   ```

   Num segundo terminal (no PowerShell, `curl.exe`):

   ```bash
   curl http://localhost:3000/saude
   ```

   Resultado esperado:

   ```
   {"status":"ok"}
   ```

   Pare o servidor com `Ctrl+C`.

8. Na raiz do repositório, acrescente ao `README.md`:

   ````markdown
   ## Como rodar o backend

   Requisitos: Node.js 22.13 ou mais recente.

   ```bash
   cd backend
   npm install
   npm run dev
   ```

   O servidor sobe em http://localhost:3000. Confira em http://localhost:3000/saude.

   Antes de abrir um pull request, rode `npm run lint` dentro de `backend/`.
   ````

9. Volte para a raiz do repositório, confira o que vai no commit e envie:

   ```bash
   cd ..
   git add .
   git status --short
   ```

   Resultado esperado:

   ```
   M  README.md
   A  backend/.gitignore
   A  backend/.prettierrc.json
   A  backend/eslint.config.js
   A  backend/package-lock.json
   A  backend/package.json
   A  backend/src/server.js
   ```

   A pasta `node_modules/` não aparece: o `.gitignore` a deixa fora do repositório. Se ela aparecer, confira o passo 4 antes de continuar.

   ```bash
   git commit -m "chore: cria o backend com Express, ESLint e Prettier"
   git push -u origin chore/backend-inicial
   ```

   Abra o pull request (no GitLab, merge request; ver [Plataforma Git: GitHub ou GitLab](../../projeto/plataforma-git.md)), com a DoD na descrição.

### Bloco 2 (50 min) — Do backend às primeiras features

| Momento | Tempo | O que acontece |
|---|---|---|
| Revisão do backend | 10 min | Outra pessoa revisa o pull request do setup, roda `npm run lint` na branch e faz o merge |
| Todos com o backend | 10 min | Cada pessoa atualiza a `main` e roda o backend (abaixo) |
| Primeiros cartões | 20 min | Cada par move um cartão para **Fazendo**, cria a branch e começa |
| Fechamento | 10 min | Push, quadro, entrada da sessão e próximo passo de cada um |

Para rodar o backend depois do merge:

```bash
git switch main
git pull
cd backend
npm install
npm run dev
```

Resultado esperado: `Backend ouvindo em http://localhost:3000`, e `{"status":"ok"}` em http://localhost:3000/saude.

---

## O que registrar

| Onde | O quê |
|---|---|
| Quadro da equipe | Estado real dos cartões no fim da sessão |
| Pull requests | Título do cartão e a DoD como checklist, na descrição |
| `docs/sprints/sprint-N.md` | A meta do sprint (na primeira sessão do sprint) e uma entrada por sessão |
| `docs/qualidade.md` | A regra do dia, quando é nova: um item a mais na DoD e uma linha no histórico |

Modelo de `docs/sprints/sprint-N.md` (troque `N` pelo número do sprint). A PRJ-03 acrescenta a retrospectiva no fim do mesmo arquivo.

```markdown
# Sprint N

- **Meta do sprint:**
- **Cartões escolhidos:**

## Sessões de desenvolvimento

### Sessão 1

- **Data:**
- **Presentes:**
- **Regra do dia:**
- **Meta do dia:**
- **Foi para Feito:**
- **Está em revisão:**
- **Impedimentos:** (o que travou e o que a equipe decidiu)
- **Próximo passo de cada um:**
```

Exemplo de entrada, com a ONG Raízes Urbanas:

```markdown
### Sessão 2

- **Data:** (data da sessão)
- **Presentes:** Ana, Bruno, Carla, Davi
- **Regra do dia:** todo cartão em Feito cumpre a DoD de docs/qualidade.md
- **Meta do dia:** lista de mutirões e inscrição em Em revisão
- **Foi para Feito:** "Ver a lista dos próximos mutirões"
- **Está em revisão:** "Inscrever-se num mutirão" (PR aberto, revisor: Davi)
- **Impedimentos:** dúvida sobre o que acontece quando o mutirão é cancelado;
  vai como pergunta para o stakeholder
- **Próximo passo de cada um:** Ana e Bruno corrigem o que vier da revisão;
  Carla e Davi começam "Cadastrar voluntário"
```

---

## Checklist de saída

- [ ] A regra do dia está anotada na entrada da sessão; se é nova, está na DoD, com linha no histórico
- [ ] Todo cartão em **Fazendo** tem dono; todo cartão em **Em revisão** tem pull request
- [ ] Todo o trabalho da sessão está no repositório da equipe (GitHub ou GitLab), numa branch ou na `main`
- [ ] Nenhum cartão foi para **Feito** sem merge e sem cumprir a DoD
- [ ] A entrada da sessão está em `docs/sprints/sprint-N.md`, com o próximo passo de cada pessoa
- [ ] Na primeira sessão: meta do sprint escrita, cartões em **A fazer** e o backend na `main`, rodando em todos os computadores

---

## Depois da sessão

- Os pull requests abertos são revisados antes da próxima sessão. PR parado é trabalho parado.
- Impedimentos que dependem do stakeholder viram mensagem pelo canal de contato, enviada pelo contato com o stakeholder.
- Se a equipe percebe que a meta do sprint não cabe no tempo, ela tira cartões de **A fazer** e registra o motivo na entrada da sessão. A conversa com o stakeholder sobre isso acontece na Sprint Review.

---

## Problemas comuns

| Sintoma | Causa provável | Solução |
|---|---|---|
| `git status` mostra milhares de arquivos de `node_modules/` | Falta o `backend/.gitignore`, ou ele foi salvo com outro nome | Crie o arquivo como no passo 4 e rode `git status --short` de novo |
| `npm run lint` mostra `'console' is not defined` | Falta `globals.node` no `eslint.config.js` | Copie o arquivo do passo 4 |
| `SyntaxError: Cannot use import statement outside a module` | Falta `"type": "module"` no `backend/package.json` | Rode `npm pkg set type=module` dentro de `backend/` |
| `npm run lint` dá erro de versão | Node mais antigo que 22.13 | Instale a versão LTS e confira com `node --version` |
| `Error: listen EADDRINUSE` | Outro servidor já usa a porta 3000 | Pare o outro com `Ctrl+C`, ou rode `PORT=3001 npm run dev` (no PowerShell: `$env:PORT=3001; npm run dev`) |
| `npm run dev` diz que não encontra o `package.json` | O comando rodou na raiz, fora de `backend/` | `cd backend` e rode de novo |
| Dois pares mexeram no mesmo arquivo e o PR tem conflito | Cartões que tocam a mesma parte do código | Resolvam como em PRA-04; na próxima abertura, combinem quem mexe onde |
| O cartão está em Feito, mas o PR não teve revisão | DoD ignorada | Voltem o cartão para **Em revisão** |

---

*CIN0136 — Desenvolvimento de Software · CIn-UFPE*
