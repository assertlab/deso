# Plano semanal 2026.2

Trechos semanais do plano de ensino (v8), movidos de [`docs/plano-ensino.md`](../../docs/plano-ensino.md) sem alteração de conteúdo. O plano de ensino guarda só a parte permanente; a ordem das aulas por ID está no [calendário do semestre](README.md).

> A §4 é de uma versão anterior do plano e diverge da §3.1. Vale a §3.1, conferida com o calendário.
>
> A reta final (Sprint 5, apresentações acadêmicas e prova final) foi ajustada à planilha corrigida em 07/12/2026.

## Horários

| Dia | Horário | Duração | Natureza |
|-----|---------|---------|----------|
| Segunda-feira | 17:00–18:40 | 2h | Teórica — Conceitos, leituras, debates |
| Terça-feira | 18:50–20:30 | 2h | Teórica — Aprofundamento, estudos de caso, questões estruturantes |
| Quinta-feira | 17:00–20:30 | 4h | Prática — Consolidação, workshops, laboratórios, projeto com stakeholder |

## Fluxo do semestre por semana

```
┌─────────────────────────────────────────────────────────────────────────┐
│                   SPRINT 0 — Descoberta e Preparação                    │
│                         Semanas 1–4 (4 semanas)                         │
│                                                                         │
│  Sem 1: Acolhimento + Fundamentos de ES + Backlog com stakeholder       │
│  Sem 2: Processos ágeis + Validação do protótipo + Fechamento de escopo │
│  Sem 3: Requisitos + User Stories + Nivelamento JS + 1º contato         │
│  Sem 4: Strateegia (escopo e backlog) + Refinamento com stakeholder     │
│                                                                         │
│  → Entrega: Protótipo hi-fi validado + Backlog priorizado + Escopo      │
├─────────────────────────────────────────────────────────────────────────┤
│                   SPRINTS 1–4 — Construção Incremental                  │
│                       Semanas 5–13 (~2 sem/sprint)                      │
│                                                                         │
│  Semana CBSOFT (Sem 5): Desenvolvimento autônomo — primeiras features   │
│  Sprint 1 (Sem 5–7):  Qualidade + Arquitetura/C4 + Sprint 1 Review      │
│  Sprint 2 (Sem 8–9):  Testes (Vitest/Playwright) + Features core        │
│  Sprint 3 (Sem 10–11): Refactoring + Manutenção + Features complementar │
│  Sprint 4 (Sem 12–13): Code Review + Docker + Estabilização             │
│                                                                         │
│  → Cada sprint: Review com stakeholder na quinta da semana de fecho     │
├─────────────────────────────────────────────────────────────────────────┤
│                    ENCERRAMENTO — Entrega e Reflexão                    │
│                        Semanas 14–17 (4 semanas)                        │
│                                                                         │
│  Sem 14: Reflexão + Prova 2 + Entrega formal ao stakeholder (feira)     │
│  Sem 15: Estabilização (Sprint 5) + Segunda-chamada                     │
│  Sem 16: Sprint 5 Review + Apresentações Acadêmicas                     │
│  Sem 17: Prova Final                                                    │
│                                                                         │
│  → Entrega: Produto funcional + Feedback + Reflexão individual          │
└─────────────────────────────────────────────────────────────────────────┘
```

## Fases do projeto por semana

| Fase do Projeto | Foco | Semanas | Artefato de Saída |
|-----------------|------|---------|-------------------|
| **Sprint 0** — Descoberta e Preparação | Entender o problema, elicitar requisitos, prototipar e fechar escopo | 1–4 | Protótipo hi-fi validado + Backlog priorizado + Escopo fechado com stakeholder |
| **Sprint Week (CBSOFT)** — Ponte | Primeiras features de forma autônoma; gerar dores de código que motivam Arquitetura | 5 | Mínimo 2 features funcionando + registro de decisões técnicas |
| **Sprints 1–4** — Construção Incremental | Arquitetura, testes, refactoring, code review e estabilização | 6–13 | MVP funcional, testado e documentado |
| **Encerramento** — Entrega e Reflexão | Entrega formal, Sprint 5 (estabilização final), apresentações e reflexão | 14–17 | Produto entregue ao stakeholder + Feedback formal + Documento de Reflexão individual |

## Ementa → livro-texto → semanas

| Conteúdo Programático (Ementa) | Capítulo(s) do Livro | Semana(s) |
|-------------------------------|---------------------|-----------|
| Introdução ao gerenciamento de projetos e à Engenharia de Software | Cap. 1 — Fundamentos de ES | 1 |
| Metodologias ágeis de desenvolvimento | **Cap. 4 — Processos de Software** | 2 |
| Engenharia de Requisitos ágil (requisitos, user stories, Gherkin) | **Cap. 6 e Cap. 7 — Requisitos e User Stories** | **3–4** |
| Qualidade de software (atributos, medição) | **Cap. 8 — Qualidade de Software** | **5** |
| Design, arquitetura de software e modularização | **Cap. 14 — Arquitetura, C4 Model, qualidade arquitetural** | **6–7, 11** |
| **Modelagem com UML (Classe, ER, Sequência) e documentação de decisões (ADR)** | **Cap. 14 (C4 e complementos)** | **7** |
| Controle de versão, PRs e Code Review | **Cap. 3 — Versionamento, Git, PRs, Code Review** | **1, 12** |
| Testes de software (unitário, integração, aceitação, BDD) | **Cap. 9 — Testes** | **8–9** |
| Refactoring, manutenção e dívida técnica | **Cap. 19 — Manutenção, refactoring, dívida técnica** | **10, 12** |
| Containerização e deploy | Documentação oficial do Docker e Docker Compose | **13** |

## Leitura por livro-texto e semana

**Garcia — *Engenharia de Software em Dimensões* (2025):**

| Capítulo | Tema | Semanas |
|---------|------|---------|
| Cap. 1 (1.1–1.7) | Fundamentos de ES, ecossistema, carreiras | 1 |
| Cap. 4 (4.1–4.5) | Processos de software, modelos, Scrum, Kanban | 2 |
| Cap. 6 (6.1–6.2) | Requisitos funcionais e não funcionais, elicitação | 3–4 |
| Cap. 7 (7.1.2–7.2.4) | User Stories, backlog, MoSCoW, WSJF | 3–4 |
| Cap. 8 (8.1–8.3) | Qualidade de software, critérios, medição | 5 |
| Cap. 14 (14.1–14.8) | Arquitetura, C4 Model, UML, ADR, qualidade arquitetural | 6–7, 11 |
| Cap. 9 (9.1–9.4) | Testes: tipos, pirâmide, cobertura, aceitação | 8–9 |
| Cap. 3 (3.1–3.7) | Versionamento, Git, PRs, Code Review, licenças | 12 |
| Cap. 19 (19.1–19.4) | Manutenção, refactoring, dívida técnica, documentação | 10, 12 |

**Valente — *Engenharia de Software Moderna* (2022):**

| Capítulo | Tema | Semanas |
|---------|------|---------|
| Cap. 1 — Introdução | Contexto histórico, panorama da ES | 1 |
| Cap. 2 — Processos | Manifesto Ágil, Scrum, Kanban | 2 |
| Cap. 3 — Requisitos | Histórias de Usuário, MVP, priorização | 3–4 |
| Cap. 8 — Testes | Unidade, integração, sistema, cobertura, TDD | 5, 8–9 |
| Cap. 5 — Princípios de Projeto | Coesão, acoplamento, SOLID | 6–7, 11 |
| Cap. 7 — Arquitetura | Camadas, MVC, microsserviços, trade-offs | 6–7 |
| Cap. 9 — Refactoring | Catálogo, code smells, prática | 10, 12 |
| Cap. 10 — DevOps | Controle de versões, integração contínua, deploy | 12 |

## 3. CRONOGRAMA DETALHADO — VISÃO GERAL

> **Fonte de verdade operacional:** o cronograma detalhado aula a aula (datas, salas, leituras por seção, blocos de laboratório e entregáveis) é mantido na **planilha de plano de aulas** do semestre vigente, versionada no repositório da disciplina. Esta seção apresenta apenas a estrutura macro e a lógica das fases; para o detalhe de cada encontro, consulte a planilha.

O semestre é organizado em **quatro fases**, conduzidas como ciclos ágeis baseados em sprints:

**Sprint 0 — Descoberta e Preparação (Semanas 1–4).** Acolhimento, formação de equipes, primeiro contato com o stakeholder, elicitação de requisitos, escrita de user stories com critérios de aceitação em Gherkin, prototipagem e fechamento de escopo. Os fundamentos de ES, processos ágeis e requisitos são introduzidos a serviço do projeto. Encerra com escopo validado e backlog priorizado.

**Sprint Week (Semana 5) — Ponte.** Semana de desenvolvimento autônomo, coincidente com o feriado de 7/9 e o CBSOFT. As equipes implementam as primeiras features guiadas pelos critérios Gherkin, sem aula presencial. O propósito é deliberado: gerar as primeiras dores de organização de código que motivarão o conteúdo de arquitetura da fase seguinte. A teoria de Qualidade de Software é vista nesta semana e alimenta reflexivamente o Sprint 1.

**Sprints 1–4 — Construção Incremental (Semanas 6–13).** Construção do MVP em ciclos de ~2 semanas, cada um encerrado por uma *review* com o stakeholder. A teoria de cada quinzena é calibrada para o que a equipe precisa naquele momento: arquitetura e C4 (Sprint 1), testes (Sprint 2), refactoring e manutenção (Sprint 3), code review e containerização (Sprint 4).

**Encerramento — Entrega e Reflexão (Semanas 14–17).** Entrega formal do produto ao stakeholder em formato feira, Sprint 5 (estabilização final, com review na Semana 16), apresentações acadêmicas, provas e reflexão individual sobre a jornada.

### 3.1 Estrutura Semana a Semana

| Semana | Tema Central | Fase | Entregável-Chave |
|--------|--------------|------|------------------|
| 1 | Fundamentos de ES + Backlog com stakeholder | Sprint 0 | Kanban + backlog inicial + EI1 (Portfólio Git) |
| 2 | Processos ágeis + Fechamento de escopo | Sprint 0 | Backlog MoSCoW + protótipo validado + escopo aprovado · ✅ Review Sprint 0 |
| 3 | Requisitos + User Stories + Nivelamento JS | Sprint 0 | Ambiente JS + 1º contato com stakeholder + EI2 (Requisitos) |
| 4 | Strateegia: escopo e backlog do produto | Sprint 0 | Backlog refinado com feedback do stakeholder |
| 5 | Sprint Week (CBSOFT) + Qualidade de Software | Ponte | Mínimo 2 features + registro de decisões técnicas |
| 6 | Design e Arquitetura (Parte 1): camadas, APIs, princípios | Sprint 1 | Arquitetura mapeada + features em progresso |
| 7 | Arquitetura (Parte 2): estilos, C4, UML e ADR | Sprint 1 | Diagramas C4 + ADRs no repositório · ✅ Review Sprint 1 |
| 8 | Testes: pirâmide, cobertura, BDD + Lab Vitest | Sprint 2 | Vitest configurado + mínimo 10 testes |
| 9 | Prova 1 + Testes de aceitação (Playwright) | Sprint 2 | Testes e2e + EI3 (Testes em JS) · ✅ Review Sprint 2 |
| 10 | Refactoring + Manutenção e dívida técnica | Sprint 3 | Refatorações aplicadas com testes verdes |
| 11 | Qualidade arquitetural + Debugging | Sprint 3 | Features complementares · ✅ Review Sprint 3 |
| 12 | Code Review avançado + Documentação | Sprint 4 | Code review cruzado + documentação atualizada |
| 13 | Containerização (Docker/Compose) + Estabilização | Sprint 4 | MVP estabilizado + EI4 (Reflexão) · ✅ Review Sprint 4 |
| 14 | Reflexão + Prova 2 + Entrega formal (feira) | Encerramento | Produto entregue + feedback do stakeholder |
| 15 | Estabilização (Sprint 5) + Segunda-chamada | Encerramento | MVP estabilizado |
| 16 | Sprint 5 Review + Apresentações Acadêmicas | Encerramento | Apresentação formal + peer evaluation · ✅ Review Sprint 5 |
| 17 | Prova Final | Encerramento | — |

> **Feriados de segunda-feira em 2026.2:** 07/09 (Independência), 12/10 (N. Sra. Aparecida) e 02/11 (Finados). Os ajustes de calendário decorrentes estão refletidos na planilha de plano de aulas.

---

## 4. VISÃO CONSOLIDADA DO CRONOGRAMA

| Sem | Fase | Segunda (2h) | Terça (2h) | Quinta (4h) | Marco |
|-----|------|-------------|-----------|-------------|-------|
| 1 | Sprint 0 | Abertura: mundo além do código | Ecossistema + Intro Sinfonia | Workshop Ágil + 👤 Backlog com stakeholder | — |
| 2 | Sprint 0 | Modelos de processo | Metodologias ágeis | Consolidação ágil + Refinamento do backlog | — |
| 3 | Sprint 0 | Requisitos e elicitação | User Stories e priorização | 👤 Validação protótipo + Fechamento escopo | **✅ R-S0** / **EI2** |
| 4 | Sprint 0 | Princípios de design | C4 Model | Workshop de Arquitetura | — |
| 5 | Sprint 0 | Fundamentos de Git | Branches e estratégias | Lab Git + Setup repositório do projeto real | **EI1** |
| 6 | Sprint 0 | PR e Code Review | Licenças e ética | Lab Code Review + 👤 Prototipagem com stakeholder | — |
| 7 | Sprint 1 | Qualidade de software | Medição de qualidade | Início do desenvolvimento Sprint 1 | — |
| 8 | Sprint 1 | Tipos de teste e pirâmide | Cobertura e estratégias | Desenvolvimento + 👤 Sprint 1 Review | **✅ R-S1** |
| 9 | Sprint 2 | Testes de aceitação | Ética, sociedade e cultura digital | Lab Testes (Vitest) + Desenvolvimento Sprint 2 | — |
| 10 | Sprint 2 | Refactoring | Manutenção e dívida técnica | Desenvolvimento + 👤 Sprint 2 Review | **✅ R-S2** / **EI3** |
| 11 | Sprint 3 | Impacto do design na qualidade | Debugging e robustez | Lab Refactoring + Desenvolvimento Sprint 3 | — |
| 12 | Sprint 3 | Code Review revisitado | Documentação e entrega | 👤 Sprint 3 Review + Retrospectiva | **✅ R-S3** |
| 13 | Sprint 4 | Reflexão: da ideia ao produto | Preparação apresentações | Code Review cruzado + Estabilização final | **EI4** |
| 14 | Encerramento | O que você entregou? (reflexão) | Como você conta essa história? (roteiro) | 👤 Entrega formal ao stakeholder — formato feira | **✅ Enc. Extensão** |
| 15 | Encerramento | 🎤 Apresentações — Bloco 1 | 🎤 Apresentações — Bloco 2 | Retrospectiva final + Encerramento | **✅ Final** |

> Legenda: **👤** = interação com stakeholder | **✅ R-Sn** = Review do Sprint n | **EI** = Exercício Individual | **🎤** = Apresentação

## Momentos com stakeholder por semana

| Momento | Fase | Referência aproximada | Propósito |
|---------|------|----------------------|-----------|
| Construção do backlog | Sprint 0 | ~ Semana 1 | Entender contexto e problema; priorizar funcionalidades juntos |
| Fechamento de escopo | Sprint 0 | ~ Semana 2 | Validar protótipo hi-fi e aprovar o MVP · ✅ Review Sprint 0 |
| Primeiro contato estruturado | Sprint 0 | ~ Semana 3 | Aprofundar entendimento das necessidades com roteiro guiado |
| Refinamento do backlog (Strateegia) | Sprint 0 | ~ Semana 4 | Apresentar visão de escopo e user stories; coletar feedback estruturado |
| Sprint 1 Review | Sprint 1 | ~ Semana 7 | Validar primeiras funcionalidades sobre a arquitetura definida |
| Sprint 2 Review | Sprint 2 | ~ Semana 9 | Validar features core do MVP |
| Sprint 3 Review | Sprint 3 | ~ Semana 11 | Validar qualidade e ajustes |
| Sprint 4 Review | Sprint 4 | ~ Semana 13 | Validar estabilização do MVP |
| Entrega formal (feira) | Encerramento | ~ Semana 14 | Entrega do produto + feedback estruturado do demandante |
| Sprint 5 Review | Encerramento | ~ Semana 16 | Validar a estabilização final do MVP |

## Provas

Escopo e época das provas como estavam em `docs/avaliacao.md` (§3) e no plano de ensino (§1.5), movidos sem alteração:

| Prova | Momento | Conteúdo |
|-------|---------|-----------|
| **Prova 1 (EE1)** | Após o ciclo de arquitetura (via de regra, Semana 8 ou 9) | Conteúdo das **Semanas 1–7**: ES · Git · Processos ágeis · Requisitos e User Stories · Qualidade de software · Princípios de design · Arquitetura · C4 Model · ADR |
| **Prova 2 (EE2)** | Encerramento | **Todo o conteúdo do semestre**, incluindo os temas da segunda metade: Testes (Vitest e Playwright) · Refactoring · Manutenção · Dívida técnica · Qualidade arquitetural · Code review avançado · Documentação · Containerização |

> **Semana de aplicação.** A semana de cada prova pode mudar conforme o andamento do semestre (feriados, eventos ou outras alterações no calendário de aulas). A regra que se mantém é a de **escopo**: a Prova 1 cobre as primeiras 7 semanas de conteúdo e a Prova 2 cobre todo o semestre. As datas exatas estão na planilha de plano de aulas do semestre corrente.

Plano de ensino, §1.5: "Duas provas escritas individuais (previstas para as Semanas 9 e 14; a semana pode mudar conforme o calendário, mas a Prova 1 cobre sempre as Semanas 1–7 e a Prova 2, todo o semestre)".

**Registro 2026.2:** a Prova 1 (EE1) foi aplicada em 13/10/2026, cobrindo as Semanas 1–7. A Prova 2 (EE2) foi aplicada em 17/11/2026, cobrindo todo o conteúdo do semestre. A segunda chamada foi aplicada em 01/12/2026, cobrindo todo o conteúdo do semestre (versão única, com questões do EE1 e do EE2). A prova final foi marcada para 14/12/2026. As provas finais não são publicadas.

## Visão do semestre (README)

Linha de horários e tabela movidas sem alteração do `README.md` da raiz:

**Horários:** Segunda 18:50–20:30 (E132) · Terça 17:00–18:40 (E132) · Quinta 17:00–20:30 (Grad04)

O semestre percorre quatro fases, conduzidas como ciclos ágeis baseados em sprints:

| Fase | Semanas | Foco |
|------|---------|------|
| **Sprint 0** — Descoberta e Preparação | 1–4 | Entender o problema, elicitar requisitos, prototipar, fechar escopo |
| **Sprint Week** — Ponte (evento) | 5 | Primeiras features de forma autônoma; qualidade como postura |
| **Sprint 1** — Arquitetura e primeiras entregas | 6–7 | Design, arquitetura, C4, UML e ADR · Sprint 1 Review |
| **Sprint 2** — Features core do MVP | 8–9 | Testes (Vitest e Playwright), BDD · Sprint 2 Review |
| **Sprint 3** — Qualidade e evolução | 10–11 | Refactoring, manutenção, dívida técnica · Sprint 3 Review |
| **Sprint 4** — Estabilização e entrega | 12–13 | Code review avançado, documentação, containerização · Sprint 4 Review |
| **Encerramento** — Entrega e Reflexão | 14–17 | Entrega formal ao stakeholder, Sprint 5 Review, apresentações, provas |
