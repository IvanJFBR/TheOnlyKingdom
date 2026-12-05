# Templates de Épico, Sub-issues e Ondas (GitHub)

Repositório alvo: `IvanJFBR/TheOnlyKingdom`.
Use sempre `issue_write` para criar o Épico e as Sub-issues, e `sub_issue_write` para vincular cada Sub-issue ao Épico pai.

---

## 1. Convenção de Waves e Bloqueios (Anti-Conflito)

| Wave | Tipo de Trabalho | Dependência (`Blocked by`) | Pode rodar em paralelo? |
| :--- | :--- | :--- | :--- |
| **Wave 1** | Fundação: Plugins necessários, Assets/Placeholders faltantes, DB RMMZ (atores, itens, skills, inimigos, switches/variáveis) + Tilesets/Terrenos base | Nenhuma | Sim, **apenas** se arquivos forem disjuntos (agrupe edições em `System.json` numa única issue!) |
| **Wave 2** | Mapas no Tiled (`maps/<nome>.json` ou `.tmj`) + parallax `!mapX.png` | Wave 1 (tilesets) | Sim — até 5 mapas diferentes em paralelo |
| **Wave 3** | Cenas, NPCs, diálogos, baús, transferências no RMMZ (`data/MapXXX.json`) | Respectivo Mapa da Wave 2 + DB da Wave 1 | Sim — máximo **1 Worker por `MapXXX.json`** |
| **Wave 4** | Integração, `validate_project`, `validate_references`, playtest headless, atualização de docs/Memory Bank | Todas as issues da Wave 3 | Sequencial (1 Worker ou revisão direta do Líder) |

---

## 2. Labels Recomendadas

- Tipo: `epic`, `wave-1-foundation`, `wave-2-map`, `wave-3-scene`, `wave-4-qa`
- Domínio: `story`, `tiled`, `rmmz-db`, `rmmz-events`, `plugins`, `assets`
- Controle: `blocked`, `needs-human`, `escalated`

---

## 3. Template do Épico (Issue Pai)

**Título:** `[EPIC] <Nome do Arco / Feature>`

```markdown
## Objetivo do Épico
<Resumo em 3–5 linhas do que este Épico entrega jogável no projeto.>

## Story Pack (Fonte da Verdade)
- Narrativa: `docs/story/<slug>/narrative.md`
- Regiões/Mapas: `docs/story/<slug>/regions.md`
- Cenas/Diálogos: `docs/story/<slug>/scenes.md`

## Faixas Reservadas (Anti-Colisão)
- **Map IDs:** `MapXXX`..`MapYYY`
- **Switches:** `#A`..`#B`
- **Variáveis:** `#C`..`#D`

## Varredura de Plugins & Assets (Gap Analysis)
- **Plugins já instalados utilizados:** `<lista ou "Nenhum extra">`
- **Plugins faltantes detectados:** `<lista + issue bloqueante [W1-PLUGIN] ou "Nenhum">`
- **Assets faltantes detectados (tilesets, sprites, faces, battlers, CGs, áudio):** `<lista + issue bloqueante [W1-ASSET] ou "Nenhum">`

## Plano de Waves & Sub-issues
### Wave 1 — Fundação
- [ ] #<id> — <título>
### Wave 2 — Mapas (bloqueada por Wave 1)
- [ ] #<id> — <título>
### Wave 3 — Cenas & Eventos (bloqueada por Wave 2 + Wave 1)
- [ ] #<id> — <título>
### Wave 4 — QA & Integração (bloqueada por Wave 3)
- [ ] #<id> — <título>

## Critério de Conclusão do Épico
- Todas as sub-issues fechadas e revisadas pelo Especialista.
- `validate_project` + `validate_references` sem erros estruturais.
- `.agents/memory/` atualizado (`epicsIndex.md`, `activeContext.md`, `progress.md`).
```

---

## 4. Template de Sub-issue (Com Prompt Pronto do Executor)

**Título:** `[W2-MAP] Criar mapa <Nome> (MapXXX)` *(use prefixos `[W1-PLUGIN]`, `[W1-ASSET]`, `[W1-DB]`, `[W1-TILES]`, `[W2-MAP]`, `[W3-SCENE]`, `[W4-QA]`)*

```markdown
## Contexto & Hierarquia
- **Épico:** #<epic_id>
- **Wave:** Wave <1|2|3|4>
- **Blocked by:** <#id1, #id2 ou "Nenhum">
- **Blocks:** <#id3, #id4 ou "Nenhum">
- **Modelo sugerido para o Worker:** `<flash | pro>` (nunca `flash_lite` / `low`)

## Varredura de Plugins & Assets
- **Plugins necessários:** `<já instalados ou issue bloqueante>`
- **Assets necessários:** `<já presentes em img/audio ou issue bloqueante>`

## Escopo Fechado de Arquivos (File-Ownership)
- **Permitido editar/criar:** `<lista exata de arquivos, ex.: maps/vila_norte.tmj, maps/vila_norte.json, img/parallaxes/!map2.png>`
- **Proibido tocar:** qualquer arquivo fora da lista acima.

---

## Prompt do Executor (Autossuficiente)
> *Instruções diretas para o subagente — não leia o Memory Bank inteiro; siga exatamente esta especificação.*

### Tarefa
<Descrição direta e sem ambiguidades do que construir.>

### Referências Exatas (leia apenas estes trechos)
- `docs/story/<slug>/<arquivo>.md` — seção `<Nome da Seção>`

### Invariantes Técnicos Obrigatórios
- <Copie apenas os invariantes aplicáveis de `.agents/memory/systemPatterns.md`, ex.:>
  - **REGRA ABSOLUTA:** Mapas são feitos **exclusivamente no Tiled** (`maps/Map<ID>.tmj`). **PROIBIDO** usar `paint_tiles`, `fill_area`, `paint_blueprint`, `place_object` ou `set_map_tile` no `rpgmaker-mz`.
  - Grade 48×48 px; texturas ≤ 1024×1024 px.
  - 4 Group Layers: `Below` (zIndex 1), `Same` (zIndex 3), `Above` (zIndex 4), `System` (metadados padrão).
  - Exportar sempre com `powershell -ExecutionPolicy Bypass -File Tiled\tools\export_to_rmmz.ps1 -MapId <ID>` (gera `maps/Map<ID>.json`, tilesets `maps/*.json` com `"../img/tilesets/..."` e parallax `img/parallaxes/!map<ID>.png`).
  - No `rpgmaker-mz`: atualizar apenas o container `data/MapXXX.json` (`width`, `height`, `parallaxName: "!map<ID>"`, `parallaxShow: true`) e eventos (`wrap: true`, `build_*`, nunca autorun sem condição de saída).

### Validação Obrigatória Antes de Reportar Conclusão
*(Consulte `mcp-playbook.md` ao montar este bloco para incluir a sequência exata do MCP.)*
- <Ex. Tiled:> Seguir `tiled_get_map_summary` → `tiled_preview_*` → `tiled_apply_change_set`; validar com `tiled_validate`, `tiled_check_connectivity` e `tiled_render_map` (PNG); rodar `Tiled\tools\export_to_rmmz.ps1 -MapId <ID>` com `ok: true` e sincronizar container `data/MapXXX.json`.
- <Ex. RMMZ:> Usar `list_names`/`list_allocated_ids`/`build_*`/`create_npc` (`wrap: true`); validar com `validate_event` / `validate_project`, `validate_references` e `render_map` (quando aplicável).

### Critérios de Aceite
- [ ] <Critério verificável 1>
- [ ] <Critério verificável 2>
- [ ] <Validações determinísticas 100% verdes, sem erros estruturais>
- [ ] Apenas arquivos do Escopo Fechado foram modificados
```
