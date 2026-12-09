# Playbook dos MCPs — The Only Kingdom

Guia compacto de acionamento dos MCPs ativos (`github`, `rpgmaker-mz`) e acesso em subagentes.
Consulte sob demanda ao planejar Issues ou redigir o **Prompt do Executor** dos Workers.

> **MCP `tiled` descontinuado (2026-12-05):** o pipeline Tiled → VisuStella foi arquivado em `archive/tiled-pipeline/`. Não use ferramentas `tiled_*` sem decisão explícita do usuário.

---

## 0. Regra Crítica para Subagentes (Acesso aos MCPs)

- Ao abrir um Worker via `invoke_subagent`, use **`TypeName: "self"`** (herda escrita + todos os MCPs) e **`Model: "flash"`** (padrão inicial) ou **`Model: "pro"` / `"inherit"`** (escalonamento).
- Se criar um tipo customizado com `define_subagent`, passe obrigatoriamente **`EnableMCPTools: true`** e **`EnableWriteTools: true`** (caso contrário o Worker não consegue chamar `rpgmaker-mz` nem `github`).
- Nunca use `Model: "flash_lite"` nem subagente `research` para tarefas que precisem editar arquivos ou chamar MCPs de escrita.

---

## 1. MCP `github` (Repositório `IvanJFBR/TheOnlyKingdom`)

| Ação | Tool | Uso prático |
| :--- | :--- | :--- |
| Consultar Épico / Issues | `list_issues`, `issue_read` | Ler apenas issues do Épico ativo (evitar varredura geral) |
| Criar / Atualizar / Fechar Issue | `issue_write` | Criar Épico pai e Sub-issues (`parent_issue_number`) com Prompt do Executor |
| Hierarquia Épico → Sub-issue | `sub_issue_write` / `parent_issue_number` | Vincular cada Sub-issue ao Épico pai |
| Registrar revisão / QA / bloqueio | `add_issue_comment` | Reportar entregas, evidências, escalonamento ou `needs-human` |

- **Criação e edição de issues via `gh` CLI (preferencial):** o `issue_write` do MCP `github` tenta abrir formulário interativo (*elicitation*) que falha na UI. Use o **GitHub CLI (`C:\Program Files\GitHub CLI\gh.exe`)** já autenticado para:
  - Criar/editar/fechar issues com assignee e labels: `gh issue create --repo IvanJFBR/TheOnlyKingdom --assignee IvanJFBR --label "<wave>,<dominio>" ...`, `gh issue edit`, `gh issue close`, `gh issue comment`.
  - Vincular sub-issues ao Épico: `gh api --method POST repos/IvanJFBR/TheOnlyKingdom/issues/<parent>/sub_issues -F sub_issue_id=<int64_id>`.
  - Vincular ao **GitHub Project `#1` (`The Only Kingdom: Aethelis`, `PVT_kwHOAjQF9c4BuwRt`)** e sincronizar `Status` (`PVTSSF_lAHOAjQF9c4BuwRtzhszNjc` → `Todo: f75ad846`, `In Progress: 47fc9ee4`, `Done: 98236657`): `gh project item-add 1 --owner IvanJFBR --url <issue_url>` e `gh project item-edit --project-id PVT_kwHOAjQF9c4BuwRt --id <item_id> --field-id PVTSSF_lAHOAjQF9c4BuwRtzhszNjc --single-select-option-id <option_id>`.
  - **Fluxo obrigatório de Branch & PR por Issue (exclusivo do Especialista pós-QA):**
    1. `git checkout -b issue/<N>-<slug-curto>` (a partir da `main` atualizada; Workers nunca trocam branch).
    2. `git add <apenas arquivos do File-Ownership>` → `git commit -m "<tipo>(<escopo>): <resumo> (#<N>)"` → `git push -u origin issue/<N>-<slug-curto>`.
    3. `gh pr create --repo IvanJFBR/TheOnlyKingdom --base main --head issue/<N>-<slug-curto> --title "<título> (#<N>)" --body "Closes #<N>..."`
    4. `gh pr merge <pr_num> --repo IvanJFBR/TheOnlyKingdom --merge --delete-branch` → `git checkout main && git pull --ff-only`.
  - Use o MCP `github` (`list_issues`, `issue_read`) normalmente para leitura.
- **Dependências (`Blocked by` / `Blocks`):** declare no corpo da Issue e use a label `blocked` até todas as dependências estarem fechadas.

---

## 2. MCP `rpgmaker-mz` (`Redseb/rpgmaker-mz-mcp` — 128 tools)

> **Pré-requisito:** Editor do RPG Maker MZ **fechado** antes de qualquer escrita.

### 2.1 Leitura barata (economia de tokens)
- `get_project` / `set_project` (`C:/Users/Ivan/.gemini/antigravity/scratch/TheOnlyKingdom`)
- `list_names` (índices `{id, name}`), `list_allocated_ids` + `next_free_id` (switches/variáveis/eventos comuns)
- `list_assets` (sprites/faces/áudio reais antes de referenciar), `scan_plugins` / `list_plugin_commands`
- `get_map` com `includeData: false`, `get_map_region` para recortes

### 2.2 Mapeamento Nativo (Wave 2)
1. `get_tilesets` → `tilesetId` (1 Mapa do Mundo · 2 Exterior · 3 Interior · 4 Calabouço).
2. `create_map` (`name`, `width`, `height`, `tilesetId`, `parentId`) — **sequencial** (escreve `MapInfos.json`) — ou `resize_map` em mapa existente.
3. `get_tile_catalog` / `find_tile(query)` → IDs reais; `describe_tile(tileId, tilesetId)` para conferir sheet/transparência.
4. Chão/terreno: `fill_area` (retângulos) e `paint_tiles` (células) — autotile automático A1–A4. Camada 0 = base, 1 = sobreposição.
5. Objetos multi-tile B–E: `object_tiles(topLeftId, w, h)` → `place_object` (camada 2) — revisar `collision` retornado.
6. Regiões: `fill_area` com `layer: 5` e `tileId = <Region ID>` (convenção em `systemPatterns.md`).
7. Ajustes de passagem do tileset: `get_tile_flags` / `set_tile_flags` (somente na issue dona de `Tilesets.json`).
8. Encontros/BGM/nome: `update_map`, `set_encounters`.
9. **QA:** `check_passability` (entradas, pontes, portas, caminhos críticos) + `render_map` (abrir o PNG e inspecionar) + `validate_project`.
- Use `dryRun: true` em preenchimentos grandes antes de gravar. `set_map_tile` apenas para correções pontuais.

### 2.3 Banco de Dados (Wave 1)
- `batch_create` (múltiplos registros numa única escrita), `create_actor`, `create_class`, `add_class_learning`, `create_skill` / `create_damage_skill` / `create_healing_skill` / `create_buff_skill` / `create_state_skill`, `create_item`, `create_weapon`, `create_armor`, `create_state`, `create_enemy`, `create_troop`, `set_switch_name`, `set_variable_name`, `update_game_title`, `update_starting_position`, `set_party`.
- `delete_record` / `reset_table` sempre com `dryRun: true` primeiro.

### 2.4 Eventos & Cenas (Wave 3)
- `create_npc` (`wrap: true`), `create_chest`, `create_transfer`, `set_event_page`, `create_common_event`, `call_common_event`, `create_move_route`, `set_movement_route`.
- Builders: `build_show_text` (`wrap: true`), `build_show_choices`, `build_conditional_branch`, `build_control_switch`, `build_control_variable`, `build_change_items`, `build_transfer_player`, `build_battle_processing`, `build_picture` → aplicar com `insert_event_commands`.

### 2.5 QA Final (Wave 4)
- `validate_event` / `validate_project` + `validate_references` + `validate_assets` + `render_map` / `run_playtest`.
