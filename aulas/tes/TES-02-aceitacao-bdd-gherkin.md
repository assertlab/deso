---
id: TES-02
titulo: "Testes de aceitação, BDD e Gherkin"
tipo: ter
publico: aluno
status: ativo
fontes:
  - "Garcia, Engenharia de Software em Dimensões — Cap. 9 (seções 9.1–9.4): Testes: tipos, pirâmide, cobertura, aceitação"
  - "Valente, Engenharia de Software Moderna — Cap. 8 — Testes: Unidade, integração, sistema, cobertura, TDD"
---

# TES-02 — Material do aluno

## Testes de aceitação + BDD e Gherkin como especificação executável

**CIN0136: Desenvolvimento de Software | CIn-UFPE**

---

## Leitura Prévia

📖 _Engenharia de Software em Dimensões_ — Cap. 9, seção 9.2.4 (Testes de Aceitação) + revisitar Cap. 7 (User Stories)

**Traga para a aula:** o backlog do projeto com os critérios de aceitação Gherkin escritos em [REQ-04 (Engenharia de requisitos assistida por IA)](../req/REQ-04-requisitos-assistidos-ia.md), no quadro da equipe (ou no Strateegia, se a turma usar).

---

## Objetivos desta aula

Ao final desta aula, você deve ser capaz de:

- Explicar o que é BDD (Behavior-Driven Development) e como conecta requisitos, testes e desenvolvimento
- Usar o formato Gherkin (Dado/Quando/Então) para especificar cenários de aceitação completos — incluindo cenários de falha
- Compreender o papel do Playwright como ferramenta de automação de testes e2e/aceitação
- Transformar user stories e critérios Gherkin do projeto em cenários BDD formais prontos para automação

---

## 1. Subindo na pirâmide

Ontem, vocês formalizaram os tipos de teste e viram que a maioria dos testes do projeto está na base (unitários) e no meio (integração). Hoje, vamos ao topo: **testes de aceitação**.

A pergunta que muda:

```
Testes unitários:    "A função funciona?"
Testes de integração: "Os módulos conversam?"
Testes de aceitação:  "O USUÁRIO consegue fazer o que precisa?"
```

Testes de aceitação respondem: **"O software faz o que o stakeholder esperava?"** São poucos, mas são os que decidem se a entrega será aceita ou rejeitada na Sprint Review do laboratório.

---

## 2. BDD — Behavior-Driven Development

BDD é uma abordagem em que o **comportamento esperado** do software é especificado **antes** (ou junto) do código, usando uma linguagem que desenvolvedores e stakeholders conseguem entender.

```
Requisito → Comportamento esperado → Cenário Gherkin → Código → Teste automatizado
```

Vocês já percorreram as primeiras etapas desse caminho:

- **[REQ-01 (Requisitos funcionais, não funcionais e elicitação)](../req/REQ-01-requisitos-e-elicitacao.md) e [REQ-02 (User Stories, backlog e priorização formal)](../req/REQ-02-user-stories-backlog-priorizacao.md):** user stories escritas
- **REQ-04:** critérios de aceitação em Gherkin, no quadro da equipe (ou no Strateegia, se a turma usar)
- **[QUA-01 (O que é qualidade de software? Atributos e critérios)](../qua/QUA-01-o-que-e-qualidade.md) e [QUA-02 (Medição de qualidade e cultura de qualidade contínua)](../qua/QUA-02-medicao-cultura-qualidade.md):** Definition of Done com "funcionalidade testada"
- **Laboratório de Vitest:** testes unitários e de integração com Vitest
- **Hoje:** cenários BDD formais → amanhã: testes automatizados com Playwright

---

## 3. O formato Gherkin: de REQ-04 para cá

Vocês já conhecem o formato básico (REQ-04):

```gherkin
Dado que [contexto / pré-condição]
Quando [ação do usuário]
Então [resultado esperado]
```

Agora, a estrutura completa de uma Feature:

```gherkin
Funcionalidade: Filtro de produtos por preço
  Como cliente da loja
  Quero filtrar produtos por faixa de preço
  Para encontrar itens dentro do meu orçamento

  Cenário: Filtro com resultados
    Dado que estou na página de listagem de produtos
      E existem 20 produtos cadastrados com preços variados
    Quando seleciono a faixa "R$50 a R$100"
      E clico em "Filtrar"
    Então apenas produtos com preço entre R$50 e R$100 são exibidos
      E a contagem de resultados é atualizada

  Cenário: Filtro sem resultados
    Dado que estou na página de listagem de produtos
      E todos os produtos custam mais de R$500
    Quando seleciono a faixa "R$10 a R$50"
      E clico em "Filtrar"
    Então nenhum produto é exibido
      E a mensagem "Nenhum produto encontrado nessa faixa" aparece
```

### O que mudou desde REQ-04

- **Funcionalidade** agrupa cenários relacionados
- **Como/Quero/Para** é a user story original — a rastreabilidade é direta
- **Cenários de falha** são obrigatórios — não apenas o caminho feliz
- **Cada cenário é um teste automatizável** — isso é a novidade de hoje

---

## 4. Cenários de falha: a metade que faltava

Em REQ-04, a maioria de vocês provavelmente escreveu apenas cenários de sucesso. Mas o BDD exige que você pense no que acontece quando algo dá errado.

### Exemplo: login

**Cenário de sucesso:**

```gherkin
Dado que estou na página de login
  E tenho uma conta com email "ana@email.com"
Quando preencho email "ana@email.com" e senha "minha-senha"
  E clico em "Entrar"
Então sou redirecionada para a página inicial
  E vejo a mensagem "Bem-vinda, Ana"
```

**Cenário de falha — senha errada:**

```gherkin
Dado que estou na página de login
Quando preencho email "ana@email.com" e senha "senha-errada"
  E clico em "Entrar"
Então permaneço na página de login
  E vejo a mensagem "Email ou senha incorretos"
  E o campo de senha é limpo
```

Repare: a mensagem de erro é a mesma para "senha errada" e "conta inexistente". Isso é uma decisão de segurança — e o teste **documenta** essa decisão.

### A regra prática

Para cada cenário de sucesso, pergunte-se:

- E se o campo estiver vazio?
- E se o usuário não tiver permissão?
- E se o dado não existir?
- E se a rede cair no meio da operação?

---

## 5. BDD como ferramenta de descoberta

O benefício mais poderoso do BDD não é a automação — é a **descoberta**. Ao escrever cenários formais, vocês vão encontrar:

- **Detalhes que ninguém especificou:** "Vejo 'Bem-vinda, Ana'" → de onde vem o nome? A user story não mencionava nome de exibição.
- **Decisões implícitas:** "O campo de senha é limpo" → quem decidiu isso? Está documentado?
- **Ambiguidades na user story:** se vocês não conseguem escrever o cenário, é porque a story precisa ser refinada.

> _"Escrever cenários BDD revela o que você não sabia que não sabia."_

---

## 6. Playwright: do cenário à automação

O **Playwright** é uma ferramenta que automatiza interações com o navegador. Ele simula o que o usuário faz: clicar, digitar, navegar, esperar elementos aparecerem.

### Vitest vs. Playwright

|Ferramenta|Nível|O que testa|Ambiente|
|---|---|---|---|
|**Vitest**|Unitário / integração|Funções, módulos, rotas|Node.js|
|**Playwright**|e2e / aceitação|Aplicação completa|Navegador real|

### De Gherkin a Playwright

O cenário Gherkin se traduz diretamente em código Playwright:

```javascript
import { test, expect } from '@playwright/test';

test('filtra produtos por faixa de preço', async ({ page }) => {
  // Dado que estou na página de listagem
  await page.goto('/produtos');

  // Quando seleciono a faixa de preço
  await page.selectOption('#faixa-preco', '50-100');
  await page.click('button#filtrar');

  // Então apenas produtos filtrados aparecem
  const produtos = page.locator('.produto-card');
  await expect(produtos).not.toHaveCount(0);

  // E todos estão na faixa correta
  const precos = await page.locator('.produto-preco').allTextContents();
  for (const preco of precos) {
    const valor = parseFloat(preco.replace('R$', '').replace(',', '.'));
    expect(valor).toBeGreaterThanOrEqual(50);
    expect(valor).toBeLessThanOrEqual(100);
  }
});
```

Cada linha corresponde a um passo do Gherkin. O Playwright não "sabe" Gherkin — mas o desenvolvedor que escreve o teste usa o cenário como guia.

No laboratório, vocês vão escrever testes como esse para o projeto real.

---

## 7. Exercício: do backlog ao cenário BDD

Abra o backlog do projeto — os critérios Gherkin de REQ-04. Escolha **2 user stories** que serão demonstradas na Sprint 2 Review do laboratório e reescreva como cenários BDD completos:

**User Story 1:**

```
Funcionalidade:
  Como
  Quero
  Para

  Cenário: [sucesso]
    Dado que
    Quando
    Então

  Cenário: [falha]
    Dado que
    Quando
    Então
```

**User Story 2:**

```
Funcionalidade:
  Como
  Quero
  Para

  Cenário: [sucesso]
    Dado que
    Quando
    Então

  Cenário: [falha]
    Dado que
    Quando
    Então
```

**Reflexão:** O que você descobriu ao reescrever os critérios de REQ-04 como cenários formais? Alguma ambiguidade apareceu?

```
Sua resposta:


```

---

## 8. Questão estruturante para reflexão

> _"O que muda quando o cenário de teste existe antes do código — e o que muda quando ele só é escrito depois? Qual abordagem dá mais confiança ao stakeholder?"_

```
Sua resposta:


```

---

## 9. Para a aula seguinte

No laboratório vocês têm a **Sprint 2 Review com o stakeholder**. Prepare-se:

- Na primeira metade do laboratório (2h): cada equipe implementa **pelo menos 3 cenários de teste de aceitação com Playwright** baseados nos cenários BDD escritos hoje
- Na segunda metade (2h): **Sprint 2 Review** — demo ao stakeholder + feedback + retrospectiva
- O **EI3 — Testes em JavaScript** será publicado após a Sprint Review (entrega até domingo)

**Conexão com a demo:** os testes de aceitação que vocês escrevem hoje e implementam no laboratório são a rede de segurança para a demo. Se passam, vocês têm confiança para demonstrar. Se não passam, vocês sabem exatamente o que falta.

---

## Espaço para anotações da aula

```
[Use este espaço livremente durante a aula]




```

---

_CIN0136 — Desenvolvimento de Software | CIn-UFPE_ _Referências: Garcia, V. C. Engenharia de Software em Dimensões. ASSERT Lab, 2025. Cap. 9, seção 9.2.4; Cap. 7._ _Valente, M. T. Engenharia de Software Moderna. 2022. Cap. 8 — Testes de Sistema._
