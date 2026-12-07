# Semana 12 — Code Review + Documentação + Sprint 4

**CIN0136: Desenvolvimento de Software | CIn-UFPE**
**Sprint 4 — Semanas 12 e 13 | 🎼 Movimento: Ensaio (fase final)**

---

## Aulas desta semana

| Dia | Data | Horário | Tema | Material |
|-----|------|---------|------|----------|
| 🔵 Segunda | 01/06/2026 | 18:50–20:30 | Code Review como prática profissional (revisitado) | [Aluno](../../aulas/pra/PRA-02-code-review.md) · Guia do professor: privado (PRA-02) |
| 🟢 Terça | 02/06/2026 | 17:00–18:40 | Documentação, README e preparação para entrega | [Aluno](../../aulas/pra/PRA-03-documentacao-entrega.md) · Guia do professor: privado (PRA-03) |
| 🟠 Quinta | 04/06/2026 | 17:00–20:30 | Code Review cruzado entre equipes + Desenvolvimento Sprint 4 | *(aula prática — sem material de leitura)* |

---

## Leituras prévias por dia

### Segunda-feira (01/06)

> Releitura com olhar novo — vocês já viram isso na Semana 6. O que vai ser diferente desta vez?

- 📖 **Garcia** — Cap. 3, seção 3.5.1: *Pull Requests e Code Reviews*
- 📖 **Garcia** — Cap. 14, seção 14.6: *Documentação de Arquitetura com C4*

### Terça-feira (02/06)

> Traga para a aula uma decisão técnica do projeto que nunca foi documentada em lugar nenhum.

- 📖 **Garcia** — Cap. 19, seção 19.4: *Documentação e gerenciamento de conhecimento*

### Quinta-feira (04/06)

- Sem leitura prévia formal
- Preparação prática: organize os PRs do repositório e garanta que o README funciona para quem nunca viu o projeto

---

## Objetivos da semana

Ao final desta semana, cada equipe deve ser capaz de:

- [ ] Aplicar um checklist avançado de code review que vai além de erros de sintaxe: funcionalidade, testes, legibilidade, arquitetura e documentação
- [ ] Dar e receber feedback de code review de forma construtiva e acionável
- [ ] Garantir que o repositório tem um README completo, funcional e testado por alguém externo
- [ ] Documentar pelo menos 3 decisões arquiteturais não-óbvias do projeto
- [ ] Realizar code review cruzado formal com outra equipe na quinta-feira

---

## Entregáveis com prazo

| Entregável | Responsável | Prazo |
|-----------|-------------|-------|
| Repositório com README atualizado e funcional | Equipe | Antes da quinta (04/06) |
| Code review cruzado completo (com checklist avançado) | Equipe | Quinta-feira, 04/06 — durante a aula |
| Feedback incorporado após o review cruzado | Equipe | Domingo, 08/06 |
| Documentação: mínimo 3 ADRs ou decisões registradas | Equipe | Domingo, 08/06 |
| Diagramas C4 (Nível 1 e 2) atualizados no repositório | Equipe | Domingo, 08/06 |

> ⚠️ A Semana 13 começa com a Prova 2 na terça (09/06). O conteúdo das Semanas 8–12 é cobrado — incluindo code review e documentação.

---

## Recursos relevantes

### Leituras obrigatórias desta semana

| Recurso | Onde encontrar |
|---------|---------------|
| Garcia — Cap. 3, seção 3.5.1 (PRs e Code Reviews) | Repositório da disciplina |
| Garcia — Cap. 14, seção 14.6 (Documentação arquitetural com C4) | Repositório da disciplina |
| Garcia — Cap. 19, seção 19.4 (Documentação e gerenciamento de conhecimento) | Repositório da disciplina |
| Valente — Cap. 10, seção 10.2 (Integração contínua e PRs) | Repositório da disciplina |

### Referências práticas

- [Conventional Commits](https://www.conventionalcommits.org/pt-br/) — padrão para mensagens de commit
- [ADR GitHub — Exemplos de Architecture Decision Records](https://github.com/joelparkerhenderson/architecture-decision-record)
- [Make a README](https://www.makeareadme.com/) — guia interativo para README
- [C4 Model](https://c4model.com/) — referência dos diagramas trabalhados na Semana 7

---

## Por que esta semana importa para o Sprint 4

A Semana 12 é a primeira semana do **Sprint 4 — o sprint final**. Esse sprint tem uma natureza diferente dos anteriores: o foco não é adicionar funcionalidades novas, é **estabilizar e tornar o produto sustentável**.

No contexto da Sinfonia, estamos no movimento **Ensaio** — fase final antes da Ressonância. A Ressonância (Semanas 14–15) é quando o produto sai das mãos da equipe e entra nas mãos do stakeholder para uso real. Um produto sem documentação adequada chega a essa fase incompleto — não porque falta código, mas porque o conhecimento sobre o código ficou preso na cabeça de quem o escreveu.

O code review cruzado desta semana não é um exercício didático: é um ensaio da perspectiva externa. A outra equipe que vai revisar o código de vocês é um proxy do stakeholder, do professor, ou do próximo desenvolvedor que assumir o projeto. O que eles encontrarem vai revelar exatamente o que a documentação e a qualidade do código ainda precisam comunicar.

**A entrega formal ao stakeholder está a 2 semanas. Esta é a última oportunidade de ajustar o que o produto comunica sobre a equipe que o construiu.**

---

_CIN0136 — Desenvolvimento de Software | CIn-UFPE_
_Referências: Garcia, V. C. Engenharia de Software em Dimensões. ASSERT Lab, 2025. | Valente, M. T. Engenharia de Software Moderna. 2020._
