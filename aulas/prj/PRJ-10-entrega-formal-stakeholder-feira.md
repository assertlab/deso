---
id: PRJ-10
titulo: "Entrega formal ao stakeholder (feira)"
tipo: qui
publico: aluno
status: ativo
blocos: 4
pre_requisitos: [PRJ-02]
stakeholder: sim
entregaveis:
  - "Versão entregue marcada com a tag v1.0 na main, sem dados pessoais no repositório nem no deploy"
  - "Seção \"Como usar\" no README, testada por quem não escreveu o código"
  - "docs/entrega.md com os links, os acessos, quem mantém o deploy e a confirmação do stakeholder"
  - "Formulário de feedback preenchido pelo stakeholder e entregue ao professor"
  - "Seções \"Feira\" e \"Para a apresentação acadêmica\" em docs/entrega.md"
fontes:
  - "Formulário de feedback do stakeholder (projeto/formulario-feedback-stakeholder.md)"
  - "Critérios de avaliação (docs/avaliacao.md), seção 2.2: entrega final e apresentação acadêmica"
  - "PRA-03 — Documentação, README e preparação para entrega"
---

# PRJ-10 — Ritual do projeto

## Entrega formal ao stakeholder (feira)

**CIN0136: Desenvolvimento de Software | CIn-UFPE**

---

## Para que serve

Na entrega formal, o produto sai das mãos da equipe e passa às de quem vai usá-lo. Todos os stakeholders vêm ao mesmo tempo, e cada equipe monta uma estação, como numa feira: um computador com o produto no ar, a equipe e o seu stakeholder. A equipe mostra o caminho principal, o stakeholder usa o produto sozinho, preenche o formulário de feedback e recebe a versão entregue. Depois, stakeholders e equipes visitam as outras estações.

É diferente da Sprint Review ([PRJ-02 (Sprint Review com o stakeholder)](PRJ-02-sprint-review-stakeholder.md)). Na review, o stakeholder decidia a ordem do que vinha depois. Aqui não há próximo sprint: ele avalia o que recebeu, e a avaliação dele integra a nota da entrega ([critérios de avaliação](../../docs/avaliacao.md), seção 2.2).

A sessão ocupa quatro blocos de 50 minutos:

| Bloco | Quem | O quê |
|---|---|---|
| 1 | Equipe e o seu stakeholder | Preparação da estação, abertura coletiva, demonstração, formulário |
| 2 | Todos | Entrega formal; visitação às outras estações |
| 3 | Turma e stakeholders que ficarem | Plenária: a frase do stakeholder que a equipe não esperava ouvir |
| 4 | Turma | Fala de encerramento; registro da equipe |

---

## Antes da sessão

A lista do que falta vem da última retrospectiva ([PRJ-03 (Retrospectiva e planejamento do sprint)](PRJ-03-retrospectiva-planejamento-sprint.md)). Tudo o que está abaixo fica pronto antes da sessão. Na estação, não se faz merge.

- [ ] **Os cartões da lista "Até a entrega" estão em Feito**, ou o stakeholder já sabe que ficaram de fora.
- [ ] **README com a seção "Como usar".** É o guia de uso do produto: o endereço do deploy e os passos para as tarefas principais, na linguagem do stakeholder, sem comandos. Quem não escreveu o código segue a seção do começo ao fim e corrige o que travou. O restante do README segue o checklist de [PRA-03 (Documentação, README e preparação para entrega)](../pra/PRA-03-documentacao-entrega.md).
- [ ] **Deploy no ar**, aberto num computador e num celular que não são de quem fez o deploy.
- [ ] **Sem dados pessoais no repositório** (comandos abaixo). Mesma regra do code review cruzado ([PRJ-09 (Code review cruzado entre equipes)](PRJ-09-code-review-cruzado-equipes.md)): nada de telefone, e-mail pessoal ou endereço do stakeholder ou de integrantes.
- [ ] **Sem dados pessoais no deploy público.** Abram cada tela e cada lista do deploy. Só dados de exemplo: nenhum nome, telefone ou e-mail reais em cadastros de teste. Apaguem o que encontrarem.
- [ ] **Tag `v1.0` na `main`** (comandos abaixo), depois das duas conferências.
- [ ] **`docs/entrega.md`** preenchido até "Confirmação do stakeholder" (modelo abaixo), num pull request com merge antes da tag.
- [ ] **Estação:** computador carregado, carregador, o deploy aberto na tela inicial, o README aberto na seção "Como usar". Plano B se a rede da sala cair: a `main` rodando localmente, como o README ensina.

### Conferir dados pessoais no repositório

Rodem na raiz do repositório, na `main` atualizada. O primeiro comando procura e-mails; o segundo, números de telefone. O `package-lock.json` fica de fora porque gera falsos positivos.

```bash
git grep -nIE '[[:alnum:]._%+-]+@[[:alnum:].-]+\.[[:alpha:]]{2,}' -- . ':!*package-lock.json'
git grep -nIE '\(?[0-9]{2}\)? ?9?[0-9]{4}-?[0-9]{4}' -- . ':!*package-lock.json'
```

Resultado num repositório de exemplo da ONG Raízes Urbanas:

```text
backend/src/seed.js:2:  { nome: 'Voluntária Teste', email: 'voluntaria@exemplo.org' },
docs/contatos/contato-01.md:4:- **Canal:** telefone (81) 90000-0000
```

Leiam cada linha. O e-mail do `seed.js` usa o domínio `exemplo.org`, reservado para exemplos: pode ficar. O telefone em `contato-01.md` sai, num pull request. Sem nenhuma linha na saída, não há nada a conferir.

O que foi commitado continua no histórico do Git, mesmo depois de retirado. Para saber se algum commit já teve o dado, rodem:

```bash
git log --oneline -G '\(?[0-9]{2}\)? ?9?[0-9]{4}-?[0-9]{4}'
```

```text
f7b732d docs: retira telefone do contato 01
e75f107 docs: primeiro contato
```

Os dois commits mexeram numa linha com telefone: o que o incluiu e o que o retirou. Se a saída mostrar algum commit com dado pessoal real, falem com o professor antes de dar acesso ao stakeholder. Façam o mesmo com o comando de e-mail no lugar do de telefone.

### Marcar a versão entregue

Quem marca a versão atualiza a `main` e cria uma tag anotada:

```bash
git switch main
git pull
git tag -a v1.0 -m "Entrega formal ao stakeholder"
git push origin v1.0
git tag --list
```

Resultado esperado:

```text
Already on 'main'
Your branch is up to date with 'origin/main'.
Already up to date.
To <endereço do repositório da equipe>
 * [new tag]         v1.0 -> v1.0
v1.0
```

A tag aparece na página do repositório, em **Code** → **Tags** (o mesmo caminho no GitHub e no GitLab). O deploy precisa estar rodando essa versão.

---

## Papéis na sessão

Os papéis seguem `docs/acordos.md`.

| Papel | O que faz durante a sessão |
|---|---|
| **Facilitador** | Cuida do tempo da estação; conduz a entrega formal |
| **Quem demonstra** | Mostra o caminho principal; depois passa o computador ao stakeholder e só observa |
| **Escriba** | Anota o que o stakeholder diz e onde ele trava ao usar sozinho; preenche a seção "Feira" |
| **Contato com o stakeholder** | Recebe o stakeholder; entrega o formulário; confirma o acesso ao repositório |

Na visitação, a estação nunca fica vazia: metade da equipe fica, e a outra metade visita. Trocam na metade do tempo.

---

## Roteiro da sessão

### Bloco 1 (50 min) — Demonstração e formulário

| Momento | Tempo | O que acontece |
|---|---|---|
| Preparação da estação | 10 min | Só a equipe. Deploy aberto na tela inicial, README na seção "Como usar", `docs/entrega.md` aberto |
| Abertura coletiva | 10 min | O professor recebe os stakeholders e a turma. Cada contato com o stakeholder leva o seu à estação |
| Demonstração | 15 min | Abaixo |
| Formulário | 15 min | O stakeholder preenche sozinho, em silêncio |

**Demonstração (15 min).**

1. **A equipe mostra (5 min).** Quem demonstra percorre o caminho principal do MVP no deploy, com dados de exemplo do domínio.
2. **O stakeholder usa (10 min).** Quem demonstra passa o computador ao stakeholder e pede: *"Agora faça você, como faria no dia a dia. O README tem os passos."* A equipe não toca no computador. Se o stakeholder travar, perguntem *"O que você esperava que acontecesse?"* antes de ajudar. O escriba anota cada ponto em que ele travou: é o que a seção "Como usar" ainda não explica.

**Formulário (15 min).** O contato com o stakeholder entrega o [formulário de feedback](../../projeto/formulario-feedback-stakeholder.md) impresso, que o professor distribui. A equipe se afasta da estação e não lê as respostas. O stakeholder devolve o formulário ao professor. A equipe não vê as respostas na sessão: recebe uma cópia depois que o professor lançar a avaliação, antes da apresentação acadêmica.

### Bloco 2 (50 min) — Entrega e visitação

| Momento | Tempo | O que acontece |
|---|---|---|
| Entrega formal | 5 min | Abaixo |
| Visitação | 45 min | Metade da equipe na estação, metade visitando; troca na metade do tempo |

**Entrega formal (5 min).** O facilitador lê com o stakeholder a parte "Versão entregue" de `docs/entrega.md`: o endereço do deploy, o repositório, a seção "Como usar", quem mantém o deploy e até quando, os acessos. O repositório não é transferido: o stakeholder recebe acesso de leitura ou o link. Senhas e contas de administrador vão por um canal combinado com ele, nunca pelo repositório. O escriba registra a confirmação: nome e papel de quem recebeu.

**Visitação (45 min).** Os stakeholders circulam pelas outras estações, se quiserem. Quem fica na estação demonstra o produto a quem chegar, em até 5 minutos, e anota comentários na seção "Feira". Quem visita escolhe pelo menos duas estações e faz a pergunta: *"Qual foi a decisão mais difícil do projeto?"*

### Bloco 3 (50 min) — Plenária

| Momento | Tempo | O que acontece |
|---|---|---|
| Plenária | 45 min | Cada equipe fala por 2 minutos; depois, conversa aberta conduzida pelo professor |
| Intervalo | 5 min | |

Cada equipe diz, em 2 minutos:

1. a frase do stakeholder, na feira ou ao longo do projeto, que a equipe não esperava ouvir;
2. o que essa frase muda no jeito de a equipe ver o produto.

Escolham a frase e quem fala durante a visitação. Os stakeholders que ficarem podem comentar.

### Bloco 4 (50 min) — Encerramento e registro

| Momento | Tempo | O que acontece |
|---|---|---|
| Fala de encerramento | 30 min | O professor fecha o projeto do semestre |
| Registro | 20 min | Só a equipe: seções "Feira" e "Para a apresentação acadêmica" de `docs/entrega.md` |

No registro, a equipe junta os insumos da apresentação acadêmica ([PRJ-11 (Apresentações acadêmicas)](PRJ-11-apresentacoes-academicas.md)): uma ou duas linhas para cada parte da apresentação, enquanto a feira está fresca.

---

## O que registrar

| Onde | O quê |
|---|---|
| `docs/entrega.md` | Versão entregue e acessos (antes); confirmação, feira e insumos da apresentação (durante e depois) |
| README | Seção "Como usar", com o que o stakeholder não entendeu sozinho, corrigido depois da sessão |
| Tag `v1.0` | A versão entregue; correções posteriores em `v1.1`, `v1.2`… |

Modelo de `docs/entrega.md`:

```markdown
# Entrega ao stakeholder

## Versão entregue

- **Tag:** v1.0
- **Deploy:** (endereço)
- **Repositório:** (link); acesso do stakeholder: (leitura ou link)
- **Como usar:** (link para a seção do README)
- **Quem mantém o deploy e até quando:**
- **Dados pessoais:** repositório e deploy conferidos por (nome);
  só dados de exemplo
- **Outros acessos:** (contas de administrador; senhas por canal combinado,
  fora do repositório)

## Confirmação do stakeholder

- **Recebido por:** (nome e papel)
- **Data:**

## Feira

- **A frase que não esperávamos ouvir:**
- **Onde o stakeholder travou ao usar sozinho:**
- **Comentários de visitantes:**

## Para a apresentação acadêmica

- **O problema:**
- **As decisões:**
- **A construção:**
- **Os aprendizados:**

## Depois da entrega

| Versão | O que mudou | Pedido em | Stakeholder avisado em |
|---|---|---|---|
```

Exemplo da seção "Feira", com a ONG Raízes Urbanas:

```markdown
## Feira

- **A frase que não esperávamos ouvir:** "Vou imprimir a lista de inscritos
  e levar no mutirão. Lá não tem internet."
- **Onde o stakeholder travou ao usar sozinho:** não achou como cancelar
  um mutirão; o README não fala disso.
- **Comentários de visitantes:** a stakeholder de outra equipe perguntou se
  dá para avisar os inscritos quando o mutirão muda de lugar.
```

---

## Checklist de saída

- [ ] A tag `v1.0` está no repositório da equipe, e o deploy roda essa versão
- [ ] Repositório e deploy sem dados pessoais; conferência registrada em `docs/entrega.md`
- [ ] O stakeholder usou o produto sozinho, e os pontos em que travou estão registrados
- [ ] O formulário foi entregue ao professor pelo stakeholder
- [ ] A confirmação do stakeholder está em `docs/entrega.md`
- [ ] O stakeholder tem acesso de leitura ao repositório ou o link
- [ ] As seções "Feira" e "Para a apresentação acadêmica" estão preenchidas

---

## Depois da sessão

- **Correções depois da entrega.** Entram só correções e pedidos feitos na feira. Cada mudança vai num pull request, é avisada ao stakeholder pelo canal de contato e sai numa tag nova (`v1.1`, `v1.2`), com os mesmos comandos da `v1.0`. Registrem cada uma na tabela "Depois da entrega". Funcionalidade nova não entra.
- **"Como usar".** O que o stakeholder não entendeu sozinho vira correção na seção, na `v1.1`.
- **Formulário.** A cópia que a equipe recebe é insumo da parte "Os aprendizados" da apresentação acadêmica.

---

## Problemas comuns

| Sintoma | Causa | Solução |
|---|---|---|
| O deploy não abre na sala | Rede da sala ou serviço de hospedagem fora do ar | Rodem a `main` localmente, como o README ensina, e digam ao stakeholder que o deploy volta depois. Anotem em "Feira" |
| O deploy mostra uma versão antiga | O serviço de hospedagem não publicou o último merge | Confiram no painel do serviço qual commit está no ar; se não for o da `v1.0`, publiquem de novo antes da sessão |
| `git push origin v1.0` responde `! [rejected] v1.0 -> v1.0 (already exists)` | Outra pessoa da equipe já publicou a tag | Apaguem só a tag local (`git tag -d v1.0`), tragam a publicada (`git fetch --tags`) e confiram o commit com `git show v1.0 --no-patch`. Se não for o commit certo, falem com a equipe antes de mexer na tag publicada |
| Um nome real aparece numa lista do deploy | Cadastro de teste feito com dados de alguém da equipe ou do stakeholder | Apaguem o registro no deploy e confiram o arquivo de dados de exemplo (`seed`) no repositório |

---

*CIN0136 — Desenvolvimento de Software · CIn-UFPE*
