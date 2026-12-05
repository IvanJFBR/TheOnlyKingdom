# Project Brief — The Only Kingdom (Aethelis)

## Identidade
- **Projeto:** The Only Kingdom — **Aethelis** (RPG narrativo linear 2D +18)
- **Repositório GitHub:** `IvanJFBR/TheOnlyKingdom`
- **Motor:** RPG Maker MZ
- **Mapeamento:** Em revisão — Tiled (`VisuMZ_5_TiledMZ.js`) vs. RPG Maker MZ nativo (aguardando decisão do usuário)
- **Lore Macro:** Continente único **Aethelis** (Veias de Aethelis), 5 povos (Regalia, Feralis, Sylvanel, Celestia, Reino Oni) + ruínas centrais de Eldorath; campanha linear +18 contra Velaria/Arauto com 2 finais oficiais. Fonte: `docs/story/aethelis-base.md` e `docs/story/lore-index.md`.

## Ferramentas & MCPs Ativos
- **`github`:** Épicos, sub-issues, dependências, branches e PRs em `IvanJFBR/TheOnlyKingdom`.
- **`rpgmaker-mz`** (`Redseb/rpgmaker-mz-mcp` — 128 tools): Banco de dados, eventos, diálogos, switches/variáveis, validação de referências, render e playtest headless.
- **`tiled`** (`sitapix/tiled-mcp-pro` — 52 tools): Mapas, tilesets, camadas, Wang/terrenos, AutoMapping, validação, checkpoints e renderização via `tmxrasterizer.exe`.

## Regra de Governança
- A coordenação segue o plugin **`the-only-kingdom`** (skill **`kingdom-lead`** + `AGENTS.md`) em `.agents/plugins/the-only-kingdom/`, incluindo varredura obrigatória de plugins e assets em todo Épico/Issue.
