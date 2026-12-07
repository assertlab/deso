---
id: PRJ-11
titulo: "Apresentações acadêmicas"
tipo: qui
publico: aluno
status: ativo
blocos: 4
pre_requisitos: [PRJ-10]
stakeholder: nao
entregaveis:
  - "Slides em PDF em docs/apresentacao/apresentacao.pdf, com merge na main antes da sessão"
  - "Vídeo curto da demonstração (plano B), com o link em docs/apresentacao/README.md"
  - "Apresentação de 12 minutos e 5 minutos de perguntas, com todos os integrantes falando"
  - "Avaliação por pares de cada colega da equipe, individual, entregue ao professor"
fontes:
  - "Critérios de avaliação (docs/avaliacao.md), seção 2.2: estrutura e rubrica da apresentação acadêmica"
  - "Código de conduta (docs/codigo-conduta.md), seções 2 e 4.4: compromissos com a equipe e avaliação por pares"
---

# PRJ-11 — Ritual do projeto

## Apresentações acadêmicas

**CIN0136: Desenvolvimento de Software | CIn-UFPE**

---

## Para que serve

Na apresentação acadêmica, a equipe conta a história do projeto a quem não a acompanhou: a turma, o professor e os stakeholders que vierem. Não é a demonstração da feira, feita para o stakeholder decidir se o produto serve. Aqui a pergunta é outra: o que a equipe descobriu, decidiu, construiu e aprendeu, e com que fundamento.

São 12 minutos de apresentação e 5 de perguntas por equipe. A estrutura e a rubrica estão nos [critérios de avaliação](../../docs/avaliacao.md), seção 2.2: clareza narrativa, profundidade técnica, demonstração do produto e reflexão sobre o impacto.

Na mesma sessão, cada estudante faz a avaliação por pares dos colegas da própria equipe.

O insumo vem da entrega formal ([PRJ-10 (Entrega formal ao stakeholder (feira))](PRJ-10-entrega-formal-stakeholder-feira.md)): a seção "Para a apresentação acadêmica" de `docs/entrega.md` e a cópia do formulário de feedback do stakeholder.

---

## Antes da sessão

- [ ] **Roteiro da apresentação** nas quatro partes (abaixo), a partir da seção "Para a apresentação acadêmica" de `docs/entrega.md`.
- [ ] **Slides em PDF** em `docs/apresentacao/apresentacao.pdf`, num pull request com merge na `main` até a véspera. O professor baixa todos os PDFs no computador da sala; não haverá troca de notebook entre as equipes.
- [ ] **Demonstração pelo deploy**, com dados de exemplo. Ela roda no navegador do computador da sala. Testem o endereço num computador que não é da equipe.
- [ ] **Vídeo curto da demonstração (plano B)**, de até 2 minutos, gravado a partir do deploy: tela e voz, o mesmo caminho da demonstração ao vivo. Coloquem o vídeo num serviço de compartilhamento e o link em `docs/apresentacao/README.md`. Não commitem o arquivo de vídeo.
- [ ] **Todos falam.** Dividam as partes entre os integrantes e escrevam a divisão em `docs/apresentacao/README.md`.
- [ ] **Ensaio cronometrado**, pelo menos uma vez, com a demonstração ao vivo. Se passar de 12 minutos, cortem slides, não a demonstração.
- [ ] **Dados pessoais.** Nenhum telefone, e-mail ou endereço nos slides e nas capturas de tela. Nome ou foto do stakeholder só com a autorização dele.

Modelo de `docs/apresentacao/README.md`:

```markdown
# Apresentação acadêmica

- **Slides:** apresentacao.pdf
- **Deploy usado na demonstração:** (endereço), versão (tag)
- **Vídeo da demonstração (plano B):** (link)

| Parte | Quem fala | Tempo |
|---|---|---|
| O problema | | |
| As decisões | | |
| A construção (com a demonstração) | | |
| Os aprendizados | | |
```

---

## A estrutura da apresentação

As quatro partes vêm dos critérios de avaliação. Os tempos são sugestão; o total é de 12 minutos.

| Parte | Tempo sugerido | O que responder |
|---|---|---|
| **O problema** | 2 min | Quem é o stakeholder, qual era a dor, por que valia a pena resolver |
| **As decisões** | 3 min | O que foi descoberto antes de construir; as decisões de escopo (o que ficou fora do MVP e por quê) e de design |
| **A construção** | 5 min | A arquitetura (o N2 do C4), uma decisão registrada em ADR, os testes, a evolução ao longo dos sprints; a demonstração ao vivo, de até 3 minutos, dentro desta parte |
| **Os aprendizados** | 2 min | A entrega, o feedback real do stakeholder (a frase da feira, o formulário), o que a equipe faria diferente |

Na parte técnica, mostrem uma decisão com o que foi descartado e o custo que ela trouxe depois. *"Usamos Express porque é bom"* não explica nada. *"Separamos as camadas no ADR-001; quando o stakeholder pediu o relatório, a mudança ficou num serviço só"* explica.

Na demonstração, mostrem o caminho principal do MVP com dados do domínio. Se o deploy ou a rede falhar, quem opera diz *"Vamos ao vídeo"* e abre o link, sem tentar consertar na frente da turma.

---

## Papéis na sessão

| Papel | O que faz |
|---|---|
| **Quem abre** | Apresenta a equipe e o stakeholder em uma frase e começa "O problema" |
| **Quem opera a demonstração** | Abre o deploy no computador da sala; decide passar ao vídeo se algo falhar |
| **Guardião do tempo** | Acompanha o cronômetro do professor e avisa a equipe com um sinal combinado |
| **Todos** | Falam na sua parte e respondem às perguntas da parte que apresentaram |

---

## Roteiro da sessão

O roteiro comporta até 8 equipes.

Cada equipe tem 20 minutos: 12 de apresentação, 5 de perguntas e 3 de troca. A ordem é sorteada na abertura, e todas as equipes chegam prontas para apresentar primeiro.

| Bloco | Tempo | O que acontece |
|---|---|---|
| **1** | 10 min | Abertura e sorteio da ordem |
| | 40 min | Equipes 1 e 2 |
| **2** | 40 min | Equipes 3 e 4 |
| | 10 min | Avaliação por pares (abaixo) |
| **3** | 40 min | Equipes 5 e 6 |
| | 10 min | Intervalo |
| **4** | 40 min | Equipes 7 e 8 |
| | 10 min | Encerramento, com o professor |

**Perguntas (5 min).** Perguntam o professor, a turma e os stakeholders presentes. Responde quem apresentou a parte da pergunta. Se a equipe não sabe, diz que não sabe e o que faria para descobrir.

**Enquanto as outras equipes apresentam.** Anotem uma pergunta para cada equipe. A primeira pergunta da turma vem de quem apresentou antes.

---

## Avaliação por pares

A avaliação por pares é feita dentro da equipe: cada estudante avalia cada colega, individualmente. Ela segue o [código de conduta](../../docs/codigo-conduta.md), seção 4.4: *"nem por amizade nem por ressentimento"*. Os critérios são os compromissos com a equipe da seção 2 do mesmo código.

**Como funciona.** O professor distribui o instrumento (papel ou formulário digital) no meio da sessão. Cada estudante preenche em silêncio, sem mostrar a ninguém, e entrega ao professor. As respostas vão só para o professor; a equipe não vê as notas individuais. A avaliação é do semestre inteiro, não da apresentação do dia.

Para cada colega, marque de 1 (raramente) a 5 (sempre):

| Critério (código de conduta) | Pergunta |
|---|---|
| 2.1 Presença e responsabilidade | Esteve presente, cumpriu os prazos combinados e avisou com antecedência quando não pôde? |
| 2.2 Contribuição equitativa | Contribuiu de forma equilibrada ao longo do semestre (commits, PRs, reviews, retrospectivas, encontros com o stakeholder)? |
| 2.3 Comunicação respeitosa | Criticou o código e as ideias, não as pessoas? |
| 2.4 Transparência sobre dificuldades | Pediu ajuda quando travou e comunicou os erros que afetavam a equipe? |

Para cada nota 1, 2 ou 5, escreva um exemplo concreto: *"Faltou à PRJ-08 sem avisar e o cartão dele ficou parado"*, não *"não se esforçou"*. Feche com uma frase: *"O que este colega fez que mais ajudou a equipe?"*

Antes da sessão, olhem o histórico do repositório e os registros de `docs/sprints/`: são a evidência que o código de conduta pede.

---

## O que registrar

| Onde | O quê |
|---|---|
| `docs/apresentacao/apresentacao.pdf` | Os slides apresentados |
| `docs/apresentacao/README.md` | Deploy e versão usados, link do vídeo, divisão das falas |
| Instrumento do professor | A avaliação por pares, individual |

---

## Checklist de saída

- [ ] Os slides estavam na `main` antes da sessão
- [ ] A apresentação coube em 12 minutos, com a demonstração ao vivo ou o vídeo
- [ ] Todos os integrantes falaram
- [ ] Cada pergunta foi respondida por quem apresentou a parte
- [ ] A avaliação por pares de cada colega foi entregue ao professor

---

## Depois da sessão

- Se o deploy ou a demonstração revelaram um erro, a correção segue a regra da entrega formal: pull request, aviso ao stakeholder e nova tag.
- O repositório fica como está: `docs/entrega.md` e `docs/apresentacao/` contam a história do projeto a quem chegar depois.

---

## Problemas comuns

| Sintoma | Causa | Solução |
|---|---|---|
| O PDF não abre no computador da sala | Arquivo não estava na `main` ou foi exportado com fonte não embutida | Merge até a véspera; exportem em PDF e abram o arquivo num computador que não é da equipe |
| O deploy abre, mas sem dados | O serviço de hospedagem reiniciou o banco | Passem ao vídeo; depois, revejam se os dados de exemplo são recarregados no deploy |
| A apresentação passa de 12 minutos no ensaio | Slides demais na parte "A construção" | Mostrem uma decisão a fundo, não todas por cima |
| Ninguém da turma pergunta | Turma esperando a própria vez | A primeira pergunta vem de quem apresentou antes |

---

*CIN0136 — Desenvolvimento de Software · CIn-UFPE*
