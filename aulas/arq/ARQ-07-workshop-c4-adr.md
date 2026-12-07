---
id: ARQ-07
titulo: "Workshop de C4 e ADR no repositório"
tipo: qui
publico: aluno
status: ativo
blocos: 2
pre_requisitos: [ARQ-04, ARQ-06]
stakeholder: nao
entregaveis:
  - "Diagramas C4 de Contexto (N1) e de Contêiner (N2) do projeto, em Mermaid, em docs/arquitetura.md, por pull request"
  - "docs/adr/ADR-002-<slug>.md com uma decisão real da equipe, no formato Nygard, listado em docs/arquitetura.md"
  - "Código que entrou desde ARQ-06 conferido contra as camadas; violações viram cartão no quadro"
  - "Pull requests prontos com merge e a main pronta para a demonstração da Sprint Review"
fontes:
  - "Garcia, Engenharia de Software em Dimensões — Cap. 14 (seções 14.3–14.4): C4 Model e C4 × UML"
  - "Valente, Engenharia de Software Moderna — Cap. 7 — Arquitetura: camadas e MVC"
  - "Nygard, M. Documenting Architecture Decisions (2011)"
  - "Brown, S. The C4 model for visualising software architecture (c4model.com)"
  - "Documentação oficial do Mermaid: C4 Diagrams (mermaid.js.org)"
---

# ARQ-07 — Laboratório

## Workshop de C4 e ADR no repositório

**CIN0136: Desenvolvimento de Software | CIn-UFPE**

---

Neste laboratório a equipe desenha a arquitetura do projeto como ela está hoje e registra uma decisão que tomou de verdade. Os diagramas de Contexto (N1) e de Contêiner (N2) vão para `docs/arquitetura.md`, em Mermaid, ao lado do mapeamento feito em [ARQ-06 (Workshop de arquitetura: camadas e princípios no projeto real)](ARQ-06-workshop-arquitetura.md). A decisão vira o segundo ADR da equipe.

São dois blocos de 50 minutos. O fim do Bloco 2 prepara a `main` para a Sprint Review: o diagrama de Contexto é a primeira coisa que o stakeholder vai ver.

---

## Objetivos

Ao final do laboratório, você será capaz de:

1. Escrever em Mermaid o diagrama de Contexto (N1) e o de Contêiner (N2) do projeto da equipe
2. Conferir um diagrama de Contêiner contra o código: cada caixa existe, tem tecnologia e é um processo separado
3. Distinguir no diagrama o que existe do que está planejado
4. Registrar uma decisão real da equipe num ADR no formato Nygard, com o que se ganha e o que se perde
5. Conferir se o código novo respeita as camadas definidas em ARQ-06

---

## Pré-requisitos

- **[ARQ-04 (Documentação de arquitetura: C4 Model e UML complementar)](ARQ-04-c4-uml-documentacao-arquitetura.md):** os quatro níveis do C4, a sintaxe `C4Context` e `C4Container` do Mermaid e os exemplos do Compasso. Traga as respostas de "Agora faça para o SEU projeto" das seções 4 e 5.
- **[ARQ-06 (Workshop de arquitetura: camadas e princípios no projeto real)](ARQ-06-workshop-arquitetura.md):** o backend em camadas, `docs/arquitetura.md` e o ADR-001.
- **[ARQ-02 (O que são APIs + princípios de design)](ARQ-02-apis-principios-design.md), seção 7:** o formato Nygard do ADR.
- **No computador:** Git, VS Code e um navegador com o [Mermaid Live Editor](https://mermaid.live). O repositório da equipe clonado, com o backend rodando.

---

## Preparação (antes do laboratório)

Com a equipe:

- [ ] `docs/arquitetura.md` e `docs/adr/ADR-001-organizar-backend-em-camadas.md` estão na `main`, com merge feito em ARQ-06.
- [ ] Cada pessoa atualizou a `main` local e roda o backend:

  ```bash
  git switch main
  git pull
  cd backend
  npm install
  npm run dev
  ```

  Resultado esperado: a mensagem de que o backend está ouvindo na porta 3000.

- [ ] Os pull requests de features estão revisados ou com revisor definido. O Bloco 2 termina com o merge do que vai para a demonstração.
- [ ] Abram o [Mermaid Live Editor](https://mermaid.live), apaguem o exemplo e colem o diagrama de Contexto do Compasso, da seção 4 de ARQ-04. O desenho aparece à direita.

---

## Como trabalhar em dupla

No Bloco 1, a equipe se divide em duas duplas: uma faz o N1, a outra o N2. Em cada dupla, uma pessoa digita no Mermaid Live Editor (**piloto**) e a outra confere (**navegador**). O navegador tem uma pergunta fixa: *"isso existe no código, ou é o que a gente planejou?"*

Se a equipe tiver número ímpar, um trio faz o N2, que tem mais caixas.

---

## Bloco 1 (50 min) — A arquitetura que a equipe tem

### Abertura (5 min)

O professor abre com uma pergunta: daqui a pouco, o stakeholder vai ver o produto pela primeira vez rodando. Que desenho ajuda alguém que não programa a entender o que vocês construíram? Formem as duplas e decidam quem faz o N1 e quem faz o N2.

### Fase 1 — N1 e N2 no Mermaid Live Editor (20 min)

As duas duplas trabalham ao mesmo tempo, cada uma no seu navegador. Partam das respostas de ARQ-04 e do mapeamento de `docs/arquitetura.md`.

Os modelos abaixo usam o backend da ONG Raízes Urbanas, de ARQ-06. Copiem o modelo para o editor e troquem as caixas pelas do projeto de vocês.

**Dupla do N1 — Contexto.** Quem usa o sistema e com o que ele se conecta. Sem tecnologia.

```mermaid
C4Context
  title Diagrama de Contexto — Raízes Urbanas

  Person(voluntaria, "Voluntária", "Procura mutirões e se inscreve")
  Person(coordenacao, "Coordenação da ONG", "Organiza os mutirões e acompanha os inscritos")
  System(raizes, "Raízes Urbanas", "Divulgação de mutirões e inscrição de voluntários")

  Rel(voluntaria, raizes, "Consulta mutirões e se inscreve")
  Rel(coordenacao, raizes, "Consulta os inscritos de cada mutirão")
```

Se o sistema de vocês se conecta a outro sistema (um serviço de e-mail, um mapa, um pagamento), ele entra como `System_Ext`, com uma relação:

```
  System_Ext(email, "Serviço de e-mail", "Entrega a confirmação da inscrição")
  Rel(raizes, email, "Envia a confirmação")
```

**Dupla do N2 — Contêiner.** Os processos que rodam separados, cada um com a sua tecnologia.

```mermaid
C4Container
  title Diagrama de Contêineres — Raízes Urbanas

  Person(voluntaria, "Voluntária", "Procura mutirões e se inscreve")
  Person(coordenacao, "Coordenação da ONG", "Acompanha os inscritos de cada mutirão")

  System_Boundary(raizes, "Raízes Urbanas") {
    Container(web, "Frontend (planejado)", "React/Vite", "Telas de mutirões e inscrição; ainda não existe")
    Container(api, "API", "Node.js/Express", "Mutirões e inscrições; os dados ficam num array em memória, dentro da API")
  }

  Rel(voluntaria, web, "Usa", "HTTPS")
  Rel(coordenacao, web, "Usa", "HTTPS")
  Rel(web, api, "Chama", "JSON/HTTP")
```

Repare em três escolhas do modelo:

- O frontend ainda não existe. Ele aparece com **(planejado)** no nome, para ninguém achar que já está pronto.
- Os dados estão num array, dentro do processo da API. Um array em memória não é um contêiner: não roda separado. Ele entra na descrição da API. Se a equipe usa um banco que roda à parte, ele vira um `ContainerDb`, como o SQLite do Compasso em ARQ-04.
- As pastas `routes/`, `controllers/`, `services/` e `repositories/` não aparecem. Elas são componentes, do Nível 3.

Regras para as duas duplas:

1. O primeiro valor dentro dos parênteses é o apelido da caixa (`voluntaria`, `api`). Use apelidos curtos, sem espaço, e repita cada um exatamente igual no `Rel`. O que aparece no desenho são os textos entre aspas.
2. Cada caixa tem uma frase de responsabilidade. Se a dupla não consegue escrever a frase, a caixa provavelmente mistura assuntos.
3. Quando o desenho aparecer sem erro no editor, copiem o código para um arquivo de texto ou para o chat da equipe. Ele vai para o repositório na Fase 3.

### Fase 2 — Revisão cruzada (10 min)

As duplas trocam de diagrama. Cada dupla confere o diagrama da outra no editor, com a lista correspondente.

**A dupla do N1 confere o N2 contra o código.** Abram `backend/package.json` e `backend/src/`.

- [ ] Cada contêiner diz a tecnologia ("Node.js/Express", não só "Backend")
- [ ] Cada contêiner é um processo que roda separado; nenhuma pasta virou contêiner
- [ ] O que ainda não existe está marcado como **(planejado)**
- [ ] Cada relação diz como os contêineres se comunicam (`JSON/HTTP`, `SQL`)
- [ ] O banco de dados, se existe, aparece onde ele roda de verdade

**A dupla do N2 confere o N1 como se fosse o stakeholder.**

- [ ] Alguém que não programa entende cada caixa e cada seta
- [ ] Não aparece tecnologia, linguagem, banco nem pasta
- [ ] As pessoas têm o papel que o stakeholder usa ("Coordenação da ONG", não "Admin")
- [ ] O sistema é uma caixa só
- [ ] Os sistemas externos, se existem, são os que o produto usa ou vai usar no MVP

Cada problema encontrado volta para a dupla de origem, que corrige no editor.

### Fase 3 — Diagramas no repositório (10 min)

Uma pessoa da equipe cria a branch e leva os dois diagramas para `docs/arquitetura.md`:

```bash
git switch main
git pull
git switch -c docs/c4
```

Resultado esperado: `Switched to a new branch 'docs/c4'`.

No `docs/arquitetura.md`, acrescente uma seção nova depois de "Camadas", com o modelo de "O que registrar". Cole o código de cada diagrama dentro de um bloco que começa com ` ```mermaid `. Depois:

```bash
git add docs/arquitetura.md
git status --short
```

Resultado esperado:

```
M  docs/arquitetura.md
```

```bash
git commit -m "docs: acrescenta os diagramas C4 N1 e N2"
git push -u origin docs/c4
```

Abra o pull request. Na aba **Files changed**, clique nos três pontos do arquivo e escolha **View file**: a plataforma mostra os diagramas desenhados. No GitLab, a aba é **Changes**, e o menu ⋮ do arquivo tem **View file @ &lt;commit&gt;** (ver [Plataforma Git: GitHub ou GitLab](../../projeto/plataforma-git.md)). Se um diagrama aparecer como erro, compare com o que estava no Mermaid Live Editor.

Outra pessoa revisa o PR com as listas da Fase 2 e faz o merge. O ADR do Bloco 2 mexe no mesmo arquivo; com o merge feito agora, não há conflito.

### Sua vez 1 (5 min)

Ensaio para a Sprint Review. Quem vai demonstrar abre o N1 no repositório da equipe e o explica para a equipe em até um minuto, sem falar de tecnologia. A equipe para a fala na primeira palavra que o stakeholder não entenderia ("endpoint", "deploy", "array").

> **Sua vez 2** *(opcional, se sobrar tempo)*. Desenhem o diagrama de Componentes (N3) da API, com as pastas de ARQ-06 como componentes, como no exemplo do Compasso da seção 6 de ARQ-04. Usem `C4Component`, `Container_Boundary` e `Component`, com uma frase de responsabilidade por componente. Acrescentem o N3 a `docs/arquitetura.md` num pull request próprio.

---

## Bloco 2 (50 min) — Decisão registrada e `main` pronta

### Fase 4 — ADR de uma decisão real (20 min)

O ADR-001 registrou a organização em camadas. O ADR-002 registra outra decisão que a equipe tomou, ou precisa tomar agora, no projeto. Escolham uma, em 3 minutos. Candidatas comuns:

| Decisão | Pergunta que o ADR responde |
|---|---|
| Onde ficam os dados | Continuar com array em memória ou passar a um banco? Qual? |
| Como o stakeholder acessa o produto na demonstração | No computador da equipe ou num endereço público? |
| Frontend | Começar agora? Com que tecnologia? |
| Identificação de quem usa | O MVP precisa de login? Como? |
| Uma biblioteca | Usar ou não uma biblioteca para validar dados, gerar datas, enviar e-mail? |

A decisão precisa ter **pelo menos duas opções** de verdade e um **custo**. Se não há o que perder, não há decisão para registrar.

Uma pessoa cria a branch a partir da `main` que já tem os diagramas:

```bash
git switch main
git pull
git switch -c docs/adr-002
```

Escrevam o ADR com o modelo de "O que registrar", em `docs/adr/ADR-002-<slug>.md`. O slug resume a decisão, como `ADR-002-guardar-dados-em-sqlite.md`. Acrescentem o ADR à lista "Decisões" de `docs/arquitetura.md`. Se a decisão muda um contêiner, atualizem o N2 no mesmo pull request.

```bash
git add docs
git status --short
```

Resultado esperado, com o slug de vocês:

```
A  docs/adr/ADR-002-guardar-dados-em-sqlite.md
M  docs/arquitetura.md
```

Commit, push e pull request, como na Fase 3.

### Fase 5 — As camadas, depois de ARQ-06 (10 min)

Desde ARQ-06, a regra da sessão de desenvolvimento é "código novo entra na camada certa". Confiram se ela foi cumprida. Na aba **Commits** do GitHub (no GitLab, **Code → Commits**), ou com o comando abaixo, vejam o que mudou em `backend/src/` desde o merge da refatoração:

```bash
git log --oneline -- backend/src
```

Para cada rota nova:

- A regra de negócio está em `services/`?
- O controller só lê a requisição e escolhe o status?
- O serviço não recebe `req` nem `res`?
- Os dados são lidos e gravados só em `repositories/`?

Cada violação vira um cartão no quadro, na coluna **Backlog**: "Levar a regra `<qual>` para `services/`". Não corrijam agora: o código vai para a demonstração daqui a pouco, e uma refatoração às pressas é o jeito mais rápido de quebrá-lo. Se a violação já está listada em `docs/arquitetura.md`, confiram se o cartão existe.

### Fase 6 — Merge e preparação da demonstração (20 min)

1. **Revisão e merge (10 min).** Revisem o PR do ADR e os PRs de features que vão para a demonstração. Só entra o que cumpre a Definition of Done de `docs/qualidade.md`. O que não ficar pronto agora não entra na demonstração: o cartão continua em **Em revisão** ou **Fazendo**.
2. **A `main` num computador limpo (5 min).** Uma pessoa que não escreveu as últimas features atualiza a `main` e roda o backend do zero:

   ```bash
   git switch main
   git pull
   cd backend
   npm install
   npm run dev
   ```

   Ela faz o caminho que será demonstrado. Se algo falhar, a equipe corrige agora ou tira esse caminho da demonstração.
3. **Roteiro da demonstração (5 min).** Preencham a parte "Antes da sessão" de [PRJ-02 (Sprint Review com o stakeholder)](../prj/PRJ-02-sprint-review-stakeholder.md): quem demonstra, quais cartões em **Feito** e em que ordem, e o que foi planejado e não ficou pronto.

---

## O que registrar

### Diagramas em `docs/arquitetura.md`

Acrescente esta seção depois de "Camadas" (troque o texto entre `< >` e o conteúdo dos diagramas):

````markdown
## Diagramas C4

Atualizados em <data>. Os diagramas mostram o que existe; o que ainda não existe está marcado como (planejado).

### Contexto (N1)

```mermaid
C4Context
  title Diagrama de Contexto — <nome do produto>
  ...
```

### Contêineres (N2)

```mermaid
C4Container
  title Diagrama de Contêineres — <nome do produto>
  ...
```
````

### `docs/adr/ADR-002-<slug>.md`

O mesmo formato do ADR-001, de ARQ-02 (seção 7). Modelo, com perguntas para guiar a escrita:

```markdown
# ADR-002: <decisão, com verbo no infinitivo>

## Status

Aceito

## Contexto

<Que problema ou necessidade levou à decisão? O que o stakeholder pediu,
ou o que o código mostrou? Quais opções a equipe considerou? Duas a quatro frases.>

## Decisão

Vamos <decisão>, porque <motivo principal>.
<A outra opção foi descartada por quê?>

## Consequências

**Mais fácil:** <pelo menos uma coisa>

**Mais difícil:** <pelo menos uma coisa. O que a equipe aceita perder?>
```

Exemplo do Contexto e da Decisão, com a ONG Raízes Urbanas:

```markdown
# ADR-002: Guardar os dados em SQLite

## Contexto

Os mutirões e as inscrições estão num array em memória: cada vez que o
servidor reinicia, as inscrições somem. A coordenação da ONG quer consultar
os inscritos na véspera do mutirão. Consideramos SQLite e PostgreSQL.

## Decisão

Vamos guardar os dados em SQLite, num arquivo dentro de backend/, porque ele
não precisa de um servidor de banco à parte. PostgreSQL ficou de fora:
exigiria instalar e manter um servidor para poucas centenas de inscrições.
```

Se a decisão de um ADR mudar depois, o ADR não é apagado. A equipe escreve um novo e muda o status do antigo para "Substituído pelo ADR-00X".

---

## Entregável

No repositório da equipe, com merge na `main`:

- `docs/arquitetura.md` com a seção "Diagramas C4": N1 e N2 em Mermaid, desenhados pela plataforma sem erro
- `docs/adr/ADR-002-<slug>.md` no formato Nygard, com pelo menos uma consequência negativa, listado em "Decisões"
- um cartão em **Backlog** para cada violação de camada encontrada na Fase 5
- os pull requests da demonstração com merge, e a `main` rodando num computador limpo

---

## Critérios de conclusão

- [ ] O N1 não tem nenhuma tecnologia, e alguém que não programa o entende
- [ ] Cada contêiner do N2 tem tecnologia e existe no código, ou está marcado como (planejado)
- [ ] Sei dizer por que um array em memória não é um contêiner, e uma pasta também não
- [ ] O ADR-002 tem pelo menos duas opções no Contexto e um custo nas Consequências
- [ ] Os diagramas aparecem desenhados no repositório da equipe (GitHub ou GitLab)
- [ ] A `main` roda num computador que não é o de quem escreveu as features

---

## Problemas comuns

| Sintoma | Causa provável | Solução |
|---|---|---|
| O editor mostra `references an unknown shape or boundary` | O apelido usado no `Rel` não é igual ao da caixa, ou falta uma aspa no nome da caixa | Copie o apelido da caixa para o `Rel`; conte as aspas da linha da caixa |
| Uma caixa some do desenho, sem mensagem de erro | Falta fechar o parêntese da linha anterior, que engoliu a linha da caixa | Confira o `)` no fim de cada linha |
| As caixas ficam sobrepostas ou a seta passa por cima do texto | O layout automático do Mermaid C4 é limitado | Mude a ordem das linhas, encurte as descrições ou tire relações que não ajudam |
| No repositório, o bloco aparece como texto | O bloco não começa com ` ```mermaid `, ou falta fechar com ` ``` ` | Confira as duas linhas do bloco |
| O N2 tem uma caixa para cada pasta | Mistura de Nível 2 com Nível 3 | Pastas são componentes; ficam no N3 |
| O N2 tem "Docker" como contêiner | Contêiner C4 é diferente de contêiner Docker (ARQ-04) | O contêiner C4 é o processo (API, frontend, banco), rode ele em Docker ou não |
| O PR do ADR tem conflito em `docs/arquitetura.md` | A branch saiu da `main` antes do merge dos diagramas | Atualize a branch com a `main` e resolva como em [PRA-04 (Laboratório de Git em equipe: branches, pull requests e conflitos)](../pra/PRA-04-laboratorio-git-equipe.md) |
| O backend não roda na `main` num computador limpo | Falta uma dependência no `package.json`, ou um arquivo ficou fora do commit | Rode `npm install <pacote>` e faça commit do `package.json`; confira `git status` em quem escreveu a feature |

---

## Para ir além

- **N3 da API.** Se a "Sua vez 2" ficou para depois, desenhem o N3 antes da próxima sessão de desenvolvimento. Ele é o mapa para quem vai mexer no backend.
- **Diagrama de sequência.** Escolham a rota mais importante do produto e desenhem em Mermaid quem chama quem, como o `POST /time-entry` do Compasso em ARQ-04.
- **Diagramas que envelhecem.** Combinem na equipe: todo PR que cria ou remove um contêiner atualiza o N2 no mesmo PR. Se a regra fizer sentido para vocês, ela vai para a Definition of Done.

---

## Referências

- Garcia, V. C. *Engenharia de Software em Dimensões*. ASSERT Lab, 2025. Cap. 14, seções 14.3 e 14.4.
- Valente, M. T. *Engenharia de Software Moderna*. Cap. 7 — Arquitetura. [engsoftmoderna.info](https://engsoftmoderna.info)
- Brown, S. *The C4 model for visualising software architecture*. [c4model.com](https://c4model.com)
- [Mermaid — C4 Diagrams](https://mermaid.js.org/syntax/c4.html)
- Nygard, M. *Documenting Architecture Decisions*, 2011.
- Exemplos de ADR do Compasso: [ADR-001](../../exemplos/adr/ADR-001-usar-sqlite.md) e [ADR-002](../../exemplos/adr/ADR-002-usar-monolito-modular.md)

---

## Espaço para anotações

&nbsp;

---

*CIN0136 — Desenvolvimento de Software · CIn-UFPE*
