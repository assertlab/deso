---
id: PRJ-05
titulo: "Construção do backlog com o stakeholder"
tipo: qui
publico: aluno
status: ativo
blocos: 2
pre_requisitos: [PRO-03]
stakeholder: sim
entregaveis:
  - "Backlog inicial no quadro da equipe, ordenado com o stakeholder e marcado como MVP sim/não/talvez"
  - "Registro do encontro em docs/contatos/contato-01.md"
  - "Acordos de equipe em docs/acordos.md"
fontes:
  - "Garcia, Engenharia de Software em Dimensões — Cap. 1 (seções 1.4–1.7): ecossistema, papéis e colaboração"
  - "Roteiro para o 1º Contato com o Stakeholder (projeto/roteiro-primeiro-contato.md)"
---

# PRJ-05 — Ritual do projeto

## Construção do backlog com o stakeholder

**CIN0136: Desenvolvimento de Software | CIn-UFPE**

---

## Para que serve

É o primeiro encontro da equipe com o stakeholder. Vocês saem dele com três coisas: o problema entendido nas palavras de quem o vive, um **backlog inicial** no quadro da equipe e os **acordos** de como a equipe vai trabalhar. O backlog ainda é informal: itens curtos, ordenados por importância. A formalização em user stories e a priorização com MoSCoW vêm em [REQ-05 (Oficina de backlog: user stories, MoSCoW e recorte do MVP)](../req/REQ-05-oficina-backlog.md).

São dois blocos de 50 minutos. O stakeholder participa de 75 minutos; os 10 primeiros (preparação) e os 15 últimos (acordos e registro) são só da equipe. Se houver intervalo entre os blocos, ele acontece com o stakeholder presente, entre a Parte 2 e a Parte 3, e não conta nos 75 minutos.

---

## Antes da sessão

- [ ] Leiam o [Roteiro para o 1º Contato com o Stakeholder](../../projeto/roteiro-primeiro-contato.md), blocos 1 a 3 e bloco 5.
- [ ] Confiram o quadro da equipe montado em [PRO-03 (Workshop Ágil: processo na prática)](../pro/PRO-03-workshop-agil.md): colunas prontas, cartões de treino arquivados.
- [ ] No quadro, criem um campo de seleção chamado **MVP**, com as opções **Sim**, **Não** e **Talvez**. No GitLab, criem os rótulos `mvp-sim`, `mvp-nao` e `mvp-talvez` (ver [Plataforma Git: GitHub ou GitLab](../../projeto/plataforma-git.md)).
- [ ] Confiram em [equipes.md](../../equipes.md) quem é o stakeholder e como falar com ele.
- [ ] Se o stakeholder vai participar por videochamada: o contato com o stakeholder envia o link na véspera, e a equipe testa áudio, câmera e o compartilhamento de tela antes do início.
- [ ] Tragam post-its e canetas, ou combinem um quadro colaborativo para anotar durante a conversa.

---

## Papéis na sessão

| Papel | O que faz durante a sessão |
|---|---|
| **Facilitador** | Conduz a conversa, cuida do tempo, puxa o stakeholder de volta para o problema quando ele começa a descrever telas |
| **Escriba** | Anota as palavras do stakeholder, sem interpretar; transforma necessidades em cartões no quadro |
| **Contato com o stakeholder** | Recebe o stakeholder, apresenta a equipe, combina o próximo encontro e o canal de contato |
| **Demais integrantes** | Fazem as perguntas dos blocos combinados e escrevem os post-its na Parte 2 |

Se a equipe tiver menos de quatro pessoas, o facilitador acumula o contato com o stakeholder.

---

## Roteiro da sessão

### Bloco 1 (50 min)

**Preparação da equipe (10 min, sem o stakeholder).** Revisem os papéis, dividam os blocos de perguntas do roteiro e combinem um sinal para o fim de cada parte. Abram o quadro num computador que todos vejam.

**Parte 1 — Conhecer o contexto e o problema (20 min).** Sigam os blocos 1 a 3 do [roteiro do 1º contato](../../projeto/roteiro-primeiro-contato.md): apresentações e quebra-gelo, contexto e organização, o problema. Deixem o stakeholder falar. Se ele propuser uma solução ("quero um sistema que faça X"), anotem e perguntem: *"E por que você precisaria disso? Que problema isso resolve?"*

**Parte 2 — Do que o stakeholder precisa (20 min).** Mudem a pergunta do problema para as necessidades:

> *"Se o sistema já existisse, o que você conseguiria fazer que hoje não consegue?"*

Cada resposta vira um post-it, com uma frase curta e um verbo: "registrar doações", "avisar voluntários de um evento". Um post-it por necessidade. Leiam cada post-it em voz alta para o stakeholder confirmar. A Parte 2 termina com a lista completa.

> **Intervalo.** Se houver intervalo entre os blocos, ofereçam ao stakeholder uma pausa e retomem pela Parte 3. Durante o intervalo, ninguém mexe nos post-its.

### Bloco 2 (50 min)

**Parte 3 — Do post-it ao quadro, e ordenar (30 min).** Mostrem o quadro ao stakeholder (na tela da sala ou compartilhada na videochamada).

1. **Para o quadro (10 min).** O escriba passa cada post-it para um cartão na coluna **Backlog**, com o título igual ao post-it e, na descrição, a frase do stakeholder que deu origem a ele. O stakeholder confere se as frases estão certas.
2. Peçam que ele escolha o item mais importante. Ele vai para o topo.
3. Repitam: *"Entre os que sobraram, qual é o mais importante?"* Não aceitem empate.
4. Para cada item, perguntem: *"Se o sistema tivesse só isto, já ajudaria?"* Marquem o campo **MVP** como Sim, Não ou Talvez.

**Parte 4 — Encerramento (5 min).** Usem o bloco 5 do roteiro: agradeçam, combinem o próximo encontro e o canal de contato entre os encontros, e perguntem se faltou dizer algo.

**Depois do encontro — só a equipe (15 min).**

1. **Acordos de equipe (10 min).** Preencham o [template de acordos de equipe](../../projeto/acordos-equipe-template.md) e salvem em `docs/acordos.md` no repositório.
2. **Registro do encontro (5 min para começar).** O escriba começa o "Registro do 1º Contato", com o template do final do [roteiro](../../projeto/roteiro-primeiro-contato.md), em `docs/contatos/contato-01.md`. A equipe termina o registro no mesmo dia.

---

## O que registrar

| Onde | O quê |
|---|---|
| Quadro da equipe (coluna Backlog) | Um cartão por necessidade, ordenado, com o campo MVP preenchido e a frase do stakeholder na descrição |
| `docs/contatos/contato-01.md` | Registro do encontro, no template do roteiro do 1º contato |
| `docs/acordos.md` | Acordos de equipe, no template de acordos |

---

## Checklist de saída

- [ ] Sabemos explicar o problema do stakeholder em duas ou três frases, com as palavras dele
- [ ] O backlog tem pelo menos 8 cartões, cada um com uma necessidade
- [ ] Os cartões estão ordenados pelo stakeholder, sem empates
- [ ] Todo cartão tem o campo MVP preenchido
- [ ] O próximo encontro e o canal de contato estão combinados
- [ ] `docs/acordos.md` está no repositório, com o nome de todos
- [ ] `docs/contatos/contato-01.md` foi começado (e termina no mesmo dia)

---

## Depois da sessão

- O backlog volta a ser trabalhado em REQ-05 (Oficina de backlog: user stories, MoSCoW e recorte do MVP): os cartões viram user stories com critérios de aceitação e a ordem vira MoSCoW.
- Os cartões marcados **Talvez** são as primeiras perguntas para o próximo encontro.
- Os acordos valem a partir de agora. Revisem quando algo não funcionar.
- Antes de [PRJ-06 (Validação do protótipo e fechamento de escopo)](PRJ-06-validacao-prototipo-escopo.md), a equipe faz, fora da aula, um **protótipo hi-fi** a partir deste backlog, no Figma ou em ferramenta equivalente. O stakeholder o vê e o valida em PRJ-06.

---

*CIN0136 — Desenvolvimento de Software · CIn-UFPE*
