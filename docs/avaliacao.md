# Avaliação

**CIN0136: Desenvolvimento de Software · CIn-UFPE**

---

## Visão Geral

A nota final é composta por dois componentes obrigatórios — Projeto e Provas — mais um componente extra que pode elevar a nota acima da base.

| # | Componente | Peso | Natureza |
|---|-----------|------|---------|
| 1 | Participação, Exercícios Individuais e Missões | **+10%** *(extra)* | Individual · contínua + entregas pontuais |
| 2 | Projeto em Equipe | **60%** | Equipe · 5 checkpoints ao longo dos sprints |
| 3 | Provas (2 × 20%) | **40%** | Individual · 2 momentos formais |

> **Nota base:** Projeto (60%) + Provas (40%) = 100%.
> O componente extra soma sobre a nota base — quem acumular o bônus máximo não pode ultrapassar 10,0 (limite institucional).
> **Nota mínima para aprovação:** 7,0.
> **Frequência mínima:** 75% das aulas (conforme regulamento da UFPE).

---

## 1. Participação, Exercícios Individuais e Missões — +10% *(extra)*

Este componente é inteiramente adicional. Quem não entregar nada aqui ainda pode ser aprovado pelos outros dois. Quem se engajar ativamente ganha uma margem real sobre a nota base.

O componente reúne três tipos de contribuição:

### 1.1 Participação e debates

Engajamento nas leituras prévias e qualidade das contribuições nos debates em sala. Não é presença passiva — é a qualidade da participação: perguntas que aprofundam, discordâncias fundamentadas, conexões entre teoria e projeto.

| Nível | Descrição |
|-------|-----------|
| **Ausente / Passivo** | Não leu, não contribuiu ou contribuição irrelevante |
| **Presente** | Leu, acompanhou o debate, contribuiu quando provocado |
| **Ativo** | Leu criticamente, trouxe perspectiva própria, aprofundou o debate |

### 1.2 Exercícios Práticos Individuais (EI1–EI4)

Quatro entregas individuais ao longo do semestre, ancoradas nas fases do projeto. Enunciados completos em [`exercicios/`](../exercicios/):

| Exercício | Entrega | Tema |
|-----------|---------|------|
| [EI1 — Portfólio Git](../exercicios/EI1-portfolio-git.md) | Sprint 0 | Repositório com 10+ commits semânticos, branches, merge e reflexão |
| [EI2 — Documento de Requisitos](../exercicios/EI2-documento-requisitos.md) | Sprint 0 | 5 user stories com critérios de aceitação, MoSCoW justificado |
| [EI3 — Testes em JavaScript](../exercicios/EI3-testes-js.md) | Sprint 2 | Suite Vitest + Playwright em módulo com bugs intencionais |
| [EI4 — Reflexão Técnica e Profissional](../exercicios/EI4-reflexao-tecnica.md) | Sprint 4 | Documento reflexivo 2–3 páginas sobre decisões, stakeholder e trajetória |

> As datas exatas de entrega estão na planilha de plano de aulas do semestre corrente.

### 1.3 Missões

Ao longo do semestre o professor poderá lançar **missões** — desafios opcionais de curto prazo ligados ao tema da semana ou a oportunidades de aplicação extra. Cada missão é anunciada com pelo menos uma semana de antecedência e tem critérios de avaliação explícitos.

**Política de atrasos (EI e missões):** até 48h de atraso → desconto de 20%. Após 48h → não pontua.

---

## 2. Projeto em Equipe — 60%

O projeto é avaliado em dois blocos: os checkpoints incrementais ao longo dos sprints (que valem a maior parte) e a entrega final com apresentação acadêmica.

### 2.1 Checkpoints / Sprint Reviews

Cinco momentos formais de avaliação, cada um com o stakeholder presente. A equipe é avaliada como um todo — o feedback do parceiro integra a nota.

| Checkpoint | Peso no componente |
|-----------|--------------------|
| ✅ Review Sprint 0 | 10% |
| ✅ Review Sprint 1 | 20% |
| ✅ Review Sprint 2 | 25% |
| ✅ Review Sprint 3 | 25% |
| ✅ Review Sprint 4 | 20% |

> As datas de cada review estão na planilha de plano de aulas do semestre corrente.

**O que é avaliado em cada review:**

| Checkpoint | Foco da avaliação |
|-----------|-----------------|
| Sprint 0 | Backlog priorizado · protótipo hi-fi · escopo do MVP aprovado pelo stakeholder |
| Sprint 1 | Primeiras features funcionando · arquitetura documentada (C4, UML, ADR) · testes iniciais |
| Sprint 2 | Features core do MVP · testes de aceitação com Playwright |
| Sprint 3 | Qualidade aplicada · refactoring documentado · testes verdes |
| Sprint 4 | MVP estabilizado · documentação completa · deploy funcional |

**Rubrica por dimensão (aplicada a todos os reviews):**

| Dimensão | Peso | Critérios |
|----------|------|-----------|
| **Funcionalidade entregue** | 40% | As features prometidas estão funcionando? Os critérios de aceitação foram atendidos? |
| **Qualidade técnica** | 30% | O código tem testes? Os PRs passaram por review? Há dívida técnica não documentada? O Kanban reflete o trabalho real? |
| **Processo e colaboração** | 20% | Todos contribuíram? A retrospectiva foi feita e documentada? O próximo sprint foi planejado? |
| **Relação com o stakeholder** | 10% | A equipe veio preparada para a demo? O feedback foi registrado? A comunicação foi profissional? |

> O Review Sprint 0 não avalia código — avalia a qualidade da descoberta e a viabilidade do escopo definido.

### 2.2 Entrega Final + Apresentação Acadêmica

**Entrega formal ao stakeholder — fase de Encerramento**

A equipe entrega ao parceiro: repositório com código, deploy funcional e README completo, incluindo a seção "Como usar" (ver [PRJ-10 (Entrega formal ao stakeholder (feira))](../aulas/prj/PRJ-10-entrega-formal-stakeholder-feira.md)). O stakeholder preenche o [Formulário de Feedback](../projeto/formulario-feedback-stakeholder.md), que integra a avaliação deste bloco.

**Apresentação acadêmica — fase de Encerramento**

12 minutos + 5 minutos de Q&A, seguindo a estrutura compartilhada pelos professores, que percorre o arco completo do projeto:

1. **O problema** — quem é o stakeholder, qual era a dor, por que valia a pena resolver
2. **As decisões** — o que foi descoberto antes de construir, as decisões de escopo e design
3. **A construção** — a arquitetura, o código, os testes, a evolução ao longo dos sprints
4. **Os aprendizados** — a entrega, o feedback real do stakeholder, o que faria diferente

**Rubrica da apresentação:**

| Critério | Peso | Descrição |
|----------|------|-----------|
| **Clareza narrativa** | 25% | A história do projeto é compreensível para quem não acompanhou? O arco está claro? |
| **Profundidade técnica** | 30% | As decisões técnicas são explicadas com fundamento? Os desafios são apresentados honestamente? |
| **Demonstração do produto** | 25% | O produto funciona ao vivo? A demo cobre os casos de uso principais? |
| **Reflexão sobre o impacto** | 20% | A equipe articula o que o produto mudou para o stakeholder? O que faria diferente? |

### 2.3 Avaliação por pares dentro da equipe

**Instrumento.** Cada estudante avalia cada colega da própria equipe, de 1 (raramente) a 5 (sempre), nos quatro compromissos com a equipe do [código de conduta](codigo-conduta.md), seção 2: presença e responsabilidade, contribuição equitativa, comunicação respeitosa e transparência sobre dificuldades. Toda nota 1, 2 ou 5 vem com um exemplo concreto. O instrumento completo está em [PRJ-11 (Apresentações acadêmicas)](../aulas/prj/PRJ-11-apresentacoes-academicas.md).

**Momento.** Na sessão das apresentações acadêmicas, individualmente e em silêncio. A avaliação cobre o projeto inteiro, não a apresentação do dia.

**Uso.** As respostas vão só para o professor; a equipe não vê as notas individuais. Notas sem exemplo pesam menos, e notas extremas sem exemplo levam a uma conversa individual. O código de conduta (seção 4.4) pede honestidade: "nem por amizade nem por ressentimento".

**Peso na nota.** A avaliação por pares gera um fator de 0,9 a 1,0, que multiplica a nota individual do projeto (componente 2). O padrão é 1,0. O fator só fica abaixo de 1,0 quando as notas recebidas pela pessoa são baixas e vêm com exemplos concretos, e sempre depois de uma conversa individual com o professor. O fator nunca aumenta a nota. O efeito máximo é de 6 pontos em 100 na nota final.

---

## 3. Provas — 40% (2 × 20%)

Duas provas escritas individuais, de consulta fechada, chamadas institucionalmente de **Exercícios Escolares** (EE1 e EE2). Em qualquer formato, as questões privilegiam raciocínio e aplicação sobre memorização: cenários concretos, decisões a analisar e consequências a prever.

Escopo e data de cada prova estão no plano semanal do semestre ([semestre corrente](../semestres/2026-2/plano-semanal.md#provas)).

**Formato das questões.** Cada prova pode adotar um dos formatos abaixo, que é informado aos alunos antes da aplicação:

| Formato | Como funciona |
|---------|---------------|
| **Objetiva direta** | Questões de múltipla escolha tradicionais, com uma única alternativa correta |
| **Objetiva somatório** | Cada alternativa vale uma potência de 2 conforme a posição (2, 4, 8, 16…); o aluno marca as verdadeiras e informa a soma. Marcar qualquer alternativa falsa zera a questão; marcar só parte das verdadeiras gera nota proporcional. Detalhes em [`exercicios-escolares/`](../exercicios-escolares/README.md#o-modelo-somatório) |
| **Mista** | Questões objetivas (de qualquer um dos tipos acima) combinadas com questões subjetivas (dissertativas), corrigidas por rubrica |

Em turmas grandes, a mesma prova pode ser aplicada em **tipos paralelos** (por exemplo, A, B, C e D), que cobrem os mesmos temas com o mesmo nível de dificuldade, mas diferem na ordem das alternativas ou em detalhes do cenário.

> 📚 **Provas anteriores:** os Exercícios Escolares já aplicados, com espelho de correção comentado, estão em [`exercicios-escolares/`](../exercicios-escolares/). São um bom material de estudo para as próximas provas.

**Prova Final e Segunda-chamada.** São mecanismos institucionais da UFPE, à parte da nota base descrita acima. A **Segunda-chamada** repõe uma prova perdida por motivo justificado; a **Prova Final** é a avaliação de recuperação para quem não atingir a nota mínima na média das avaliações. Nenhuma das duas entra na composição dos 40% — elas seguem o regulamento institucional. As datas constam na planilha de plano de aulas.

---

## 4. Política de Atrasos e Situações Excepcionais

| Entrega | Política |
|---------|---------|
| Exercícios individuais (EI) e missões | Até 48h de atraso → desconto de 20%. Após 48h → não pontua |
| Sprint Reviews | Sem reentrega — avaliação feita ao vivo na data marcada |
| Apresentação final | Datas fixas sem exceção (limitação de calendário acadêmico) |
| Situações excepcionais | Comunicar ao professor com antecedência; casos analisados individualmente |

---

## 5. Integridade Acadêmica

Todas as entregas estão sujeitas à política descrita no [Código de Conduta](codigo-conduta.md). O uso de IA é permitido como auxiliar — não como substituto da compreensão. Qualquer entrega em que o aluno não consiga explicar ao vivo o que foi produzido será considerada inválida.

---

*CIN0136 — Desenvolvimento de Software · CIn-UFPE*
