---
id: REQ-05
titulo: "Oficina de backlog: user stories, MoSCoW e recorte do MVP"
tipo: qui
publico: aluno
status: ativo
blocos: 2
pre_requisitos: [PRJ-05]
stakeholder: nao
entregaveis:
  - "Cartões do backlog reescritos como user stories, com critérios de aceitação Dado/Quando/Então"
  - "Campo MoSCoW preenchido no quadro, com justificativa em cada cartão"
  - "Rascunho das seções 1 a 4 do Canvas de Visão em docs/canvas-visao.md"
  - "Perguntas para o stakeholder em docs/contatos/contato-02.md"
fontes:
  - "Garcia, Engenharia de Software em Dimensões — Cap. 7 (seções 7.1.2–7.2.4): User Stories, backlog, MoSCoW"
  - "Valente, Engenharia de Software Moderna — Cap. 3 — Requisitos: Histórias de Usuário, MVP, priorização"
  - "Canvas de Visão do Projeto (projeto/canvas-visao-template.md)"
---

# REQ-05 — Laboratório

## Oficina de backlog: user stories, MoSCoW e recorte do MVP

**CIN0136: Desenvolvimento de Software | CIn-UFPE**

---

Neste laboratório a equipe transforma o backlog inicial em um backlog que se pode construir e verificar. Cada cartão vira uma user story com critérios de aceitação. Depois, a equipe classifica as histórias com MoSCoW, recorta o MVP e escreve o rascunho do Canvas de Visão. O stakeholder não participa: a equipe prepara uma proposta, e ele a valida em [PRJ-06 (Validação do protótipo e fechamento de escopo)](../prj/PRJ-06-validacao-prototipo-escopo.md).

São dois blocos de 50 minutos. Não há código.

---

## Objetivos

Ao final do laboratório, você será capaz de:

1. Reescrever uma necessidade do stakeholder como user story, no formato "Como… quero… para…"
2. Escrever dois critérios de aceitação verificáveis por história, um do caminho principal e um de falha, no formato Dado/Quando/Então
3. Classificar o backlog com MoSCoW e justificar cada classificação em uma frase
4. Recortar o MVP e apontar onde a proposta da equipe diverge do que o stakeholder disse

---

## Pré-requisitos

- **[PRJ-05 (Construção do backlog com o stakeholder)](../prj/PRJ-05-construcao-backlog-stakeholder.md):** o backlog inicial no quadro da equipe, ordenado pelo stakeholder, com o campo **MVP** (Sim, Não, Talvez) e a frase do stakeholder na descrição de cada cartão. O registro do encontro em `docs/contatos/contato-01.md`.
- **No computador:** navegador, acesso ao quadro da equipe e ao repositório.

[REQ-01 (Requisitos funcionais, não funcionais e elicitação)](REQ-01-requisitos-e-elicitacao.md) e [REQ-02 (User Stories, backlog e priorização formal)](REQ-02-user-stories-backlog-priorizacao.md) aprofundam o que este laboratório pratica. O laboratório traz o mínimo de cada técnica e funciona antes ou depois dessas aulas.

---

## Preparação (antes do laboratório)

- [ ] Abra o quadro da equipe e confira que os cartões do backlog estão na ordem que o stakeholder definiu.
- [ ] Confira que `docs/contatos/contato-01.md` está completo no repositório.
- [ ] Abra o [template do Canvas de Visão](../../projeto/canvas-visao-template.md).
- [ ] Combine quem opera o quadro na tela da equipe. As outras pessoas trabalham em duplas, cada dupla no próprio computador.

---

## Bloco 1 (50 min) — Do cartão à user story

### Abertura (5 min)

Abram o quadro e leiam em voz alta os cinco primeiros cartões. Para cada um, respondam: *"Quem vai usar isto, e para quê?"* Se a equipe não souber responder, o cartão ainda não está pronto para ser construído. Este laboratório resolve isso.

### Fase 1 — O formato da user story (15 min)

Uma **user story** descreve uma necessidade do ponto de vista de quem vai usar o sistema:

```
Como <quem usa>,
quero <fazer algo>,
para <ganhar algo>.
```

Exemplo da ONG Raízes Urbanas (uma das histórias de treino de [PRO-03 (Workshop Ágil: processo na prática)](../pro/PRO-03-workshop-agil.md)):

```
Como voluntária,
quero me inscrever num evento,
para garantir minha vaga.
```

Confiram cada história com três perguntas:

| Pergunta | Se a resposta for "não" |
|---|---|
| **Quem usa** é uma pessoa real, que o stakeholder mencionou? | Troquem "usuário" ou "sistema" pelo papel da pessoa: coordenadora, voluntária, tutor |
| **Fazer algo** descreve uma ação, sem dizer a tecnologia? | Tirem "botão", "tela", "banco de dados" e nomes de ferramentas |
| **Ganhar algo** diz por que a pessoa quer isso? | Voltem à frase do stakeholder na descrição do cartão |

> **Sua vez 1.** As três histórias abaixo, da ONG Raízes Urbanas, têm problemas. Em dupla, digam qual pergunta cada uma falha e reescrevam (8 min).
>
> 1. Como sistema, quero salvar as doações no banco de dados.
> 2. Como coordenadora, quero gerenciar voluntários, eventos e doações.
> 3. Como voluntária, quero uma tela bonita de eventos.

### Fase 2 — Converter o backlog (30 min)

Dividam os cartões do backlog entre as duplas, alternando na ordem do quadro. Com três duplas: uma fica com os cartões 1, 4 e 7; outra, com 2, 5 e 8; a última, com 3, 6 e 9. Se houver mais cartões, sigam o mesmo padrão.

Para cada cartão:

1. Mantenham o título curto (ex.: "Inscrição em evento").
2. Na descrição, escrevam a história **acima** da frase do stakeholder que já está lá. A frase fica como origem:

   ```
   Como voluntária, quero me inscrever num evento, para garantir minha vaga.

   Origem: "As meninas me mandam mensagem pra saber se ainda tem vaga." (contato-01)
   ```

3. Confiram a história com as três perguntas da Fase 1.
4. Se o cartão tiver duas necessidades (dois verbos: "cadastrar e avisar voluntários"), quebrem em dois cartões. Os dois ficam juntos na ordem do backlog e herdam o campo **MVP** do original.

Nos últimos 5 minutos, cada dupla lê uma de suas histórias para a equipe. A equipe aplica as três perguntas em voz alta.

Resultado esperado: todos os cartões da coluna **Backlog** com uma user story na descrição, e a frase de origem logo abaixo.

---

## Bloco 2 (50 min) — Critérios, MoSCoW e MVP

### Fase 3 — Critérios de aceitação (20 min)

Um **critério de aceitação** diz quando a história está pronta. Ele descreve uma situação concreta e o resultado que se pode conferir:

```
Dado que <situação antes>,
quando <a pessoa faz algo>,
então <o que acontece, de forma que se possa conferir>.
```

Escrevam **dois critérios** por história: um do **caminho principal** (tudo dá certo) e um de **falha** (dado inválido, falta de permissão, limite atingido). Exemplo para a inscrição em evento:

```
Dado que o mutirão de plantio tem vagas abertas,
quando a voluntária confirma a inscrição,
então o nome dela aparece na lista de inscritos e o número de vagas diminui em 1.

Dado que o mutirão de plantio não tem mais vagas,
quando a voluntária tenta se inscrever,
então o sistema mostra "Vagas esgotadas" e não faz a inscrição.
```

Escrevam os critérios na descrição do cartão, entre a história e a origem. Comecem pelos cartões marcados **MVP: Sim**, depois **Talvez**. Os marcados **Não** podem ficar sem critérios por enquanto.

Um critério é verificável quando duas pessoas que o leem chegam ao mesmo resultado ao conferir. "O sistema é rápido" e "a tela é fácil de usar" não são verificáveis.

> **Sua vez 2** *(opcional se o tempo apertar)*. Escrevam o critério de falha da história de treino "Como coordenadora, quero registrar uma doação com valor e data, para não depender de planilhas soltas."

### Fase 4 — MoSCoW e recorte do MVP (15 min)

**MoSCoW** classifica cada história em uma de quatro categorias:

| Categoria | Significa | Pergunta para decidir |
|---|---|---|
| **Must** | Sem isto, o produto não serve | "O stakeholder usaria o sistema sem isto?" Se não, é Must |
| **Should** | Importante, mas o produto funciona sem | "Existe um jeito de contornar enquanto não fica pronto?" |
| **Could** | Desejável; sai sem grande prejuízo | "Alguém sentiria falta na primeira versão?" |
| **Won't** | Fora desta versão. Não é "nunca", é "não agora" | "Podemos dizer ao stakeholder que isto fica para depois?" |

1. No quadro, criem um campo de seleção chamado **MoSCoW**, com as opções **Must**, **Should**, **Could** e **Won't**. No GitLab, criem os rótulos `moscow-must`, `moscow-should`, `moscow-could` e `moscow-wont` (ver [Plataforma Git: GitHub ou GitLab](../../projeto/plataforma-git.md)).
2. Classifiquem cada cartão. Duas regras para forçar a escolha:
   - no máximo **40%** das histórias são **Must**;
   - pelo menos **20%** são **Won't**.

   Com 10 histórias: no máximo 4 Must e pelo menos 2 Won't.
3. Na descrição de cada cartão, acrescentem uma linha com a justificativa: `MoSCoW: Must — sem a inscrição, a coordenadora continua respondendo mensagem por mensagem.`
4. **O MVP é o conjunto das histórias Must.**
5. Comparem o campo **MVP** (o que o stakeholder disse em PRJ-05) com o campo **MoSCoW** (a proposta da equipe). Cada cartão em que os dois não batem vira uma pergunta. Por exemplo: o stakeholder marcou Sim e a equipe classificou como Should.

Criem `docs/contatos/contato-02.md` no repositório com a seção abaixo. O registro do encontro de PRJ-06 continua no mesmo arquivo.

```markdown
# Contato 02 — Validação do protótipo e fechamento de escopo

## Perguntas para o stakeholder

| Cartão | Campo MVP | Proposta MoSCoW | Pergunta |
|---|---|---|---|
| Inscrição em evento | Sim | Should | A inscrição pode continuar por mensagem na primeira versão? |
```

As regras de 40% e 20% são artificiais: servem para a equipe escolher. Quem decide a classificação final é o stakeholder, em PRJ-06.

### Fase 5 — Rascunho do Canvas de Visão (15 min)

Copiem o [template do Canvas de Visão](../../projeto/canvas-visao-template.md) para `docs/canvas-visao.md` e preencham as seções 1 a 4:

| Seção | De onde vem |
|---|---|
| 1. Problema central | `docs/contatos/contato-01.md`, nas palavras do stakeholder |
| 2. Persona principal | O "Como…" que mais aparece nas histórias Must |
| 3. Proposta de valor | O problema (seção 1) e as histórias Must |
| 4. Escopo do MVP | Dentro: as histórias Must. Fora, mas identificado: Should e Could. Fora do escopo: Won't |

As demais seções não fazem parte deste laboratório. O stakeholder valida a seção 4 em PRJ-06, e a equipe preenche a seção 8 com ele.

---

## Entregável

No quadro da equipe:

- cada cartão do backlog com user story, dois critérios de aceitação (pelo menos nos cartões MVP Sim e Talvez), linha de justificativa MoSCoW e frase de origem;
- o campo **MoSCoW** preenchido em todos os cartões.

No repositório da equipe:

- `docs/canvas-visao.md`, com as seções 1 a 4 em rascunho;
- `docs/contatos/contato-02.md`, com a tabela de perguntas para o stakeholder.

---

## Critérios de conclusão

- [ ] Toda história tem "Como…", "quero…" e "para…", com uma pessoa real e sem tecnologia
- [ ] Os cartões MVP Sim e Talvez têm dois critérios Dado/Quando/Então, um deles de falha
- [ ] No máximo 40% das histórias são Must e pelo menos 20% são Won't
- [ ] Todo cartão tem a linha de justificativa MoSCoW
- [ ] As divergências entre o campo MVP e o MoSCoW estão em `docs/contatos/contato-02.md`
- [ ] `docs/canvas-visao.md` tem as seções 1 a 4 preenchidas
- [ ] Sei explicar por que uma história ficou fora do MVP

---

## Problemas comuns

| Sintoma | Causa provável | Solução |
|---|---|---|
| A história começa com "Como sistema" ou "Como desenvolvedor" | É uma tarefa técnica, não uma necessidade de quem usa | Perguntem para quem essa tarefa existe e reescrevam do ponto de vista dessa pessoa |
| Uma história ocupa a equipe por mais de 10 minutos | O cartão tem várias necessidades | Quebrem em cartões menores, um verbo por cartão |
| O critério diz "funciona corretamente" | O resultado não é conferível | Escrevam o que a pessoa vê ou o que muda nos dados |
| A equipe não consegue escrever o critério de falha | Falta uma regra do negócio | Anotem a dúvida em `contato-02.md`: é uma pergunta para o stakeholder |
| Tudo virou Must | A equipe classificou pelo que gostaria de construir | Apliquem a regra dos 40% e usem a pergunta "O stakeholder usaria o sistema sem isto?" |
| O campo MoSCoW aceita texto livre | O campo foi criado como texto | Apaguem e criem de novo como campo de seleção |
| A descrição do cartão não salva | O cartão está aberto em duas abas ao mesmo tempo | Fechem a outra aba e editem de novo |

---

## Referências

- Garcia, V. C. *Engenharia de Software em Dimensões*. ASSERT Lab, 2025. Cap. 7, seções 7.1.2–7.2.4.
- Valente, M. T. *Engenharia de Software Moderna*. Cap. 3 — Requisitos. [engsoftmoderna.info](https://engsoftmoderna.info)
- [Canvas de Visão do Projeto](../../projeto/canvas-visao-template.md)
- [GitLab Docs — Labels](https://docs.gitlab.com/user/project/labels/)
- [GitHub Docs — About Projects](https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/about-projects)

---

## Espaço para anotações

&nbsp;

---

*CIN0136 — Desenvolvimento de Software · CIn-UFPE*
