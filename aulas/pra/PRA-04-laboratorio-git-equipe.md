---
id: PRA-04
titulo: "Laboratório de Git em equipe: branches, pull requests e conflitos"
tipo: qui
publico: aluno
status: ativo
blocos: 1
pre_requisitos: [PRA-01]
stakeholder: nao
entregaveis:
  - "docs/equipe.md na main do repositório da equipe, com uma linha por integrante, cada uma entrando por um pull request próprio"
  - "Pelo menos um conflito resolvido e visível no histórico"
  - "Regra \"mudança na main só por pull request\" em docs/acordos.md"
fontes:
  - "Garcia, Engenharia de Software em Dimensões — Cap. 3 (seções 3.1–3.3): gestão de configuração e Git"
  - "Documentação do GitHub — About pull requests e Resolving a merge conflict (docs.github.com)"
---

# PRA-04 — Laboratório

## Laboratório de Git em equipe: branches, pull requests e conflitos

**CIN0136: Desenvolvimento de Software | CIn-UFPE**

---

Neste laboratório a equipe combina como o código entra no repositório: cada pessoa trabalha na sua branch, abre um pull request (PR), outra pessoa revisa, e só então a mudança vai para a `main`. Vocês também provocam um conflito de propósito e o resolvem, para que o primeiro conflito real não aconteça na véspera de uma entrega.

É um bloco de 50 minutos, com a equipe inteira no repositório da equipe. Cada pessoa usa o próprio computador.

---

## Objetivos

Ao final do laboratório, você será capaz de:

1. Criar uma branch a partir da `main` atualizada, com nome no padrão `tipo/descricao`
2. Fazer commits com mensagens no padrão Conventional Commits e enviá-los com `git push`
3. Abrir, revisar e fazer o merge de um pull request (no GitLab, merge request)
4. Resolver um conflito de merge no terminal e atualizar o pull request

---

## Pré-requisitos

- **[PRA-01 (Por que versionar? Fundamentos de Git)](PRA-01-fundamentos-git.md):** leitura prévia. O laboratório usa o modelo das três áreas (working directory, staging, repositório) e os conceitos de commit, branch e merge.
- **Repositório da equipe** no GitHub ou no GitLab do CIn, conforme a edição, com acesso de escrita para todas as pessoas da equipe.

> **No GitLab:** os comandos `git` deste roteiro valem sem mudança. O pull request se chama *merge request* (MR), e os botões têm outros nomes; cada passo da interface web tem o equivalente em [Plataforma Git: GitHub ou GitLab](../../projeto/plataforma-git.md).
- **No computador:** Git instalado e um terminal. O VS Code ajuda a resolver o conflito, mas não é obrigatório.

---

## Preparação (antes do laboratório)

Cada pessoa faz em casa. Problemas de acesso à plataforma tomam o bloco inteiro se ficarem para a aula.

1. Configure seu nome e e-mail no Git (uma vez por computador). Use o e-mail da sua conta na plataforma (GitHub ou GitLab):

   ```bash
   git config --global user.name "Seu Nome"
   git config --global user.email "seu-email@exemplo.org"
   ```

   Confira com `git config --global user.name` e `git config --global user.email`: cada um mostra o valor que você configurou.

2. Clone o repositório da equipe e entre na pasta. O endereço está no botão **Code** do repositório no GitHub (no GitLab, **Code → Clone with HTTPS**):

   ```bash
   git clone https://github.com/<organizacao>/<repositorio-da-equipe>.git
   cd <repositorio-da-equipe>
   git status
   ```

   Resultado esperado do `git status` (o Git pode responder em português, conforme a instalação):

   ```
   On branch main
   Your branch is up to date with 'origin/main'.

   nothing to commit, working tree clean
   ```

3. Confira que você consegue enviar para a plataforma:

   ```bash
   git push --dry-run
   ```

   Resultado esperado: `Everything up-to-date`. Se o terminal pedir senha e recusar a senha da sua conta, veja "Problemas comuns".

---

## Como a equipe trabalha neste laboratório

| Papel | Quem | O que faz |
|---|---|---|
| **Facilitador** | uma pessoa | Projeta a tela, abre o PR de exemplo, decide a ordem dos merges |
| **Revisor** | uma pessoa por PR, diferente de quem abriu | Lê o PR, aprova e faz o merge |
| **Todos** | cada pessoa | Abre o próprio PR e resolve o próprio conflito |

A regra do laboratório, que vale para o resto do projeto: **ninguém faz commit direto na `main`**.

---

## Bloco 1 (50 min) — Branch, pull request e conflito

### Abertura (5 min)

O professor pergunta: o que acontece quando duas pessoas mudam o mesmo arquivo ao mesmo tempo? A equipe escolhe o facilitador e confere que todos fizeram a preparação.

### Passo 1 — O pull request de exemplo (10 min)

O facilitador faz, com a tela projetada para a equipe. Os outros acompanham.

Atualize a `main` e crie uma branch:

```bash
git switch main
git pull
git switch -c docs/cria-equipe
```

Resultado esperado da última linha:

```
Switched to a new branch 'docs/cria-equipe'
```

Crie o arquivo abaixo. A tabela começa vazia; cada pessoa acrescenta a sua linha no Passo 2.

**Arquivo:** `docs/equipe.md`

```markdown
# Equipe

| Nome | Usuário na plataforma | O que faço bem | O que quero aprender |
|---|---|---|---|
```

Registre e envie:

```bash
git add docs/equipe.md
git commit -m "docs: cria a página da equipe"
git push -u origin docs/cria-equipe
```

Resultado esperado do commit (o código do commit varia):

```
[docs/cria-equipe a7b8fa4] docs: cria a página da equipe
 1 file changed, 4 insertions(+)
 create mode 100644 docs/equipe.md
```

O `push` termina com `branch 'docs/cria-equipe' set up to track 'origin/docs/cria-equipe'`. O `-u` liga a branch local à branch do GitHub: nos próximos envios desta branch, basta `git push`. O GitHub também mostra um link para abrir o pull request.

No GitHub (no GitLab: **Code → Merge requests → New merge request**, e o revisor usa a aba **Changes** e o botão **Approve**):

1. Na página do repositório, clique em **Compare & pull request** (ou vá em **Pull requests → New pull request** e escolha a branch).
2. Escreva um título (pode ser a mensagem do commit) e uma descrição de uma ou duas frases: o que muda e por quê.
3. Clique em **Create pull request**.

Agora o revisor, no computador dele:

1. Abre o PR e a aba **Files changed**. Lê o que mudou.
2. Clica em **Review changes**, escolhe **Approve** e confirma.
3. Clica em **Merge pull request** e depois em **Confirm merge**.
4. Clica em **Delete branch**: a branch já cumpriu seu papel.

Um commit com mensagem que começa por `docs:`, `feat:` ou `fix:` segue o padrão Conventional Commits, visto em PRA-01. O nome da branch segue a mesma ideia: `tipo/descricao`.

### Passo 2 — Cada pessoa no seu PR (15 min)

Agora todos, cada um no seu computador. Troque `<nome>` pelo seu primeiro nome, sem acento:

```bash
git switch main
git pull
git switch -c docs/equipe-<nome>
```

O `git pull` traz o `docs/equipe.md` que acabou de entrar na `main`:

```
Fast-forward
 docs/equipe.md | 4 ++++
 1 file changed, 4 insertions(+)
 create mode 100644 docs/equipe.md
```

Abra `docs/equipe.md` e acrescente **a sua linha no fim da tabela**. Por exemplo:

```markdown
| Ana | ana-gh | Organizar tarefas | Testes automatizados |
```

Registre e envie:

```bash
git add docs/equipe.md
git commit -m "docs: adiciona <nome> à página da equipe"
git push -u origin docs/equipe-<nome>
```

Abra o pull request no GitHub, como no Passo 1. **Não faça o merge ainda.** Cada PR tem um revisor diferente de quem o abriu; combinem quem revisa quem.

### Passo 3 — O conflito (15 min)

O facilitador escolhe a ordem dos merges. O primeiro PR é revisado e entra na `main` sem problema.

A partir daí, os outros PRs mostram no GitHub: **This branch has conflicts that must be resolved**. Todos acrescentaram uma linha no mesmo lugar do mesmo arquivo, e o Git não sabe qual vem primeiro. Ele não escolhe por vocês.

A próxima pessoa da ordem resolve no próprio computador, na própria branch:

```bash
git fetch origin
git merge origin/main
```

O `fetch` traz o que mudou no GitHub sem mexer nos seus arquivos. O `merge` tenta juntar a `main` atualizada na sua branch, e encontra o conflito:

```
Auto-merging docs/equipe.md
CONFLICT (content): Merge conflict in docs/equipe.md
Automatic merge failed; fix conflicts and then commit the result.
```

Confira o estado com `git status`:

```
On branch docs/equipe-bruno
Your branch is up to date with 'origin/docs/equipe-bruno'.

You have unmerged paths.
  (fix conflicts and run "git commit")
  (use "git merge --abort" to abort the merge)

Unmerged paths:
  (use "git add <file>..." to mark resolution)
	both modified:   docs/equipe.md
```

Abra `docs/equipe.md`. O Git marcou o trecho em conflito:

```
| Nome | Usuário na plataforma | O que faço bem | O que quero aprender |
|---|---|---|---|
<<<<<<< HEAD
| Bruno | bruno-gh | Desenho de telas | Backend com Express |
=======
| Ana | ana-gh | Organizar tarefas | Testes automatizados |
>>>>>>> origin/main
```

- Entre `<<<<<<< HEAD` e `=======` está a versão da sua branch.
- Entre `=======` e `>>>>>>> origin/main` está a versão que chegou da `main`.

Resolver é decidir o texto final e apagar as três linhas de marcação. Aqui, as duas linhas ficam, na ordem dos merges:

```
| Nome | Usuário na plataforma | O que faço bem | O que quero aprender |
|---|---|---|---|
| Ana | ana-gh | Organizar tarefas | Testes automatizados |
| Bruno | bruno-gh | Desenho de telas | Backend com Express |
```

> No VS Code, o arquivo em conflito mostra os botões **Accept Current Change**, **Accept Incoming Change** e **Accept Both Changes**. Eles só editam o texto; confira o resultado antes de seguir.

Marque o conflito como resolvido e conclua o merge:

```bash
git add docs/equipe.md
git commit --no-edit
git push
```

O `git status` entre o `add` e o `commit` mostra `All conflicts fixed but you are still merging.` O `--no-edit` usa a mensagem padrão do merge, sem abrir um editor:

```
[docs/equipe-bruno 95d882a] Merge remote-tracking branch 'origin/main' into docs/equipe-bruno
```

Depois do `push`, o PR deixa de mostrar o conflito. O revisor confere a aba **Files changed** (no GitLab, **Changes**; só a linha nova da pessoa deve aparecer), aprova e faz o merge.

A próxima pessoa da ordem repete o Passo 3: `git fetch origin`, `git merge origin/main`, resolve, `add`, `commit --no-edit`, `push`. Quem já resolveu um conflito ajuda a próxima pessoa.

> **Sua vez** *(opcional se o tempo apertar)*. Antes de resolver, rode `git merge --abort`. O arquivo volta ao estado de antes do merge, e `git status` mostra `nothing to commit, working tree clean`. Rode o `git merge origin/main` de novo e resolva. Saber desistir de um merge com segurança tira o medo do conflito.

### Fechamento (5 min)

Com todos os PRs na `main`, cada pessoa atualiza a sua cópia e olha o histórico:

```bash
git switch main
git pull
git log --oneline --graph
```

Resultado com três pessoas (os códigos variam; com mais gente, o desenho cresce):

```
*   c93834b Merge pull request #4 from equipe/docs/equipe-carla
|\  
| *   4c6b9e8 Merge remote-tracking branch 'origin/main' into docs/equipe-carla
| |\  
| |/  
|/|   
* |   f16fa97 Merge pull request #3 from equipe/docs/equipe-bruno
|\ \  
| * \   95d882a Merge remote-tracking branch 'origin/main' into docs/equipe-bruno
| |\ \  
| |/ /  
|/| |   
* | |   60667de Merge pull request #2 from equipe/docs/equipe-ana
|\ \ \  
| * | | d83a2ea docs: adiciona Ana à página da equipe
|/ / /  
| * / 4917b12 docs: adiciona Bruno à página da equipe
|/ /  
| * aa48a17 docs: adiciona Carla à página da equipe
|/  
*   04e0093 Merge pull request #1 from equipe/docs/cria-equipe
|\  
| * a7b8fa4 docs: cria a página da equipe
|/  
* b5146da docs: registros iniciais
```

Cada `Merge pull request` é um PR revisado. Cada `Merge remote-tracking branch` é um conflito resolvido por alguém.

Por fim, o facilitador abre um último PR, na branch `docs/regra-pr`, que registra a regra em `docs/acordos.md`. Acrescente esta linha à tabela da seção 4 (Como decidimos):

```markdown
| Como uma mudança entra na main? | Por pull request, revisado por outra pessoa da equipe |
```

e uma linha no "Histórico de mudanças", no fim do arquivo, com a data e o motivo. Se a equipe ainda não tem `docs/acordos.md`, crie o arquivo a partir do [template de acordos de equipe](../../projeto/acordos-equipe-template.md), com pelo menos a seção 4 preenchida. Esse PR segue o mesmo caminho dos outros: revisão por outra pessoa e merge.

---

## Entregável

No repositório da equipe:

- `docs/equipe.md` na `main`, com a linha de cada integrante;
- um pull request por pessoa, aprovado por outra pessoa da equipe;
- pelo menos um commit `Merge remote-tracking branch 'origin/main' into ...` no histórico (o conflito resolvido);
- a regra do pull request em `docs/acordos.md`.

---

## Critérios de conclusão

- [ ] Criei uma branch `docs/equipe-<nome>` a partir da `main` atualizada
- [ ] Abri um pull request, e outra pessoa da equipe o aprovou
- [ ] Revisei e fiz o merge do pull request de outra pessoa
- [ ] Resolvi um conflito (ou acompanhei de perto quem resolveu) e sei explicar as marcações `<<<<<<<`, `=======` e `>>>>>>>`
- [ ] `git log --oneline --graph` mostra o meu PR na `main`
- [ ] A regra do pull request está em `docs/acordos.md`

---

## Problemas comuns

| Sintoma | Causa provável | Solução |
|---|---|---|
| O terminal pede usuário e senha, e a senha da conta não funciona | O GitHub não aceita a senha da conta no terminal; o GitLab não a aceita com autenticação em dois fatores | Entre com a conta pelo VS Code (**Accounts → Sign in**), ou siga "Caching your GitHub credentials in Git" na documentação do GitHub. No GitLab, use um *personal access token* no lugar da senha |
| `Permission denied` ou `403` no `push` | Sem acesso de escrita ao repositório | Peça a quem criou o repositório para dar acesso de escrita a você |
| `Author identity unknown` no `commit` | Nome e e-mail não configurados | Faça o passo 1 da preparação |
| O `git commit` abriu uma tela estranha no terminal | Faltou `--no-edit` (ou `-m`) e o Git abriu o editor Vim | Digite `:wq` e `Enter` para salvar e sair |
| O commit foi feito na `main` | Faltou criar a branch antes de editar | Crie a branch agora (`git switch -c docs/equipe-<nome>`), envie e abra o PR; depois peça ajuda ao professor para corrigir a `main` local |
| `fatal: not a git repository` | O terminal está fora da pasta do repositório | Entre na pasta com `cd` |
| O PR mostra arquivos que você não mudou | A branch foi criada a partir de uma `main` desatualizada, ou de outra branch | Confira com `git log --oneline`; na dúvida, crie a branch de novo a partir da `main` atualizada |
| Depois do conflito, o arquivo ficou com `<<<<<<<` ou `>>>>>>>` | As marcações não foram apagadas | Apague as marcações, faça um novo commit e um novo `push` |
| Você se perdeu no meio do merge | — | `git merge --abort` volta ao estado de antes do merge |

---

## Para ir além

- **Proteger a `main`.** Em **Settings** do repositório, uma regra pode impedir push direto na `main` e exigir PR. Veja "About protected branches" na documentação do GitHub. No GitLab, a `main` já vem protegida; o ajuste fica em **Settings → Repository → Branch rules**.
- **Resolver pela web.** Para conflitos simples, o próprio PR tem o botão **Resolve conflicts** (no GitLab, na aba **Overview** do MR). Ele é prático, mas não funciona em todos os casos: aprenda primeiro pelo terminal.

---

## Referências

- Garcia, V. C. *Engenharia de Software em Dimensões*. ASSERT Lab, 2025. Cap. 3, seções 3.1–3.3.
- [GitHub Docs — About pull requests](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests)
- [GitHub Docs — Resolving a merge conflict using the command line](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts/resolving-a-merge-conflict-using-the-command-line)
- [GitLab Docs — Merge requests](https://docs.gitlab.com/user/project/merge_requests/)
- [Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/)
- Exercício relacionado: [EI1 — Portfólio Git](../../exercicios/EI1-portfolio-git.md)

---

## Espaço para anotações

&nbsp;

---

*CIN0136 — Desenvolvimento de Software · CIn-UFPE*
