# Plataforma Git: GitHub ou GitLab

**CIN0136: Desenvolvimento de Software · CIn-UFPE**

---

> **Para que serve:** o repositório e o quadro da equipe ficam no GitHub ou no GitLab do CIn, conforme a edição da disciplina. A página do semestre diz qual plataforma vale. Os roteiros das aulas descrevem o fluxo no GitHub. Se a sua turma usa o GitLab, os comandos `git` são os mesmos; o que muda são os nomes e os menus da interface web. Use a tabela abaixo para traduzir cada passo.
>
> As telas mudam com o tempo. Se um menu não estiver onde a tabela diz, procure pelo nome na documentação oficial (links na coluna **Fonte**).

---

## 1. Equivalências

Os recursos do GitLab listados aqui existem no plano gratuito, que é o do GitLab do CIn. Os rótulos `pontos-N`, `mvp-…` e `moscow-…` são **convenção da disciplina**, não da documentação do GitLab: a documentação só confirma que rótulos existem no plano gratuito e que **Weight** e campos personalizados são pagos.

| Conceito | GitHub | GitLab | Fonte (GitLab) |
|---|---|---|---|
| Pedido para integrar uma branch | Pull request (PR) | Merge request (MR), em **Code → Merge requests** | [Merge requests](https://docs.gitlab.com/user/project/merge_requests/) |
| Endereço para clonar | Botão **Code** do repositório | Botão **Code** da página do projeto → **Clone with HTTPS** | [Clone a Git repository](https://docs.gitlab.com/topics/git/clone/) |
| Abrir o pedido | **Compare & pull request**, ou **Pull requests → New pull request** | **Code → Merge requests → New merge request** → escolha a branch de origem e a de destino → **Compare branches and continue** → **Create merge request** | [Create a merge request](https://docs.gitlab.com/user/project/merge_requests/creating_merge_requests/) |
| Comentar linhas como revisão | Aba **Files changed** → **+** na linha → **Start a review**; enviar em **Review changes** | Aba **Changes** → passar o mouse no número da linha → **Start a review**; enviar em **Your review → Submit review** | [Merge request reviews](https://docs.gitlab.com/user/project/merge_requests/reviews/) |
| Aprovar o pedido | **Review changes → Approve** | Botão **Approve** no MR (no plano gratuito, a aprovação é opcional e pede o papel Developer) | [Merge request approvals](https://docs.gitlab.com/user/project/merge_requests/approvals/) |
| Apagar a branch depois do merge | **Delete branch** | Ao criar o MR, marque **Delete source branch when merge request is accepted** | [Merge requests](https://docs.gitlab.com/user/project/merge_requests/) |
| Ver as mudanças do pedido | Aba **Files changed** | Aba **Changes** do MR | [Changes in merge requests](https://docs.gitlab.com/user/project/merge_requests/changes/) |
| Abrir o arquivo inteiro na versão do pedido | Três pontos do arquivo → **View file** | Menu ⋮ no cabeçalho do arquivo, na aba **Changes** → **View file @ &lt;commit&gt;** | [Changes in merge requests](https://docs.gitlab.com/user/project/merge_requests/changes/) |
| Resolver um conflito simples pela web | Botão **Resolve conflicts** no PR | Botão **Resolve conflicts** na aba **Overview** do MR (**Use ours**, **Use theirs** ou **Edit inline**) | [Merge conflicts](https://docs.gitlab.com/user/project/merge_requests/conflicts/) |
| Quadro Kanban | GitHub Projects, modelo **Board** | **Plan → Issue boards** (ver a seção 2) | [Issue boards](https://docs.gitlab.com/user/project/issue_board/) |
| Colunas do quadro | Opções do campo **Status** | Listas por rótulo (**New list**), mais as listas fixas **Open** e **Closed** | [Issue boards](https://docs.gitlab.com/user/project/issue_board/) |
| Estimativa dos cartões | Campo numérico no projeto | Rótulos `pontos-1`, `pontos-2`, `pontos-3`, `pontos-5`, `pontos-8`, por convenção da disciplina (o campo **Weight** é pago) | [Labels](https://docs.gitlab.com/user/project/labels/), [Weight](https://docs.gitlab.com/user/work_items/weight/) |
| Campo de seleção nos cartões (MVP, MoSCoW) | Campo do tipo seleção no projeto | Um rótulo por opção, com prefixo, por convenção da disciplina: `mvp-sim`, `mvp-nao`, `mvp-talvez`; `moscow-must`, `moscow-should`, `moscow-could`, `moscow-wont` (campos personalizados são pagos) | [Labels](https://docs.gitlab.com/user/project/labels/) |
| Dar acesso ao repositório | **Settings → Collaborators** (numa organização, **Collaborators and teams**) → **Add people** | **Manage → Members → Invite members** | [Members of a project](https://docs.gitlab.com/user/project/members/) |
| Papel que só lê, clona e comenta | **Read** (só em organizações) | **Reporter**: lê, clona e comenta no MR; não faz push nem abre MR | [Roles and permissions](https://docs.gitlab.com/user/permissions/) |
| Papel que faz push nas branches de trabalho | **Write** | **Developer** | [Roles and permissions](https://docs.gitlab.com/user/permissions/) |
| Convite para o repositório | Chega por e-mail e em github.com/notifications | Convite por endereço de e-mail chega por e-mail; quem é adicionado pelo usuário já entra como membro | [Members of a project](https://docs.gitlab.com/user/project/members/) |
| Proteger a `main` | **Settings → Branches** (regra de proteção) | A branch padrão já vem protegida. Ajuste em **Settings → Repository → Branch rules**: em **Allowed to push and merge**, escolha **No one** para exigir MR | [Protected branches](https://docs.gitlab.com/user/project/repository/branches/protected/) |
| Ver as tags | **Code → Tags** | **Code → Tags** | [Tags](https://docs.gitlab.com/user/project/repository/tags/) |
| Histórico de commits | Aba **Commits** | **Code → Commits** | [Tags](https://docs.gitlab.com/user/project/repository/tags/) (cita o menu) |
| Commits por pessoa | **Insights → Contributors** | **Analyze → Contributor analytics** | [Contributor analytics](https://docs.gitlab.com/user/analytics/contributor_analytics/) |
| Template de issue | Pasta `.github/ISSUE_TEMPLATE/` | Pasta `.gitlab/issue_templates/`, arquivos `.md` na branch padrão | [Description templates](https://docs.gitlab.com/user/project/description_templates/) |
| Template de PR / MR | Arquivo `.github/PULL_REQUEST_TEMPLATE.md` | Pasta `.gitlab/merge_request_templates/`; um arquivo `Default.md` preenche todo MR novo | [Description templates](https://docs.gitlab.com/user/project/description_templates/) |
| Senha no terminal (HTTPS) | Não aceita a senha da conta; entre pelo VS Code ou use um token | Com autenticação em dois fatores, não aceita a senha; use um *personal access token* ou entre pelo VS Code | [Two-factor authentication](https://docs.gitlab.com/user/profile/account/two_factor_authentication/) |
| Diagramas Mermaid em `.md` | Desenha blocos ` ```mermaid ` | Desenha blocos ` ```mermaid ` | [GitLab Flavored Markdown](https://docs.gitlab.com/user/markdown/) |

---

## 2. O quadro Kanban no GitLab

No GitLab, cada cartão do quadro é uma *issue*, e cada coluna é uma lista ligada a um rótulo. Mover o cartão de coluna troca o rótulo.

1. Em **Manage → Labels**, crie os rótulos das colunas: `Backlog`, `A fazer`, `Fazendo` e `Em revisão`. Crie também os rótulos de estimativa, convenção da disciplina (`pontos-1`, `pontos-2`, `pontos-3`, `pontos-5`, `pontos-8`) e o rótulo `treino`, se a aula pedir. Os campos de seleção que as aulas pedem depois (MVP, MoSCoW) também viram rótulos, como na tabela acima.
2. Abra **Plan → Issue boards**. Para cada rótulo de coluna, use **New list** e escolha o rótulo, na ordem do fluxo.
3. A lista **Closed**, sempre à direita, faz o papel de **Feito**: fechar a issue é aceitá-la. A lista **Open**, sempre à esquerda, mostra issues abertas sem rótulo de coluna; deixe-a vazia.
4. Para estimar, aplique ao cartão um único rótulo `pontos-N`. Vale o mesmo para os rótulos de campo: um só `mvp-…` e um só `moscow-…` por cartão.

---

*CIN0136 — Desenvolvimento de Software · CIn-UFPE*
