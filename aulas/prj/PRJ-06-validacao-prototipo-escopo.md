---
id: PRJ-06
titulo: "Validação do protótipo e fechamento de escopo"
tipo: qui
publico: aluno
status: ativo
blocos: 2
pre_requisitos: [REQ-05]
stakeholder: sim
entregaveis:
  - "Protótipo hi-fi apresentado ao stakeholder, com os ajustes pedidos registrados"
  - "Classificação MoSCoW confirmada pelo stakeholder no quadro da equipe"
  - "Seção 4 do Canvas de Visão validada e seção 8 preenchida em docs/canvas-visao.md"
  - "Registro do encontro em docs/contatos/contato-02.md"
fontes:
  - "Garcia, Engenharia de Software em Dimensões — Cap. 6 (seções 6.1–6.2): requisitos e elicitação"
  - "Canvas de Visão do Projeto (projeto/canvas-visao-template.md)"
---

# PRJ-06 — Ritual do projeto

## Validação do protótipo e fechamento de escopo

**CIN0136: Desenvolvimento de Software | CIn-UFPE**

---

## Para que serve

É a Review do Sprint 0. A equipe mostra ao stakeholder o protótipo hi-fi e a proposta de escopo preparada em [REQ-05 (Oficina de backlog: user stories, MoSCoW e recorte do MVP)](../req/REQ-05-oficina-backlog.md). O stakeholder corrige o protótipo, confirma as regras dos critérios de aceitação, decide a classificação MoSCoW e aprova o escopo do MVP. Depois desta sessão, a equipe sabe o que vai construir primeiro.

O protótipo é uma pergunta visual. Quando o stakeholder diz *"não é bem isso"*, ele está revelando uma necessidade que ainda não tinha dito. Anotem; não defendam o protótipo.

São dois blocos de 50 minutos. O stakeholder participa de 80 minutos; os 5 primeiros (preparação) e os 15 últimos (atualizar o quadro e o registro) são só da equipe. Se houver intervalo entre os blocos, ele acontece com o stakeholder presente, entre a Parte 3 e a Parte 4, e não conta nos 80 minutos.

---

## Antes da sessão

- [ ] **Protótipo hi-fi pronto.** A equipe o faz fora da aula, a partir do backlog de [PRJ-05 (Construção do backlog com o stakeholder)](PRJ-05-construcao-backlog-stakeholder.md), no Figma ou em ferramenta equivalente. Ele precisa cobrir o caminho principal das histórias que a equipe vai propor como Must: as telas na ordem em que a pessoa as usa, com textos reais do domínio do stakeholder (nada de "Lorem ipsum").
- [ ] **Link do protótipo** testado num computador que não é o de quem o fez, e anotado em `docs/canvas-visao.md`, logo abaixo do título.
- [ ] **Saídas de REQ-05 no repositório e no quadro:** histórias com critérios, campo MoSCoW, `docs/canvas-visao.md` (seções 1 a 4) e `docs/contatos/contato-02.md` com as perguntas.
- [ ] Combinem quem apresenta o protótipo e quem opera o quadro.
- [ ] Se o stakeholder vai participar por videochamada: o contato com o stakeholder envia o link na véspera, e a equipe testa o compartilhamento de tela com o protótipo aberto.

---

## Papéis na sessão

| Papel | O que faz durante a sessão |
|---|---|
| **Facilitador** | Conduz a conversa, cuida do tempo, garante que o stakeholder decide a classificação |
| **Quem demonstra** | Navega pelo protótipo, história por história; pergunta e escuta, não explica nem defende |
| **Escriba** | Anota as falas do stakeholder em `contato-02.md`, com as palavras dele; atualiza os cartões no quadro |
| **Contato com o stakeholder** | Recebe o stakeholder, combina o próximo encontro, envia o resumo da aprovação pelo canal de contato |

Se a equipe tiver menos de quatro pessoas, o facilitador acumula o contato com o stakeholder.

---

## Roteiro da sessão

### Bloco 1 (50 min)

**Preparação da equipe (5 min, sem o stakeholder).** Abram o protótipo, o quadro agrupado pelo campo **MoSCoW** e `contato-02.md`. Revisem os papéis.

**Parte 1 — O problema, de novo (5 min).** O facilitador lê a seção 1 do Canvas (o problema central) e pergunta: *"Está certo? Faltou algo?"* O escriba anota as correções.

**Parte 2 — Percorrer o protótipo (25 min).** Quem demonstra mostra as telas na ordem das histórias Must. Para cada história:

1. Leia a história em voz alta.
2. Mostre as telas, sem explicar o desenho.
3. Pergunte: *"É assim que você faria isso? O que está faltando?"*
4. O escriba anota cada pedido de ajuste com as palavras do stakeholder.

Se o stakeholder pedir algo novo, anotem como cartão novo, sem discutir a prioridade agora: ela entra na Parte 4.

**Parte 3 — Regras dos critérios (15 min).** Para cada história Must, o facilitador lê o critério de falha e pergunta: *"É isso que deve acontecer?"* Comecem pelas histórias em que a equipe tinha dúvida. As respostas corrigem os critérios no cartão.

> **Intervalo.** Se houver intervalo entre os blocos, ofereçam ao stakeholder uma pausa e retomem pela Parte 4.

### Bloco 2 (50 min)

**Parte 4 — MoSCoW e recorte do MVP (20 min).** Mostrem o quadro agrupado pelo campo **MoSCoW**.

1. Comecem pelas perguntas de `contato-02.md`, uma a uma. O stakeholder decide; o escriba muda o campo no cartão na hora.
2. Classifiquem os cartões novos da Parte 2.
3. Leiam em voz alta as histórias **Won't**, uma a uma: *"Estas ficam fora desta versão. Está de acordo?"* Won't dito em voz alta evita surpresa na entrega.
4. Se o Must crescer demais, perguntem: *"Se você pudesse ter só três destas funcionando, quais seriam?"*

**Parte 5 — Aprovação do escopo (10 min).** Mostrem a seção 4 do Canvas, atualizada com as decisões da Parte 4. Perguntem: *"Este é o escopo da primeira versão?"* Preencham a seção 8 (Validação do Stakeholder) com ele: nome, organização, se aprovou (Sim, Sim com ajustes, Não) e os ajustes combinados. As datas e os marcos de exemplo que o template traz não valem; usem a data do encontro.

**Parte 6 — Encerramento (5 min).** Agradeçam, combinem o próximo encontro e confirmem o canal de contato.

**Depois do encontro — só a equipe (15 min).**

1. **Quadro (5 min).** Confiram que todo cartão tem o campo **MoSCoW** final, que os critérios corrigidos estão nas descrições e que os cartões novos têm história e origem.
2. **Registro (10 min).** O escriba completa `docs/contatos/contato-02.md` (modelo abaixo). O contato com o stakeholder envia pelo canal de contato um resumo de três linhas: escopo do MVP, o que ficou fora, próximo encontro. A resposta do stakeholder vai para a seção 8 do Canvas, em "Observações e ajustes acordados".

---

## O que registrar

| Onde | O quê |
|---|---|
| Quadro da equipe | Campo MoSCoW final, critérios corrigidos, cartões novos |
| `docs/canvas-visao.md` | Seção 4 ajustada; seção 8 preenchida; link do protótipo abaixo do título |
| `docs/contatos/contato-02.md` | Registro do encontro (modelo abaixo), depois da tabela de perguntas de REQ-05 |

Modelo do registro, para acrescentar depois da tabela de perguntas:

```markdown
## Registro do encontro

- **Data:**
- **Presentes:** (equipe e stakeholder; presencial ou videochamada)

### Ajustes pedidos no protótipo
- (fala do stakeholder) → (o que muda)

### Respostas às perguntas
- (cartão): (decisão do stakeholder)

### Mudanças no backlog
- Cartões novos:
- Mudanças de MoSCoW:
- Critérios corrigidos:

### Escopo
- Aprovado? (Sim / Sim, com ajustes / Não)
- Histórias Must (MVP):
- Histórias Won't comunicadas ao stakeholder:

### Próximo encontro
- Data e canal:
```

---

## Checklist de saída

- [ ] O stakeholder viu o caminho principal de todas as histórias Must no protótipo
- [ ] Todos os pedidos de ajuste do protótipo estão em `contato-02.md`, com as palavras do stakeholder
- [ ] Todas as perguntas de `contato-02.md` têm resposta, ou ficaram marcadas para o próximo encontro
- [ ] O campo MoSCoW de cada cartão é a decisão do stakeholder
- [ ] As histórias Won't foram lidas em voz alta para o stakeholder
- [ ] A seção 8 do Canvas está preenchida
- [ ] O resumo foi enviado pelo canal de contato

---

## Depois da sessão

- As histórias Must são o MVP. Elas são as primeiras candidatas quando o desenvolvimento começar.
- Os ajustes do protótipo viram cartões ou entram nos critérios das histórias que eles afetam. O protótipo não precisa ser refeito inteiro.
- Se a aprovação ficou como **Não**, a equipe combina com o stakeholder uma nova conversa, por videochamada se for preciso, antes de começar a construir.
- Mudanças de escopo daqui em diante passam pelo stakeholder nas sessões seguintes e atualizam a seção 4 do Canvas.

---

*CIN0136 — Desenvolvimento de Software · CIn-UFPE*
