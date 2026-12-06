# Épico #1 — Fundação de Aethelis (Especificação Técnica)

> Fonte da verdade das sub-issues do Épico de Fundação. Base narrativa: `docs/story/aethelis-base.md`.
> Blueprint permanente do Overworld (`Map001`): `docs/story/fundacao-aethelis/regions.md`.
> Pipeline de mapas: **RPG Maker MZ nativo** (ver `.agents/memory/systemPatterns.md`).
> **Status:** Concluído em 2026-12-05 (`#1`–`#8` fechadas e validadas em QA).

## Objetivo
Deixar o projeto pronto para receber o Prólogo e o Ato I: plugins essenciais, acervo de assets provisório, banco de dados base (sistema, flags de campanha, habilidades dos selos) e o **Mapa-Múndi macro** com os marcadores iniciais de Regalia, jogável do "Novo Jogo" até o Overworld.

## Faixas Reservadas (Anti-Colisão)
- **Map IDs:** `Map001` = Overworld "Aethelis" (reconstrução do mapa legado). Novos mapas do Ato I a partir de `Map002`.
- **Switches #1–#20** (Campanha Global):
  | ID | Nome | ID | Nome |
  | :-: | :--- | :-: | :--- |
  | 1 | `PROLOGO_CONCLUIDO` | 11 | `CELESTIA_GUARDIAO_DERROTADO` |
  | 2 | `ATO1_REGALIA_INICIADO` | 12 | `ELDORATH_DERROTA_ARAUTO` |
  | 3 | `CARTA_ACESSO_CAPITAL` | 13 | `ONI_MATRIARCA_CONQUISTADA` |
  | 4 | `REGALIA_SOBERANA_CONQUISTADA` | 14 | `ONI_GUARDIAO_DERROTADO` |
  | 5 | `REGALIA_GUARDIAO_DERROTADO` | 15 | `VONTADE_DO_REI_OBTIDA` |
  | 6 | `FERALIS_SOBERANAS_CONQUISTADAS` | 16 | `FINAL_HEROICO` |
  | 7 | `FERALIS_GUARDIAO_DERROTADO` | 17 | `FINAL_SOMBRIO` |
  | 8 | `SYLVANEL_SOBERANA_CONQUISTADA` | 18 | `VONTADE_REI_USADA_NA_BATALHA` |
  | 9 | `SYLVANEL_GUARDIAO_DERROTADO` | 19 | *(reservado)* |
  | 10 | `CELESTIA_SOBERANA_CONQUISTADA` | 20 | *(reservado)* |
- **Variáveis #1–#10:**
  - `1 ATO_ATUAL` (0 Prólogo · 1 Regalia · 2 Feralis · 3 Sylvanel · 4 Celestia · 5 Eldorath 1ª ida · 6 Terras Oni · 7 Clímax · 8 Epílogo)
  - `2 SELOS_DOMINADOS` (0–5) · `3 SOBERANAS_CONQUISTADAS` (0–6) · `4 ESCOLHA_FINAL` (0 nenhuma · 1 heroico · 2 sombrio) · `5 REGALIA_PROGRESSO` · `6–10` reservados.
- **Eventos Comuns #1–#4:** já declarados e vazios — disponíveis para lógica das habilidades dos selos.

## Sub-issues por Wave (Épico `#1`)
| Wave | Issue | Prefixo | Entrega | Blocked by | Arquivos (File-Ownership) |
| :-: | :-: | :--- | :--- | :--- | :--- |
| 1 | `#2` | `[W1-PLUGIN]` | Plugins essenciais + `docs/plugins-manifest.md` | — | `js/plugins/*`, `js/plugins.js`, `docs/plugins-manifest.md` |
| 1 | `#3` | `[W1-ASSET]` | Acervo gratuito provisório + `docs/assets-credits.md` | — | `img/tilesets/*`, `img/characters/*`, `img/faces/*`, `img/enemies/*`, `img/sv_enemies/*`, `data/Tilesets.json`, `docs/assets-credits.md` |
| 1 | `#4` | `[W1-DB]` Sistema | Título, switches/variáveis, ator protagonista, item-chave, veículos | — | `data/System.json`, `data/Actors.json`, `data/Classes.json`, `data/Items.json` |
| 1 | `#5` | `[W1-DB]` Selos | 6 habilidades + estados dos selos, boss Cavaleiro Mágico | `#2` | `data/Skills.json`, `data/States.json`, `data/Enemies.json`, `data/Troops.json`, `data/CommonEvents.json` |
| 2 | `#6` | `[W2-MAP]` | Overworld macro em `Map001` | `#3` | `data/Map001.json`, `data/MapInfos.json` |
| 3 | `#7` | `[W3-SCENE]` | Posição inicial, BGM, marcadores de Regalia (eventos placeholder) | `#4`, `#6` | `data/Map001.json`, `data/System.json` |
| 4 | `#8` | `[W4-QA]` | Validação integral + playtest + Memory Bank | `#2`..`#7` | `.agents/memory/*`, `docs/epics/01-fundacao.md` |

## Especificações-Chave

### [W1-DB] Sistema (`#4`)
- Título oficial: **`The Only Kingdom: Aethelis`**.
- Atores: substituir os 8 atores padrão por **1 ator "Protagonista"** (placeholder de nome/visual; usar `dryRun` em remoções) e grupo inicial só com ele.
- Item-chave: **"Carta de Acesso à Capital"** (tipo Key Item).
- Veículos: barco/navio/aeronave sem posição inicial (locomoção 100% a pé).
- Nomear switches #1–#18 e variáveis #1–#5 conforme a tabela acima (`set_switch_name` / `set_variable_name`).

### [W1-DB] Selos (Seção 4.2 da bíblia)
| Reino | Habilidade | Implementação base |
| :--- | :--- | :--- |
| Regalia | Escudo Anti-Hit-Kill (4 turnos) | Estado que resiste a efeitos de morte instantânea |
| Feralis | Golpe + Sangramento (5 turnos) | Skill de dano + estado com regeneração de HP negativa |
| Sylvanel | Regeneração (3 turnos) | Estado com regeneração de HP positiva |
| Celestia | Buff Sagrado + Velocidade (4 turnos) | Dano elemento sagrado + buff de AGI |
| Terras Oni | Purificação + Escudo (4 turnos) | Remove estados negativos + estado de redução de dano |
| Eldorath | Passiva Vontade do Rei | 1×/batalha revive com 100% HP (plugin da `[W1-PLUGIN]` ou `Aethelis_SealSkills.js`) |
- Boss **Cavaleiro Mágico** (inimigo + tropa) com battler placeholder existente; valores numéricos provisórios.

### [W2-MAP] Overworld (`Map001`, tileset 1 "Mapa do Mundo")
- **Dimensões:** `120×90` tiles; continente único com borda de mar ≥ 4 tiles; sem veículos.
- **Zonas macro (aprox.):** Regalia SO `x8–45, y55–85` · Feralis O/NO `x5–40, y15–55` · Sylvanel N `x35–85, y3–30` · Celestia L `x80–115, y20–55` (grande lago + ilha flutuante) · Eldorath centro `x48–72, y35–58` (solo rachado + castelo em ruínas) · Terras Oni SE `x75–112, y58–85` (carmesim/rocha/lava).
- **Regiões (camada 5):** 1 Regalia · 2 Feralis · 3 Sylvanel · 4 Celestia · 5 Eldorath · 6 Terras Oni.
- **Marcadores de Regalia (aprox.):** Vilarejo 1 `(12,62)` · Rio Divisor vertical em `x≈22` até a costa (com ponte/vau passável) · Vilarejo 2 `(30,66)` · Capital + porto `(36,78)` na costa.
- Demais reinos: apenas bioma/paleta, sem pontos de interesse.

### [W3-SCENE] Overworld
- Posição inicial do jogador ao lado do Vilarejo 1; BGM de overworld do RTP.
- Eventos placeholder nos 4 marcadores de Regalia (`Action Button`, texto "Em construção — Ato I", `wrap: true`), prontos para virar transfers quando os mapas do Ato I existirem.
- Encontros desativados até existirem inimigos do Ato I.
