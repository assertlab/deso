# PLANO DE ENSINO — CIN0136: Desenvolvimento de Software (v7)

## Bacharelado em Sistemas de Informação | Centro de Informática — UFPE

**Semestre Ideal:** 2º  
**Carga Horária:** 120h (60h Teóricas + 60h Práticas)  
**Créditos:** 6  
**Pré-requisito:** Introdução à Programação  
**Projeto de Extensão Vinculado:** Sim — curricularização da extensão conforme diretrizes MEC  
**Encontros semanais:**

| Encontro | Duração | Natureza |
|----------|---------|----------|
| Aula teórica | 2h | Teórica — Conceitos, leituras, debates |
| Aula teórica | 2h | Teórica — Aprofundamento, estudos de caso, questões estruturantes |
| Laboratório | 4h | Prática — Consolidação, workshops, laboratórios, projeto com stakeholder |

Dias, horários e salas de cada semestre: [`semestres/`](../semestres/2026-2/README.md).

---

## 1. FILOSOFIA E ABORDAGEM PEDAGÓGICA

### 1.1 Princípios Norteadores

Este plano de ensino foi construído a partir de quatro premissas fundamentais:

**Premissa 1 — A imaturidade é o ponto de partida, não um obstáculo.** Os alunos do 2º período possuem, em geral, apenas um semestre de programação (tipicamente em Python ou C). Muitos ainda não consolidaram pensamento algorítmico, não têm experiência com projetos colaborativos e desconhecem o ecossistema profissional de desenvolvimento de software. O plano trata essa condição com realismo: os conceitos são introduzidos de forma gradual, a complexidade escala progressivamente, e cada nova camada se apoia na anterior.

**Premissa 2 — Soft skills não se ensinam em tópicos isolados; emergem de práticas intencionais.** Competências como trabalho em equipe, resolução de problemas, ética e comunicação não são conteúdos a serem "ministrados" em aulas específicas. Elas são cultivadas através de atividades cuidadosamente desenhadas — interações com stakeholders reais, debates estruturados, revisões por pares, retrospectivas, apresentações e decisões coletivas — que permeiam todo o semestre.

**Premissa 3 — Aprender a desenvolver software é aprender a pensar sobre o desenvolvimento de software.** A disciplina não visa apenas transmitir técnicas, mas desenvolver a capacidade de refletir criticamente sobre quando, por que e como aplicá-las. Isso prepara o aluno tanto para o exercício profissional imediato quanto para as transformações que inevitavelmente ocorrerão ao longo da sua carreira — incluindo a crescente mediação por ferramentas de Inteligência Artificial, que será aprofundada na disciplina ESAIA (IF1015) no 6º período.

**Premissa 4 — Problemas reais geram aprendizados reais.** A integração do projeto de extensão com demandantes externos não é um acessório pedagógico — é o motor central da disciplina. Quando o aluno sabe que existe alguém esperando o resultado do seu trabalho, a motivação muda de natureza: deixa de ser extrínseca (nota) e passa a ser intrínseca (responsabilidade, orgulho, impacto). Essa vivência profissional desde o 2º período é um diferencial formativo que prepara para o mercado de trabalho com dois anos de antecedência.

### 1.2 Metodologia

A disciplina opera sobre três eixos metodológicos integrados:

**Eixo 1 — Sala de Aula Invertida.** Antes de cada aula teórica, os alunos realizam leituras preparatórias a partir dos capítulos do livro-texto *Engenharia de Software em Dimensões* (Garcia, 2025). O tempo presencial é dedicado a debates estruturados, análise crítica, questões estruturantes e cenários de decisão — nunca a aulas meramente expositivas. O professor atua como facilitador e provocador.

**Eixo 2 — Projeto Integrador com Stakeholder Real (Extensão).** As equipes trabalham em projetos reais demandados por parceiros externos, dentro do projeto de extensão vinculado à disciplina. Isso atende à curricularização da extensão conforme diretrizes do MEC e oferece aos alunos vivência profissional autêntica: comunicação com não-técnicos, negociação de escopo, entregas incrementais com feedback real.

**Eixo 3 — Ciclos Ágeis de Desenvolvimento Baseados em Sprints.** O projeto é conduzido em ciclos incrementais curtos, no espírito das metodologias ágeis estudadas na disciplina. **Uma Sprint 0** de descoberta e preparação (entendimento do problema, elicitação de requisitos, prototipagem e fechamento de escopo com o stakeholder) antecede **quatro sprints de construção (Sprints 1–4)**, cada uma encerrada por uma review com o demandante real. Essa cadência garante que os alunos vivenciem um processo completo (da descoberta à entrega) com feedback frequente e melhoria contínua, dimensionado para o nível de maturidade do 2º período.

### 1.3 Ritmo Semanal — Os Três Momentos da Semana

A estrutura semanal segue uma progressão deliberada que respeita os diferentes tempos de aprendizagem:

| Tempo | Encontro | Metáfora | Função Pedagógica |
|-------|-----|----------|-------------------|
| 1 — Exposição | Aula teórica (2h) | "Abrir a partitura" | Introduzir conceitos novos a partir de leituras prévias. O professor contextualiza, provoca e debate. Foco em *o quê* e *por quê*. |
| 2 — Aprofundamento | Aula teórica (2h) | "Estudar os compassos" | Aprofundar com estudos de caso, questões estruturantes do livro, cenários de decisão. Foco em *e se?* e *depende de quê?*. |
| 3 — Consolidação e Projeto | Laboratório (4h) | "Ensaiar a peça" | Prática guiada, workshops, laboratórios e **trabalho no projeto real com stakeholder**. Foco em *fazer*, *entregar* e *aprender fazendo*. |

Essa cadência garante que nenhum conceito seja cobrado na prática sem antes ter sido discutido e analisado criticamente. O laboratório é o "dia do projeto" desde o início — o espaço onde a teoria ganha corpo, os erros são esperados e o aprendizado é consolidado pela experiência concreta.

### 1.4 Stack Tecnológica

A disciplina utiliza o ecossistema JavaScript, alinhado às oportunidades de mercado e à convergência das ferramentas modernas de desenvolvimento (incluindo as assistidas por IA):

| Camada | Tecnologia | Justificativa |
|--------|-----------|---------------|
| Linguagem | JavaScript (ES6+) / TypeScript (opcional) | Unifica frontend e backend; reduz carga cognitiva |
| Runtime/Backend | Node.js + Express | Simplicidade, vasto ecossistema, padrão de mercado |
| Frontend | React (via Vite) | Padrão de mercado, compatível com ferramentas IA |
| Testes unitários | Vitest | Rápido, API compatível com Jest, integrado ao Vite |
| Testes e2e/aceitação | Playwright | Moderno, cross-browser, boa documentação |
| Linter/Formatter | ESLint + Prettier | Qualidade e consistência de código desde o dia 1 |
| Banco de dados | SQLite | Banco local, zero-config, versionável junto ao repositório; elimina dependência de serviços gerenciados externos e mantém o foco no 2º período |
| Deploy | Vercel (frontend) + Render ou Railway (backend) | Free tiers generosos; deploy simples |
| Containerização | Docker (ou podman) + Docker Compose (ou podman-compose) | Paridade de ambiente; padrão de mercado; introduzido em [Do código ao container: introdução ao Docker (OPS-01)](../aulas/ops/OPS-01-docker.md) |

**Nota sobre Next.js:** Embora seja uma ferramenta excelente e dominante no mercado, a mistura de server/client components e as convenções de roteamento de Next.js adicionam complexidade conceitual que compete com o foco da disciplina (engenharia de software, não domínio de framework). React via Vite mantém a separação frontend/backend explícita, reforçando os conceitos de modularização e arquitetura. Next.js é apresentado como "o que vocês encontrarão no mercado" — e poderá ser explorado na ESAIA.

**Nota sobre a transição de linguagem:** Os alunos chegam com experiência em Python ou C. O nivelamento em JavaScript acontece de forma distribuída nas semanas iniciais, contextualizado no projeto e nas ferramentas introduzidas progressivamente (Node.js, Express, Git), para que a transição seja motivada por um propósito concreto, não abstrato.

### 1.5 Estratégia de Avaliação

| Componente | Peso | Descrição |
|------------|------|-----------|
| Projeto em Equipe | 60% | Sprint 0 review + 4 sprint reviews com stakeholder + entrega formal + apresentação acadêmica |
| Provas (2 × 20%) | 40% | Duas provas escritas individuais. Escopo e data de cada prova estão no plano semanal do semestre |
| Participação, Exercícios Individuais e Missões | +10% *(extra)* | Engajamento nos debates, 4 exercícios individuais (EI1–EI4) e missões opcionais ao longo do semestre |

> A nota base é formada pelo Projeto (60%) e pelas Provas (40%). O componente extra é adicional podendo ser apicado ou não, a critérios dos professores. Detalhamento completo em `docs/avaliacao.md`.

---

## 2. FLUXO GERAL DO SEMESTRE

O semestre é organizado em torno do ciclo de vida do projeto real, com a teoria servindo ao projeto:

As fases do projeto estão na §2.1. A distribuição por semana de cada semestre fica em `semestres/<semestre>/` (semestre corrente: [plano semanal](../semestres/2026-2/plano-semanal.md)).

### 2.1 Mapeamento das Fases do Projeto

| Fase do Projeto | Foco | Artefato de Saída |
|-----------------|------|-------------------|
| **Sprint 0** — Descoberta e Preparação | Entender o problema, elicitar requisitos, prototipar e fechar escopo | Protótipo hi-fi validado + Backlog priorizado + Escopo fechado com stakeholder |
| **Sprint de desenvolvimento autônomo** — Ponte | Primeiras features de forma autônoma; gerar dores de código que motivam Arquitetura | Mínimo 2 features funcionando + registro de decisões técnicas |
| **Sprints 1–4** — Construção Incremental | Arquitetura, testes, refactoring, code review e estabilização | MVP funcional, testado e documentado |
| **Encerramento** — Entrega e Reflexão | Entrega formal, apresentações e reflexão | Produto entregue ao stakeholder + Feedback formal + Documento de Reflexão individual |

### 2.2 Correspondência Ementa → Livro-Texto → Aulas

| Conteúdo Programático (Ementa) | Capítulo(s) do Livro | Aulas |
|-------------------------------|---------------------|-----------|
| Introdução ao gerenciamento de projetos e à Engenharia de Software | Cap. 1 — Fundamentos de ES | [FUN-01](../aulas/fun/FUN-01-mundo-alem-do-codigo.md), [FUN-02](../aulas/fun/FUN-02-ecossistema-desenvolvimento-software.md) |
| Metodologias ágeis de desenvolvimento | **Cap. 4 — Processos de Software** | [PRO-01](../aulas/pro/PRO-01-modelos-de-processo.md), [PRO-02](../aulas/pro/PRO-02-scrum-kanban-escolha-processo.md) |
| Engenharia de Requisitos ágil (requisitos, user stories, Gherkin) | **Cap. 6 e Cap. 7 — Requisitos e User Stories** | [REQ-01](../aulas/req/REQ-01-requisitos-e-elicitacao.md), [REQ-02](../aulas/req/REQ-02-user-stories-backlog-priorizacao.md), [REQ-03](../aulas/req/REQ-03-escopo-produto-assistido-ia.md), [REQ-04](../aulas/req/REQ-04-requisitos-assistidos-ia.md) |
| Qualidade de software (atributos, medição) | **Cap. 8 — Qualidade de Software** | [QUA-01](../aulas/qua/QUA-01-o-que-e-qualidade.md), [QUA-02](../aulas/qua/QUA-02-medicao-cultura-qualidade.md) |
| Design, arquitetura de software e modularização | **Cap. 14 — Arquitetura, C4 Model, qualidade arquitetural** | [ARQ-01](../aulas/arq/ARQ-01-introducao-arquitetura-web.md), [ARQ-02](../aulas/arq/ARQ-02-apis-principios-design.md), [ARQ-03](../aulas/arq/ARQ-03-estilos-arquiteturais.md), [ARQ-04](../aulas/arq/ARQ-04-c4-uml-documentacao-arquitetura.md), [ARQ-05](../aulas/arq/ARQ-05-impacto-design-na-qualidade.md) |
| **Modelagem com UML (Classe, ER, Sequência) e documentação de decisões (ADR)** | **Cap. 14 (C4 e complementos)** | [ARQ-04](../aulas/arq/ARQ-04-c4-uml-documentacao-arquitetura.md) |
| Controle de versão, PRs e Code Review | **Cap. 3 — Versionamento, Git, PRs, Code Review** | [PRA-01](../aulas/pra/PRA-01-fundamentos-git.md), [PRA-02](../aulas/pra/PRA-02-code-review.md) |
| Testes de software (unitário, integração, aceitação, BDD) | **Cap. 9 — Testes** | [TES-01](../aulas/tes/TES-01-fundamentos-de-teste.md), [TES-02](../aulas/tes/TES-02-aceitacao-bdd-gherkin.md) |
| Refactoring, manutenção e dívida técnica | **Cap. 19 — Manutenção, refactoring, dívida técnica** | [MAN-01](../aulas/man/MAN-01-refactoring.md), [MAN-02](../aulas/man/MAN-02-manutencao-divida-tecnica.md), [PRA-03](../aulas/pra/PRA-03-documentacao-entrega.md) |
| Containerização e deploy | Documentação oficial do Docker e Docker Compose | [OPS-01](../aulas/ops/OPS-01-docker.md), [OPS-02](../aulas/ops/OPS-02-docker-compose.md) |

### 2.3 Mapa de Leitura por Livro-Texto

Enquanto a §2.2 mostra onde cada item da ementa é tratado, esta seção oferece a visão complementar por livro — quais capítulos de cada obra são mobilizados ao longo do semestre. Útil para planejar as leituras e enxergar a cobertura de cada referência.

**Garcia — *Engenharia de Software em Dimensões* (2025):**

| Capítulo | Tema | Aulas |
|---------|------|---------|
| Cap. 1 (1.1–1.7) | Fundamentos de ES, ecossistema, carreiras | [FUN-01](../aulas/fun/FUN-01-mundo-alem-do-codigo.md), [FUN-02](../aulas/fun/FUN-02-ecossistema-desenvolvimento-software.md) |
| Cap. 4 (4.1–4.5) | Processos de software, modelos, Scrum, Kanban | [PRO-01](../aulas/pro/PRO-01-modelos-de-processo.md), [PRO-02](../aulas/pro/PRO-02-scrum-kanban-escolha-processo.md) |
| Cap. 6 (6.1–6.2) | Requisitos funcionais e não funcionais, elicitação | [REQ-01](../aulas/req/REQ-01-requisitos-e-elicitacao.md), [REQ-03](../aulas/req/REQ-03-escopo-produto-assistido-ia.md) |
| Cap. 7 (7.1.2–7.2.4) | User Stories, backlog, MoSCoW, WSJF | [REQ-02](../aulas/req/REQ-02-user-stories-backlog-priorizacao.md), [REQ-04](../aulas/req/REQ-04-requisitos-assistidos-ia.md) |
| Cap. 8 (8.1–8.3) | Qualidade de software, critérios, medição | [QUA-01](../aulas/qua/QUA-01-o-que-e-qualidade.md), [QUA-02](../aulas/qua/QUA-02-medicao-cultura-qualidade.md) |
| Cap. 14 (14.1–14.8) | Arquitetura, C4 Model, UML, ADR, qualidade arquitetural | [ARQ-01](../aulas/arq/ARQ-01-introducao-arquitetura-web.md), [ARQ-02](../aulas/arq/ARQ-02-apis-principios-design.md), [ARQ-03](../aulas/arq/ARQ-03-estilos-arquiteturais.md), [ARQ-04](../aulas/arq/ARQ-04-c4-uml-documentacao-arquitetura.md), [ARQ-05](../aulas/arq/ARQ-05-impacto-design-na-qualidade.md) |
| Cap. 9 (9.1–9.4) | Testes: tipos, pirâmide, cobertura, aceitação | [TES-01](../aulas/tes/TES-01-fundamentos-de-teste.md), [TES-02](../aulas/tes/TES-02-aceitacao-bdd-gherkin.md) |
| Cap. 3 (3.1–3.7) | Versionamento, Git, PRs, Code Review, licenças | [PRA-01](../aulas/pra/PRA-01-fundamentos-git.md), [PRA-02](../aulas/pra/PRA-02-code-review.md) |
| Cap. 19 (19.1–19.4) | Manutenção, refactoring, dívida técnica, documentação | [MAN-01](../aulas/man/MAN-01-refactoring.md), [MAN-02](../aulas/man/MAN-02-manutencao-divida-tecnica.md), [PRA-03](../aulas/pra/PRA-03-documentacao-entrega.md) |

**Valente — *Engenharia de Software Moderna* (2022):**

| Capítulo | Tema | Aulas |
|---------|------|---------|
| Cap. 1 — Introdução | Contexto histórico, panorama da ES | [FUN-01](../aulas/fun/FUN-01-mundo-alem-do-codigo.md), [FUN-02](../aulas/fun/FUN-02-ecossistema-desenvolvimento-software.md) |
| Cap. 2 — Processos | Manifesto Ágil, Scrum, Kanban | [PRO-01](../aulas/pro/PRO-01-modelos-de-processo.md), [PRO-02](../aulas/pro/PRO-02-scrum-kanban-escolha-processo.md) |
| Cap. 3 — Requisitos | Histórias de Usuário, MVP, priorização | [REQ-01](../aulas/req/REQ-01-requisitos-e-elicitacao.md), [REQ-02](../aulas/req/REQ-02-user-stories-backlog-priorizacao.md), [REQ-03](../aulas/req/REQ-03-escopo-produto-assistido-ia.md), [REQ-04](../aulas/req/REQ-04-requisitos-assistidos-ia.md) |
| Cap. 8 — Testes | Unidade, integração, sistema, cobertura, TDD | [QUA-01](../aulas/qua/QUA-01-o-que-e-qualidade.md), [QUA-02](../aulas/qua/QUA-02-medicao-cultura-qualidade.md), [TES-01](../aulas/tes/TES-01-fundamentos-de-teste.md), [TES-02](../aulas/tes/TES-02-aceitacao-bdd-gherkin.md) |
| Cap. 5 — Princípios de Projeto | Coesão, acoplamento, SOLID | [ARQ-02](../aulas/arq/ARQ-02-apis-principios-design.md), [ARQ-04](../aulas/arq/ARQ-04-c4-uml-documentacao-arquitetura.md), [ARQ-05](../aulas/arq/ARQ-05-impacto-design-na-qualidade.md) |
| Cap. 7 — Arquitetura | Camadas, MVC, microsserviços, trade-offs | [ARQ-01](../aulas/arq/ARQ-01-introducao-arquitetura-web.md), [ARQ-03](../aulas/arq/ARQ-03-estilos-arquiteturais.md) |
| Cap. 9 — Refactoring | Catálogo, code smells, prática | [MAN-01](../aulas/man/MAN-01-refactoring.md), [PRA-02](../aulas/pra/PRA-02-code-review.md) |
| Cap. 10 — DevOps | Controle de versões, integração contínua, deploy | [PRA-01](../aulas/pra/PRA-01-fundamentos-git.md), [PRA-02](../aulas/pra/PRA-02-code-review.md) |

> **Containerização (OPS-01 e OPS-02):** Docker e Docker Compose não são cobertos por nenhum dos livros-texto. A referência primária é a documentação oficial ([docs.docker.com](https://docs.docker.com)). Ver também §7.4.

---

## 3. CRONOGRAMA

O cronograma de cada semestre (semana a semana, datas, salas e entregáveis) fica em `semestres/<semestre>/`. Para o semestre corrente: [plano semanal](../semestres/2026-2/plano-semanal.md) e [calendário com as aulas por ID](../semestres/2026-2/README.md). A fonte operacional é a planilha de plano de aulas do semestre.

## 4. VISÃO CONSOLIDADA DO CRONOGRAMA

Ver §3.

---

## 5. SÍNTESE DOS MOMENTOS COM STAKEHOLDER

 stakeholder participa de **momentos formais** distribuídos ao longo de todo o projeto, garantindo que ele nunca se distancie das necessidades reais:

| Momento | Fase | Propósito |
|---------|------|-----------|
| Construção do backlog | Sprint 0 | Entender contexto e problema; priorizar funcionalidades juntos |
| Fechamento de escopo | Sprint 0 | Validar protótipo hi-fi e aprovar o MVP · ✅ Review Sprint 0 |
| Primeiro contato estruturado | Sprint 0 | Aprofundar entendimento das necessidades com roteiro guiado |
| Refinamento do backlog (no quadro da equipe, ou no Strateegia, se a turma usar) | Sprint 0 | Apresentar visão de escopo e user stories; coletar feedback estruturado |
| Sprint 1 Review | Sprint 1 | Validar primeiras funcionalidades sobre a arquitetura definida |
| Sprint 2 Review | Sprint 2 | Validar features core do MVP |
| Sprint 3 Review | Sprint 3 | Validar qualidade e ajustes |
| Sprint 4 Review | Sprint 4 | Validar estabilização do MVP |
| Entrega formal (feira) | Encerramento | Entrega do produto + feedback estruturado do demandante |

---

## 6. INTEGRAÇÃO DAS HABILIDADES TRANSVERSAIS

| Habilidade Transversal | Práticas que a Desenvolvem | Momentos-Chave |
|------------------------|---------------------------|----------------|
| Mentalidade de resolução de problemas | Exercícios progressivos, debugging, sprints, problemas reais do stakeholder | Ao longo de todo o projeto |
| Criatividade | Prototipagem, brainstorming, design de soluções | Sprint 0 |
| Trabalho em equipe | Projeto real em grupo, papéis, retrospectivas, sprints | Todos os sprints |
| Habilidades interpessoais | Sessões com stakeholder real, code reviews, apresentações, feedback | Sprint 0 e todas as sprint reviews |
| Comunicação técnica e pensamento sistêmico | Diagramas C4 e UML, ADRs, documentação de arquitetura | Sprint 1 em diante |
| Relação com a sociedade e cultura digital | Debate sobre impacto social, viés, IA, extensão com impacto comunitário | Sprint 0 e encerramento |
| Ética | Código de Conduta, licenças, responsabilidade com demandante, IA e autoria | Sprint 0, Sprint 1 |
| Propriedade intelectual | Licenças, atribuição, código gerado por IA, acordo com stakeholder | Sprint 1 |

---

## 7. RECURSOS E BIBLIOGRAFIA

### 7.1 Bibliografia Básica

1. **GARCIA, V. C.** *Engenharia de Software em Dimensões: Da base conceitual à prática profissional.* ASSERT Lab, 2025. Versão 2025.2.0. ISBN 978-65-01-62882-0. **(Livro-texto principal — 18 capítulos)**
2. VALENTE, M. T. *Engenharia de Software Moderna.* 2022. Disponível em <https://engsoftmoderna.info>
3. MARTIN, R. C. *Clean Architecture: A Craftsman's Guide to Software Structure and Design.* Pearson, 1st ed.
4. FOX, A.; PATTERSON, D. *Engineering Software As a Service: An Agile Approach Using Cloud Computing.*

### 7.2 Bibliografia Complementar

1. MARTIN, R. C. *Clean Code: A Handbook of Agile Software Craftsmanship.* Prentice Hall, 2008.
2. EVANS, E. *Domain-Driven Design.* Alta Books, 3ª ed.
3. SMART, J. *BDD in Action.* Manning Publications, 1st ed.
4. FORSGREN, N.; HUMBLE, J.; KIM, G. *Accelerate.* IT Revolution Press, 2018.

### 7.3 Stack Tecnológica e Ferramentas

| Ferramenta | Propósito | Quando entra no projeto |
|------------|-----------|-------------------------|
| Git + GitHub ou GitLab do CIn | Versionamento e colaboração; cada pessoa precisa de conta no GitHub ou no GitLab do CIn, conforme a edição (declarada na página do semestre) | Sprint 0 — desde o primeiro dia |
| GitHub Projects ou Issue boards do GitLab | Gestão de projeto (Kanban) | Sprint 0 — desde o primeiro dia |
| VS Code | IDE | Sprint 0 — nivelamento técnico |
| Node.js 22.13 ou mais recente | Runtime JavaScript | Sprint 0 — nivelamento técnico |
| Express | Framework backend | Sprint 0 — nivelamento técnico |
| React (via Vite) | Framework frontend | Sprint 0 — nivelamento técnico |
| ESLint + Prettier | Linter e formatter | Sprint 0 — desde o primeiro código |
| SQLite | Banco de dados local | Sprint 0 → uso ao longo dos sprints de construção |
| Mermaid / draw.io | Diagramas C4 e UML (Classe, ER, Sequência) | Sprint 1 — documentação de arquitetura |
| ADR (Markdown no repositório) | Registro de decisões arquiteturais | Sprint 1 — documentação de arquitetura |
| Vitest | Testes unitários | Sprint 2 — início dos testes |
| Playwright | Testes e2e / aceitação | Sprint 2 — testes de aceitação |
| Vercel / Render / Railway | Deploy | Sprints de construção — conforme necessidade |
| Docker + Docker Compose | Containerização e orquestração local | Sprint 4 — estabilização e entrega |

### 7.4 — Referências de Apoio (temas não cobertos pelos livros-texto)

- NYGARD, M. *Documenting Architecture Decisions.* 2011. (post seminal que introduziu os ADRs) — <https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions>
- *Architecture Decision Records* — <https://adr.github.io> (organização, templates e exemplos da comunidade)
- *Docker Documentation* — <https://docs.docker.com> (containerização e Docker Compose)

---

## 8. NOTA SOBRE IA NO CONTEXTO DA DISCIPLINA

**Política de uso de IA:** Os alunos podem usar ferramentas de IA como auxiliares de aprendizagem (tirar dúvidas, entender conceitos, explorar alternativas de código), mas **todo código entregue deve ser compreendido, explicado e testado pelo aluno**. O uso de IA sem compreensão do output será tratado como equivalente a plágio. Os alunos devem documentar quando e como usaram IA nos seus commits e PRs.

**Conexão com o futuro:** Em momentos estratégicos (abertura da disciplina, início dos sprints de construção, testes e encerramento), o professor contextualiza como as práticas aprendidas serão transformadas pela IA nos semestres seguintes, criando um arco narrativo que culmina na disciplina ESAIA (IF1015) no 6º período. A mensagem central é: "Os fundamentos que vocês estão construindo aqui — Git, testes, arquitetura, requisitos, qualidade — não serão substituídos pela IA; serão amplificados por ela."

---

## 9. PROJETO DE EXTENSÃO — DIRETRIZES

### 9.1 Enquadramento

O projeto de extensão vinculado à disciplina atende à curricularização da extensão conforme diretrizes do MEC (Resolução CNE/CES nº 7/2018). As horas de extensão são computadas como parte da carga horária prática da disciplina.

### 9.2 Perfil dos Demandantes

Os stakeholders são parceiros externos — organizações do terceiro setor, pequenas empresas, coletivos comunitários ou departamentos internos da UFPE — que possuem demandas reais de soluções de software. Critérios de seleção:

- Problema com escopo viável para um semestre (MVP entregável)
- Disponibilidade para interação recorrente com a equipe ao longo do semestre (tipicamente uma sessão por fase do projeto)
- Compreensão de que o produto é desenvolvido por alunos em formação
- Compromisso com feedback construtivo e regular

### 9.3 Compromissos Mútuos

| Parte | Compromisso |
|-------|-------------|
| Equipe de alunos | Entregar MVP funcional, documentado e testado; comunicação profissional e regular; respeito a prazos |
| Stakeholder | Disponibilidade para as sessões de interação ao longo do projeto; feedback honesto e construtivo; clareza na comunicação de necessidades |
| Professor | Mediação da relação; suporte técnico e pedagógico; garantia de que a extensão serve ao aprendizado |

### 9.4 Propriedade Intelectual

O código produzido é de propriedade compartilhada entre os alunos e a universidade, licenciado sob licença aberta (MIT ou similar), salvo acordo diferente com o stakeholder. Os alunos mantêm o direito de incluir o projeto em seus portfólios.

---

*Documento elaborado com base no Programa de Componente Curricular CIN0136, no livro "Engenharia de Software em Dimensões" (Garcia, 2025), nas diretrizes do MEC para curricularização da extensão e em 13 anos de experiência na disciplina de Engenharia de Software no CIn-UFPE.*

*v7 — 11/06/2026: Semana 14 remodelada. Aulas de segunda e terça substituídas por conteúdo de containerização (Docker e Docker Compose), com estudo de caso ancorado no sistema PetFood. Justificativa: conteúdo de formação profissional essencial, aproveitando o espaço pós-Sprint 4 sem competir com entregas. Docker e Docker Compose adicionados à stack tecnológica e à tabela de correspondência ementa→semanas.*

*v8 — 10/08/2026 (2026.2): Remoção integral da Metodologia Sinfonia (framework e metáfora dos quatro movimentos), substituída pela descrição direta dos ciclos ágeis baseados em sprints (Sprint 0 + Sprints 1–4) que já estruturavam a disciplina. Cronograma detalhado (§3) substituído por visão macro que aponta para a planilha de plano de aulas como fonte de verdade operacional, eliminando duplicação. Padronização de SQLite como banco de dados local. Introdução de diagramas UML (Classe, ER, Sequência) como complemento ao C4 Model e ensino formal de ADRs (Architecture Decision Records), ambos ancorados no Sprint 1. Tabelas de ferramentas (§7.3), momentos com stakeholder (§5) e competências transversais (§6) reancoradas em fases do projeto em vez de semanas fixas, para maior estabilidade entre semestres. Nova subseção §7.4 com referências de apoio a temas fora dos livros-texto (ADR e Docker). Remoção da §10 ("Adaptação da Sinfonia"). Re-sincronização geral da numeração de capítulos e do calendário com o plano de aulas 2026.2.*
