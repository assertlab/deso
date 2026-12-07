---
id: PRJ-07
titulo: "Entrevista estruturada com o stakeholder"
tipo: qui
publico: aluno
status: ativo
blocos: 1
pre_requisitos: [PRJ-05]
stakeholder: sim
entregaveis:
  - "Roteiro da entrevista em docs/contatos/contato-03.md, escrito antes da sessão"
  - "Respostas do stakeholder registradas no mesmo arquivo, com as palavras dele"
  - "Lista do que muda no backlog: cartões novos, critérios a ajustar, restrições"
fontes:
  - "Garcia, Engenharia de Software em Dimensões — Cap. 6 (seções 6.1–6.2): requisitos e elicitação"
  - "Roteiro para o 1º Contato com o Stakeholder (projeto/roteiro-primeiro-contato.md), bloco 4"
---

# PRJ-07 — Ritual do projeto

## Entrevista estruturada com o stakeholder

**CIN0136: Desenvolvimento de Software | CIn-UFPE**

---

## Para que serve

Nos encontros anteriores, a conversa com o stakeholder foi aberta: ele contou o problema e as necessidades, e a equipe montou o backlog. Sempre sobram lacunas: como o trabalho é feito hoje, passo a passo; o que ele considera sucesso; que restrições o sistema precisa respeitar. Esta sessão fecha essas lacunas antes de o desenvolvimento começar.

O formato é uma **entrevista estruturada**: as perguntas são escritas antes, divididas em partes com tempo marcado, e feitas na ordem combinada. A estrutura garante que as perguntas importantes sejam feitas e que a equipe não gaste o encontro num assunto só. Os tipos de entrevista (estruturada, semiestruturada, não estruturada) são apresentados em [REQ-01 (Requisitos funcionais, não funcionais e elicitação)](../req/REQ-01-requisitos-e-elicitacao.md).

É um bloco de 50 minutos. O stakeholder participa de 40; os 5 primeiros (revisão do roteiro) e os 5 últimos (início do registro) são só da equipe. O roteiro é escrito **antes** da aula: sem ele, a sessão não acontece.

---

## Antes da sessão

- [ ] Releiam as "Perguntas em Aberto" de `docs/contatos/contato-01.md` e os cartões do quadro marcados como **Talvez** no campo MVP. Se a equipe tem `docs/contatos/contato-02.md`, releiam também as perguntas que ficaram sem resposta.
- [ ] Escrevam o roteiro em `docs/contatos/contato-03.md`, a partir do modelo em "O que registrar". No máximo 15 perguntas, nas quatro partes do modelo. Cada parte tem uma pessoa responsável por perguntar.
- [ ] Revisem cada pergunta com dois testes:
  - ela abre território (*"Me conta como você faz isso hoje"*) em vez de pedir solução (*"Que tela você quer?"*);
  - ela não se responde com sim ou não.
- [ ] Salvem o roteiro no repositório da equipe.
- [ ] O contato com o stakeholder confirma o horário, o formato (presencial ou videochamada) e a duração: 40 minutos. Se for por videochamada, envia o link na véspera, e a equipe testa áudio e câmera antes do início.

---

## Papéis na sessão

| Papel | O que faz durante a sessão |
|---|---|
| **Facilitador** | Abre a entrevista, explica as partes e o tempo, cuida do cronômetro, passa para a parte seguinte quando o tempo acaba |
| **Entrevistadores** | Uma pessoa por parte do roteiro; faz as perguntas da sua parte, na ordem, como estão escritas |
| **Escriba** | Anota as respostas embaixo de cada pergunta, com as palavras do stakeholder, sem interpretar |
| **Contato com o stakeholder** | Recebe o stakeholder, encerra o encontro, combina o próximo e o canal de contato |

Se a equipe tiver menos de quatro pessoas, o facilitador acumula o contato com o stakeholder, e cada entrevistador cuida de duas partes.

---

## Regras da entrevista estruturada

1. **As perguntas seguem a ordem do roteiro e são feitas como estão escritas.** Assim, as respostas de partes diferentes não se misturam.
2. **Há uma única pergunta de apoio, sempre a mesma:** *"Pode me dar um exemplo?"* Use quando a resposta for genérica ("é complicado", "depende").
3. **O tempo de cada parte é respeitado.** Pergunta que não coube vai para o próximo encontro, anotada no registro.
4. **Ninguém propõe solução nem promete nada.** Se o stakeholder pedir algo, a resposta é: *"Vamos avaliar e te retornamos."*

---

## Roteiro da sessão

### Bloco único (50 min)

**Revisão do roteiro (5 min, sem o stakeholder).** Abram `contato-03.md` num computador que o escriba vai usar. Confiram quem pergunta em cada parte e combinem um sinal para o fim do tempo.

**Entrevista (40 min, com o stakeholder).**

| Momento | Tempo | O que acontece |
|---|---|---|
| Abertura | 2 min | O facilitador agradece, diz o objetivo (*"completar o que ainda não sabemos antes de começar a construir"*), as quatro partes e a duração |
| Parte A — Como é feito hoje | 12 min | Para duas necessidades importantes do backlog, o stakeholder descreve o processo atual, passo a passo |
| Parte B — Sucesso | 6 min | O que ele considera sucesso, e o que ele não quer ver no produto |
| Parte C — Restrições | 8 min | Quem usa, onde, em que aparelho, com que dados e com que limites |
| Parte D — Perguntas em aberto | 8 min | As lacunas que a equipe trouxe dos encontros anteriores |
| Encerramento | 4 min | O contato pergunta *"Há algo que você queria ter dito e não perguntamos?"*, combina o próximo encontro e o canal de contato |

**Início do registro (5 min, sem o stakeholder).** O escriba completa as respostas enquanto a memória está fresca. A equipe lista o que muda no backlog (seção "O que muda", no modelo abaixo). O registro termina no mesmo dia.

---

## O que registrar

| Onde | O quê |
|---|---|
| `docs/contatos/contato-03.md` | O roteiro (antes da sessão) e as respostas (durante e depois) |
| Quadro da equipe | Cartões novos e critérios ajustados a partir das respostas |
| `docs/canvas-visao.md`, se a equipe já tem o Canvas | As restrições da Parte C, na seção 5 (Riscos e Premissas) |

Modelo de `docs/contatos/contato-03.md`. As perguntas 7, 8 e 12 vêm do bloco 4 do [Roteiro para o 1º Contato com o Stakeholder](../../projeto/roteiro-primeiro-contato.md). As outras das partes A, B e C são sugestões: a equipe pode adaptá-las ao seu stakeholder. As da Parte D são da equipe.

```markdown
# Contato 03 — Entrevista estruturada

- **Data:**
- **Presentes:** (equipe e stakeholder; presencial ou videochamada)

## Roteiro e respostas

### Parte A — Como é feito hoje (12 min) · Pergunta: (nome)

Necessidade 1: (cartão do backlog)

1. "Me conta, passo a passo, como você faz [necessidade 1] hoje."
   - Resposta:
2. "O que acontece quando dá errado?"
   - Resposta:
3. "Quem mais participa disso?"
   - Resposta:

Necessidade 2: (cartão do backlog)

4. "Me conta, passo a passo, como você faz [necessidade 2] hoje."
   - Resposta:
5. "O que acontece quando dá errado?"
   - Resposta:
6. "Quem mais participa disso?"
   - Resposta:

### Parte B — Sucesso (6 min) · Pergunta: (nome)

7. "Qual seria, para você, o sinal de que o projeto foi um sucesso?"
   - Resposta:
8. "Há algo que você definitivamente não quer ver no produto?"
   - Resposta:

### Parte C — Restrições (8 min) · Pergunta: (nome)

9. "Quem vai usar o sistema, e em que aparelho?"
   - Resposta:
10. "Onde as pessoas vão usar? A internet funciona bem nesse lugar?"
    - Resposta:
11. "Que dados de pessoas o sistema vai guardar? Alguém não pode ver algum deles?"
    - Resposta:
12. "Há alguma restrição que devemos conhecer? (prazo, privacidade de dados, sistema que já existe)"
    - Resposta:

### Parte D — Perguntas em aberto (8 min) · Pergunta: (nome)

13. (de contato-01.md, "Perguntas em Aberto")
    - Resposta:
14. (de um cartão marcado como Talvez)
    - Resposta:
15. (de contato-02.md, se houver pergunta sem resposta)
    - Resposta:

## O que muda

- Cartões novos:
- Critérios de aceitação a ajustar: (cartão → o que muda)
- Restrições (candidatas a requisito não funcional):
- Perguntas que ficaram para o próximo encontro:

## Próximo encontro

- Data e canal:
```

Um exemplo de resposta da Parte A, com a ONG Raízes Urbanas:

```markdown
1. "Me conta, passo a passo, como você faz a inscrição nos mutirões hoje."
   - Resposta: "Eu abro um formulário e mando o link no grupo. Quando lota, eu
     fecho o formulário na mão. Às vezes esqueço, e aparece gente a mais."
```

A resposta mostra um caso de falha ("aparece gente a mais") que vira critério de aceitação: a inscrição fecha sozinha quando as vagas acabam.

---

## Checklist de saída

- [ ] O roteiro estava em `contato-03.md` antes da sessão, com no máximo 15 perguntas
- [ ] As quatro partes foram feitas, na ordem, dentro do tempo
- [ ] Cada resposta está registrada com as palavras do stakeholder
- [ ] Ninguém propôs solução nem prometeu funcionalidade
- [ ] A seção "O que muda" está preenchida
- [ ] O próximo encontro e o canal de contato estão combinados

---

## Depois da sessão

- As respostas da Parte A viram critérios de aceitação ou cartões novos. Um "quando dá errado" bem respondido costuma virar o critério de falha de uma história.
- As restrições da Parte C são candidatas a requisitos não funcionais. Elas ajudam a escolher os atributos de qualidade prioritários do projeto, trabalhados em [QUA-03 (Laboratório de qualidade: atributos prioritários e Definition of Done)](../qua/QUA-03-laboratorio-qualidade.md).
- O critério de sucesso da Parte B serve de referência nas demonstrações ao stakeholder: a equipe pode perguntar, a cada entrega, se o produto está chegando lá.
- As perguntas que não couberam abrem a pauta do próximo encontro.

---

*CIN0136 — Desenvolvimento de Software · CIn-UFPE*
