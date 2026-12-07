---
id: PRJ-03
titulo: "Retrospectiva e planejamento do sprint"
tipo: qui
publico: aluno
status: ativo
blocos: 1
pre_requisitos: [PRJ-02]
stakeholder: nao
entregaveis:
  - "Seção Retrospectiva em docs/sprints/sprint-N.md, com no máximo duas ações, cada uma com dono"
  - "docs/sprints/sprint-N+1.md com a meta do próximo sprint, os cartões escolhidos e as ações da retrospectiva"
  - "Quadro da equipe com os cartões do próximo sprint em A fazer"
fontes:
  - "Garcia, Engenharia de Software em Dimensões — Cap. 4 (seções 4.3–4.4): Scrum e Kanban"
  - "Schwaber, K.; Sutherland, J. The Scrum Guide (2020): Sprint Retrospective e Sprint Planning"
---

# PRJ-03 — Ritual do projeto

## Retrospectiva e planejamento do sprint

**CIN0136: Desenvolvimento de Software | CIn-UFPE**

---

## Para que serve

Logo depois da Sprint Review, a equipe olha para dentro. Na **retrospectiva**, ela conversa sobre o jeito de trabalhar: o que funcionou, o que melhorar e o que tentar diferente no próximo sprint. Não é sobre o produto (isso foi a review) nem sobre culpados: é sobre o processo. A retrospectiva termina com no máximo duas ações, cada uma com dono.

No **planejamento**, a equipe decide o próximo sprint: a meta e os cartões que cabem nele. A ordem veio do stakeholder na review; a quantidade é a equipe quem decide, olhando o que conseguiu entregar no sprint que terminou.

É um bloco de 50 minutos, só com a equipe: 20 de retrospectiva, 25 de planejamento e 5 de registro.

---

## Antes da sessão

- [ ] A seção "Sprint Review" de `docs/sprints/sprint-N.md` está preenchida, com o feedback e o topo do Backlog na ordem do stakeholder ([PRJ-02 (Sprint Review com o stakeholder)](PRJ-02-sprint-review-stakeholder.md)).
- [ ] O quadro mostra o estado real: cartões terminados em **Feito**, os que não terminaram em **Fazendo** ou **Em revisão**.
- [ ] Papel e caneta, ou um documento compartilhado da equipe, para as notas da retrospectiva.
- [ ] Na primeira vez: releiam a seção "Para o próximo planejamento" de `docs/contatos/contato-04.md`, deixada pelo [PRJ-08 (Refinamento do backlog com o stakeholder)](PRJ-08-refinamento-backlog-stakeholder.md). As notas entram na escolha dos cartões, junto com a ordem do stakeholder.
- [ ] Nas retrospectivas seguintes à primeira: as ações da retrospectiva anterior, no topo de `docs/sprints/sprint-N.md`.

---

## Papéis na sessão

Os papéis seguem `docs/acordos.md`.

| Papel | O que faz durante a sessão |
|---|---|
| **Facilitador** | Conduz as duas partes, cuida do tempo, garante que todos falam |
| **Escriba** | Agrupa as notas, escreve a retrospectiva e cria o arquivo do próximo sprint |
| **Guardião do backlog** | Opera o quadro no planejamento; confere que cada cartão escolhido tem critérios de aceitação e estimativa |

O guardião do backlog faz parte do que o Scrum chama de Product Owner. Se `docs/acordos.md` ainda não tem esse papel, acrescentem uma linha na tabela de papéis, como o modelo de acordos prevê, e decidam quem fica com ele até o fim do próximo sprint. Se a equipe tiver três pessoas, o escriba acumula o papel de guardião.

---

## Roteiro da sessão

### Bloco único (50 min)

**Retrospectiva (20 min):**

| Momento | Tempo | O que acontece |
|---|---|---|
| Ações do sprint anterior | 3 min | O facilitador lê as ações da última retrospectiva. Para cada uma: cumprida, em parte ou não? (Na primeira retrospectiva, pule para as notas.) |
| Notas em silêncio | 5 min | Cada pessoa escreve, sozinha, de uma a três notas em cada pergunta (abaixo) |
| Leitura e agrupamento | 6 min | Cada pessoa lê as suas notas; o escriba junta as parecidas |
| Ações | 6 min | A equipe escolhe no máximo duas ações (abaixo) |

As três perguntas:

1. **Funcionou:** o que a equipe deve continuar fazendo?
2. **Melhorar:** o que atrapalhou o trabalho neste sprint?
3. **Vamos tentar:** o que a equipe pode fazer diferente no próximo?

As notas falam do processo, não de pessoas. Em vez de *"o Bruno não revisou meu PR"*, escreva *"PRs esperaram dois dias por revisão"*. O que vai para o registro são as notas agrupadas, sem o nome de quem escreveu.

**Ações (6 min).** Olhem os grupos de "Melhorar" e "Vamos tentar" com mais notas. Escolham **no máximo duas** ações. Cada ação tem:

- **o quê**, escrito como algo que se pode fazer: *"Todo PR ganha um revisor no mesmo dia em que é aberto"*, não *"melhorar a comunicação"*;
- **um dono**, que lembra a equipe da ação nas sessões de desenvolvimento;
- **como saber se funcionou**, conferido na próxima retrospectiva.

Se a ação muda uma regra da equipe, ela vai para `docs/acordos.md` ou para a Definition of Done, em `docs/qualidade.md`, com uma linha no histórico.

**Planejamento do próximo sprint (25 min):**

| Momento | Tempo | O que acontece |
|---|---|---|
| O que coube neste sprint | 3 min | Contem os cartões em **Feito** do sprint e somem o campo **Estimativa** deles |
| O que não terminou | 4 min | Para cada cartão em **Fazendo** ou **Em revisão**: continua no próximo sprint ou volta para **Backlog**? |
| Meta do sprint | 5 min | Uma frase: o que o stakeholder vai poder ver na próxima review |
| Escolha dos cartões | 10 min | De cima para baixo na coluna **Backlog**, até a soma de **Estimativa** chegar perto do que coube neste sprint |
| Quem começa o quê | 3 min | Cada pessoa diz o cartão que pega na próxima sessão de desenvolvimento |

**O que não terminou.** O cartão que estava em **Em revisão** costuma continuar: falta pouco. O que ainda estava em **Fazendo** volta para a fila e concorre com os outros, na ordem do stakeholder.

**Meta do sprint.** Partam das três prioridades que o stakeholder deu na review. A meta é uma frase sobre o que ele vai ver, não uma lista de tarefas. Por exemplo: *"A voluntária se inscreve num mutirão e a coordenação vê quem se inscreveu."*

**Escolha dos cartões.** O guardião do backlog lê os cartões de cima para baixo. Para cada um, a equipe confere:

- O cartão serve à meta? Se não serve, pulem para o próximo, a não ser que seja correção de algo que quebrou.
- Tem critérios de aceitação em Dado/Quando/Então, com o caso de falha? Se não tem, escrevam agora ou deixem para depois.
- Tem **Estimativa**? Se for 8 ou **?**, quebrem o cartão, como em [PRO-03 (Workshop Ágil: processo na prática)](../pro/PRO-03-workshop-agil.md) e [REQ-05 (Oficina de backlog: user stories, MoSCoW e recorte do MVP)](../req/REQ-05-oficina-backlog.md), antes de escolhê-lo.

Na primeira vez, as notas de "Para o próximo planejamento" de `contato-04.md` entram aqui: um cartão que o stakeholder mudou no refinamento é escolhido já com a mudança, e uma nota que pede um cartão novo vira cartão antes da escolha. A ordem continua sendo a que o stakeholder deu na review.

A soma de **Estimativa** do sprint que terminou é a referência. Planejar um pouco abaixo dela é melhor que planejar acima: é melhor terminar três histórias do que começar seis. Os cartões escolhidos vão para **A fazer**.

Cartões que não são histórias também entram, se a equipe decidir: correções de bugs, violações de camada anotadas em [ARQ-07 (Workshop de C4 e ADR no repositório)](../arq/ARQ-07-workshop-c4-adr.md), a ação da retrospectiva que precisa de código. Eles contam na soma.

**Registro (5 min).** O escriba completa a seção "Retrospectiva" em `docs/sprints/sprint-N.md` e cria `docs/sprints/sprint-N+1.md` (troque `N+1` pelo número do próximo sprint), com o modelo abaixo. Um pull request com os dois arquivos, revisado por outra pessoa da equipe.

---

## O que registrar

| Onde | O quê |
|---|---|
| `docs/sprints/sprint-N.md` | Seção "Retrospectiva", no fim do arquivo, depois da "Sprint Review" |
| `docs/sprints/sprint-N+1.md` | Arquivo novo: meta, cartões escolhidos e ações da retrospectiva. As sessões de desenvolvimento acrescentam as entradas delas |
| Quadro da equipe | Cartões do próximo sprint em **A fazer** |
| `docs/acordos.md` ou `docs/qualidade.md` | A ação que muda uma regra da equipe |

Modelo da seção, no fim de `docs/sprints/sprint-N.md`:

```markdown
## Retrospectiva

- **Data:**
- **Presentes:**
- **Ações do sprint anterior:** (ação: cumprida / em parte / não)

### Funcionou

-

### Melhorar

-

### Vamos tentar

-

### Ações

| Ação | Dono | Como saber se funcionou |
|---|---|---|
| | | |

### O que coube neste sprint

- **Cartões em Feito:** (quantidade) · **soma de Estimativa:**
- **Continuam no próximo sprint:**
- **Voltaram para Backlog:**
```

Modelo do arquivo novo, `docs/sprints/sprint-N+1.md`. É o mesmo cabeçalho do modelo de [PRJ-04 (Sessão de desenvolvimento do sprint)](PRJ-04-sessao-desenvolvimento-sprint.md), com as ações da retrospectiva:

```markdown
# Sprint N+1

- **Meta do sprint:**
- **Cartões escolhidos:** (título · Estimativa)
- **Soma de Estimativa:**
- **Ações da retrospectiva:** (ação: dono)

## Sessões de desenvolvimento
```

Exemplo, com a ONG Raízes Urbanas, depois da primeira review:

```markdown
## Retrospectiva

- **Data:** (data da sessão)
- **Presentes:** Ana, Bruno, Carla, Davi
- **Ações do sprint anterior:** primeira retrospectiva

### Funcionou

- Trabalho em pares: ninguém ficou travado sozinho (3 notas)
- O teste da main num computador limpo pegou um pacote faltando antes da review

### Melhorar

- PRs esperaram dois dias por revisão (4 notas)
- A inscrição foi um cartão só e grande demais

### Vamos tentar

- Revisar PR no mesmo dia
- Quebrar cartões com estimativa 5 ou mais

### Ações

| Ação | Dono | Como saber se funcionou |
|---|---|---|
| Todo PR ganha um revisor no dia em que é aberto | Carla | Nenhum PR esperando revisão no fechamento das sessões |
| Cartões com estimativa 5 ou mais são quebrados no planejamento | Davi | Nenhum cartão do Sprint 2 maior que 3 |

### O que coube neste sprint

- **Cartões em Feito:** 1 · **soma de Estimativa:** 3
- **Continuam no próximo sprint:** "Inscrever-se num mutirão" (estava em revisão)
- **Voltaram para Backlog:** nenhum
```

```markdown
# Sprint 2

- **Meta do sprint:** a voluntária se inscreve num mutirão e a coordenação
  vê quem se inscreveu
- **Cartões escolhidos:** "Inscrever-se num mutirão" · 3;
  "Ver os inscritos de um mutirão" · 2
- **Soma de Estimativa:** 5
- **Ações da retrospectiva:** revisor no dia em que o PR é aberto (Carla);
  quebrar cartões com estimativa 5 ou mais (Davi)

## Sessões de desenvolvimento
```

No exemplo, a soma do Sprint 2 (5) é maior que a do Sprint 1 (3), porque um dos cartões já estava em revisão. A equipe deixou "Esconder mutirões que já passaram", a terceira prioridade do stakeholder, para o sprint seguinte.

---

## Checklist de saída

- [ ] As ações da retrospectiva anterior foram conferidas (menos na primeira retrospectiva)
- [ ] Todos escreveram notas; o registro tem as notas agrupadas, sem nomes
- [ ] No máximo duas ações, cada uma com dono e com um jeito de saber se funcionou
- [ ] A meta do próximo sprint é uma frase sobre o que o stakeholder vai ver
- [ ] Cada cartão em **A fazer** tem critérios de aceitação e estimativa, e nenhum tem 8 ou **?**
- [ ] A soma de **Estimativa** do próximo sprint não passa muito do que coube neste
- [ ] `sprint-N.md` e `sprint-N+1.md` estão num pull request

---

## Depois da sessão

- A primeira sessão de desenvolvimento do novo sprint ([PRJ-04 (Sessão de desenvolvimento do sprint)](PRJ-04-sessao-desenvolvimento-sprint.md)) começa pelos cartões em **A fazer**, sem novo planejamento.
- O dono de cada ação lembra a equipe dela na abertura das sessões de desenvolvimento.
- Se, no meio do sprint, a meta deixar de caber, a equipe tira cartões de **A fazer**, registra o motivo na entrada da sessão e conta ao stakeholder na próxima review.

---

*CIN0136 — Desenvolvimento de Software · CIn-UFPE*
