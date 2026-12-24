# System Patterns & Convenções Técnicas

> Mantenha este arquivo **enxuto** (meta ≤ 90 linhas). Guarde apenas invariantes técnicos que impedem bugs graves.

## 0. REGRA ABSOLUTA — Mapas Nativos no RPG Maker MZ (desde 2026-12-05)
- **Pipeline oficial:** todo mapa é criado e pintado **diretamente no RPG Maker MZ** (`data/MapXXX.json`) via MCP `rpgmaker-mz` (ou pelo usuário no editor).
- **Tiled descontinuado:** `VisuMZ_5_TiledMZ.js` está **desativado** em `js/plugins.js`; arquivos antigos em `archive/tiled-pipeline/` (somente referência histórica). **PROIBIDO** usar o MCP `tiled` ou reativar o plugin sem decisão explícita do usuário.
- **Sequência obrigatória de mapa:**
  1. `get_tilesets` → escolher `tilesetId` (1 = Mapa do Mundo / modo world; 2 = Exterior; 3 = Interior; 4 = Calabouço).
  2. `create_map` (nome, `width`, `height`, `tilesetId`, `parentId`) ou `resize_map` se o mapa já existir.
  3. `get_tile_catalog` / `find_tile` → descobrir IDs reais (autotile base A1–A4 e tiles B–E).
  4. Chão e terrenos: `fill_area` / `paint_tiles` (autotile automático) nas camadas 0–1.
  5. Objetos multi-tile (casas, árvores, ruínas): `object_tiles` → `place_object` (camada 2 por padrão).
  6. Regiões: `fill_area` na camada 5 com o Region ID como `tileId`.
  7. QA: `check_passability` nas entradas/caminhos + `render_map` (PNG) + `validate_project`.
- **Mudanças grandes:** sempre rodar primeiro com `dryRun: true` e conferir o diff.
- `set_map_tile` (tile cru, sem autotile) só para correção pontual.

## 1. Escala, Camadas e Texturas
- **Grade:** `48×48 px` sempre.
- **Camadas do RMMZ (índice z):** `0` chão base (A1–A5) · `1` sobreposição de chão/autotile decorativo · `2` objetos B–E (padrão do `place_object`) · `3` objetos extras sobrepostos · `4` sombras · `5` Region ID.
- **Tiles transparentes:** nunca pintar tile transparente sozinho na camada 0 (gera "void"). Conferir com `describe_tile(tileId, tilesetId)` → `transparent`.
- **Folhas de tileset padrão MZ:** A1/A2 768×576, A3 768×384, A4 768×720, A5 384×768, B–E 768×768. Assets externos devem respeitar esses formatos e ser registrados em `data/Tilesets.json` (slots A1–E) com flags de passagem revisadas (`get_tile_flags` / `set_tile_flags`).

## 2. Convenção de Region IDs (camada 5)
- **Overworld (Map001):** `1` Regalia · `2` Feralis · `3` Sylvanel · `4` Celestia · `5` Eldorath · `6` Terras Oni (usados para encontros por bioma e travas futuras).
- **Mapas locais:** `10–19` encontros/zonas especiais · `20–29` bloqueios de eventos/NPC · `30+` livre por Épico (documentar no Épico).

## 3. Assets e Plugins
- **Varredura obrigatória:** antes de qualquer Épico/Issue, conferir `scan_plugins`, `js/plugins.js` e `list_assets`/`img`/`audio`. Recurso faltante = issue bloqueante `[W1-PLUGIN]` / `[W1-ASSET]`.
- **Créditos:** todo asset externo registrado em `docs/assets-credits.md` (autor, URL, licença, placeholder sim/não).
- **Plugins:** documentados em `docs/plugins-manifest.md` (arquivo, versão, autor, licença, ordem de carga, propósito).

## 3.1 Prontidão para Troca Global de Assets (alvo futuro: packs Winlu — sem compra agora)
- **Sprites/Faces/SV de papéis fixos:** sempre arquivos próprios `Aethelis_*.png` (wrapper, mesmo que cópia do RTP). **PROIBIDO** apontar atores/NPCs recorrentes direto para `Actor*`/`People*`/`Evil` etc. Troca futura = substituir o PNG mantendo nome e layout.
- **Animações:** skills usam IDs documentados em `docs/assets-credits.md` §4 (Selos: 51, 28, 41, 96, 45; boss: 102). Troca = editar `Animations.json`, nunca as skills.
- **Efeitos repetidos (SE, flash, transição, aviso, retrato):** via Evento Comum utilitário (faixa `#5–#10`) ou comando de plugin — nunca copiados evento a evento.
- **Mapas (não blindável 100%):** manter catálogo semântico nome→tileId em `docs/assets-credits.md` §3; na migração criar tilesets novos (`5+`) e remapear por script, sem sobrescrever os atuais.
- **Rastreio:** label `placeholder` nas issues que usam asset provisório + tabela "Substituição alvo" em `docs/assets-credits.md` §4. Épico de migração só é aberto quando o usuário decidir comprar (antes: piloto com 1 pack pequeno e confirmação da licença +18).

## 3.2 Padrão de CGs & Imagens Estáticas (`img/pictures/`)
- **Pasta & Formato:** sempre `img/pictures/<PREFIXO>_<ORDEM>_<slug>.png` em **`816×624 px`** (resolução nativa do jogo — exibição em `(0,0)` sem escala), permitindo substituição *drop-in* sem editar eventos.
- **Orquestração:** usar Picture ID `1` para fundo/CG principal (e ID `2` para sobreposição/crossfade) com transição limpa (`Fadeout`/`Show Picture`/`Fadein` ou Evento Comum utilitário).
- **Placeholders & `+18` Manual:** cenas `[ESPAÇO RESERVADO +18]` ou não geráveis recebem PNG placeholder `816×624` limpo (tela escura/preta) + entrada no catálogo permanente `docs/guides/cg-pictures-guide.md`.

## 4. Operação Segura dos MCPs
- **Editor RMMZ fechado:** nunca rodar escritas do MCP `rpgmaker-mz` com o editor do RPG Maker MZ aberto (evita sobrescrita). Se o usuário estiver editando um mapa no editor, aquele mapa fica travado para agentes.
- **Economia de tokens:** usar `list_names` / `get_map(..., includeData: false)` / `get_map_region` antes de leituras completas; usar `next_free_id` / `list_allocated_ids` antes de criar switches, variáveis ou eventos comuns.
- **Validação obrigatória antes de concluir:**
  - Mapas: `check_passability` (entradas, pontes, portas) + `render_map` (inspecionar PNG) + `validate_project`.
  - DB/Eventos: `validate_event` / `validate_project` + `validate_references` (+ `run_playtest` quando aplicável).
- **Lock de arquivos em paralelo:** nunca 2 agentes editando o mesmo `MapXXX.json`, `MapInfos.json` (criação de mapas = sequencial) ou mesmo arquivo de DB (`System.json`, `Tilesets.json`, `Skills.json`, etc.) simultaneamente.
- **Versionamento Git (1 Branch + 1 PR por Issue):** Workers nunca operam Git. Pós-QA, o Especialista cria `issue/<N>-<slug>`, commita apenas o `File-Ownership` da issue, abre PR (`Closes #<N>`) e faz merge (`--merge --delete-branch`) na `main` mantendo histórico rastreável e reversível por issue.
- **NPC com rotina:** um evento por local, com página condicionada a `VAR #31–#35` (calculadas por `Aethelis_Routine.js`); a fala fica em um único Evento Comum por NPC. Nunca gravar essas variáveis em eventos: mudar `VAR #24`, `VAR #25` ou o progresso.
- **Texto novo:** todo texto PT exige a chave EN correspondente; rodar `node tools/validate_locale.js` (0 erros, 0 avisos) após mexer em eventos, pois as chaves usam o índice do comando.
- **Eventos:** diálogos sempre com `wrap: true`; todo `Autorun` precisa de condição de saída (Self-Switch/Switch).
