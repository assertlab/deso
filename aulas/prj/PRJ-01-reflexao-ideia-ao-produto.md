---
id: PRJ-01
titulo: "Reflexão: da ideia ao produto"
tipo: seg
publico: aluno
status: ativo
fontes: []
---

# PRJ-01 — Material do aluno

## Reflexão: da ideia ao produto

**CIN0136: Desenvolvimento de Software | CIn-UFPE**

---

## Leitura Prévia

Nenhuma leitura prévia para esta aula.

Esta é uma aula de reflexão guiada. O material que você precisa trazer é a memória do que construiu nas últimas semanas — e a honestidade para avaliá-la.

---

## Objetivos desta aula

Ao final desta aula, você deve ser capaz de:

- Reconstruir o arco de decisões técnicas e de produto do seu projeto desde o Sprint 2
- Identificar pelo menos uma decisão que você tomaria diferente hoje, e articular por quê
- Conectar os conceitos estudados desde o Sprint 2 ao que foi efetivamente construído

---

## 1. Uma pergunta antes de começar

> _"O produto que você vai apresentar no laboratório é o produto que você imaginou lá no início do projeto? O que mudou — e por quê mudou?"_

Use este espaço para anotar sua resposta inicial antes da discussão:

```
Sua resposta:



```

---

## 2. A linha do tempo dos sprints

Vamos reconstruir coletivamente o arco do semestre a partir do Sprint 2. Preencha a tabela abaixo com o que a sua equipe fez, decidiu e aprendeu em cada fase:

| Sprint | O que construímos | Decisão mais difícil | O que funcionou | O que não funcionou |
|--------|-------------------|----------------------|-----------------|---------------------|
| Sprint 2 | | | | |
| Sprint 3 | | | | |
| Sprint 4 | | | | |

---

## 3. Revisão do arco conceitual — Sprints 2 a 4

As últimas cinco semanas introduziram ou aprofundaram cinco grandes temas. Antes da discussão, marque sua autopercepção: em qual deles você se sente mais seguro? Em qual ainda tem lacunas?

### Testes ([TES-01](../tes/TES-01-fundamentos-de-teste.md) e [TES-02](../tes/TES-02-aceitacao-bdd-gherkin.md))

- Pirâmide de testes: unitários → integração → E2E
- Vitest para testes unitários em JavaScript
- Playwright para testes E2E
- BDD e Gherkin: escrever testes em linguagem de negócio

**Como você usou testes no projeto?**

```
Anote aqui:



```

**O que teria mudado se você tivesse mais testes desde o início?**

```
Anote aqui:


```

---

### Refactoring ([MAN-01](../man/MAN-01-refactoring.md))

- Code smells: sintomas de código com dívida técnica
- Refactoring seguro: só refatorar com testes verdes
- Catálogo de Fowler: as transformações mais comuns

**Você aplicou alguma técnica de refactoring no Sprint 4? Qual?**

```
Anote aqui:


```

---

### Manutenção e dívida técnica ([MAN-02](../man/MAN-02-manutencao-divida-tecnica.md))

- Manutenção corretiva, adaptativa, perfectiva, preventiva
- Dívida técnica: quando faz sentido contrair e quando cobra o preço

**Que dívida técnica a equipe contraiu conscientemente? Que dívida vocês contraíram sem perceber?**

```
Anote aqui:



```

---

### Qualidade arquitetural ([ARQ-05](../arq/ARQ-05-impacto-design-na-qualidade.md))

- Impacto das decisões de design tomadas no Sprint 1
- Coesão e acoplamento na prática
- Debugging em JavaScript: breakpoints, stack traces, error boundaries

**As decisões arquiteturais de [ARQ-04](../arq/ARQ-04-c4-uml-documentacao-arquitetura.md) (C4 Model, separação em camadas) ajudaram ou complicaram o desenvolvimento dos Sprints 3 e 4?**

```
Anote aqui:



```

---

### Code Review e Documentação ([PRA-02](../pra/PRA-02-code-review.md) e [PRA-03](../pra/PRA-03-documentacao-entrega.md))

- Code review profissional: checklist avançado
- README como documentação viva
- "Se a equipe fosse embora amanhã, outra conseguiria continuar?"

**O código do projeto está documentado o suficiente para ser mantido por outra equipe?**

```
Sim / Não / Parcialmente — explique:



```

---

## 4. Três decisões — uma análise

Escolha **três decisões** da trajetória do projeto — podem ser técnicas, de processo, de produto ou de comunicação com o stakeholder. Para cada uma, responda:

### Decisão 1

**Qual foi a decisão?**
```



```

**Em que momento foi tomada?**
```

```

**Com o que você sabe hoje, tomaria a mesma decisão?**
```



```

---

### Decisão 2

**Qual foi a decisão?**
```



```

**Em que momento foi tomada?**
```

```

**Com o que você sabe hoje, tomaria a mesma decisão?**
```



```

---

### Decisão 3

**Qual foi a decisão?**
```



```

**Em que momento foi tomada?**
```

```

**Com o que você sabe hoje, tomaria a mesma decisão?**
```



```

---

## 5. O Sprint 4 Review está chegando

No laboratório, vocês apresentam o MVP final ao stakeholder. É o último momento formal de feedback antes da entrega.

**Checklist de preparação — avalie o estado atual do projeto:**

- [ ] O produto funciona de ponta a ponta sem intervenção manual?
- [ ] Os testes principais estão passando?
- [ ] O README está atualizado e suficiente para quem não conhece o projeto?
- [ ] Os diagramas C4 (N1 e N2) estão no repositório?
- [ ] A demo está ensaiada? (10 min + 5 min de perguntas)
- [ ] O deploy está funcional para a demonstração?
- [ ] O backlog está organizado — o que foi entregue vs. o que ficou para trás está claro?

**O que precisa de atenção urgente antes do laboratório?**

```
Liste aqui:



```

---

## 6. Questão estruturante para reflexão

> _"Um produto que funciona tecnicamente mas não resolve o problema do usuário é um sucesso de engenharia e um fracasso de engenharia de software. Como você avalia o seu projeto por esse critério?"_

Anote sua perspectiva antes da discussão:

```
Sua resposta:



```

---

## 7. Para a Prova 2

✏️ **PROVA 2**

Conteúdo: **conforme o plano de avaliação do semestre**

Temas cobertos:
- Testes de software: tipos, pirâmide, Vitest, Playwright, BDD/Gherkin
- Refactoring: code smells, catálogo, refatoração segura
- Manutenção e dívida técnica: tipos de manutenção, dívida intencional vs. acidental
- Qualidade arquitetural: coesão, acoplamento, impacto das decisões de design
- Code Review: checklist avançado, legibilidade, boas práticas
- Documentação: README, decisões arquiteturais, conhecimento como artefato

**Formato:** Questões dissertativas e de análise de caso. Não há questões de verdadeiro/falso ou múltipla escolha.

**Dica:** A prova valoriza raciocínio e conexão entre conceitos, não memorização de definições. Os exemplos mais ricos que você pode trazer são os do seu próprio projeto.

---

## Espaço para anotações da aula

```
[Use este espaço livremente durante a aula]




```

---

_CIN0136 — Desenvolvimento de Software | CIn-UFPE_
_Aula de reflexão — sem referência bibliográfica nova. Conteúdo coberto: Sprints 2 a 4._
