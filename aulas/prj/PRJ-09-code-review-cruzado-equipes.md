---
id: PRJ-09
titulo: "Code review cruzado entre equipes"
tipo: qui
publico: aluno
status: ativo
blocos: 2
pre_requisitos: [PRA-02, PRA-03]
stakeholder: nao
entregaveis:
  - "Revisão enviada no pull request da equipe parceira, com comentários etiquetados e o resultado do teste do README"
  - "Cada comentário recebido respondido no pull request, com o destino: corrigir neste PR, cartão no Backlog ou resposta"
  - "Seção Code review cruzado em docs/sprints/sprint-N.md"
fontes:
  - "Garcia, Engenharia de Software em Dimensões — Cap. 3 (seção 3.5.1): Pull Requests e Code Reviews"
  - "Garcia, Engenharia de Software em Dimensões — Cap. 19 (seção 19.4): Documentação e gerenciamento de conhecimento"
  - "Checklist avançado de PRA-02 (aulas/pra/PRA-02-code-review.md), seção 3"
  - "Rubrica de code review (projeto/rubrica-code-review.md): guia de tom e escala de severidade"
  - "Documentação do GitHub (docs.github.com): revisar mudanças em pull requests; níveis de permissão de repositório"
  - "Documentação do GitLab (docs.gitlab.com): papéis e permissões"
---

# PRJ-09 — Ritual do projeto

## Code review cruzado entre equipes

**CIN0136: Desenvolvimento de Software | CIn-UFPE**

---

## Para que serve

Até aqui, quem revisou o código da equipe foi alguém da própria equipe, que conhece o projeto e as conversas por trás dele. Neste ritual, outra equipe revisa um pull request de vocês e tenta rodar o projeto só com o README. Ela não tem o contexto de vocês: é o que vai acontecer com quem assumir o código depois da entrega. Ao mesmo tempo, vocês revisam o código dela.

As equipes trabalham em pares recíprocos: a equipe A revisa a B, e a B revisa a A. Se o número de equipes for ímpar, três equipes formam uma roda (A revisa B, B revisa C, C revisa A).

São dois blocos de 50 minutos. No Bloco 1, vocês revisam. No Bloco 2, leem o que receberam, conversam com a equipe parceira e decidem o destino de cada comentário. A sessão de desenvolvimento seguinte ([PRJ-04 (Sessão de desenvolvimento do sprint)](PRJ-04-sessao-desenvolvimento-sprint.md)) começa pelas correções.

O instrumento é o checklist avançado de [PRA-02 (Code review como prática profissional)](../pra/PRA-02-code-review.md), seção 3, com as etiquetas de severidade e o guia de tom da [rubrica de code review](../../projeto/rubrica-code-review.md). O teste do README segue o checklist de documentação de [PRA-03 (Documentação, README e preparação para entrega)](../pra/PRA-03-documentacao-entrega.md), seção 5.

---

## Antes da sessão

O professor divulga os pares de equipes. Com o par conhecido:

- [ ] **Um pull request aberto para a revisão.** Trabalho real do sprint, com até 400 linhas alteradas. Se a funcionalidade é maior, escolham uma parte que se entenda sozinha. Se não há PR aberto, abram um com o trabalho em andamento.
- [ ] **Descrição do PR** com o modelo abaixo. A seção "Onde olhar primeiro" traz os 2 ou 3 pontos que a própria equipe considera frágeis ou difíceis de entender (PRA-02, seção 7).
- [ ] **README** conferido com o checklist de documentação de PRA-03, seção 5. A seção "Como rodar" precisa funcionar num computador que nunca teve o projeto.
- [ ] **Sem dados pessoais no repositório.** Antes de dar acesso, procurem telefone, e-mail pessoal ou endereço do stakeholder ou de integrantes em `docs/contatos/`, no Canvas, em `docs/acordos.md`, no README e no código. Se encontrarem, retirem num PR. Se o dado já foi commitado, ele continua no histórico do Git mesmo depois de retirado: falem com o professor antes de convidar a equipe parceira.
- [ ] **Acesso da equipe parceira.** Adicionem cada integrante dela como colaborador do repositório (ver abaixo).
- [ ] **Links trocados.** O facilitador envia ao facilitador da equipe parceira o link do repositório e o link do PR.

Modelo da descrição do PR:

```markdown
## O que muda

<o cartão do quadro e, em uma ou duas frases, o que o PR faz>

## Como testar

<comandos e o caminho no produto para ver a mudança funcionando>

## Onde olhar primeiro

1. <arquivo e trecho>: <por que a equipe acha frágil>
2.
```

**Como dar acesso.** No repositório da equipe, **Settings** → **Collaborators** (numa organização, **Collaborators and teams**) → **Add people**.

- Se o repositório está numa organização, escolham o papel **Read**. Ele permite ler o código, clonar e comentar no PR, sem push.
- Se o repositório está numa conta pessoal, o GitHub não oferece o papel Read: todo colaborador recebe escrita. Combinem que a equipe parceira só comenta. Depois da sessão, removam o acesso, se quiserem.
- Repositório público dispensa esse passo.

> **No GitLab:** **Manage → Members → Invite members**, com o papel **Reporter**: ele lê, clona e comenta no merge request, sem push. Os demais nomes estão em [Plataforma Git: GitHub ou GitLab](../../projeto/plataforma-git.md).

Confiram antes da sessão: cada integrante da equipe parceira aceitou o convite e abre o PR.

---

## Papéis na sessão

Os papéis seguem `docs/acordos.md`. Na revisão, a equipe se divide em duas duplas, cada uma com uma parte do checklist.

| Papel | O que faz |
|---|---|
| **Facilitador** | Cuida do tempo; na consolidação, lê os comentários da equipe antes do envio; conduz a conversa com a equipe parceira |
| **Dupla do README** | Testa o README num computador que nunca teve o projeto; depois, revisa Funcionalidade e Testes |
| **Dupla do código** | Revisa Legibilidade, Arquitetura e Documentação a partir da aba **Files changed** (no GitLab, **Changes**) |
| **Escriba** | No Bloco 2, anota o destino de cada comentário recebido e escreve a seção do registro |

Com cinco pessoas, a terceira fica na dupla do código. Com três, a dupla do README revisa as cinco dimensões e a terceira pessoa testa o README. O facilitador e o escriba também revisam: o papel soma tarefas, não tira ninguém da revisão.

---

## Roteiro da sessão

### Bloco 1 (50 min): revisar o PR da equipe parceira

| Etapa | Tempo | O que acontece |
|---|---|---|
| Abertura | 5 min | Cada dupla abre o PR da equipe parceira e lê a descrição |
| Teste do README | 15 min | Dupla do README: rodar o projeto do zero. Dupla do código: começar a revisão |
| Revisão do PR | 25 min | As duas duplas revisam, cada uma com a sua parte do checklist |
| Consolidação e envio | 5 min | A equipe confere os comentários e envia a revisão |

**Abertura (5 min).** Leiam "O que muda" e "Onde olhar primeiro". Abram o cartão do quadro da equipe parceira, se o PR apontar para ele: os critérios de aceitação dizem o que o código deveria fazer.

**Teste do README (15 min).** A dupla do README usa um computador que nunca teve o projeto e segue o README ao pé da letra. Não perguntem nada à equipe parceira: o teste é o README sozinho. O exemplo abaixo mostra o teste com o Compasso, num clone limpo:

```bash
git clone <link do repositório> compasso-equipe-a
cd compasso-equipe-a
npm install
npm test
```

Resultado esperado (o fim da saída de cada comando):

```
Cloning into 'compasso-equipe-a'...
done.

found 0 vulnerabilities

 Test Files  2 passed (2)
      Tests  13 passed (13)
```

No projeto de vocês, os comandos são os do README da equipe parceira, na pasta que ele indicar. Anotem cada ponto em que travaram e o que fizeram para seguir: versão do Node que faltou, variável de ambiente sem explicação, comando que não existe. Cada trava vira um comentário. Se em 15 minutos o projeto não subiu, parem aí: isso já é o resultado do teste.

**Revisão do PR (25 min).** Cada dupla percorre a sua parte do checklist de PRA-02, seção 3:

| Dupla | Dimensões | Onde olhar |
|---|---|---|
| Dupla do README | 1. Funcionalidade · 2. Testes | O PR rodando na branch dele; os testes; onde mais o código alterado é chamado |
| Dupla do código | 3. Legibilidade · 4. Arquitetura · 5. Documentação | A aba **Files changed** (no GitLab, **Changes**); `docs/arquitetura.md`, `docs/adr/` e o README, se o PR os afeta |

A dupla do README passa para a branch do PR no clone que acabou de fazer. O nome da branch aparece no topo do PR (ou do MR, no GitLab). Com o Compasso:

```bash
git switch feat/hora-sem-zero
git diff --stat main...feat/hora-sem-zero
npm test
```

Resultado:

```
Switched to a new branch 'feat/hora-sem-zero'
branch 'feat/hora-sem-zero' set up to track 'origin/feat/hora-sem-zero'.
 src/services/horas.js | 2 +-
 tests/horas.test.js   | 8 ++++++++
 2 files changed, 9 insertions(+), 1 deletion(-)

 Test Files  3 passed (3)
      Tests  14 passed (14)
```

O PR mudou a função `paraMinutos`. Em PRA-02, o estudo de caso mostrou um PR aprovado que quebrou produção porque mudou uma função chamada em 7 lugares. Antes de aprovar uma mudança numa função existente, procurem quem a chama:

```bash
git grep -n "paraMinutos"
git grep -n "calcularDuracaoMinutos"
```

Resultado:

```
src/services/horas.js:7:export function paraMinutos(hora) {
src/services/horas.js:16:  const duracao = paraMinutos(fim) - paraMinutos(inicio);
tests/horas.test.js:2:import { paraMinutos } from '../src/services/horas.js';
tests/horas.test.js:4:describe('paraMinutos', () => {
tests/horas.test.js:6:    expect(paraMinutos('9:30')).toBe(570);
src/app.js:4:import { calcularDuracaoMinutos, validarEntrada } from './services/horas.js';
src/app.js:20:    const minutos = calcularDuracaoMinutos(inicio, fim);
src/services/horas.js:15:export function calcularDuracaoMinutos(inicio, fim) {
```

A mudança chega à rota `POST /time-entry` (`src/app.js:20`), e o PR não tem teste dessa rota com o formato novo. É um comentário.

**Como comentar.** Na aba **Files changed**, passem o mouse sobre a linha, cliquem no **+** e escrevam. Escolham **Start a review**, não **Add single comment**: os comentários ficam pendentes até o envio. No GitLab, na aba **Changes**, passem o mouse sobre o número da linha para comentar; escolham **Start a review**, não **Add comment now**, e enviem em **Your review → Submit review**. Cada comentário começa com uma etiqueta da [rubrica de code review](../../projeto/rubrica-code-review.md):

| Etiqueta | Quando usar |
|---|---|
| `[bloqueante]` | Bug, falha de segurança ou critério de aceitação não atendido |
| `[ajuste]` | Deve mudar antes do merge: teste faltando, nome que engana, trecho difícil de seguir |
| `[sugestão]` | Melhoria opcional; não impede o merge |
| `[dúvida]` | Pergunta ao autor; a resposta pode mudar a avaliação |
| `[elogio]` | Algo que vale manter ou copiar |

Um bom comentário diz o que fazer e por quê, aponta a linha e pergunta quando não sabe (PRA-02, seção 4). Exemplos no Compasso:

> `[ajuste]` `paraMinutos` é chamada por `calcularDuracaoMinutos`, que a rota `POST /time-entry` usa (`src/app.js:20`). Que tal um teste da rota com o `inicio` sem o zero à esquerda? Assim fica garantido que o formato novo chega até o registro.

> `[dúvida]` A mensagem de erro da linha 10 ainda diz "Use o formato HH:MM". Com o formato novo, ela continua certa?

> `[elogio]` O nome do teste diz o comportamento ("aceita hora sem o zero à esquerda"). Dá para entender o PR só por ele.

Na dimensão de Funcionalidade, incluam a segurança: credencial ou senha no código, entrada do usuário usada sem validação, erro que devolve detalhes internos na resposta.

Não reescrevam o código da equipe parceira nem façam push na branch dela. O revisor aponta; quem muda é o autor.

**Consolidação e envio (5 min).** A equipe se junta no computador do facilitador, que abre o PR com os comentários pendentes. Leiam juntos:

1. Tirem comentários repetidos entre as duplas.
2. Confiram o tom pela "Guia de tom" da rubrica: critica o código, não a pessoa; diz o porquê.
3. Confiram a etiqueta: `[bloqueante]` só para bug, segurança ou critério de aceitação.

Cada integrante envia os próprios comentários pendentes: **Review changes** (ou **Finish your review**, conforme a versão da tela) → **Comment** → **Submit review**. Não escolham **Approve** nem **Request changes**: a decisão sobre o merge é da equipe autora. Por fim, o facilitador envia um comentário geral no PR com o modelo abaixo.

```markdown
## Code review cruzado: equipe <nome>

**Teste do README:** <rodou do zero sem ajuda / rodou com N travas (ver comentários) / não rodou em 15 min: onde parou>

**O que mais vale manter:** <um ponto>

**Os três comentários mais importantes:**
1. <link do comentário>
2.
3.
```

### Bloco 2 (50 min): receber, conversar e decidir

| Etapa | Tempo | O que acontece |
|---|---|---|
| Leitura dos comentários recebidos | 10 min | Cada equipe lê, em silêncio, a revisão que recebeu |
| Conversa entre as equipes | 20 min | 10 min para cada PR, com as duas equipes juntas |
| Destino de cada comentário | 10 min | Cada equipe decide e responde no PR |
| Registro | 10 min | Seção "Code review cruzado" em `sprint-N.md` |

**Leitura (10 min).** Cada pessoa lê todos os comentários do PR da equipe. Não respondam ainda. Anotem as perguntas para a equipe parceira: comentário que não entenderam, ponto em que discordam.

**Conversa entre as equipes (20 min).** As duas equipes se sentam juntas. Primeiro um PR, depois o outro, 10 minutos cada. Quem conduz é o facilitador da equipe autora.

1. A equipe revisora resume o teste do README e os três comentários mais importantes (2 min).
2. A equipe autora pergunta sobre o que não entendeu. Quando discorda, explica a razão da escolha: o revisor não tinha o contexto, e a razão pode convencê-lo (PRA-02, seção 4).
3. Para cada comentário discutido, as duas equipes saem com uma de duas conclusões: concordamos (e o que fazer) ou discordamos (e por quê).

**Na roda de três equipes**, as três se sentam juntas e a conversa tem três rodadas de 7 minutos, uma por PR. Em cada rodada, quem conduz é o facilitador da equipe autora daquele PR; fala a equipe que o revisou, e a terceira equipe escuta. Para caber no bloco, a leitura cai para 9 minutos.

Ninguém precisa defender o código. O objetivo é que a equipe autora entenda cada comentário o bastante para decidir o que fazer com ele.

**Destino de cada comentário (10 min).** Só a equipe autora. Cada comentário recebido ganha uma resposta no próprio PR, com o destino:

| Etiqueta | Destino |
|---|---|
| `[bloqueante]`, `[ajuste]` | **Corrigir neste PR**, antes do merge. Se a correção é grande ou toca outra parte do código, vira **cartão no Backlog**, com o link do comentário |
| `[sugestão]` | **Cartão no Backlog** ou **não vamos fazer**, com o motivo |
| `[dúvida]` | **Resposta** no próprio comentário. Se a resposta revelar um problema, o destino muda |
| `[elogio]` | Nenhum. Um "obrigado" basta |

O teste do README também tem destino: cada trava é corrigida no README, no próprio PR ou num PR curto só de documentação. O escriba confere que nenhum comentário ficou sem resposta.

**Registro (10 min).** O escriba escreve a seção abaixo e o facilitador abre um PR com ela.

---

## O que registrar

| Onde | O quê |
|---|---|
| PR revisado (da equipe parceira) | Os comentários etiquetados e o comentário geral da equipe |
| PR recebido (da equipe) | Uma resposta em cada comentário, com o destino |
| Quadro da equipe | Os cartões novos em **Backlog**, com o link do comentário de origem |
| `docs/sprints/sprint-N.md` | Seção "Code review cruzado", depois das entradas das sessões de desenvolvimento |

Modelo da seção:

```markdown
## Code review cruzado

- **Equipe parceira:**
- **PR que revisamos:** (link)
- **PR que recebemos:** (link)

### O que recebemos

- **Teste do README:** (rodou do zero / rodou com travas / não rodou)
- **Comentários por etiqueta:** bloqueante N, ajuste N, sugestão N, dúvida N, elogio N
- **Corrigir neste PR:** (comentário: o que muda)
- **Cartões novos:** (título do cartão: link do comentário)
- **Não vamos fazer:** (comentário: motivo)

### O que aprendemos revisando

- (uma ou duas coisas que vimos no código da equipe parceira e que
  queremos levar para o nosso)
```

Exemplo, com o Compasso:

```markdown
## Code review cruzado

- **Equipe parceira:** equipe Ipê
- **PR que revisamos:** <link do PR 14 da equipe Ipê>
- **PR que recebemos:** <link do nosso PR 9>

### O que recebemos

- **Teste do README:** rodou do zero, sem ajuda
- **Comentários por etiqueta:** bloqueante 0, ajuste 2, sugestão 1,
  dúvida 1, elogio 1
- **Corrigir neste PR:** teste da rota POST /time-entry com "9:30";
  mensagem de erro de paraMinutos com o formato novo (resposta à dúvida)
- **Cartões novos:** "Guardar a hora sempre como HH:MM" (a entrada guarda
  "9:30" como veio): link do comentário
- **Não vamos fazer:** trocar a expressão regular por split(":"): a
  expressão já valida o formato e a hora máxima numa linha só

### O que aprendemos revisando

- A equipe Ipê escreve o "Como testar" de cada PR com o caminho na tela;
  vamos fazer o mesmo
```

---

## Checklist de saída

- [ ] A revisão do PR da equipe parceira foi enviada como **Comment**, com etiqueta em cada comentário
- [ ] O comentário geral tem o resultado do teste do README e os três comentários mais importantes
- [ ] Nenhum comentário foi feito como push ou commit na branch da equipe parceira
- [ ] Cada comentário recebido tem resposta no PR, com o destino
- [ ] Cada cartão novo está em **Backlog**, com o link do comentário de origem
- [ ] A seção "Code review cruzado" está num PR para `docs/sprints/sprint-N.md`

---

## Problemas comuns

| Sintoma | Causa | Solução |
|---|---|---|
| A equipe parceira recebe 404 ao abrir o repositório | Convite não aceito, ou enviado para o usuário errado | O convite chega por e-mail (no GitHub, também em github.com/notifications); confiram o nome de usuário em **Settings** → **Collaborators** (no GitLab, **Manage → Members**) |
| O comentário aparece na hora, um por um, e não como revisão | Foi usado **Add single comment** | Para os próximos, usem **Start a review**. Os que já foram ficam valendo |
| `git switch <branch>` responde "invalid reference" | O clone foi feito antes de a branch subir, ou o nome tem erro de digitação | `git fetch` e copiem o nome da branch do topo do PR |
| O projeto não sobe em 15 minutos | O README não basta | Parem: esse é o resultado do teste. Anotem onde travaram e sigam a revisão pela aba **Files changed** (no GitLab, **Changes**) |
| O PR tem mais de 400 linhas | Muitas mudanças juntas | Revisem os arquivos de `src/` e os testes; comentem `[sugestão]` sobre o tamanho (rubrica, dimensão 5) |
| A equipe autora quer discutir cada comentário | Leitura como ataque | Na conversa, discutam só os comentários anotados na leitura. O resto se resolve com a resposta escrita no PR |

---

## Depois da sessão

- A sessão de desenvolvimento seguinte ([PRJ-04](PRJ-04-sessao-desenvolvimento-sprint.md)) começa pelas correções marcadas como "corrigir neste PR". O PR revisado só entra na `main` depois delas, com a revisão de alguém da própria equipe, como sempre.
- Os cartões novos entram no planejamento seguinte ([PRJ-03 (Retrospectiva e planejamento do sprint)](PRJ-03-retrospectiva-planejamento-sprint.md)) como qualquer outro cartão do Backlog.
- Se a conversa mostrou que o README, os ADRs ou o C4 não explicam uma decisão, a correção entra no checklist de documentação de PRA-03, seção 5, antes da entrega.

---

## Referências

- Garcia, *Engenharia de Software em Dimensões*, Cap. 3, seção 3.5.1 (Pull Requests e Code Reviews); Cap. 19, seção 19.4 (Documentação e gerenciamento de conhecimento).
- [PRA-02 (Code review como prática profissional)](../pra/PRA-02-code-review.md): checklist avançado (seção 3) e review como comunicação (seção 4).
- [PRA-03 (Documentação, README e preparação para entrega)](../pra/PRA-03-documentacao-entrega.md): checklist de documentação (seção 5).
- [Rubrica de code review](../../projeto/rubrica-code-review.md): guia de tom e escala de severidade.
- GitHub Docs: "Reviewing proposed changes in a pull request" e "Permission levels for a personal account repository".
- GitLab Docs: [Roles and permissions](https://docs.gitlab.com/user/permissions/).

---

*CIN0136 — Desenvolvimento de Software · CIn-UFPE*
