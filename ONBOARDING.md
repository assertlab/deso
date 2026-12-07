# Onboarding: CIN0136 Desenvolvimento de Software

Esta página diz onde está cada coisa neste repositório e por onde começar. Escolha o seu caminho:

- **[Sou estudante da disciplina](#sou-estudante-da-disciplina):** o que preparar antes da primeira aula, como a semana funciona, onde achar cada material e como o projeto anda.
- **[Estou conhecendo a disciplina](#estou-conhecendo-a-disciplina):** professor de outra instituição, parceiro ou curioso. A proposta, a organização do material e como reaproveitá-lo.

A página não muda de um semestre para outro. Tudo que tem data (calendário, ordem das aulas, provas, entregas) fica em [`semestres/`](semestres/), na pasta do semestre corrente.

---

## Sou estudante da disciplina

### 1. Antes da primeira aula

Prepare contas e ferramentas. Os laboratórios pedem que cada pessoa monte o ambiente no próprio computador.

| Requisito | Para quê | Fonte |
|---|---|---|
| Conta no GitHub ou no GitLab do CIn, conforme a edição (a página do semestre diz qual) | Repositório da equipe, pull requests, quadro Kanban, EI1 | [`docs/plano-ensino.md`](docs/plano-ensino.md) (§7.3), [PRA-04](aulas/pra/PRA-04-laboratorio-git-equipe.md), [`projeto/plataforma-git.md`](projeto/plataforma-git.md) |
| Git | Versionar o código da equipe | [FUN-03](aulas/fun/FUN-03-nivelamento-javascript-node-express.md), [PRA-04](aulas/pra/PRA-04-laboratorio-git-equipe.md) |
| Node.js 22.13 ou mais recente (versão LTS), com npm | Rodar o backend, os testes e o ESLint | [FUN-03](aulas/fun/FUN-03-nivelamento-javascript-node-express.md) |
| VS Code | Editor usado nos roteiros dos laboratórios | [FUN-03](aulas/fun/FUN-03-nivelamento-javascript-node-express.md), [`docs/plano-ensino.md`](docs/plano-ensino.md) (§7.3) |

Os links de instalação estão na seção "Preparação" do [FUN-03 (Nivelamento JavaScript e ambiente Node/Express)](aulas/fun/FUN-03-nivelamento-javascript-node-express.md). Confira no terminal:

```bash
node --version   # v22.13.0 ou maior
npm --version    # 10 ou maior
git --version    # qualquer versão
```

Na [PRA-04 (Laboratório de Git em equipe)](aulas/pra/PRA-04-laboratorio-git-equipe.md) você configura o Git com o e-mail da sua conta na plataforma da edição (GitHub ou GitLab).

### 2. Como a semana funciona

Cada semana tem duas aulas teóricas e um encontro de laboratório.

- **Aulas teóricas (tipos `seg` e `ter`, 2h cada), em sala invertida.** Você lê antes; o tempo em sala vai para debate, questões estruturantes e cenários de decisão, não para exposição. O material de cada aula abre com a seção **Leitura Prévia**: chegue com ela feita. A leitura e a qualidade da participação contam na avaliação ([`docs/avaliacao.md`](docs/avaliacao.md), §1.1). O porquê está em [`docs/metodologia.md`](docs/metodologia.md).
- **Laboratório (tipo `qui`), em 4 blocos de 50 min.** Cada encontro combina laboratórios, que ensinam uma técnica por um roteiro passo a passo, e rituais do projeto (sprint review, retrospectiva, sessão de desenvolvimento), que se repetem com o mesmo formato. Antes do encontro, leia a seção **Preparação (antes do laboratório)** ou **Antes da sessão** do material: ela diz o que instalar, o que trazer pronto e o que a equipe precisa ter feito. Venha com o computador funcionando.

**A página da semana corrente** fica em [`semestres/`](semestres/), na pasta `semestres/<semestre corrente>/`:

- `README.md`: cada encontro do semestre, com o ID e o link para o material;
- `semana-NN.md`: objetivos, aulas, leituras e entregáveis de cada semana;
- `plano-semanal.md`: a visão do semestre inteiro, com as provas.

### 3. Onde está cada coisa

| Caminho | O que tem |
|---|---|
| [`aulas/<area>/`](aulas/) | Material de cada aula, por ID: `ID-slug.md` (texto) e, quando houver, `ID-slug.pdf` (slides) |
| `aulas/<area>/ID-<nome>-lab/` | Pastas prontas: o código de partida de alguns laboratórios, como [`TES-03-compasso-lab/`](aulas/tes/TES-03-compasso-lab/). O material do laboratório diz como usar |
| [`projeto/`](projeto/) | Templates que o projeto usa: [roteiro do primeiro contato](projeto/roteiro-primeiro-contato.md), [Canvas de Visão](projeto/canvas-visao-template.md), [acordos da equipe](projeto/acordos-equipe-template.md), [formulário de feedback do stakeholder](projeto/formulario-feedback-stakeholder.md), [rubrica de code review](projeto/rubrica-code-review.md), [ADR](projeto/adr-template.md) |
| [`exemplos/`](exemplos/) | ADRs e Canvas de Visão de referência, para comparar com os da sua equipe |
| [`exercicios/`](exercicios/) | Exercícios individuais (EI1 a EI4) |
| [`exercicios-escolares/`](exercicios-escolares/) | Provas já aplicadas, cada uma com o espelho de correção |
| [`docs/`](docs/) | Plano de ensino, metodologia, avaliação, código de conduta |
| [`semestres/`](semestres/) | Calendário e páginas de semana de cada semestre |

**O ID não diz a ordem; o calendário diz.** Cada aula tem um ID `AAA-NN` (por exemplo, `REQ-02`): prefixo da área mais um número. `REQ-05` pode vir antes de `REQ-01`. Para saber o que vem a seguir, olhe o `README.md` do semestre corrente. Para achar uma aula pelo tema, procure na pasta da área:

`FUN` fundamentos · `PRO` processos · `REQ` requisitos e escopo · `QUA` qualidade · `ARQ` design e arquitetura · `TES` testes · `MAN` manutenção e debugging · `PRA` práticas colaborativas · `OPS` entrega e operação · `PRJ` projeto e encerramento

### 4. O projeto com o stakeholder

Cada equipe desenvolve um MVP para uma organização parceira real, em ciclos com feedback dela ([`docs/metodologia.md`](docs/metodologia.md)):

1. **Sprint 0, descobrir e projetar.** A equipe conhece o stakeholder, constrói o backlog com ele, prototipa e fecha o escopo do MVP.
2. **Sprints 1 a 4, construir e testar.** Cada sprint termina numa review com o stakeholder. A teoria acompanha o que a equipe precisa: arquitetura, depois testes, depois manutenção, depois code review e containerização.
3. **Encerramento.** Entrega formal ao stakeholder, com feedback estruturado, e apresentação acadêmica.

Os laboratórios e rituais constroem no repositório da equipe a mesma estrutura. Cada item é criado no material do ID indicado:

| Caminho | Criado em |
|---|---|
| `docs/acordos.md` | [PRJ-05](aulas/prj/PRJ-05-construcao-backlog-stakeholder.md) |
| `docs/canvas-visao.md` (seções 1 a 4) | [REQ-05](aulas/req/REQ-05-oficina-backlog.md) |
| `docs/contatos/contato-01.md` | [PRJ-05](aulas/prj/PRJ-05-construcao-backlog-stakeholder.md) |
| `docs/contatos/contato-02.md` | [REQ-05](aulas/req/REQ-05-oficina-backlog.md) |
| `docs/contatos/contato-03.md` | [PRJ-07](aulas/prj/PRJ-07-entrevista-estruturada-stakeholder.md) |
| `docs/contatos/contato-04.md` | [PRJ-08](aulas/prj/PRJ-08-refinamento-backlog-stakeholder.md) |
| `docs/equipe.md` | [PRA-04](aulas/pra/PRA-04-laboratorio-git-equipe.md) |
| `docs/qualidade.md` (atributos e DoD) | [QUA-03](aulas/qua/QUA-03-laboratorio-qualidade.md) |
| `docs/sprints/sprint-1.md` | [PRJ-04](aulas/prj/PRJ-04-sessao-desenvolvimento-sprint.md) (primeira sessão) |
| `docs/sprints/sprint-N+1.md` | [PRJ-03](aulas/prj/PRJ-03-retrospectiva-planejamento-sprint.md) |
| `docs/arquitetura.md` | [ARQ-06](aulas/arq/ARQ-06-workshop-arquitetura.md) |
| `docs/adr/ADR-001-organizar-backend-em-camadas.md` | [ARQ-06](aulas/arq/ARQ-06-workshop-arquitetura.md) |
| `docs/adr/ADR-002-<slug>.md` | [ARQ-07](aulas/arq/ARQ-07-workshop-c4-adr.md) |
| `docs/entrega.md` | [PRJ-10](aulas/prj/PRJ-10-entrega-formal-stakeholder-feira.md) |
| `docs/apresentacao/` (`apresentacao.pdf`, `README.md`) | [PRJ-11](aulas/prj/PRJ-11-apresentacoes-academicas.md) |
| `backend/` (`package.json`, ESLint, Prettier, `.gitignore`, `src/server.js`) | [PRJ-04](aulas/prj/PRJ-04-sessao-desenvolvimento-sprint.md) (primeira sessão) |
| `backend/src/` em camadas (`app.js`, `routes/`, `controllers/`, `services/`, `repositories/`) | [ARQ-06](aulas/arq/ARQ-06-workshop-arquitetura.md) |
| `e2e/` (`package.json`, `playwright.config.js`, `tests/`) | [TES-04](aulas/tes/TES-04-laboratorio-playwright.md) |

A [PRJ-04 (Sessão de desenvolvimento do sprint)](aulas/prj/PRJ-04-sessao-desenvolvimento-sprint.md) é o ritual que mais se repete. Leia-a cedo.

### 5. Avaliação e conduta

- **[`docs/avaliacao.md`](docs/avaliacao.md):** os componentes e pesos (projeto em equipe, provas, componente extra de participação, exercícios individuais e missões), as sprint reviews, a entrega final, a política de atrasos.
- **[`docs/codigo-conduta.md`](docs/codigo-conduta.md):** os compromissos com a equipe, com o stakeholder, com a integridade acadêmica (inclusive o uso de IA) e com a qualidade, e o que acontece quando são quebrados. Você assina esse documento.
- **Provas anteriores como material de estudo.** [`exercicios-escolares/`](exercicios-escolares/) traz as provas já aplicadas com o espelho de correção, que explica cada alternativa. Resolva a prova antes de abrir o espelho. O README da pasta explica o formato das questões.

### 6. Quando algo está errado

Achou um erro no material (link quebrado, comando que não funciona, trecho errado ou que contradiz outro)? Abra uma issue neste repositório com o template **Erro no material**. Ele pede o ID da aula, o caminho do arquivo, o trecho e o que deveria ser.

A issue é pública: não escreva dados pessoais (seus ou de colegas, stakeholders ou professores) nem cole conteúdo do repositório da sua equipe.

Se a correção é pequena e você sabe fazê-la, pode abrir um pull request neste repositório citando o ID da aula.

---

## Estou conhecendo a disciplina

### 1. A proposta

CIN0136 é a disciplina de Desenvolvimento de Software do segundo período de Sistemas de Informação do Centro de Informática da UFPE. Ela parte de onde a programação termina: em equipe, com processo, os estudantes desenvolvem software para um parceiro externo real, dentro da curricularização da extensão. O [README](README.md) apresenta os três eixos que sustentam a disciplina (sala de aula invertida, projeto com stakeholder real, ciclos ágeis por sprints), a avaliação e a pilha técnica. O [plano de ensino](docs/plano-ensino.md) e a [metodologia](docs/metodologia.md) detalham cada eixo.

### 2. Como o material está organizado

- **IDs e áreas.** Cada aula tem um ID `AAA-NN`: prefixo de uma das dez áreas (`FUN`, `PRO`, `REQ`, `QUA`, `ARQ`, `TES`, `MAN`, `PRA`, `OPS`, `PRJ`) mais um número sequencial. O material fica em `aulas/<area>/ID-slug.md`. Um ID descontinuado nunca é reaproveitado.
- **Tipos.** Todo material declara um tipo no front matter: `seg` e `ter` são aulas teóricas de 2h em sala invertida; `qui` é um laboratório ou ritual, medido em blocos de 50 min (o encontro tem 4); `apoio` fica fora do calendário. Os nomes dos tipos descrevem o formato da aula, não o dia em que ela acontece.
- **Laboratório × ritual.** Um laboratório ensina uma técnica por um roteiro passo a passo e termina num entregável verificável; fica na área do tema. Um ritual é uma sessão do projeto que se repete com o mesmo formato, mudando só o insumo (o backlog, a demonstração, o pull request); fica sempre em `PRJ`.
- **Calendário separado do conteúdo.** O material de `aulas/` não tem datas nem posição no semestre. A ordem e as datas de cada semestre ficam em `semestres/<semestre>/`, geradas a partir da planilha de plano de aulas. O mesmo material serve a semestres com ordens diferentes, e o número do ID não indica sequência.

### 3. Reaproveitar o material

Duas licenças cobrem este repositório:

- **Conteúdo** (textos das aulas, slides, templates, exemplos, documentos da disciplina): CC BY-NC-SA 4.0, em [`LICENSE`](LICENSE).
- **Código** (as pastas prontas dos laboratórios, `aulas/<area>/ID-<nome>-lab/`, e os trechos de código dentro dos `.md`): MIT, em [`LICENSE-CODE`](LICENSE-CODE).

O código pode ser usado e modificado livremente, mantendo o aviso de licença. O conteúdo pode ser usado e adaptado em outra instituição, desde que você:

- **atribua** a autoria: "CIN0136 Desenvolvimento de Software, ASSERT Lab / CIn-UFPE", com o link para este repositório, e indique o que mudou;
- **não** faça uso comercial;
- distribua as adaptações sob a **mesma licença**.

O livro-texto e as demais obras da bibliografia têm licenças próprias; a lista está no [README](README.md).

### 4. Guias do professor

Cada aula tem também um guia do professor (roteiro com tempos, condução, pontos de atenção, soluções dos laboratórios), além de provas em preparo e rubricas internas. Esse material é privado. Professores de outras instituições que queiram replicar a disciplina podem pedir acesso aos professores da disciplina, listados no [README](README.md).

---

*CIN0136 — Desenvolvimento de Software · CIn-UFPE · ASSERT Lab*
