---
id: QUA-03
titulo: "Laboratório de qualidade: atributos prioritários e Definition of Done"
tipo: qui
publico: aluno
status: ativo
blocos: 2
pre_requisitos: [QUA-01, QUA-02, REQ-02]
stakeholder: nao
entregaveis:
  - "docs/qualidade.md com três atributos prioritários, cada um com evidência e critério verificável, e a tensão que a equipe vai administrar"
  - "Definition of Done da equipe em docs/qualidade.md"
  - "Critérios de aceitação de qualidade acrescentados a três histórias Must no quadro"
fontes:
  - "Garcia, Engenharia de Software em Dimensões — Cap. 8 (seções 8.1–8.3): Qualidade de software, critérios, medição"
  - "Valente, Engenharia de Software Moderna — Cap. 8 — Testes: por que qualidade importa; relação entre testes e qualidade"
---

# QUA-03 — Laboratório

## Laboratório de qualidade: atributos prioritários e Definition of Done

**CIN0136: Desenvolvimento de Software | CIn-UFPE**

---

Neste laboratório a equipe decide o que "qualidade" quer dizer no projeto dela. Vocês escolhem os três atributos que mais importam para o stakeholder, transformam cada um num critério que se pode conferir, revisam os critérios de aceitação das histórias e escrevem a **Definition of Done**: a lista do que todo cartão cumpre antes de ir para **Feito**.

São dois blocos de 50 minutos, com a equipe inteira. Não há código: o resultado é um arquivo no repositório e cartões mais completos no quadro. Cada fase termina num registro concreto; se o seu registro bate com o exemplo, siga em frente.

---

## Objetivos

Ao final do laboratório, a equipe será capaz de:

1. Escolher os três atributos de qualidade prioritários do projeto, com evidência tirada do que o stakeholder disse
2. Escrever, para cada atributo, um critério que duas pessoas conferem e chegam ao mesmo resultado
3. Nomear uma tensão entre atributos e registrar a decisão da equipe
4. Acrescentar critérios de aceitação de qualidade a histórias que hoje só descrevem funcionalidade
5. Escrever uma Definition of Done curta, em que cada item se responde com sim ou não

---

## Pré-requisitos

- **[QUA-01 (O que é qualidade de software? Atributos e critérios)](QUA-01-o-que-e-qualidade.md):** os seis atributos (funcionalidade, desempenho, usabilidade, confiabilidade, segurança, manutenibilidade) e as tensões entre eles.
- **[QUA-02 (Medição de qualidade e cultura de qualidade contínua)](QUA-02-medicao-cultura-qualidade.md):** qualidade contínua e o que é uma Definition of Done. Cada pessoa traz uma proposta de Definition of Done, como pedido no fim da aula.
- **[REQ-02 (User Stories, backlog e priorização formal)](../req/REQ-02-user-stories-backlog-priorizacao.md):** user stories e critérios de aceitação no formato Dado/Quando/Então.
- **No repositório e no quadro da equipe:** as histórias com dois critérios de aceitação e o campo **MoSCoW**, de [REQ-05 (Oficina de backlog: user stories, MoSCoW e recorte do MVP)](../req/REQ-05-oficina-backlog.md); os registros dos encontros com o stakeholder em `docs/contatos/`; `docs/canvas-visao.md`, se a equipe já tem.
- **No computador:** acesso ao repositório e ao quadro da equipe no GitHub. Uma pessoa com o repositório clonado, para o pull request do fechamento.

---

## Preparação (antes do laboratório)

- [ ] Cada pessoa relê os arquivos de `docs/contatos/` e marca as frases do stakeholder que falam de rapidez, facilidade, erro, dados pessoais ou mudança. Elas são a evidência da Fase 1.
- [ ] Cada pessoa escreve a sua proposta de Definition of Done: no máximo cinco itens, num papel ou numa nota.
- [ ] A equipe confere no quadro que as histórias **Must** têm os dois critérios de aceitação na descrição.

---

## Papéis

Os papéis seguem `docs/acordos.md`. Neste laboratório:

| Papel | O que faz |
|---|---|
| **Facilitador** | Conduz as fases, cuida do tempo, chama a votação |
| **Escriba** | Escreve `docs/qualidade.md` durante a aula e atualiza os cartões |
| **Todos** | Votam, trazem evidência e propõem itens da Definition of Done |

---

## Bloco 1 (50 min) — Atributos prioritários

### Abertura (5 min)

O professor abre com uma pergunta: se o stakeholder pudesse escolher só uma coisa para o sistema fazer bem, além de funcionar, qual seria? A equipe abre o quadro, os arquivos de `docs/contatos/` e cria `docs/qualidade.md` a partir do modelo em "O que registrar".

### Fase 1 — Escolher três atributos, com evidência (25 min)

Um atributo é prioritário quando o stakeholder sente a falta dele. A pergunta de QUA-01 vale aqui: a equipe **sabe** o que o stakeholder valoriza ou está **supondo**?

1. **Ordem individual (5 min).** Em silêncio, cada pessoa ordena os seis atributos, do mais importante para o stakeholder ao menos importante. Sem conversa: a ideia é ver as opiniões antes que uma puxe as outras.
2. **Comparação (10 min).** Cada pessoa lê a sua ordem. O escriba anota os três primeiros de cada uma. Onde a equipe diverge, cada lado mostra uma frase do stakeholder que sustenta a escolha.
3. **Decisão (10 min).** A equipe escolhe três atributos e os põe em ordem. Cada um precisa de **evidência**: uma frase do stakeholder e o arquivo de onde ela veio. Atributo sem evidência vira pergunta para o próximo encontro com o stakeholder.

**Funcionalidade** está sempre presente: os critérios de aceitação já cuidam dela. Escolham três atributos **além** dela.

Exemplo com a ONG Raízes Urbanas:

| Ordem | Atributo | Evidência |
|---|---|---|
| 1 | Confiabilidade | "Quando lota, eu fecho o formulário na mão. Às vezes esqueço, e aparece gente a mais." (`contato-03.md`) |
| 2 | Usabilidade | "A maioria dos voluntários só tem celular, e muitos não gostam de baixar aplicativo." (`contato-01.md`) |
| 3 | Segurança | "Não quero que o telefone de ninguém fique exposto para qualquer pessoa." (`contato-03.md`) |

### Fase 2 — Um critério verificável por atributo (15 min)

"O sistema deve ser fácil de usar" não ajuda ninguém a decidir se o trabalho terminou. Um critério é **verificável** quando duas pessoas que o conferem chegam ao mesmo resultado. Ele costuma ter um número, um limite ou uma ação que se observa.

| Vago | Verificável |
|---|---|
| A inscrição é confiável | Um mutirão nunca aceita mais inscrições do que vagas |
| O sistema é fácil de usar no celular | A voluntária se inscreve num mutirão pelo celular, a partir da lista de eventos, em até três toques |
| Os dados ficam protegidos | Só quem entra como coordenação vê o telefone dos voluntários |

Escrevam um critério verificável para cada um dos três atributos, na coluna "Critério verificável" de `docs/qualidade.md`.

> **Sua vez 1.** Transformem "o sistema deve ser rápido" num critério verificável para o projeto de vocês. Que tela ou ação, em que aparelho, em quanto tempo? Se desempenho não entrou nos três, anotem o critério mesmo assim em "Fora das prioridades": ele mostra o que a equipe aceita deixar de lado.

### Fase 3 — A tensão entre atributos (5 min)

Atributos competem. Em QUA-01, o exemplo foi segurança × usabilidade: mais proteção costuma pedir mais passos. Escolham **uma** tensão entre os atributos da equipe e registrem a decisão.

Exemplo: *"Segurança × usabilidade. A voluntária se inscreve só com nome e telefone, sem criar senha. Só a coordenação faz login, e só ela vê os telefones."*

---

## Bloco 2 (50 min) — Critérios de aceitação e Definition of Done

### Fase 4 — Critérios de aceitação sob a ótica de qualidade (20 min)

Os critérios de aceitação de REQ-05 descrevem o que o sistema faz: funcionalidade. Agora a equipe acrescenta o que os atributos prioritários exigem.

1. Escolham três histórias **Must**.
2. Para cada critério dessas histórias, perguntem: que atributo ele captura? E o que ele não captura?
3. Para cada história, escrevam **um critério novo**, no mesmo formato Dado/Quando/Então, ligado a um dos três atributos. Marquem o atributo entre colchetes no início.
4. Acrescentem o critério na descrição do cartão, abaixo dos dois que já existem.

Exemplo com a história da inscrição, que já tinha os critérios do caminho principal e da falha:

```
[Confiabilidade]
Dado que o mutirão de plantio tem 1 vaga,
quando duas voluntárias confirmam a inscrição ao mesmo tempo,
então só uma inscrição é aceita e a outra pessoa vê "Vagas esgotadas".

[Segurança]
Dado que a pessoa não entrou como coordenação,
quando ela abre a lista de inscritos de um mutirão,
então vê só o primeiro nome de cada inscrito, sem telefone.
```

O critério de confiabilidade nasceu da evidência da Fase 1 ("aparece gente a mais"). Os critérios da equipe também devem nascer das evidências de vocês.

> **Sua vez 2** *(opcional se o tempo apertar)*. Escolham mais uma história Must e escrevam um critério para o atributo que ainda não apareceu nos critérios novos.

### Fase 5 — A Definition of Done (20 min)

A **Definition of Done** (DoD) vale para **todo** cartão, qualquer que seja a história. Os critérios de aceitação dizem quando **uma** história está pronta; a DoD diz o que **toda** entrega cumpre. As duas coisas se somam: um cartão vai para **Feito** quando cumpre os seus critérios e a DoD.

1. **Propostas (5 min).** Cada pessoa lê a sua proposta. O escriba junta todos os itens numa lista, sem repetir.
2. **Corte (10 min).** Fiquem com **no máximo seis itens**. Uma DoD que ninguém cumpre é pior do que nenhuma. Para cada item, façam duas perguntas:
   - Ele se responde com sim ou não, olhando o pull request ou o cartão?
   - A equipe consegue cumprir isso em **todo** cartão, a partir de agora?
   Item que falha numa das duas sai ou é reescrito.
3. **Atributos (5 min).** Confiram se algum dos três atributos aparece na DoD. Pelo menos um deveria aparecer: é assim que um atributo deixa de ser intenção e vira prática.

Exemplo de DoD para a Raízes Urbanas:

```markdown
- [ ] Os critérios de aceitação do cartão foram conferidos, um a um, por quem não escreveu o código
- [ ] O pull request foi revisado e aprovado por pelo menos uma pessoa da equipe
- [ ] `npm run lint` passa sem erros
- [ ] Nenhuma tela ou resposta da API mostra o telefone de voluntários a quem não é da coordenação
- [ ] O README foi atualizado, se mudou a forma de rodar o projeto
- [ ] O cartão só vai para Feito depois do merge na main
```

O quarto item vem do atributo segurança. O terceiro depende do ESLint no repositório da equipe: se ele ainda não está lá, o item entra assim mesmo e passa a valer quando o ESLint chegar.

> **Sua vez 3** *(opcional se o tempo apertar)*. Peguem um cartão que já está em **Feito** ou **Em revisão** e confiram a DoD item por item. Ele passaria? Se não passaria, o problema é o cartão ou o item?

### Fechamento (10 min)

1. O escriba confere `docs/qualidade.md`: três atributos com evidência e critério, a tensão, a DoD e a primeira linha do histórico.
2. O escriba abre um pull request com o arquivo, numa branch própria (por exemplo, `docs/qualidade`), como combinado em `docs/acordos.md`. Outra pessoa da equipe revisa e faz o merge.
3. A equipe mostra ao professor ou ao monitor o arquivo e um dos cartões com o critério novo.

O professor anuncia a regra que passa a valer a partir da primeira sessão de desenvolvimento ([PRJ-04 (Sessão de desenvolvimento do sprint)](../prj/PRJ-04-sessao-desenvolvimento-sprint.md)): *um cartão só vai para Feito se cumprir a Definition of Done.*

---

## O que registrar

Copiem o modelo abaixo para `docs/qualidade.md`, no repositório da equipe.

```markdown
# Qualidade do projeto

## 1. Atributos prioritários

| Ordem | Atributo | Evidência (frase do stakeholder e arquivo) | Critério verificável |
|---|---|---|---|
| 1 | | | |
| 2 | | | |
| 3 | | | |

**Fora das prioridades, por enquanto:** (atributos e o motivo)

**Perguntas para o stakeholder:** (atributo sem evidência, se houver)

## 2. Tensão que vamos administrar

(atributo × atributo): (o que a equipe decidiu e por quê)

## 3. Definition of Done

Um cartão vai para **Feito** quando cumpre os seus critérios de aceitação e todos os itens abaixo.

- [ ]
- [ ]
- [ ]

## Histórico de mudanças

| Data | O que mudou | Por quê |
|---|---|---|
| | Primeira versão | |
```

A DoD muda ao longo do projeto: quando a equipe passa a ter testes automatizados, por exemplo, um item novo entra. Cada mudança ganha uma linha no histórico, com o motivo.

---

## Entregável

No repositório da equipe, por pull request:

- `docs/qualidade.md` com as seções 1, 2 e 3 preenchidas e a primeira linha do histórico.

No quadro da equipe:

- um critério de qualidade novo em três histórias Must, marcado com o atributo entre colchetes.

---

## Critérios de conclusão

- [ ] Os três atributos têm evidência, com a frase do stakeholder e o arquivo de onde veio
- [ ] Cada atributo tem um critério que duas pessoas da equipe conferem e chegam ao mesmo resultado
- [ ] A tensão escolhida tem uma decisão escrita
- [ ] Três histórias Must têm um critério de qualidade novo
- [ ] A DoD tem no máximo seis itens, todos respondidos com sim ou não
- [ ] Pelo menos um atributo prioritário aparece na DoD
- [ ] `docs/qualidade.md` entrou na main por pull request

---

## Problemas comuns

| Sintoma | Causa provável | Solução |
|---|---|---|
| A equipe escolheu os três atributos em dois minutos, sem discordância | Ninguém fez a ordem individual antes de falar | Refaçam a ordem individual, em silêncio, e comparem |
| Um atributo não tem evidência | A equipe supôs o que o stakeholder valoriza | Registrem em "Perguntas para o stakeholder" e levem ao próximo encontro |
| O critério tem "rápido", "fácil" ou "seguro" | Critério vago | Perguntem: que ação, por quem, em que aparelho, com que limite? |
| O critério novo descreve uma tela ("um botão azul") | Solução no lugar de comportamento | Descrevam o que a pessoa faz e o que ela vê acontecer, como no formato Dado/Quando/Então |
| A DoD tem dez itens ou mais | Lista de desejos | Fiquem com seis; os outros podem entrar depois, registrados no histórico |
| Um item da DoD é "o código está bom" | Item que não se responde com sim ou não | Reescrevam como algo que se confere no pull request |
| Os critérios de REQ-05 não estão no quadro | Ficaram em outro lugar ou não foram escritos | Escrevam agora os dois critérios das três histórias Must, antes da Fase 4 |

---

## Para ir além

- **Medir o critério.** Escolham um critério verificável e decidam **como** vão conferi-lo: à mão, numa revisão, com um teste automatizado. QUA-02 apresentou as técnicas de medição; qual delas serve a cada atributo de vocês?
- **Mostrar ao stakeholder.** Na próxima conversa com o stakeholder, leiam os três atributos e perguntem se ele concorda com a ordem.

---

## Referências

- Garcia, V. C. *Engenharia de Software em Dimensões*. ASSERT Lab, 2025. Cap. 8, seções 8.1–8.3.
- Valente, M. T. *Engenharia de Software Moderna*. Cap. 8 — Testes. [engsoftmoderna.info](https://engsoftmoderna.info)
- [Template do Canvas de Visão](../../projeto/canvas-visao-template.md): a seção 5 (Riscos e Premissas) recebe as restrições que sustentam os atributos.

---

## Espaço para anotações

&nbsp;

---

*CIN0136 — Desenvolvimento de Software · CIn-UFPE*
