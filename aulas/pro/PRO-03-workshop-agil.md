---
id: PRO-03
titulo: "Workshop Ágil: processo na prática"
tipo: qui
publico: aluno
status: ativo
blocos: 2
pre_requisitos: [FUN-02]
stakeholder: nao
entregaveis:
  - "Quadro Kanban da equipe (GitHub Projects ou Issue boards do GitLab), com colunas e campo de estimativa"
  - "Histórias de treino da ONG Raízes Urbanas estimadas com planning poker"
fontes:
  - "Garcia, Engenharia de Software em Dimensões — Cap. 4 (seções 4.3–4.4): Scrum e Kanban"
  - "Valente, Engenharia de Software Moderna — Cap. 2 — Processos: Manifesto Ágil, Scrum, Kanban"
---

# PRO-03 — Laboratório

## Workshop Ágil: processo na prática

**CIN0136: Desenvolvimento de Software | CIn-UFPE**

---

Neste laboratório a equipe sente na prática por que um processo existe. Primeiro, vocês constroem algo para um "cliente" sem nenhum plano. Depois, constroem de novo com backlog, quadro e ciclos curtos, e comparam. No segundo bloco, vocês montam o quadro Kanban da equipe (GitHub Projects ou Issue boards do GitLab) e estimam histórias com planning poker.

São dois blocos de 50 minutos, com a equipe formada em [FUN-02 (Ecossistema do desenvolvimento de software)](../fun/FUN-02-ecossistema-desenvolvimento-software.md). O quadro que sai daqui recebe o backlog construído com o stakeholder em [PRJ-05 (Construção do backlog com o stakeholder)](../prj/PRJ-05-construcao-backlog-stakeholder.md).

---

## Objetivos

Ao final do laboratório, você será capaz de:

1. Descrever, a partir da própria experiência, o que muda quando a equipe trabalha com backlog, quadro e ciclos curtos
2. Configurar um quadro Kanban (GitHub Projects ou Issue boards do GitLab) com colunas de fluxo e um campo de estimativa
3. Escrever um item de backlog como cartão, com título claro e descrição curta
4. Estimar itens com planning poker e explicar por que a equipe discute as estimativas diferentes

---

## Pré-requisitos

- **FUN-02 (Ecossistema do desenvolvimento de software):** equipe formada e projeto alocado.
- **Conta no GitHub ou no GitLab do CIn**, conforme a edição, para cada pessoa da equipe e o repositório da equipe criado. O repositório é o mesmo que recebe os registros do projeto; o fluxo com branches e pull requests vem em [PRA-04 (Laboratório de Git em equipe: branches, pull requests e conflitos)](../pra/PRA-04-laboratorio-git-equipe.md).
- **No computador:** navegador e acesso à plataforma da equipe (GitHub ou GitLab).

[PRO-01 (Modelos de processo de software (Do caos ao processo))](../pro/PRO-01-modelos-de-processo.md) e [PRO-02 (Metodologias ágeis: Scrum, Kanban e escolha do processo)](../pro/PRO-02-scrum-kanban-escolha-processo.md) dão nome ao que este laboratório pratica: modelos de processo, Kanban e Scrum. O laboratório funciona antes ou depois dessas aulas.

---

## Preparação (antes do laboratório)

- [ ] Confirme que consegue entrar na plataforma da equipe (GitHub ou GitLab) e abrir o repositório.
- [ ] Confirme que todas as pessoas da equipe têm acesso de escrita ao repositório.
- [ ] Combine quem leva o computador que vai projetar o quadro para a equipe.

---

## Bloco 1 (50 min) — Construindo sem plano

O professor faz o papel de **cliente** nas duas rodadas. Ele entrega os requisitos, responde perguntas e avalia o resultado. A construção pode ser **física** (papel e fita) ou **digital** (quadro colaborativo); o professor indica qual.

| Versão | Material | O que a equipe constrói |
|---|---|---|
| Física | Folhas A4, fita adesiva, tesoura, post-its | Uma torre de papel |
| Digital | Um quadro colaborativo gratuito (Excalidraw, Google Slides ou equivalente), um arquivo por equipe | O cartaz de divulgação de um mutirão de plantio da ONG Raízes Urbanas |

### Abertura (5 min)

O professor apresenta o cliente e o material. Cada equipe escolhe uma pessoa para cronometrar.

### Rodada 1 — Sem plano (13 min)

1. O cliente lê os requisitos uma vez, em voz alta. Não há folha com os requisitos.
2. A equipe constrói por **10 minutos**. Pode começar na hora.
3. O cliente avalia cada resultado (3 min) e diz o que atende e o que não atende.

### Rodada 2 — Com backlog, quadro e ciclos (20 min)

1. **Planejar (7 min).** A equipe escreve cada requisito num post-it (ou numa caixa de texto, na versão digital): é o **backlog**. Desenha um quadro com três colunas, **A fazer**, **Fazendo** e **Feito**, e ordena o backlog: o que o cliente mais quer fica no topo. Perguntas ao cliente são permitidas.
2. **Ciclo 1 (5 min).** Puxem os itens do topo para "Fazendo". Construam. O que ficar pronto vai para "Feito".
3. **Revisão rápida (1 min).** Mostrem ao cliente o que está pronto. Anotem o que ele disser.
4. **Ciclo 2 (5 min).** Ajustem o backlog com o que o cliente disse e construam de novo.
5. **Avaliação final (2 min).** O cliente avalia como na primeira rodada.

Atenção: o cliente pode mudar um requisito no meio da rodada. É de propósito.

### Conversa da equipe (12 min)

Respondam em equipe, por escrito, num arquivo ou numa folha:

1. O que deu errado na rodada 1 que não deu na rodada 2?
2. Quando o cliente mudou um requisito, o que o quadro e o backlog facilitaram?
3. Que parte do que vocês fizeram na rodada 2 vocês querem repetir no projeto?

O professor abre a conversa para a turma nos últimos minutos.

---

## Bloco 2 (50 min) — Quadro Kanban da equipe e planning poker

### Fase 1 — O quadro Kanban da equipe (20 min)

O quadro de papel da rodada 2 vira o quadro do projeto. Uma pessoa opera o computador; as outras acompanham e conferem. Os passos abaixo são do GitHub Projects.

> **No GitLab:** no lugar dos passos 1 a 4, monte o quadro em **Plan → Issue boards** como na seção 2 de [Plataforma Git: GitHub ou GitLab](../../projeto/plataforma-git.md): colunas por rótulo, **Closed** como **Feito** e estimativa pelos rótulos `pontos-N`. O passo 5 vale igual, com *issues* no lugar de itens e o rótulo `treino`.

1. No repositório da equipe, abra a aba **Projects** e crie um projeto novo no modelo **Board**.
2. Dê ao projeto o nome da equipe.
3. As colunas do modelo **Board** vêm das opções do campo **Status**, que começa com **Todo**, **In Progress** e **Done**. Edite as opções desse campo (renomeie as três e acrescente as que faltam) para deixar as colunas assim, da esquerda para a direita:

   | Coluna | Significa |
   |---|---|
   | Backlog | Itens conhecidos, ainda não escolhidos para o ciclo |
   | A fazer | Escolhidos para o ciclo atual |
   | Fazendo | Alguém está trabalhando neles agora |
   | Em revisão | Prontos, esperando outra pessoa conferir |
   | Feito | Conferidos e aceitos |

4. Crie um campo numérico chamado **Estimativa**.
5. Crie seis itens na coluna **Backlog**, um para cada história de treino abaixo. Marque todos com o rótulo ou o prefixo **[treino]**.

**Histórias de treino (ONG Raízes Urbanas).** A ONG organiza voluntários, recebe doações e promove eventos, como mutirões de plantio. A coordenadora precisa de um sistema para isso.

1. Como coordenadora, quero cadastrar um voluntário com nome, telefone e bairro, para saber com quem posso contar.
2. Como voluntária, quero ver a lista dos próximos eventos, para escolher de qual participar.
3. Como voluntária, quero me inscrever num evento, para garantir minha vaga.
4. Como coordenadora, quero registrar uma doação com valor e data, para não depender de planilhas soltas.
5. Como coordenadora, quero gerar o relatório mensal de doações, para prestar contas aos apoiadores.
6. Como voluntária, quero redefinir minha senha, para voltar a acessar minha conta quando esquecê-la.

Resultado esperado: cinco colunas, o campo **Estimativa** e seis cartões **[treino]** em **Backlog**.

### Fase 2 — Planning poker simplificado (25 min)

Planning poker é uma forma de estimar o **tamanho relativo** dos itens: quanto esforço um item exige comparado com os outros. A estimativa não é em horas.

**Cartas:** 1, 2, 3, 5, 8 e **?** ("não sei estimar"). Façam as cartas em papel ou usem a regra do chat: todos digitam o número na conversa da equipe e enviam ao mesmo tempo.

Para cada história:

1. Uma pessoa lê a história em voz alta. A equipe tira dúvidas rápidas (1 min).
2. Cada pessoa escolhe uma carta **sem mostrar**.
3. Todos mostram ao mesmo tempo.
4. Se as cartas forem iguais ou vizinhas (ex.: 3 e 5), registrem o valor mais votado.
5. Se forem distantes (ex.: 2 e 8), quem deu o menor e quem deu o maior explicam em 1 minuto cada. Votem de novo, uma vez.
6. Registrem o valor no campo **Estimativa** do cartão (no GitLab, o rótulo `pontos-N`).

Comecem por uma história que pareça pequena e deem a ela o valor 2. Ela é a **referência**: as outras se comparam com ela.

> **Sua vez 1.** Uma história recebeu **?** de alguém. Que pergunta a equipe faria à coordenadora para conseguir estimar? Anotem a pergunta na descrição do cartão.

> **Sua vez 2** *(opcional se o tempo apertar)*. A história 5 (relatório mensal) costuma gerar estimativas distantes. Quebrem a história em duas menores e estimem cada parte. A soma deu igual à estimativa original?

### Fechamento (5 min)

Arquivem os cartões **[treino]** ou movam-nos para uma visão separada: o quadro precisa estar limpo para o backlog real. O quadro está pronto para PRJ-05 (Construção do backlog com o stakeholder).

---

## Entregável

No quadro da equipe (GitHub Projects ou, no GitLab, Issue boards):

- quadro com as colunas Backlog, A fazer, Fazendo, Em revisão e Feito
- campo numérico **Estimativa** (no GitLab, os rótulos `pontos-N`)
- as seis histórias de treino estimadas (arquivadas ou numa visão separada)
- as respostas da conversa do Bloco 1, na descrição do projeto ou num arquivo do repositório

---

## Critérios de conclusão

- [ ] Participei das duas rodadas e sei dizer o que mudou entre elas
- [ ] O quadro da equipe tem as cinco colunas e o campo **Estimativa**
- [ ] Todas as pessoas da equipe conseguem abrir e mover cartões no quadro
- [ ] As seis histórias de treino têm estimativa
- [ ] Sei explicar por que a equipe discute quando as cartas ficam distantes

---

## Problemas comuns

A tabela fala do GitHub Projects. No GitLab, quem não consegue criar ou mover cartões precisa do papel **Developer** no projeto (ver [plataforma-git.md](../../projeto/plataforma-git.md)).

| Sintoma | Causa provável | Solução |
|---|---|---|
| Uma pessoa não consegue mover cartões | Ela não tem acesso de escrita ao projeto | Nas configurações do projeto, dê acesso à equipe ou a cada pessoa |
| O projeto não aparece na aba Projects do repositório | O projeto foi criado no perfil pessoal, sem ligação com o repositório | Ligue o projeto ao repositório pela aba Projects |
| As colunas continuam em inglês (Todo, In Progress, Done) | As colunas foram renomeadas só na visão, ou não foram editadas | Edite as opções do campo **Status** nas configurações do projeto; as colunas acompanham |
| O campo Estimativa aceita texto | O campo foi criado como texto | Apague e crie de novo como número |
| A equipe discute uma história por 10 minutos | A discussão virou desenho da solução | Votem de novo uma vez e registrem o valor; a dúvida vai para a descrição do cartão |
| Todos sempre votam igual à primeira pessoa | As cartas foram mostradas uma a uma | Todos mostram ao mesmo tempo |

---

## Referências

- Garcia, V. C. *Engenharia de Software em Dimensões*. ASSERT Lab, 2025. Cap. 4, seções 4.3–4.4.
- Valente, M. T. *Engenharia de Software Moderna*. Cap. 2 — Processos. [engsoftmoderna.info](https://engsoftmoderna.info)
- [GitHub Docs — About Projects](https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/about-projects)
- [GitLab Docs — Issue boards](https://docs.gitlab.com/user/project/issue_board/)
- [Kanban Guide](https://kanbanguides.org)

---

## Espaço para anotações

&nbsp;

---

*CIN0136 — Desenvolvimento de Software · CIn-UFPE*
