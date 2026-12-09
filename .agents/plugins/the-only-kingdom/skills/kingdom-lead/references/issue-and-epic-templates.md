# Templates de Épico, Sub-issues e Ondas (GitHub)

Repositório alvo: `IvanJFBR/TheOnlyKingdom`.
Use sempre `issue_write` para criar o Épico e as Sub-issues, e `sub_issue_write` para vincular cada Sub-issue ao Épico pai.

---

## 1. Critérios de Fatiamento de Épicos (Vertical Slicing)

**Regra de ouro:** um documento narrativo ou arco **NÃO** precisa virar um único Épico monolítico. Divida em múltiplos Épicos coesos seguindo **Vertical Slicing (INVEST)**:
- **Fatia jogável e testável ponta a ponta:** cada Épico deve entregar uma sequência clara que o usuário consegue abrir e validar no jogo (ex.: *Prólogo Parte 1: Mundo Real & Elaria* separado de *Prólogo Parte 2: Reencarnação, Floresta & Vilarejo 1*).
- **Tamanho saudável:** alvo de **4 a 10 sub-issues** por Épico. Se passar de ~10–12 sub-issues ou misturar cenários/domínios distintos (ex.: cidade moderna + vila medieval; exploração + dungeon/boss), divida em 2+ Épicos sequenciais.
- **Lore futuro separado:** cânones e referências de atos futuros vão para `docs/story/` — nunca inflam Épicos imediatos.

---

## 1.1 Convenção de Waves Lógicas & Agendamento DAG (Até 5 Workers)

> **REGRA CRÍTICA:** As **Waves** são **taxonomia organizacional**, **NUNCA uma barreira global de espera**.
> O despacho segue um **DAG (Grafo Acíclico Dirigido) com Priority Ready Queue** (até **`MAX_CONCURRENT_AGENTS = 5`**):
> - Se a Issue `#3` espera a `#2`, mas a `#7` não tem `Blocked by` aberto e não conflita em `File-Ownership` com os Workers ativos, **puxe a `#7` imediatamente**!
> - **Prioridade na Ready Queue:** (1) maior impacto no **Caminho Crítico** (mais issues downstream em `Blocks`), (2) micro-issues que liberam gargalos (`System.json`, `MapInfos.json`), (3) ordem de Wave.
> - **Desacoplamento de Gargalos:** quando um Épico tiver 2+ mapas, crie os esqueletos vazios (`create_map`) numa micro-issue rápida `[W1-MAPS-INIT]` no início do caminho crítico para liberar até **5 pinturas de `MapXXX.json` em paralelo**.

| Wave (Rótulo) | Tipo de Trabalho | Dependência Cirúrgica (`Blocked by`) | Paralelismo Real (DAG) |
| :--- | :--- | :--- | :--- |
| **Wave 1** | Fundação: Plugins, Assets/CGs/Placeholders, DB RMMZ (`System.json`, atores, itens, skills, CE) e esqueletos de mapas (`[W1-MAPS-INIT]`) | Apenas quando houver dependência real (ex.: skills dependem do plugin) | Sim — até 5 em paralelo se `File-Ownership` for disjunto (agrupe `System.json` em 1 issue; `MapInfos.json` em 1 issue) |
| **Wave 2** | Pintura nativa de mapas RMMZ (`data/MapXXX.json`: autotile, objetos, regiões) | Apenas `[W1-MAPS-INIT]` + eventual `[W1-ASSET]` daquele tileset específico | Sim — até 5 mapas distintos simultâneos (1 Worker por `MapXXX.json`) |
| **Wave 3** | Cenas, NPCs, diálogos, CGs (`Show Picture`), baús, transferências (`data/MapXXX.json`) | Apenas o respectivo Mapa da Wave 2 + DB/CGs efetivamente usados naquela cena | Sim — pode iniciar assim que **seu** mapa + DB/CGs estiverem prontos (sem esperar outros mapas!) |
| **Wave 4** | Integração, `validate_project`, `validate_references`, playtest headless, guia de CGs/docs | Todas as sub-issues funcionais do Épico | Sequencial (1 Worker + auditoria do Especialista) |

---

## 2. Governança Obrigatória (Project, Assignee e Labels)

Toda Issue (Épico ou Sub-issue) DEVE ser criada/mantida com:
- **Project:** Project `#1` (**`The Only Kingdom: Aethelis`**) com campo `Status` sincronizado (`Todo` / `In Progress` / `Done`).
- **Assignee:** `IvanJFBR`.
- **Labels (sempre combinar Wave + Domínio + Controle quando aplicável):**
  - **Wave / Tipo:** `epic`, `wave-1-foundation`, `wave-2-map`, `wave-3-scene`, `wave-4-qa`
  - **Domínio (filtro funcional):** `plugins` (plugin), `assets` (arte/áudio/tileset), `rmmz-db` (banco de dados/skills/inimigos), `rmmz-map` (mapa nativo), `rmmz-events` (eventos/cenas/NPCs), `story` (narrativa/Story Pack), `qa` (validação/testes)
  - **Controle:** `blocked`, `in-progress`, `escalated`, `needs-human`
  - **Rastreio de assets:** `placeholder` (issue usa asset provisório que será trocado na migração visual futura — ver `systemPatterns.md` §3.1)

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
- **Testes manuais do usuário executados e aprovados** (o Épico pai só é fechado no GitHub / movido para `Done` após o ok explícito do usuário).
- `.agents/memory/` atualizado pelo Especialista (`epicsIndex.md`, `activeContext.md`, `progress.md`).
```

---

## 4. Template de Sub-issue (Com Prompt Pronto do Executor)

**Título:** `[W2-MAP] Pintar mapa <Nome> (MapXXX)` *(use prefixos `[W1-PLUGIN]`, `[W1-ASSET]`, `[W1-CG]`, `[W1-DB]`, `[W1-MAPS-INIT]`, `[W1-TILES]`, `[W2-MAP]`, `[W3-SCENE]`, `[W4-QA]`)*

```markdown
## Contexto & Hierarquia
- **Épico:** #<epic_id>
- **Wave (rótulo):** Wave <1|2|3|4> *(execução orientada a DAG — não aguarda Wave inteira)*
- **Blocked by:** <#id1, #id2 ou "Nenhum">
- **Blocks:** <#id3, #id4 ou "Nenhum">
- **Prioridade no Caminho Crítico:** `<Alta (gargalo/fan-out) | Média | Folha>`
- **Modelo sugerido para o Worker:** `<flash | pro>` (nunca `flash_lite` / `low`)

## Varredura de Plugins & Assets
- **Plugins necessários:** `<já instalados ou issue bloqueante>`
- **Assets necessários:** `<já presentes em img/audio ou issue bloqueante>`

## Escopo Fechado de Arquivos (File-Ownership)
- **Permitido editar/criar:** `<lista exata de arquivos, ex.: data/Map002.json, data/MapInfos.json>`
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
  - **REGRA ABSOLUTA:** Mapas são criados e pintados **nativamente no RPG Maker MZ** (`data/MapXXX.json`) via `rpgmaker-mz`. **PROIBIDO** usar o MCP `tiled` ou reativar `VisuMZ_5_TiledMZ.js`.
  - Grade 48×48 px; folhas de tileset no padrão MZ (A1/A2 768×576, A3 768×384, A4 768×720, A5 384×768, B–E 768×768).
  - Camadas: `0` chão base · `1` sobreposição · `2` objetos B–E · `3` extras · `4` sombras · `5` Region ID (convenção de regiões em `systemPatterns.md`).
  - Nunca deixar tile transparente sozinho na camada 0 (conferir `describe_tile` → `transparent`).
  - Eventos: `wrap: true`, `build_*`, nunca autorun sem condição de saída.
  - **Troca de assets (systemPatterns §3.1):** papéis fixos com sprites/faces `Aethelis_*`; animações por ID documentado; efeitos repetidos via Evento Comum utilitário (`#5–#10`).

### Validação Obrigatória Antes de Reportar Conclusão
*(Consulte `mcp-playbook.md` ao montar este bloco para incluir a sequência exata do MCP.)*
- <Ex. Mapa:> `create_map`/`resize_map` → `get_tile_catalog`/`find_tile` → `fill_area`/`paint_tiles` → `object_tiles` + `place_object` → regiões (camada 5); validar com `check_passability` (entradas/caminhos críticos), `render_map` (PNG inspecionado) e `validate_project`.
- <Ex. RMMZ DB/Eventos:> Usar `list_names`/`list_allocated_ids`/`build_*`/`create_npc` (`wrap: true`); validar com `validate_event` / `validate_project`, `validate_references` e `render_map` / `run_playtest` (quando aplicável).

### Critérios de Aceite
- [ ] <Critério verificável 1>
- [ ] <Critério verificável 2>
- [ ] <Validações determinísticas 100% verdes, sem erros estruturais>
- [ ] Apenas arquivos do Escopo Fechado foram modificados
```
