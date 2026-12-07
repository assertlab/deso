# ✏️ Exercícios Escolares

**CIN0136: Desenvolvimento de Software · CIn-UFPE**

---

> Esta pasta reúne os **Exercícios Escolares (EE) já aplicados** na disciplina, sempre acompanhados do respectivo **espelho de correção**. O objetivo é duplo: oferecer aos alunos mais um material de estudo e revisão, e disponibilizar a professores e profissionais um banco de questões comentadas que pode ser reutilizado e adaptado.
>
> Os Exercícios Escolares são as **provas** descritas em [docs/avaliacao.md](../docs/avaliacao.md#3-provas--40-2--20). Em 2026.2, o EE1 cobriu as Semanas 1–7; o EE2, todo o conteúdo do semestre. A segunda chamada de 2026.2, para quem perdeu uma das provas, reaproveitou questões do EE1 e do EE2. Não confundir com os Exercícios Individuais (EI1–EI4), que ficam em [`exercicios/`](../exercicios/).
>
> Em 2026.1, a disciplina teve duas provas dissertativas (EE1 e EE2) e uma segunda chamada no modelo somatório. A partir de 2026.2, as provas passaram a usar o modelo somatório com tipos paralelos.

---

## Avaliações publicadas

| Semestre | Avaliação | Data | Escopo | Formato | Prova | Espelho |
|----------|-----------|------|--------|---------|-------|---------|
| 2026.1 | [EE1](2026-1/EE1/) | 05/05/2026 | Semanas 1–7 | Dissertativa · 5 questões | [PDF](2026-1/EE1/CIN0136_2026_1_EE1.pdf) | [PDF](2026-1/EE1/CIN0136_2026_1_EE1_Espelho.pdf) |
| 2026.1 | [EE2](2026-1/EE2/) | 09/06/2026 | Semanas 8–12 | Dissertativa · 4 questões + 1 extra | [PDF](2026-1/EE2/CIN0136_2026_1_EE2.pdf) | [PDF](2026-1/EE2/CIN0136_2026_1_EE2_Espelho.pdf) |
| 2026.1 | [Segunda chamada](2026-1/SegundaChamada/) | 29/06/2026 | Todo o conteúdo do semestre | Somatório · 10 questões · versão única | [PDF](2026-1/SegundaChamada/CIN0136_2026_1_Segunda_Chamada.pdf) | [PDF](2026-1/SegundaChamada/CIN0136_2026_1_Segunda_Chamada_Espelho.pdf) |
| 2026.2 | [EE1](2026-2/EE1/) | 13/10/2026 | Semanas 1–7 | Somatório · 10 questões + 1 bônus · 4 tipos (A–D) | [PDF](2026-2/EE1/CIN0136_2026_2_EE1.pdf) | [PDF](2026-2/EE1/CIN0136_2026_2_EE1_Espelho.pdf) |
| 2026.2 | [EE2](2026-2/EE2/) | 17/11/2026 | Todo o conteúdo do semestre | Somatório · 10 questões + 2 bônus · 4 tipos (A–D) | [PDF](2026-2/EE2/CIN0136_2026_2_EE2.pdf) | [PDF](2026-2/EE2/CIN0136_2026_2_EE2_Espelho.pdf) |
| 2026.2 | [Segunda chamada](2026-2/SegundaChamada/) | 01/12/2026 | Todo o conteúdo do semestre | Somatório · 10 questões + 2 bônus · versão única, questões do EE1 e do EE2 | [PDF](2026-2/SegundaChamada/CIN0136_2026_2_Segunda_Chamada.pdf) | [PDF](2026-2/SegundaChamada/CIN0136_2026_2_Segunda_Chamada_Espelho.pdf) |

> Uma avaliação só é publicada aqui **depois** de aplicada e corrigida. As provas finais não são publicadas.

---

## O modelo somatório

Os Exercícios Escolares podem ser objetivos diretos, objetivos no modelo somatório ou mistos (objetivas + dissertativas); ver [docs/avaliacao.md](../docs/avaliacao.md#3-provas--40-2--20). O EE1, o EE2 e a segunda chamada de 2026.2 usaram o **modelo somatório com nota parcial**:

- Cada questão traz um cenário e de 4 a 7 alternativas (EE1: 5 a 7; EE2 e segunda chamada: 4 a 7).
- Cada alternativa vale uma potência de 2 conforme a sua posição: a 1ª vale 2, a 2ª vale 4, a 3ª vale 8, e assim por diante (2, 4, 8, 16, 32, 64, 128).
- O aluno marca as alternativas que julga verdadeiras e escreve a **soma** dos valores marcados.
- Correção de cada questão (vale 1,0 ponto):
  - marcou **qualquer alternativa falsa** → a questão vale 0,0;
  - marcou **só verdadeiras, mas não todas** → nota proporcional: (corretas marcadas ÷ total de corretas) × 1,0;
  - marcou **todas as corretas e nenhuma falsa** → 1,0.
- Questões bônus somam por cima, de modo que a nota pode passar de 10,0 (EE1: Q11; EE2 e segunda chamada: Q11 e Q12).

Como cada soma corresponde a uma única combinação de alternativas, o número escrito identifica exatamente o que foi marcado.

### Por que há "tipos" (A, B, C, D)?

Para turmas grandes, a mesma avaliação é aplicada em quatro tipos paralelos (a segunda chamada, com turma pequena, tem versão única). Eles cobrem os mesmos temas com o mesmo nível de dificuldade, mas diferem em pontos controlados:

| Tipo | O que muda em relação ao A |
|------|----------------------------|
| **A** | Versão base |
| **B** | Reordenação das alternativas (o gabarito numérico muda automaticamente) |
| **C** | Uma alternativa falsa substituída por outra mais sutil + reordenação |
| **D** | Um elemento do cenário é alterado de modo a inverter o valor de verdade de uma ou mais alternativas + reordenação. No EE1, isso mudou o número de corretas de algumas questões; no EE2, cada questão troca uma verdadeira por uma falsa e vice-versa, e as quatro versões mantêm o mesmo número de corretas |

O tipo D é o mais instrutivo para estudo: compare-o com o A e observe como **uma única mudança no contexto** torna verdadeira uma afirmação que antes era falsa (ou o contrário). É exatamente esse raciocínio, ler o cenário e não decorar a resposta, que a avaliação procura medir.

---

## Como estudar com este material

1. **Resolva antes de olhar o espelho.** Se a prova tiver tipos (A–D), escolha um; cronometre o tempo da prova (2026.2 — EE1: 2h; EE2 e segunda chamada: 1h40; 2026.1 — EE1 e EE2: 2h; segunda chamada: 1h50) e responda sem consulta, como na prova real.
2. **Corrija pelo espelho.** Para cada alternativa, o espelho indica se é verdadeira ou falsa e **por quê**. Leia as justificativas mesmo das alternativas que você acertou: acertar pelo motivo errado também é um erro. Nas provas dissertativas (EE1 e EE2 de 2026.1), o espelho traz uma resposta modelo por questão, não V/F.
3. **Resolva outro tipo da mesma questão**, principalmente o D, e veja se o seu raciocínio se sustenta quando o cenário muda.
4. **Leve para o projeto.** Os cenários são análogos fictícios ao projeto de extensão (ONG Raízes Urbanas) e ao estudo de caso PetFood. Pergunte-se onde a mesma decisão aparece no trabalho da sua equipe.

---

## Para professores e profissionais

Fique à vontade para usar, adaptar e redistribuir as questões, nos termos da licença [CC BY-NC-SA 4.0](../LICENSE) do repositório (atribuição, uso não comercial e compartilhamento pela mesma licença); agradecemos a citação da fonte. Algumas notas de uso:

- **Distratores plausíveis.** As alternativas falsas são inteiramente falsas (sem "premissa verdadeira + conclusão falsa"), mas costumam invocar princípios reais aplicados fora do seu domínio de validade.
- **Ruído informacional.** Os cenários incluem detalhes irrelevantes de propósito; filtrar o que importa faz parte da competência avaliada. O espelho identifica esses ruídos.
- **Reuso.** Como os gabaritos são públicos, recomenda-se reordenar alternativas ou aplicar a técnica do tipo D (mudar o cenário para inverter uma alternativa) antes de reutilizar uma questão.

---

## Estrutura da pasta

```
exercicios-escolares/
├── README.md                          ← Você está aqui
├── 2026-1/
│   ├── EE1/                           ← Dissertativa: README, prova e espelho
│   ├── EE2/                           ← Dissertativa: README, prova e espelho
│   └── SegundaChamada/                ← Somatório, versão única: README, prova e espelho
└── 2026-2/
    ├── EE1/
    │   ├── README.md                  ← Escopo, temas e guia da avaliação
    │   ├── CIN0136_2026_2_EE1.pdf          ← Prova (tipos A, B, C e D)
    │   └── CIN0136_2026_2_EE1_Espelho.pdf  ← Espelho de correção comentado
    ├── EE2/
    │   ├── README.md                  ← Escopo, temas e guia da avaliação
    │   ├── CIN0136_2026_2_EE2.pdf          ← Prova (tipos A, B, C e D)
    │   └── CIN0136_2026_2_EE2_Espelho.pdf  ← Espelho de correção comentado
    └── SegundaChamada/
        ├── README.md                  ← Origem das questões, temas e guia
        ├── CIN0136_2026_2_Segunda_Chamada.pdf          ← Prova (versão única)
        └── CIN0136_2026_2_Segunda_Chamada_Espelho.pdf  ← Espelho de correção comentado
```

---

*CIN0136 — Desenvolvimento de Software · CIn-UFPE*
