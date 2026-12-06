# Memory Bank & Context Governance Protocol

Protocolo obrigatório para continuidade entre sessões com **baixo consumo de tokens** e **zero perda de contexto**.

---

## 1. Estrutura & Orçamento de Tamanho (`.agents/memory/`)
| Arquivo | Conteúdo | Meta de Tamanho |
| :--- | :--- | :---: |
| `projectbrief.md` | Identidade, stack, repo GitHub, MCPs ativos | ≤ 25 linhas |
| `systemPatterns.md` | Invariantes técnicos imutáveis (48px, mapas nativos RMMZ, camadas/regiões, plugins/assets, MCPs) | ≤ 90 linhas |
| `epicsIndex.md` | Tabela enxuta de Épicos ativos/concluídos, Wave atual e mapas existentes | ≤ 50 linhas |
| `activeContext.md` | Estado exato atual, decisões recentes, próximo passo imediato | ≤ 45 linhas |
| `progress.md` | Marcos concluídos (resumidos) e backlog macro | ≤ 50 linhas |

> **Total alvo do Memory Bank inteiro:** ≤ 260 linhas. Nunca despeje lore extenso, logs de terminal ou listas longas de issues aqui — lore vai para `docs/story/` e detalhes de tarefas ficam nas Issues do GitHub.

---

## 2. Governança & Autoridade Exclusiva do Memory Bank
- **Apenas o Especialista Líder (`kingdom-lead`)** lê e tem **autorização exclusiva para atualizar** `.agents/memory/*`.
- **Subagentes / Workers NÃO leem e são estritamente PROIBIDOS de editar** `.agents/memory/*` (mesmo em issues `[W4-QA]`). O Especialista inclui no prompt da Issue apenas os trechos necessários (ou aponta 1 arquivo específico quando estritamente ligado à tarefa) e atualiza o Memory Bank pessoalmente após aprovar o QA.

---

## 3. Boot de Nova Sessão (Especialista)
1. Leia `activeContext.md`, `epicsIndex.md` e `systemPatterns.md` (e `projectbrief.md` se precisar confirmar visão geral/repo).
2. Se houver Épico ativo em `epicsIndex.md`, consulte apenas as issues abertas daquele Épico no GitHub para confirmar o estado real (GitHub vence em caso de divergência).
3. Confirme brevemente o estado atual e prossiga com o pedido do usuário.

---

## 4. Checkpoints Obrigatórios (Anti-Amnésia)
Atualize `.agents/memory/` **antes** de encerrar qualquer um destes marcos:
- Criação ou conclusão de um Épico ou mudança de Wave.
- Conclusão/aprovação de uma Issue importante ou bloqueio (`needs-human`).
- Nova convenção técnica descoberta (adicionar em `systemPatterns.md`).
- Conversa longa ou pedido de encerramento/handoff (recomende `/compact` ao usuário após salvar o Memory Bank).

### Regra de Compactação
- Ao atualizar `activeContext.md`, **substitua** o estado antigo em vez de acumular diário infinito.
- Ao concluir um Épico, mova-o para 1 linha em `epicsIndex.md` ("Épicos Concluídos") e 1 item em `progress.md`.
