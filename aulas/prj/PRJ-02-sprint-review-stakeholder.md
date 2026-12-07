---
id: PRJ-02
titulo: "Sprint Review com o stakeholder"
tipo: qui
publico: aluno
status: ativo
blocos: 1
pre_requisitos: []
stakeholder: sim
entregaveis:
  - "Demonstração ao stakeholder dos cartões em Feito, rodando a partir da main"
  - "Seção Sprint Review em docs/sprints/sprint-N.md, com o feedback nas palavras do stakeholder"
  - "Topo da coluna Backlog na ordem decidida pelo stakeholder, com os cartões novos e a origem de cada um"
fontes:
  - "Garcia, Engenharia de Software em Dimensões — Cap. 4 (seções 4.3–4.4): Scrum e Kanban"
  - "Schwaber, K.; Sutherland, J. The Scrum Guide (2020): Sprint Review"
  - "Formulário de feedback do stakeholder (projeto/formulario-feedback-stakeholder.md), Parte 4"
---

# PRJ-02 — Ritual do projeto

## Sprint Review com o stakeholder

**CIN0136: Desenvolvimento de Software | CIn-UFPE**

---

## Para que serve

No fim de cada sprint, a equipe mostra ao stakeholder o software que ficou pronto, rodando, e escuta o que ele tem a dizer. Não é uma apresentação de slides nem uma prestação de contas: é a conversa que decide o que vem depois. O stakeholder vê o que funciona, diz o que mudaria e ordena as próximas histórias. A equipe sai sabendo se está construindo a coisa certa.

Só se demonstra o que está em **Feito**: com merge na `main` e cumprindo a Definition of Done. O que ficou pela metade não se mostra; diz-se, numa frase, que ficou para depois e por quê.

É um bloco de 50 minutos. O stakeholder participa de 35; os 5 primeiros (preparação) e os 10 últimos (registro) são só da equipe. Cada equipe faz a sua review ao mesmo tempo que as outras, com o seu stakeholder.

---

## Antes da sessão

- [ ] **A `main` roda num computador limpo.** Uma pessoa que não escreveu as últimas features atualizou a `main`, rodou o projeto do zero e fez o caminho da demonstração.
- [ ] **Roteiro da demonstração** preenchido (modelo abaixo), com os cartões em **Feito** na ordem em que serão mostrados.
- [ ] **Dados de exemplo do domínio** cadastrados: nomes, datas e lugares que o stakeholder reconhece. Nada de "teste123".
- [ ] O diagrama de Contexto (N1) de `docs/arquitetura.md` aberto no repositório da equipe, se a equipe já tem.
- [ ] Se o stakeholder vai participar por videochamada: o contato com o stakeholder envia o link na véspera, e quem demonstra testa o compartilhamento de tela com o produto aberto.

Modelo do roteiro da demonstração (fica em `docs/sprints/sprint-N.md`, antes da seção "Sprint Review"):

```markdown
## Roteiro da demonstração

- **Quem demonstra:**
- **Computador e endereço:** (ex.: notebook da Ana, http://localhost:3000)
- **Cartões em Feito, na ordem:**
  1. "<título>": <o que mostrar, com que dado de exemplo>
  2.
- **Planejado e não entregue:** "<título>": <motivo em uma frase>
```

Quando a review vem logo depois de um laboratório, a equipe prepara o roteiro no fim dele.

---

## Papéis na sessão

Os papéis seguem `docs/acordos.md`.

| Papel | O que faz durante a sessão |
|---|---|
| **Facilitador** | Abre com a meta do sprint, cuida do tempo, conduz o feedback e a ordem do Backlog |
| **Quem demonstra** | Opera o produto, cartão por cartão; mostra, pergunta e escuta, sem defender |
| **Escriba** | Anota as falas do stakeholder com as palavras dele; muda a ordem dos cartões no quadro na hora |
| **Contato com o stakeholder** | Recebe o stakeholder, confirma o próximo encontro, envia o resumo pelo canal de contato |

Quem demonstra muda a cada review. Até a última, cada pessoa da equipe demonstrou pelo menos uma vez. Se a equipe tiver menos de quatro pessoas, o facilitador acumula o contato com o stakeholder.

---

## Roteiro da sessão

### Bloco único (50 min)

**Preparação da equipe (5 min, sem o stakeholder).** Abram o produto no caminho inicial da demonstração, o quadro filtrado pelos cartões do sprint e `docs/sprints/sprint-N.md`. Confiram que o servidor está no ar.

**Com o stakeholder (35 min):**

| Momento | Tempo | O que acontece |
|---|---|---|
| Abertura | 5 min | O facilitador lê a meta do sprint. Na primeira review, quem demonstra mostra o N1 em até um minuto: *"Este é o sistema, quem usa e com o que ele se conecta."* |
| Demonstração | 10 min | Quem demonstra mostra os cartões em **Feito**, na ordem do roteiro (abaixo) |
| Feedback | 5 min | O facilitador faz as três perguntas (abaixo); o escriba anota as respostas |
| Próximo sprint | 10 min | O stakeholder ordena o topo da coluna **Backlog** (abaixo) |
| Encerramento | 5 min | Agradecer, confirmar o próximo encontro e o canal de contato |

**Demonstração (10 min).** Para cada cartão:

1. Leia o título da história em voz alta.
2. Mostre no produto rodando, com os dados de exemplo. Comece pelo caminho principal; mostre o caso de falha se ele existir no critério de aceitação.
3. Pergunte: *"É isso que você esperava?"* e deixe o stakeholder mexer, se ele quiser.

No fim, diga numa frase o que foi planejado e não ficou pronto, e por quê. Não peça desculpas nem prometa prazo: a ordem do que vem depois é decidida em "Próximo sprint".

Se o stakeholder pedir algo novo durante a demonstração, o escriba anota como cartão novo. A prioridade dele se decide em "Próximo sprint", não agora.

**Feedback (5 min).** As três perguntas vêm da Parte 4 do [formulário de feedback do stakeholder](../../projeto/formulario-feedback-stakeholder.md), usado por inteiro na entrega final. Na review, elas são feitas em voz alta, sobre o que acabou de ser mostrado:

1. *"Do que você viu hoje, o que mais gostou, ou o que mais vai usar?"* (pergunta 4.1)
2. *"O que você mudaria?"* (pergunta 4.2)
3. *"Esperava ver alguma coisa que não viu?"* (pergunta 4.3)

O escriba anota com as palavras do stakeholder. Se ele disser *"está ótimo"*, o facilitador pede um exemplo: *"O que, especificamente?"*

**Próximo sprint (10 min).** Mostrem a coluna **Backlog** do quadro, com os cartões novos anotados na demonstração.

1. Leiam os títulos dos cartões do topo, de cinco a oito.
2. Perguntem: *"Se o próximo sprint entregasse só três destas, quais seriam?"* O escriba move as três para o topo, na ordem dita.
3. Para cada cartão novo, perguntem se ele entra antes ou depois das três. O escriba anota a origem no cartão: *"Pedido na Sprint Review N"*.
4. Perguntas que o stakeholder não sabe responder agora vão para "Perguntas em aberto" do registro.

O stakeholder decide a **ordem**. Quantos cartões cabem no próximo sprint é a equipe quem decide, na retrospectiva e planejamento ([PRJ-03 (Retrospectiva e planejamento do sprint)](PRJ-03-retrospectiva-planejamento-sprint.md)). Não prometam quantidade.

**Depois do encontro — só a equipe (10 min).**

1. **Quadro (3 min).** Confiram que os cartões novos estão em **Backlog**, com a origem, e que o topo está na ordem que o stakeholder disse.
2. **Registro (7 min).** O escriba completa a seção "Sprint Review" (modelo abaixo). O contato com o stakeholder envia pelo canal de contato um resumo de três linhas: o que foi mostrado, as três prioridades e a data do próximo encontro.

---

## O que registrar

| Onde | O quê |
|---|---|
| `docs/sprints/sprint-N.md` | Roteiro da demonstração (antes) e seção "Sprint Review" (depois), entre as sessões de desenvolvimento e a retrospectiva |
| Quadro da equipe | Cartões novos em **Backlog**, com a origem; topo na ordem do stakeholder |

Modelo da seção, no `docs/sprints/sprint-N.md` do sprint que termina:

```markdown
## Sprint Review

- **Data:**
- **Presentes:** (equipe e stakeholder; presencial ou videochamada)
- **Meta do sprint cumprida?** (Sim / Em parte / Não)
- **Demonstrado:** (cartões em Feito)
- **Planejado e não entregue:** (cartão: motivo)

### Feedback do stakeholder

- **Mais gostou ou vai usar:**
- **Mudaria:**
- **Esperava ver e não viu:**

### Para o próximo sprint

- **Topo do Backlog, na ordem do stakeholder:**
  1.
  2.
  3.
- **Cartões novos:** (título: fala de origem)
- **Perguntas em aberto:**

### Próximo encontro

- **Data e canal:**
```

Exemplo, com a ONG Raízes Urbanas:

```markdown
## Sprint Review

- **Data:** (data da review)
- **Presentes:** Ana, Bruno, Carla, Davi; Marta (coordenação da ONG), presencial
- **Meta do sprint cumprida?** Em parte
- **Demonstrado:** "Ver a lista dos próximos mutirões"
- **Planejado e não entregue:** "Inscrever-se num mutirão": a revisão do
  pull request pediu ajustes no caso de mutirão lotado

### Feedback do stakeholder

- **Mais gostou ou vai usar:** "Ver as vagas que sobram. Hoje eu conto na
  planilha."
- **Mudaria:** "Mutirão que já passou não precisa aparecer."
- **Esperava ver e não viu:** a inscrição

### Para o próximo sprint

- **Topo do Backlog, na ordem do stakeholder:**
  1. "Inscrever-se num mutirão"
  2. "Ver os inscritos de um mutirão"
  3. "Esconder mutirões que já passaram"
- **Cartões novos:** "Esconder mutirões que já passaram": "Mutirão que já
  passou não precisa aparecer."
- **Perguntas em aberto:** o que acontece com as inscrições quando um
  mutirão é cancelado?

### Próximo encontro

- **Data e canal:** próxima Sprint Review, presencial
```

---

## Checklist de saída

- [ ] A demonstração rodou a partir da `main`, só com cartões em **Feito**
- [ ] O que foi planejado e não ficou pronto foi dito ao stakeholder
- [ ] As respostas às três perguntas estão no registro, com as palavras do stakeholder
- [ ] O topo da coluna **Backlog** está na ordem que o stakeholder disse
- [ ] Cada cartão novo tem a origem anotada
- [ ] O resumo foi enviado pelo canal de contato

---

## Depois da sessão

- O feedback e o topo do Backlog são o insumo da retrospectiva e planejamento ([PRJ-03 (Retrospectiva e planejamento do sprint)](PRJ-03-retrospectiva-planejamento-sprint.md)), que costuma vir logo em seguida.
- Os pedidos de mudança em histórias que já estão em **Feito** viram cartões novos. A história demonstrada não volta de coluna.
- Perguntas em aberto vão ao stakeholder pelo canal de contato, antes do próximo encontro, se travarem uma história do topo.

---

*CIN0136 — Desenvolvimento de Software · CIn-UFPE*
