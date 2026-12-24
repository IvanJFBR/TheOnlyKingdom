# Créditos e Mapeamento de Assets — The Only Kingdom: Aethelis

> Registro oficial de todos os assets adicionados/customizados na Wave 1 (`#3 [W1-ASSET]`) e guia de referência exato de tilesets, Region IDs e índices de personagens/faces/battlers para Wave 1 (`#5`), Wave 2 (`#6`) e Wave 3 (`#7`).

---

## 1. Resumo de Licenças & Conformidade (+18 / Comercial)
- **RPG Maker MZ RTP & Character Generator (Gotcha Gotcha Games / Kadokawa):** Uso comercial e não-comercial permitido (incluindo jogos adultos/+18, conforme legislação local e políticas de loja) exclusivamente dentro de projetos construídos no RPG Maker MZ; proibida a redistribuição avulsa de peças ou folhas fora do jogo. Edições, recolorizações e recomposições a partir do RTP/Generator são permitidas pelo EULA.
- **Bundled Steam DLCs Oficiais (`FantasyResourcePack`, `NpcResourcePack`):** Licenciados sob o mesmo EULA do RPG Maker MZ + atribuição aos autores listados nos respectivos `credit.txt`.
- **Conformidade Legal (+18):** Nenhum asset de criadores com restrição anti-NSFW (ex.: `Starbird`, `Avery`) foi utilizado neste projeto.

---

## 2. Inventário de Assets Adicionados / Customizados

### 2.1 Tilesets (`img/tilesets/*` e `data/Tilesets.json`)
| Arquivo | Tipo / Slot MZ | Dimensões | Autor | Fonte / URL | Licença | Placeholder | Uso / Bioma |
| :--- | :--- | :---: | :--- | :--- | :--- | :---: | :--- |
| `Aethelis_World_A2.png` (+ `.txt`) | `A2` (Tileset `1`, slot 1) | `768×576` | Gotcha Gotcha Games (derivado/recolorido de `World_A2.png`) | RPG Maker MZ RTP | RPG Maker MZ EULA | não | Base RTP preservada (`0..15,18..23,26..27,29`) + 7 slots remapeados (Feralis, Sylvanel, Eldorath, Terras Oni) |
| `Aethelis_World_D.png` (+ `.txt`) | `D` (Tileset `1`, slot 7) | `768×768` | Gotcha Gotcha Games / Equipe Aethelis (composto de `World_B`, `Outside_B/C`, `Vehicle.png` + pixel art) | RPG Maker MZ RTP | RPG Maker MZ EULA | sim | Objetos Overworld: tendas nômades 3 tamanhos (Feralis), barcos/farol/docas (Regalia), Árvore-Mundo/santuário (Sylvanel), santuário celeste (Celestia), Castelo Central em Ruínas (Eldorath), Cidadela/portão/lava (Terras Oni) |
| `Aethelis_Outside_D.png` (+ `.txt`) | `D` (Tileset `2`, slot 7) | `768×768` | Gotcha Gotcha Games / Equipe Aethelis (composto de `Outside_B/C`, `Vehicle.png` + pixel art) | RPG Maker MZ RTP | RPG Maker MZ EULA | sim | Objetos Ato I Regalia: pranchas de píer/doca, navios/barcos decorativos, cargas de porto, cercas, pontes, tendas de mercado, árvores variadas, pilares, altar e pedestal do Selo Oni |

### 2.2 Characters & Faces (`img/characters/*`, `img/faces/*`)
> **Nota:** Stock `img/characters/Actor1.png` e `img/faces/Actor1.png` seguem intactos. O Protagonista (Ator `#1`) usa o wrapper `Aethelis_Protagonist.png` (cópia de `Actor1` em `characters/`, `faces/` e `sv_actors/`), conforme §4.

| Arquivo | Dimensões (Chars / Faces) | Autor | Fonte / URL | Licença | Placeholder |
| :--- | :---: | :--- | :--- | :--- | :---: |
| `Soldiers.png` | `576×384` / `576×288` | Yutaro Tsuyuki (露木佑太郎) | RPG Maker MZ Steam DLC `FantasyResourcePack` (`https://www.freem.ne.jp/brand/5002`, `https://tsuyuking.booth.pm/`) | RPG Maker MZ DLC EULA | sim |
| `People_ex1.png` | `576×384` / `576×288` | おーぜろ (Ozero) | RPG Maker MZ Steam DLC `NpcResourcePack` | RPG Maker MZ DLC EULA | sim |
| `Aethelis_Sovereigns.png` | `576×384` / `576×288` | Gotcha Gotcha Games (composto via RMMZ Generator + chifres/asas em pixel art) | RPG Maker MZ Character Generator | RPG Maker MZ EULA | sim |
| `Aethelis_Cultists.png` | `576×384` / `576×288` | Gotcha Gotcha Games (composto via RMMZ Generator) | RPG Maker MZ Character Generator | RPG Maker MZ EULA | sim |
| `Aethelis_Prologo_Moderno.png` | `576×384` / `576×288` | Gotcha Gotcha Games (recortado/derivado de `SF_Actor1.png`, slot `4`) | RPG Maker MZ RTP | RPG Maker MZ EULA | sim |
| `Aethelis_Prologo_Vila.png` | `576×384` / `576×288` | Gotcha Gotcha Games (composto de `People1.png`, `People2.png`, `People4.png`) | RPG Maker MZ RTP | RPG Maker MZ EULA | sim |
| `Aethelis_Liora.png` (characters) | `576×384` | Gotcha Gotcha Games (composto via RMMZ Generator: `Body_p01`, `Clothing2_p13`, `RearHair1_p17`, `RearHair2_p13`, `FrontHair1_p13`, `AccB_p08`) | RPG Maker MZ Character Generator | RPG Maker MZ EULA | sim |
| `Aethelis_Fauna.png` (characters) | `864×576` | Gotcha Gotcha Games (recolorido/recortado de `Nature.png`) | RPG Maker MZ RTP | RPG Maker MZ EULA | sim |

### 2.3 Battlers (`img/enemies/*`, `img/sv_enemies/*`)
| Arquivo | Dimensões (`enemies` / `sv_enemies`) | Autor | Fonte / URL | Licença | Placeholder | Uso |
| :--- | :---: | :--- | :--- | :--- | :---: | :--- |
| `Soldier_male.png` | `244×324` / `216×288` | Yutaro Tsuyuki (露木佑太郎) | `FantasyResourcePack` (`https://www.freem.ne.jp/brand/5002`) | RPG Maker MZ DLC EULA | sim | Guardas de Regalia |
| `Soldier_female.png` | `298×280` / `264×248` | Yutaro Tsuyuki (露木佑太郎) | `FantasyResourcePack` (`https://www.freem.ne.jp/brand/5002`) | RPG Maker MZ DLC EULA | sim | Guardas de Regalia |
| `Scholar.png` | `220×300` / `200×260` | Yutaro Tsuyuki (露木佑太郎) | `FantasyResourcePack` (`https://www.freem.ne.jp/brand/5002`) | RPG Maker MZ DLC EULA | sim | Erudito / Cultista do Arauto |
| `CavaleiroMagico.png` | `418×284` / `334×226` | Gotcha Gotcha Games (variante arcana de `Blackknight.png`) | RPG Maker MZ RTP | RPG Maker MZ EULA | sim | Boss Guardião do Selo de Regalia (`#5`) |

### 2.4 Áudio (`audio/se/*`)
| Arquivo | Formato / Duração | Autor | Fonte / URL | Licença & Conformidade (+18 / Comercial) | Placeholder | Uso |
| :--- | :---: | :--- | :--- | :--- | :---: | :--- |
| `Aethelis_CarEngine.ogg` | OGG Vorbis, `44100 Hz`, mono, `~96 kbps` (`3.34 s`) | `kbnevel` (recorte/crossfade e normalização por Equipe Aethelis) | Freesound `#119829` — `Car_StartDriveAway.aif` (`https://freesound.org/people/kbnevel/sounds/119829/`) | **CC0 1.0 Universal** (`https://creativecommons.org/publicdomain/zero/1.0/`) — compatível com uso comercial e conteúdo +18 sem restrições | não | Partida + aceleração do carro nas cutscenes do Mundo Real (`Map003`, `EV001` págs. 1–3: Cenas 2, 5 e 7a) |

---

## 3. Mapeamento Exato para Implementação (Wave 1 `#5`, Wave 2 `#6`, Wave 3 `#7`)

### 3.1 Tilesets Configurados em `data/Tilesets.json`
- **Tileset `1` (`"Mapa do Mundo"`, `mode: 0`):** `["World_A1", "Aethelis_World_A2", "", "", "", "World_B", "World_C", "Aethelis_World_D", ""]`
- **Tileset `2` (`"Exterior"`, `mode: 1`):** `["Outside_A1", "Outside_A2", "Outside_A3", "Outside_A4", "Outside_A5", "Outside_B", "Outside_C", "Aethelis_Outside_D", ""]`

### 3.2 Overworld (`Map001`, `tilesetId: 1`) — Region IDs & Tile IDs por Bioma (para Wave 2 `#6`)
| Region ID | Bioma / Reino | Terreno Base (`A1`/`A2`, Camadas 0–1) | Objetos (`World_B` / `Aethelis_World_D`, Camada 2+) | Flags & Observações |
| :-: | :--- | :--- | :--- | :--- |
| `1` | **Regalia** | `Grassland A` (`2816`), `Grassland B` (`2912`), `Forest` (`3008`), `Road (Dirt/Paved)` (`3440`, `3824`), `Sea/Pond` (`2048`, `2432`) | `World_B`: Castles (`32..61`), Town/Village (`112..123`), Cave (`16,17`), Bridge (`24,25`) · `Aethelis_World_D`: `Regalia Sailing Ship` (`522,523,530,531`), `Rowboat` (`524`), `Pier H/V/Corner` (`525..527`), `Lighthouse` (`532/540`), `Small Sailboat` (`533`) | Vila 1 `(12,62)`, Rio `x≈22`, Vila 2 `(30,66)`, Capital + Porto `(36,78)`. Piers walkable (`1536`), barcos/farol sólidos (`1551` / topo `1552`). |
| `2` | **Feralis** | `Savanna Plains (Feralis)` (`3584`), `Savanna Low Scrub (Feralis)` (`3632`, `bush: true`), `Mountain (Sandstone)` (`3536`) | `Aethelis_World_D`: `Savanna Acacia` (`513`), `Baobab` (`514`), `Scrub Cluster` (`515`, `bush:true`), `Feralis Small Tent` (`516`, 1×1), `Feralis Medium Tent` (`517,518`, 2×1), `Oasis Palm` (`519`), `Feralis Large Tent` (`520,521,528,529`, 2×2) | Savana amarelo-alaranjada (NÃO deserto). Tendas em 3 tamanhos distintos (`1×1`, `2×1`, `2×2`). |
| `3` | **Sylvanel** | `Grassland A (Dark)` (`2864`), `Dense Emerald Forest (Sylvanel)` (`4160`, `bush: true`), `Pond` (`2432`) | `Aethelis_World_D`: `Sylvanel Elven Shrine` (`534`), `Sylvanel World-Tree` (`536,537,544,545`, 2×2 — copa `536,537` com `star: true`, tronco `544,545` sólido) | Floresta densa esmeralda + lagos, poucas montanhas. |
| `4` | **Celestia** | `Deep Sea` (`2096`) / `Sea` (`2048`), `Cloud (Land's End)` (`2720`), `Cloud` (`2768`), `Grassland A` (`2816`) sobre ilha | `World_B`: `Floating Continent` (`234,235,242,243`), `Shadow` (`250,251`) · `Aethelis_World_D`: `Celestia Cloud Bridge` (`535`, walkable), `Celestia Sky Sanctuary` (`538,539`, 2×1), `Celestia Garden Temple` (`546,547`, 2×1) | Grande lago azul com ilha flutuante suspensa sobre a água. |
| `5` | **Eldorath** | `Degraded Cracked Ground (Eldorath)` (`4256`, walkable `raw: 3584`), `Forest (Dead Trees)` (`3392`), `Poison Swamp` (`2240`) | `Aethelis_World_D`: `Eldorath Grand Ruined Castle` (`552..554,560..562`, 3×2 — topo `552..554` `star: true`, entrada central `561` walkable!), `Miasma Fissure` (`557`, walkable), `Dead Monolith` (`558`, sólido) | Chão degradado/rachado escuro + grande castelo em ruínas no centro do continente. |
| `6` | **Terras Oni** | `Crimson Plains (Terras Oni)` (`3968`), `Crimson Rock Mountain (Terras Oni)` (`4016`, sólido), `Crimson Arid Scrub (Terras Oni)` (`4304`, `bush: true`), `Lava` (`2336`) / `Rocky Land B (Lava)` (`3728`, `damage: true`) | `Aethelis_World_D`: `Terras Oni Ruined Citadel` (`555,556,563,564`, 2×2), `Oni Horned Gate` (`559`), `Oni Shrine Ruins` (`565`), `Crimson Boulders` (`566`), `Lava Vent` (`567`) | Terreno carmesim, vegetação árida baixa, predominância rochosa, ruínas e áreas de lava. |

### 3.3 Exterior Ato I (`tilesetId: 2` — `Aethelis_Outside_D`, Tile IDs `513..559`)
- **Porto & Docas (Capital):** `Harbor Dock Plank` (`513..517`, walkable), `Harbor Piling Post` (`518`), `Harbor Mooring Cleat` (`519`), `Harbor Sailing Galleon` (`520..522` velas `star: true`; `528..530` casco sólido), `Harbor Merchant Boat` (`523,524` `star: true`; `531,532` sólido), `Wooden Rowboat H/V` (`525,526`), `Port Cargo Stack` (`527`), `Port Fish Crate` (`533`), `Harbor Crane Post` (`534`), `Harbor Lantern Post` (`535`).
- **Vilarejos & Pontes:** `Stone/Wood Fences` (`536..539`, sólidos), `Wide Wood Bridge H/V` (`540,541`, walkable), `Market Stall Crimson/Azure` (`542,543`, sólidos), `Regalia Oak Tree` (`544,545` copa `star: true`; `552,553` tronco sólido), `Regalia Cypress Tree` (`546` copa `star: true`; `554` sólido), `Village Notice Board` (`556`), `Guard Weapon Rack` (`557`), `Campfire Pit` (`558`), `Stone Brazier` (`559`).
- **Ruína Oni (Ato I):** `Ancient Ruin Pillar` (`547` topo `star: true`; `555` base sólida), `Ancient Stone Altar` (`548`), `Oni Seal Pedestal` (`549`), `Broken Ruin Pillar` (`550`), `Rubble` (`551`).

### 3.4 Mapeamento de Personagens, Soberanas e Inimigos (Índices `0..7`)
| Papel Narrativo | Character (`img/characters/`) | Char Idx | Face (`img/faces/`) | Face Idx | Battler (`enemies/` & `sv_enemies/`) | Observações |
| :--- | :--- | :-: | :--- | :-: | :--- | :--- |
| **Protagonista** | `Actor1` (intacto p/ `#4`) / alt: `People_ex1` | `0` / `2` | `Actor1` / `People_ex1` | `0` / `2` | — | `Actor1.png` preservado intacto |
| **Protagonista (Mundo Real — Cenas 2, 5 e 7a)** | `Aethelis_Prologo_Moderno` | `0` | `Aethelis_Prologo_Moderno` | `0` | — | Homem adulto moderno em terno azul-marinho e gravata (wrapper slot `0`, derivado de `SF_Actor1` idx `4`) |
| **Carro Urbano Moderno (Prólogo `Map003`)** | `SF_Vehicle` | `0` | — | — | — | Carro urbano compacto amarelo (`SF_Vehicle.png`, índice `0` dentre `0..7`, 4 direções) |
| **Pai (Prólogo — Vila 1)** | `Aethelis_Prologo_Vila` | `0` | `Aethelis_Prologo_Vila` | `0` | — | Homem adulto/lenhador rústico (`People1` idx `4`) |
| **Mãe (Prólogo — Vila 1)** | `Aethelis_Prologo_Vila` | `1` | `Aethelis_Prologo_Vila` | `1` | — | Mulher adulta camponesa (`People1` idx `5`) |
| **Irmã (Prólogo — Vila 1)** | `Aethelis_Prologo_Vila` | `2` | `Aethelis_Prologo_Vila` | `2` | — | Jovem camponesa (`People1` idx `3`) |
| **Padre (Prólogo — Vila 1)** | `Aethelis_Prologo_Vila` | `3` | `Aethelis_Prologo_Vila` | `3` | — | Sacerdote/clérigo (`People2` idx `0`) |
| **Aldeão 1 — Ancião (Prólogo — Vila 1)** | `Aethelis_Prologo_Vila` | `4` | `Aethelis_Prologo_Vila` | `4` | — | Ancião da vila para funeral e praça (`People1` idx `6`) |
| **Aldeã 2 — Anciã (Prólogo — Vila 1)** | `Aethelis_Prologo_Vila` | `5` | `Aethelis_Prologo_Vila` | `5` | — | Senhora idosa da vila para funeral e praça (`People1` idx `7`) |
| **Aldeão 3 — Homem da Vila (Prólogo — Vila 1)** | `Aethelis_Prologo_Vila` | `6` | `Aethelis_Prologo_Vila` | `6` | — | Homem adulto medieval para funeral e praça (`People4` idx `6`) |
| **Aldeã 4 — Mulher da Vila (Prólogo — Vila 1)** | `Aethelis_Prologo_Vila` | `7` | `Aethelis_Prologo_Vila` | `7` | — | Mulher adulta de lenço para funeral e praça (`People4` idx `5`) |
| **Liora (sacerdotisa)** | `Aethelis_Liora` | `0` | `Aethelis_Liora` | `0` | — | Loira, olhos azuis, pele clara, vestes brancas com preto e dourado, tiara |
| **Animais visíveis (Floresta / Porão)** | `Aethelis_Fauna` | `0` lobo, `1` javali, `2` urso, `3` rato | — | — | `Lobo`, `Javali`, `Urso`, `Rato` | Inimigos visíveis de `Map004` e `Map009` |
| **Aldeões / NPCs Vila 1 & 2** | `People1`, `People2`, `People4`, `People_ex1` | `0–7` (`0–3` em `People_ex1`) | mesmos | `0–7` (`0–3` em `People_ex1`) | — | Chefe da vila: `People1` idx `6` ou `People2` idx `0` |
| **Guardas de Regalia** | `Soldiers` / `People3` | `0, 1` / `7` | `Soldiers` / `People3` | **`0, 2`** / `7` | `Soldier_male`, `Soldier_female`, `Gatekeeper` | **Atenção:** `faces/Soldiers.png` usa 2 slots por personagem (`char 0 -> face 0`, `char 1 -> face 2`, `char 2 -> face 4`) |
| **Cultistas do Arauto** | `Aethelis_Cultists` / `Evil` / `Soldiers` | `0–3` / `7` / `2` | `Aethelis_Cultists` / `Evil` / `Soldiers` | `0–3` / `7` / **`4`** | `Scholar`, `Sorcerer`, `Witch` | 4 variantes encapuzadas (roxo, carmesim, obsidiana, executor) + `Evil` idx `7` |
| **Rainha Humana (Regalia)** | `Aethelis_Sovereigns` (alt: `People3`) | `0` (`1`) | `Aethelis_Sovereigns` (alt: `People3`) | `0` (`1`) | — | Coroa real, vestido azul/ouro |
| **Rainha Felina (Feralis)** | `Aethelis_Sovereigns` (alt: `Nature`) | `1` (`4`) | `Aethelis_Sovereigns` (alt: `Nature`) | `1` (`4`) | — | Orelhas felinas (`BeastEars_p01`) + cauda (`Tail1_p04`) |
| **Rainha Canina (Feralis)** | `Aethelis_Sovereigns` | `2` | `Aethelis_Sovereigns` | `2` | — | Orelhas lupinas eretas (`BeastEars_p02`) + cauda (`Tail1_p02`) |
| **Rainha Elfa (Sylvanel)** | `Aethelis_Sovereigns` | `3` | `Aethelis_Sovereigns` | `3` | — | Orelhas pontudas longas (`Ears_p02`), vestido esmeralda/ouro, **sem asas** |
| **Rainha Celestial (Celestia)** | `Aethelis_Sovereigns` (alt: `Nature`) | `4` (`6`) | `Aethelis_Sovereigns` (alt: `Nature`) | `4` (`6`) | — | Asas emplumadas (`Wing1_p01` + asas no retrato) |
| **Matriarca Oni (Terras Oni)** | `Aethelis_Sovereigns` | `5` | `Aethelis_Sovereigns` | `5` | — | **Pele vermelha carmesim** (`grad_skin` row 22) + **chifres curvos visíveis** no sprite e na face |
| **Cavaleiro Mágico (Boss Regalia)** | `Evil` (alt: `People3`) | `6` (`6`) | `Evil` (alt: `People3`) | `6` (`6`) | `CavaleiroMagico` (ou `Blackknight`) | Par idêntico em `enemies/` (`418×284`) e `sv_enemies/` (`334×226`) |

---

## 4. Plano de Substituição Futura (Asset Swap — alvo: packs Winlu)

> Diretriz ativa (`systemPatterns.md` §3.1). Sem compra agora: esta tabela indica **onde** cada asset é trocado quando o investimento acontecer. Confirmar licença (+18) de cada pack antes da compra e fazer piloto com 1 pack pequeno.

| Asset / Grupo | Status | Substituição alvo | Ponto único de troca |
| :--- | :---: | :--- | :--- |
| `Aethelis_World_A2` / `Aethelis_World_D` (Tileset 1 — Overworld) | placeholder | Winlu (world/overworld, se houver) | Novo tileset `5+` + remapeamento de tileIds do `Map001` por script (catálogo §3.2) |
| `Aethelis_Outside_D` + `Outside_*` (Tileset 2 — Exterior Ato I) | placeholder | Winlu Exterior/Village | Novo tileset `5+` + remapeamento por mapa (catálogo §3.3) |
| `Aethelis_Protagonist` (characters / faces / sv_actors) | placeholder (cópia de `Actor1`) | Sprite do protagonista definitivo | Substituir os 3 PNGs mantendo nome e layout |
| `Aethelis_Prologo_Moderno` (characters / faces) | placeholder (derivado de `SF_Actor1` idx `4`) | Sprite e face modernos definitivos do protagonista | Substituir os 2 PNGs mantendo nome, dimensões (`576×384` / `576×288`) e slot `0` |
| `Aethelis_Prologo_Vila` (characters / faces) | placeholder (composto de `People1`, `People2`, `People4`) | Sprites e faces definitivos da família, padre e aldeões da Vila 1 | Substituir os 2 PNGs mantendo nome, dimensões (`576×384` / `576×288`) e índices `0..7` (§3.4) |
| `Aethelis_Liora`, `Aethelis_Fauna` (characters) | placeholder | Sprites definitivos da Liora e dos animais | Substituir os PNGs mantendo nome, dimensões e índices (§3.4) |
| `Aethelis_Sovereigns`, `Aethelis_Cultists` | placeholder | Sprites/faces definitivos | Substituir PNG mantendo nome e layout (índices §3.4) |
| `Soldiers`, `People_ex1` (DLC) | placeholder | Sprites definitivos | Migrar para wrapper `Aethelis_*` ao virar papel fixo em Épico futuro |
| Battlers (`CavaleiroMagico`, `Soldier_*`, `Scholar`) | placeholder | Battlers definitivos | Substituir PNG mantendo nome |
| Animações dos Selos/Boss (IDs `51`, `28`, `41`, `96`, `45`, `102`) | RTP | Animações definitivas | Editar entradas em `data/Animations.json` (skills `#236–#242` não mudam) |
| Efeitos repetidos (SE/avisos) | RTP | Áudio/efeitos definitivos | Eventos Comuns utilitários `#5–#10` |
