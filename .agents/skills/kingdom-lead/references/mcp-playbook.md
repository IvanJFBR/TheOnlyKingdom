# Playbook dos MCPs — The Only Kingdom

Guia compacto de acionamento dos 3 MCPs (`github`, `rpgmaker-mz`, `tiled`) e acesso em subagentes.
Consulte sob demanda ao planejar Issues ou redigir o **Prompt do Executor** dos Workers.

---

## 0. Regra Crítica para Subagentes (Acesso aos MCPs)

- Ao abrir um Worker via `invoke_subagent`, use **`TypeName: "self"`** (herda escrita + todos os MCPs) e **`Model: "flash"`** (padrão inicial) ou **`Model: "pro"` / `"inherit"`** (escalonamento).
- Se criar um tipo customizado com `define_subagent`, passe obrigatoriamente **`EnableMCPTools: true`** e **`EnableWriteTools: true`** (caso contrário o Worker não consegue chamar `tiled`, `rpgmaker-mz` nem `github`).
- Nunca use `Model: "flash_lite"` nem subagente `research` para tarefas que precisem editar arquivos ou chamar MCPs de escrita.

---

## 1. MCP `github` (Repositório `IvanJFBR/TheOnlyKingdom`)

| Ação | Tool | Uso prático |
| :--- | :--- | :--- |
| Consultar Épico / Issues | `list_issues`, `issue_read` | Ler apenas issues do Épico ativo (evitar varredura geral) |
| Criar / Atualizar / Fechar Issue | `issue_write` | Criar Épico pai, Sub-issues com Prompt do Executor, atualizar labels/estado |
| Hierarquia Épico → Sub-issue | `sub_issue_write` | Vincular cada Sub-issue ao Épico pai |
| Registrar revisão / QA / bloqueio | `add_issue_comment` | Reportar entregas, evidências (PNG/validação), escalonamento ou `needs-human` |
| Branches / PRs (se usar) | `create_branch`, `create_pull_request` | Fluxo opcional por Épico/Wave |

- **Dependências (`Blocked by` / `Blocks`):** declare no corpo da Issue e use a label `blocked` até todas as dependências estarem fechadas.

---

## 2. MCP `rpgmaker-mz` (`Redseb/rpgmaker-mz-mcp` — 128 tools)

> **Pré-requisito:** Editor do RPG Maker MZ **fechado** antes de qualquer escrita.
> **PROIBIÇÃO ABSOLUTA DE MAPEAMENTO NO RMMZ:** nunca use `paint_tiles`, `fill_area`, `paint_blueprint`, `place_object` ou `set_map_tile`. Todo mapa visual é feito exclusivamente no **Tiled** e exportado via `Tiled\tools\export_to_rmmz.ps1`. No `rpgmaker-mz`, `create_map` / `update_map` servem **apenas** para dimensões, árvore de mapas, BGM/BGS, encontros e parallax (`parallaxName: "!map<ID>"`, `parallaxShow: true`).

### Sequência padrão recomendada
1. **Conferir projeto:** `get_project` (ou `set_project` se precisar apontar para `C:/Users/Ivan/.gemini/antigravity/scratch/TheOnlyKingdom`).
2. **Leitura barata (economia de tokens):**
   - `list_names` (índices `{id, name}` sem baixar objetos inteiros)
   - `list_allocated_ids` + `next_free_id` (antes de reservar switches, variáveis e eventos comuns)
   - `list_assets` (verificar sprites/faces/áudio reais antes de referenciar)
   - `get_map` com `includeData: false` (metadados/eventos sem array gigante de tiles)
   - `scan_plugins` / `list_plugin_commands` (se for usar comandos de plugin)
3. **Escrita segura:**
   - **Banco de dados:** `batch_create` (múltiplos registros numa única escrita), `create_actor`, `create_class`, `add_class_learning`, `create_skill` / `create_damage_skill` / `create_healing_skill` / `create_buff_skill` / `create_state_skill`, `create_item`, `create_weapon`, `create_armor`, `create_state`, `create_enemy`, `create_troop`, `set_switch_name`, `set_variable_name`.
   - **Eventos & Cenas:** `create_npc` (sempre com `wrap: true` nos diálogos), `create_chest`, `create_transfer`, `set_event_page`, `create_common_event`, `call_common_event`, `create_move_route`, `set_movement_route`.
   - **Builders de comandos:** `build_show_text` (`wrap: true`), `build_show_choices`, `build_conditional_branch`, `build_control_switch`, `build_control_variable`, `build_change_gold`, `build_change_items`, `build_transfer_player`, `build_shop_processing`, `build_battle_processing` → aplicar com `insert_event_commands`.
   - Use `dryRun: true` antes de remoções (`delete_record`, `reset_table`) ou mudanças arriscadas.
4. **QA Obrigatório:** `validate_event` / `validate_project` + `validate_references` (+ `render_map` ou `run_playtest` para checagem visual/funcional).

---

## 3. MCP `tiled` (`sitapix/tiled-mcp-pro` — 52 tools)

> **Regra de ouro (escrita em 2 etapas):** exceto `tiled_create_map` e `tiled_create_checkpoint`, **toda mutação** exige `preview → apply` com `revision` travada.

### Sequência padrão recomendada
1. **Inspeção inicial:**
   - `tiled_list_files` (mapas/tilesets dentro do projeto)
   - `tiled_get_map_summary` (pegar `revision`, `dependencyRevisions`, árvore de camadas e `assetId` dos tilesets)
   - `tiled_get_tileset` + **`tiled_render_tileset_sheet`** (gera PNG numerado com os `localId` para o agente enxergar os tiles antes de pintar!)
2. **Planejar mutação (`preview`):**
   - Estrutura: `tiled_create_map`, `tiled_create_tileset`, `tiled_add_tileset_to_map`, `tiled_create_layer` (criar grupos `Below`, `Same`, `Above`, `System`).
   - Pintura / Objetos / Terreno: `tiled_preview_edits` (`setTiles`, `fillRegion`, `stampPattern`, `floodFill`, `copyRegion`, `replaceTiles`, `createObject`, `updateLayer`, etc.), `tiled_preview_shape`, `tiled_preview_generate`, `tiled_preview_scatter`, `tiled_preview_terrain`, `tiled_preview_automap`, `tiled_update_wangsets`.
   - Todas devolvem um `changeSetId`.
3. **Aplicar (`apply`):**
   - `tiled_apply_change_set` passando `changeSetId` + `expectedRevision`.
   - Para rollback seguro: `tiled_create_checkpoint` / `tiled_preview_checkpoint_restore`.
4. **QA Obrigatório:**
   - `tiled_validate` + `tiled_check_connectivity` + **`tiled_render_map`** (usa `tmxrasterizer.exe`) ou `tiled_render_preview` / `tiled_render_diff`.
5. **Exportação Obrigatória para o RPG Maker MZ (VisuStella `VisuMZ_5_TiledMZ.js`):**
   - O `tiled-mcp-pro` edita exclusivamente **`.tmj`** (`maps/Map<ID>.tmj`) e **`.tsj`** (`maps/<Nome>.tsj`).
   - O plugin `VisuMZ_5_TiledMZ.js` (já instalado e ativo) lê `./maps/Map<ID>.json` + tilesets `.json` em `maps/`.
   - **Sempre** ao finalizar/alterar um mapa no Tiled, execute o script oficial de exportação:
     ```powershell
     powershell -ExecutionPolicy Bypass -File Tiled\tools\export_to_rmmz.ps1 -MapId <ID>
     ```
     Ele converte `.tmj`/`.tsj` → `maps/Map<ID>.json` + `maps/<Tileset>.json`, garante `"image": "../img/tilesets/<Nome>.png"` e textura `≤ 1024×1024`, e gera `img/parallaxes/!map<ID>.png` via `tmxrasterizer.exe`. Depois disso, configure o container `data/MapXXX.json` via `rpgmaker-mz` (`update_map`: `width`, `height`, `parallaxName: "!map<ID>"`, `parallaxShow: true`).
