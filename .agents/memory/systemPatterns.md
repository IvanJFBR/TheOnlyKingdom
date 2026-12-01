# System Patterns & Convenções Técnicas

> Mantenha este arquivo **enxuto** (meta ≤ 90 linhas). Guarde apenas invariantes técnicos que impedem bugs graves.

## 1. Escala e Texturas (RMMZ + Tiled)
- **Grade obrigatória:** `48×48 px` em todos os mapas e tilesets (nunca 32px).
- **Limite WebGL do RMMZ:** imagens de tileset **≤ 1024×1024 px** (folhas A2 decompostas em blocos de no máximo 16 autotiles, 768×768 px).
- **Gerador de Terrenos (Wang Sets):** `Tiled\tools\make_terrain_tileset.ps1 -Name <NomeDoTilesetA2>` (16 peças de canto com automação de bordas).

## 2. Regra Crítica de Caminhos do VisuStella (`VisuMZ_5_TiledMZ.js`)
- O plugin executa `paths.shift()` no campo `"image"` do tileset.
- **Obrigatório:** JSONs de tileset usados pelo jogo ficam diretamente em `maps/` referenciando `"../img/tilesets/<Nome>.png"`. Subpastas (`maps/tilesets/`) geram `"../../img/..."` e causam **404 in-game**.

## 3. Parallax de Alinhamento no Editor RMMZ
- Dimensões exatas: `(largura_tiles * 48) × (altura_tiles * 48)` (ex.: 17×13 → 816×624 px).
- Exportação CLI:
  ```powershell
  & "C:\Program Files\Tiled\tmxrasterizer.exe" --scale 1 maps\map1.json img\parallaxes\!map1.png
  ```
- Prefixo `!` trava o parallax na grade 1:1 (sem rolagem infinita).

## 4. Estrutura Padrão de Camadas no Tiled (Group Layers)
O VisuStella herda propriedades do grupo para as camadas filhas:
1. **`Below`** (`group`, `zIndex: 1` int): chão e terrenos abaixo dos personagens.
2. **`Same`** (`group`, `zIndex: 3` int): troncos, muros, móveis na altura do personagem.
3. **`Above`** (`group`, `zIndex: 4` int): copas, telhados acima dos personagens.
4. **`System`** (`group`, sem `zIndex`): `collision: "tile-base"`, `flags: "tile-base"`, `hiddenInGame: true`, `hideOnLevel: 1`, `level: 0`, `regionId: "tile-base"`, `terrainTag: "tile-base"`, `toLevel: "tile-base"`.

## 5. Operação Segura dos MCPs
- **Editor RMMZ fechado:** nunca rodar escritas do MCP `rpgmaker-mz` com o editor do RPG Maker MZ aberto (evita sobrescrita).
- **Economia de tokens:** usar `list_names` / `get_map(..., includeData: false)` / `tiled_get_map_summary` antes de leituras completas; usar `next_free_id` / `list_allocated_ids` antes de criar switches, variáveis ou eventos comuns.
- **Validação obrigatória antes de concluir:**
  - Tiled: `tiled_validate` + `tiled_check_connectivity` + `tiled_render_map` (ou `tiled_render_preview`).
  - RMMZ: `validate_project` + `validate_references` (+ `render_map` / `run_playtest` quando aplicável).
- **Lock de arquivos em paralelo:** nunca 2 agentes editando o mesmo `MapXXX.json`, mesmo mapa Tiled ou mesmo arquivo de DB (`System.json`, `Items.json`, etc.) simultaneamente.
