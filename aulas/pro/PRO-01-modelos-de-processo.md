---
id: PRO-01
titulo: "Modelos de processo de software (Do caos ao processo)"
tipo: seg
publico: aluno
status: ativo
fontes:
  - "Garcia, Engenharia de Software em Dimensões — Cap. 4 (seções 4.1–4.5): Processos de software, modelos, Scrum, Kanban"
  - "Valente, Engenharia de Software Moderna — Cap. 2 — Processos: Manifesto Ágil, Scrum, Kanban"
---

# PRO-01 — Material do aluno

## Do caos ao processo: modelos de desenvolvimento de software

**CIN0136: Desenvolvimento de Software | CIn-UFPE**

---

## Leitura Prévia

📖 _Engenharia de Software em Dimensões_ — Cap. 4, seções 4.1 e 4.2

Slides da aula: [PRO-01-modelos-de-processo.pdf](PRO-01-modelos-de-processo.pdf).

Se você não leu antes de vir, tudo bem — mas leia antes de [PRO-02 (Metodologias ágeis: Scrum, Kanban e escolha do processo)](PRO-02-scrum-kanban-escolha-processo.md).

---

## Objetivos desta aula

Ao final desta aula, você deve ser capaz de:

- Descrever o modelo cascata e explicar por que ele surgiu como resposta racional a um problema real
- Distinguir os modelos incremental e iterativo e as vantagens de cada um sobre o cascata
- Identificar, no projeto em andamento, elementos que já se assemelham a um processo estruturado
- Argumentar sobre os contextos em que o modelo cascata ainda faz sentido hoje

---

## 1. Uma pergunta antes de começar

Pense na atividade mais recente da equipe no projeto: o [PRO-03 (Workshop Ágil: processo na prática)](PRO-03-workshop-agil.md), o primeiro contato com o stakeholder ou a construção do backlog, se já aconteceu. Descreva abaixo, em ordem, o que a equipe fez desde o início da sessão:

```
O que a equipe fez, passo a passo:


```

> Você acabou de descrever um processo — mesmo que ninguém tenha chamado assim.

---

## 2. Por que processos existem

Desenvolver software é um problema de coordenação. Várias pessoas, trabalhando num produto complexo, ao longo de semanas ou meses, com requisitos que mudam. Sem alguma estrutura compartilhada, o resultado é retrabalho, conflito e produto que não atende ao usuário.

**Processo** é a resposta estruturada a esse problema.

A engenharia de software desenvolveu diferentes modelos de processo ao longo das décadas — cada um como resposta às limitações do anterior.

---

## 3. O modelo cascata

### Origem e lógica

O modelo cascata foi formalizado por Winston Royce em 1970. Na época, software era desenvolvido de forma semelhante ao hardware: planejamento total antes de qualquer construção, porque mudanças eram caras ou impossíveis.

```
   Requisitos
       ↓
     Design
       ↓
  Implementação
       ↓
     Testes
       ↓
  Manutenção
```

A lógica é simples: cada fase só começa quando a anterior está completamente concluída. O produto é entregue uma única vez, ao final.

### Por que fazia sentido

Para projetos com requisitos estáveis e custo de mudança muito alto — sistemas embarcados em aviões, equipamentos médicos, contratos governamentais com especificação fechada — a disciplina do cascata faz sentido. Você não reconstrói o motor de um foguete na metade do voo.

### Por que tem limitações

|Limitação|O que acontece na prática|
|---|---|
|Requisitos fechados no início|O cliente muda de ideia. Sempre.|
|Entrega única no final|Usuários veem o produto pela primeira vez quando está pronto — tarde demais para mudar|
|Testes só no final|Bugs encontrados nos testes podem exigir refazer o design inteiro|
|Pouca tolerância à incerteza|Projetos novos raramente têm requisitos estáveis|

**Debate:** _O modelo cascata é realmente ruim ou apenas mal compreendido?_

Use este espaço para anotar sua posição antes da discussão:

```
Minha posição inicial:


```

---

## 4. O modelo incremental

O modelo incremental divide o produto em partes menores e entrega cada parte separadamente.

```
[Incremento 1] → entrega parcial → feedback
[Incremento 2] → entrega parcial → feedback
[Incremento 3] → entrega parcial → feedback
                                 → produto completo
```

### O que melhora em relação ao cascata

- O cliente recebe valor antes do produto completo estar pronto
- Problemas em um incremento não necessariamente afetam os outros
- O risco está distribuído ao longo do tempo, não concentrado no final

### O que ainda é limitado

Dentro de cada incremento, o processo pode ser tão rígido quanto o cascata. Se o Incremento 1 foi mal especificado, corrigir pode forçar retrabalho nos incrementos seguintes.

---

## 5. O modelo iterativo

O modelo iterativo constrói **uma versão completa** do produto desde o início — mas simplificada — e vai refinando em ciclos.

```
[Versão 1 — simples, funcional] → feedback do usuário
[Versão 2 — melhorada] → feedback do usuário
[Versão 3 — refinada] → entrega
```

### A diferença em relação ao incremental

||Incremental|Iterativo|
|---|---|---|
|O que cresce a cada ciclo|**Escopo** (novas partes do produto)|**Qualidade** (versão mais madura do produto)|
|Produto no 1º ciclo|Parte do produto|Versão simplificada do produto completo|
|Assume que...|A parte seguinte pode ser construída sobre a anterior|O produto vai mudar conforme você aprende|

**Exemplo concreto — app de cadastro:**

- **Incremental:** no ciclo 1 entrego só o campo de nome → no ciclo 2 entrego endereço → no ciclo 3 entrego histórico
- **Iterativo:** no ciclo 1 entrego uma versão simples com os três campos (feia, sem validação, mas funcional) → no ciclo 2 adiciono validação e melhoro a interface → no ciclo 3 refino com base no feedback real de uso

---

## 6. O projeto no espelho dos modelos

**O que a equipe já faz que se parece com um processo estruturado? E o que ainda faz de forma improvisada, que um processo mais definido ajudaria?**

```
Sua resposta:


```

---

## 7. Para a aula PRO-02

📖 **Leitura obrigatória:** Cap. 4, seções 4.3 a 4.5

**Traga para a aula:** se vocês fossem escolher um processo para o projeto **hoje**, qual seria — Scrum, Kanban ou outro? Por quê? Você vai defender sua posição.

---

## Espaço para anotações da aula

```
[Use este espaço livremente durante a aula]




```

---

_CIN0136 — Desenvolvimento de Software | CIn-UFPE_ _Referência: Garcia, V. C. Engenharia de Software em Dimensões. ASSERT Lab, 2025. Cap. 4, seções 4.1–4.2._