# Progresso do Projeto

> Meta: ≤ 50 linhas. Agrupe entregas antigas em marcos curtos para não inflar leitura.

## Concluído
- [x] Pipeline de mapas migrado para **RPG Maker MZ nativo** (`VisuMZ_5_TiledMZ: false`; Tiled arquivado em `archive/tiled-pipeline/`).
- [x] Governança completa (`kingdom-lead` v2: Vertical Slicing, DAG Ready Queue até 5 Workers, delegação estrita, QA crítico + inspeção visual obrigatória, 1 Branch + 1 PR por Issue, padrão CG `816×624` drop-in, GitHub Project `#1`).
- [x] Cânone consolidado (`docs/story/aethelis-base.md`, `era-antiga-canon.md`, `visual-bible.md`, `lore-index.md`).
- [x] **Épico `#1` — Fundação (`#1`–`#8`, concluído 2026-12-05):** 11 plugins, acervo base, DB/Selos, Overworld `Map001` (`120×90`) e QA/playtest aprovados.
- [x] **Issue `#10` — Pesquisa de Asset Packs Pagos `+18` (2026-12-09):** `docs/guides/asset-packs-research.md` + PDF A5 mobile (`5` págs., `34/34` links HTTP 200; radar: **Winlu** e **Kokoro Reflections**).
- [x] **Épico `#11` — Prólogo Parte 1 (`#13–#20`, `#27`, concluído 2026-12-09):** DB/CEs `#6–#8`, 12 CGs (`816×624`), `Map002` (Cenas 0–8 + Name Input) e Mundo Real (`Map003`), aprovado nos testes manuais.
- [x] **Épico `#12` — Prólogo Parte 2 (`#21–#26`, `#28`, concluído 2026-12-09):** `Map004` Floresta (Cena 9), `Map005` Vilarejo 1 provisório (Cena 10 Funeral + `[INÍCIO DA JOGABILIDADE]` + Quest Log + conexões bidirecionais `Map005 ↔ Map004` e `Map005 ↔ Map001`), aprovado nos testes manuais.
- [x] **Sustentação Prólogo (`#29`, `#30`, `#32` em `#9`, 2026-12-10, PRs `#33`–`#35`):** refinamento das 3 CGs (`PRO_01`, `PRO_06B`, `PRO_10`), SE automotivo CC0 `Aethelis_CarEngine.ogg` e separação de Casa (`Map003`) e Distrito Corporativo (`Map006`) nas cutscenes de carro.
- [x] **Épicos `#36`–`#38`, `#69` e `#70` (2026-12):** casa da família, Vilarejo 1 jogável, resgate da Liora, inglês completo e builds Steam/Completa.
- [x] **Revisão do Prólogo Parte 2 (2026-12-23):** rotina por horário, sequência de missões, travas de porão/floresta/ponte, inimigos visíveis, perguntas no Novo Jogo e Carregar no menu (`prologo-parte2-opus-rev1`, aguardando playtest).
- [x] **Onda 2 do redesign Winlu (2026-12-24, `#107`/`#108`/`#110`/`#112`):** família/igreja, Ravena/ferreiro/Javali Alfa, Clarice, inimigos visíveis em Map004/Map012, locale EN e audit Steam PASS. Commit `78e4186`.
- [x] **Onda 3 do redesign Winlu (2026-12-24, `#111`):** clímax do Templo (enigma, Guardião, altar, gancho da ponte), locale EN, Steam PASS e builds locais Full/Steam. Sem commit; aguardando playtest.
- [x] **Bases de conhecimento (2026-12-24):** `docs/knowledge/` — design, arte/Winlu, engenharia, storytelling e criação de personagens (`CHARACTER_CREATION_KB.md`, 738 linhas). Sem commit.
- [x] **Map005 Anti-Caixote (2026-12-25):** igreja com frontão/torre/vitral e 5 casas com silhueta composta; KB §3.8. Sem commit; aguardando revisão visual.

## Backlog Macro
- [ ] **Épico `#9` — Sustentação:** contínuo sob demanda (0 sub-issues abertas no momento).
- [ ] **Ato I (Regalia):** `Rio → Vilarejo 2 → Capital`, mapas a partir de `Map016`.
- [ ] Atos II–V (Feralis, Sylvanel, Celestia, Eldorath, Terras Oni, Clímax e Epílogo).
- [ ] Migração visual futura (Winlu ou Kokoro Reflections — no radar, somente quando o usuário decidir comprar).
