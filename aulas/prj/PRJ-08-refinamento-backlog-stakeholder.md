---
id: PRJ-08
titulo: "Refinamento do backlog com o stakeholder"
tipo: qui
publico: aluno
status: ativo
blocos: 4
pre_requisitos: [REQ-03, REQ-04]
stakeholder: sim
entregaveis:
  - "Auditoria do Canvas e das histórias, com as perguntas em aberto, em docs/contatos/contato-04.md, antes da sessão"
  - "Respostas do stakeholder e decisões registradas no mesmo arquivo, com as palavras dele"
  - "Coluna Backlog refinada: histórias reescritas ou quebradas, critérios em Gherkin com caso de falha, MoSCoW confirmado e Estimativa revista"
  - "Seção 4 do Canvas de Visão atualizada, se o escopo mudou"
fontes:
  - "Garcia, Engenharia de Software em Dimensões — Cap. 7 (seções 7.1.2–7.2.4): User Stories, backlog, INVEST, MoSCoW"
  - "Garcia, Engenharia de Software em Dimensões — Cap. 6 (seções 6.1–6.2): requisitos e elicitação"
  - "Canvas de Visão do Projeto (projeto/canvas-visao-template.md)"
---

# PRJ-08 — Ritual do projeto

## Refinamento do backlog com o stakeholder

**CIN0136: Desenvolvimento de Software | CIn-UFPE**

---

## Para que serve

O backlog não fica pronto no começo do projeto. À medida que a equipe constrói, aparecem histórias grandes demais, critérios que não dizem o que fazer quando algo dá errado e regras do negócio que ninguém perguntou. **Refinar** é revisar as próximas histórias antes de construí-las: esclarecer, quebrar, corrigir critérios, confirmar a prioridade e estimar de novo.

Esta sessão faz isso com o stakeholder. O insumo é a tarefa de transferência de [REQ-04 (Engenharia de requisitos assistida por IA)](../req/REQ-04-requisitos-assistidos-ia.md): a auditoria do escopo aprovado e as perguntas em aberto. Auditar não é alterar. A equipe traz as lacunas; quem decide é o stakeholder.

A sessão ocupa quatro blocos de 50 minutos:

| Bloco | Quem | O quê |
|---|---|---|
| 1 | Só a equipe | Preparar a pauta a partir da auditoria |
| 2 e 3 | Equipe e stakeholder (80 min), depois só a equipe (20 min) | Refinar as histórias com o stakeholder; registrar as decisões |
| 4 | Só a equipe | Reescrever as histórias, estimar de novo, atualizar o Canvas e avisar o stakeholder |

O refinamento mexe só na coluna **Backlog** do quadro. O sprint em curso continua como está.

---

## Antes da sessão

A tarefa de transferência de REQ-04 pede a auditoria do Canvas e de 5 a 8 histórias da coluna Backlog. A equipe já tem o backlog construído com o stakeholder em [PRJ-05 (Construção do backlog com o stakeholder)](PRJ-05-construcao-backlog-stakeholder.md) e aprovado em [PRJ-06 (Validação do protótipo e fechamento de escopo)](PRJ-06-validacao-prototipo-escopo.md). A auditoria parte do que existe:

- [ ] **Canvas.** Com a instrução de projeto da equipe, usem a IA para auditar `docs/canvas-visao.md`, como em [REQ-03 (Escopo do produto assistido por IA)](../req/REQ-03-escopo-produto-assistido-ia.md): que persona ficou de fora, que requisito não funcional está implícito, onde a fronteira do MVP é ambígua. Não mudem o Canvas: anotem.
- [ ] **Histórias.** Escolham de 5 a 8 histórias da coluna **Backlog**, começando pelas **Must** que a equipe vai construir em seguida. Para cada uma, façam a crítica INVEST de vocês (não a peçam pronta à IA) e confiram se há critério em Gherkin com caso de falha.
- [ ] **Perguntas em aberto.** Cada lacuna da auditoria vira uma pergunta para o stakeholder, ligada a um cartão ou a uma seção do Canvas.
- [ ] Registrem tudo em `docs/contatos/contato-04.md`, nas seções "Auditoria" e "Perguntas em aberto" do modelo em "O que registrar".
- [ ] O contato com o stakeholder confirma o horário e o formato (presencial ou videochamada). O stakeholder chega no início do Bloco 2 e fica 80 minutos. Se for por videochamada, envia o link na véspera.

Sem a auditoria, a sessão vira uma conversa genérica. Tragam boas perguntas, não um backlog "pronto".

---

## Papéis na sessão

| Papel | O que faz durante a sessão |
|---|---|
| **Facilitador** | Conduz a pauta, cuida do tempo, garante que o stakeholder decide escopo e prioridade |
| **Leitor das histórias** | Lê cada história e seus critérios em voz alta, faz as perguntas ligadas a ela |
| **Escriba** | Anota as respostas em `contato-04.md`, com as palavras do stakeholder, sem interpretar |
| **Operador do quadro** | Muda o campo MoSCoW e cria cartões novos durante a conversa; marca as histórias que vão ser reescritas |
| **Contato com o stakeholder** | Recebe o stakeholder, encerra o encontro e envia o resumo pelo canal de contato |

Se a equipe tiver menos de cinco pessoas, o facilitador acumula o contato com o stakeholder, e o leitor acumula o quadro.

---

## Roteiro da sessão

### Bloco 1 (50 min) — Preparar a pauta, só a equipe

**Conferir a auditoria (10 min).** Abram `contato-04.md` e o quadro. Confiram que cada pergunta está ligada a um cartão ou a uma seção do Canvas. Pergunta solta ("o que mais ele quer?") não entra na pauta.

**Classificar as perguntas (15 min).** Marquem o tipo de cada pergunta na tabela:

| Tipo | Exemplo com a ONG Raízes Urbanas |
|---|---|
| **Regra** | "Quem pode registrar a presença num mutirão?" |
| **Escopo** | "O voluntário vê o próprio histórico de presença no MVP?" |
| **Prioridade** | "O que vem primeiro: registrar presença ou avisar os inscritos?" |
| **Restrição** | "No local do mutirão, a internet funciona?" |

Ordenem as perguntas: primeiro as que travam uma história Must; por último as de escopo que podem esperar.

**Escolher as histórias (10 min).** Fiquem com no máximo 6 histórias para a Parte 2, na ordem em que a equipe pretende construí-las. Mais do que isso não cabe em 45 minutos de conversa.

**Montar a pauta e ensaiar a abertura (15 min).** Preencham a seção "Pauta" de `contato-04.md` com as partes, os tempos e quem conduz cada uma. O facilitador ensaia a abertura: o objetivo da sessão e, em uma frase, o que a equipe está construindo agora. Não há demonstração do software nesta sessão: ela fica para a Sprint Review.

### Bloco 2 (50 min) — Refinamento com o stakeholder

**Abertura (5 min).** O facilitador agradece, diz o objetivo (*"conferir as próximas histórias com você antes de construí-las"*) e mostra a pauta.

**Parte 1 — O escopo, auditado (15 min).** O facilitador lê as perguntas de **escopo** e de **restrição**, uma a uma. O stakeholder responde; o escriba anota com as palavras dele.

- Se a resposta muda o que está dentro ou fora do MVP, perguntem: *"Isso entra no lugar de quê?"* O escopo aprovado só muda por decisão dele.
- Se a resposta é uma restrição (aparelho, internet, dados pessoais), o escriba a marca como candidata a requisito não funcional.

**Parte 2 — As histórias, uma a uma (30 min neste bloco).** Para cada história da pauta:

1. O leitor lê a história e os critérios em voz alta.
2. Pergunta: *"É isso que deve acontecer? O que acontece quando dá errado?"*
3. Faz as perguntas de **regra** ligadas a ela.
4. Se a história ficou grande, a equipe propõe uma quebra e pergunta: *"Destas partes, qual você usaria primeiro?"*
5. O operador marca o cartão com o rótulo ou o prefixo **[reescrever]**. A reescrita acontece no Bloco 4, não na frente do stakeholder.

> **Intervalo.** Se houver intervalo entre os blocos, ofereçam ao stakeholder uma pausa e retomem pela história em que pararam. O intervalo não conta nos 80 minutos.

### Bloco 3 (50 min) — Prioridades, encerramento e registro

**Parte 2 — continuação (15 min).** Terminem as histórias da pauta. A que não couber vai para o próximo encontro, anotada.

**Parte 3 — Prioridades (10 min).** Mostrem a coluna **Backlog** agrupada pelo campo **MoSCoW**.

1. Classifiquem com o stakeholder os cartões novos e as partes das histórias quebradas.
2. Confirmem a ordem das próximas histórias: *"Se o próximo sprint entregasse só duas destas, quais seriam?"*
3. Se algum cartão mudou para **Won't**, leiam em voz alta: *"Esta fica fora desta versão. Está de acordo?"*

**Encerramento (5 min).** O contato com o stakeholder lê as perguntas que ficaram sem resposta, combina o próximo encontro e confirma o canal de contato.

**Registro, só a equipe (20 min).**

1. **Respostas (10 min).** O escriba completa "Respostas e decisões" enquanto a memória está fresca.
2. **Quadro (5 min).** O operador confere o campo MoSCoW de todos os cartões tocados, os cartões novos (com a fala do stakeholder na descrição) e a marca **[reescrever]**.
3. **Sprint em curso (5 min).** Se uma resposta afeta um cartão em **A fazer**, **Fazendo** ou **Em revisão**, ele não muda agora. Anotem em "Para o próximo planejamento", com a fala do stakeholder. A equipe decide o que fazer no planejamento do sprint seguinte.

### Bloco 4 (50 min) — Consolidar, só a equipe

**Reescrita assistida (25 min).** Dividam as histórias marcadas com **[reescrever]** entre duplas. Cada dupla usa a instrução de projeto da equipe, feita em REQ-04, e cola na conversa com a IA a história atual e o que o stakeholder disse:

```
[instrução de projeto da equipe]

História atual:
[cole a história e os critérios do cartão]

O que o stakeholder disse no refinamento (palavras dele):
[cole de docs/contatos/contato-04.md]

Reescreva a história e os critérios de aceitação em Gherkin, com pelo
menos um cenário de falha. Se a história ficou grande, proponha como
quebrá-la. Aponte o que ainda não está claro. Não mude a prioridade.
```

A saída da IA é um rascunho. Antes de colar no cartão, a dupla faz a crítica INVEST, letra por letra, e confere duas coisas:

- todo critério usa uma regra que o stakeholder disse, e não uma que a IA inventou;
- o cenário de falha é real (permissão, validação, erro), e não decorativo.

O que a IA apontou como "não está claro" vai para "Perguntas para o próximo encontro".

**Estimar de novo (15 min).** Para cada história reescrita ou quebrada, façam planning poker com a escala 1, 2, 3, 5, 8 e ?, como em [PRO-03 (Workshop Ágil: processo na prática)](../pro/PRO-03-workshop-agil.md). Se a carta mais alta e a mais baixa estão longe, quem as escolheu explica, e a equipe vota de novo. Registrem o valor no campo **Estimativa**. História que tira 8 ou ? ainda está grande ou confusa: quebrem ou levem a dúvida ao stakeholder.

**Canvas e resumo (10 min).**

1. Se o escopo mudou na Parte 1, atualizem a seção 4 de `docs/canvas-visao.md` e acrescentem na seção 8, em "Observações e ajustes acordados", a data do encontro e a mudança. As restrições da Parte 1 vão para a seção 5 (Riscos e Premissas).
2. O contato com o stakeholder envia pelo canal de contato um resumo de três linhas: histórias que mudaram, mudanças de escopo (se houver) e perguntas que ficaram para o próximo encontro.
3. Tirem a marca **[reescrever]** dos cartões que já foram revistos.

---

## O que registrar

| Onde | O quê |
|---|---|
| `docs/contatos/contato-04.md` | A auditoria e as perguntas (antes), a pauta (Bloco 1), as respostas e o que muda (Blocos 2 a 4) |
| Quadro da equipe, coluna Backlog | Histórias reescritas ou quebradas, critérios em Gherkin, campo MoSCoW, campo Estimativa, cartões novos |
| `docs/canvas-visao.md` | Seção 4 e seção 8, se o escopo mudou; seção 5, com as restrições |

Modelo de `docs/contatos/contato-04.md`:

```markdown
# Contato 04 — Refinamento do backlog

- **Data:**
- **Presentes:** (equipe e stakeholder; presencial ou videochamada)

## Auditoria (antes da sessão)

### Canvas de Visão
- Personas que ficaram de fora:
- Requisitos não funcionais implícitos:
- Ambiguidades na fronteira do MVP:

### Histórias da coluna Backlog
| Cartão | MoSCoW | Problema INVEST | Tem critério de falha? |
|---|---|---|---|
| | | | |

## Perguntas em aberto
| # | Cartão ou seção do Canvas | Pergunta | Tipo (regra, escopo, prioridade, restrição) |
|---|---|---|---|
| 1 | | | |

## Pauta
| Parte | Tempo | Conduz |
|---|---|---|
| Abertura | 5 min | |
| Parte 1 — O escopo, auditado | 15 min | |
| Parte 2 — As histórias (até 6, na ordem) | 45 min | |
| Parte 3 — Prioridades | 10 min | |
| Encerramento | 5 min | |

## Respostas e decisões
- P1: (resposta, com as palavras do stakeholder) → (decisão)

## O que muda
- Histórias reescritas:
- Histórias quebradas: (original → partes)
- Cartões novos:
- Mudanças de MoSCoW:
- Mudança no escopo do MVP: (o que entrou, o que saiu; seção 4 do Canvas)
- Restrições: (candidatas a requisito não funcional)

## Para o próximo planejamento
- (cartão em A fazer, Fazendo ou Em revisão) → (o que o stakeholder disse)

## Perguntas para o próximo encontro
-

## Próximo encontro
- Data e canal:
```

Um exemplo de refinamento, com a ONG Raízes Urbanas. Antes da sessão, o cartão estava assim:

```markdown
Como coordenadora, quero registrar a presença nos mutirões
para saber com quem posso contar.

Dado um mutirão com voluntários inscritos
Quando a coordenadora marca quem veio
Então a presença fica registrada
```

Na Parte 2, a stakeholder respondeu: *"Quem marca é a coordenadora do mutirão, no celular, na hora. Voluntário não pode marcar a própria presença. E eu queria ver quantas vezes cada um veio no ano."* A equipe quebrou o cartão em dois. A segunda parte ("ver quantas vezes cada voluntário veio") ficou como **Should**. A primeira, depois da reescrita assistida e da crítica INVEST:

```markdown
Como coordenadora de um mutirão, quero marcar no celular quem
compareceu, para saber com quem posso contar nos próximos.

Cenário: coordenadora marca presença
  Dado o mutirão "Horta da Escola" com 12 inscritos
  E que estou logada como coordenadora desse mutirão
  Quando marco a presença de 9 inscritos
  Então o mutirão mostra "9 de 12 presentes"

Cenário: voluntário tenta marcar presença
  Dado que estou logado como voluntário inscrito no mutirão
  Quando tento marcar a minha presença
  Então o sistema recusa e mostra "Só a coordenação registra presença"
```

"No celular, na hora" entrou na seção 5 do Canvas como restrição: no local do mutirão a internet pode falhar. A equipe levou ao próximo encontro a pergunta *"O que a coordenadora faz se estiver sem internet?"*

---

## Checklist de saída

- [ ] A auditoria e as perguntas estavam em `contato-04.md` antes da sessão
- [ ] Todas as histórias da pauta foram conferidas com o stakeholder, ou ficaram anotadas para o próximo encontro
- [ ] Cada resposta está registrada com as palavras do stakeholder
- [ ] Toda mudança de escopo foi decisão do stakeholder e está na seção 4 do Canvas
- [ ] Cada história reescrita tem critério em Gherkin com caso de falha e passou pela crítica INVEST da equipe
- [ ] Cada história reescrita ou quebrada tem o campo Estimativa revisto
- [ ] Nenhum cartão do sprint em curso mudou; o que o afeta está em "Para o próximo planejamento"
- [ ] O resumo foi enviado pelo canal de contato

---

## Depois da sessão

- As histórias refinadas são as primeiras candidatas no planejamento do próximo sprint. As notas de "Para o próximo planejamento" entram na mesma conversa.
- As restrições anotadas podem mudar os atributos de qualidade prioritários. Se mudarem, atualizem `docs/qualidade.md`, como em [QUA-03 (Laboratório de qualidade: atributos prioritários e Definition of Done)](../qua/QUA-03-laboratorio-qualidade.md).
- As perguntas que ficaram sem resposta abrem a pauta do próximo encontro com o stakeholder.
- O refinamento não acontece uma vez só. Sempre que as próximas histórias do backlog estiverem grandes ou confusas, a equipe repete a auditoria e as leva ao stakeholder.

---

*CIN0136 — Desenvolvimento de Software · CIn-UFPE*
