# Índice de Épicos — The Only Kingdom (Aethelis)

> Fonte rápida para o Especialista (`kingdom-lead`) localizar épicos ativos sem varrer o GitHub inteiro.
> **Regra:** em caso de divergência, o GitHub (`IvanJFBR/TheOnlyKingdom`) é a fonte da verdade de status das issues — sincronize esta tabela ao detectar mudanças.

## Épicos Ativos
| Épico (GitHub) | Nome / Arco | Status | Wave Atual | Especificação | Observações |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `#70` | Builds Separadas (Steam limpa vs. Completa) | Implementado, aguardando aprovação | QA | Issue `#70` | `tools/build_editions.js`, `tools/audit_steam_build.js`, `config/editions.json` |
| `#69` | Multi-Idioma PT-BR / EN | Implementado, aguardando aprovação | QA | Issue `#69` | `Aethelis_Locale.js`, `data/aethelis_locale/en.json`, `tools/validate_locale.js` |
| `#36`–`#38` | Prólogo Parte 2 — Vilarejo 1, Opções/Afeição e Resgate da Liora | Implementado e revisado, aguardando playtest | QA | Issues `#36`–`#38` | Revisão de 2026-12-23: rotina, sequência de missões, travas e inimigos visíveis |
| `#9` | Sustentação — Correções e Ajustes Pós-Épico | Contínuo (`In Progress`) | Sob demanda | Issue `#9` | **0 sub-issues abertas** (`#29`, `#30` e `#32` concluídas em 2026-12-10 via PRs `#33`–`#35`) |

## Épicos Concluídos (Resumo Compacto)
- **`#1` Fundação — The Only Kingdom: Aethelis** (2026-12-05, `#2`–`#8`): 11 plugins, acervo base + `Aethelis_Protagonist`, DB/Selos + Boss `#6`, Overworld `Map001` (`120×90`).
- **`#11` Prólogo Parte 1 — Mundo Real & Chamado de Elaria** (2026-12-09, `#13`–`#20`, `#27`; polido em `#29`, `#30`, `#32`): DB/CEs `#6–#8`, 12 CGs (`816×624`), `Aethelis_CarEngine.ogg`, wrapper `Aethelis_Prologo_Moderno`, `Map002` (Cenas 0–8 + Name Input), `Map003` (Bairro Residencial) e `Map006` (Distrito Corporativo).
- **`#12` Prólogo Parte 2 — Reencarnação, Floresta & Vilarejo 1** (2026-12-09, `#21`–`#26`, `#28`, aprovado no playtest manual): `Map004` Floresta (Cena 9), `Map005` Vilarejo 1 provisório (Cena 10 Funeral + `[INÍCIO DA JOGABILIDADE]` + Quest Log), wrapper `Aethelis_Prologo_Vila`, conexões bidirecionais `Map005 ↔ Map004` e `Map005 ↔ Map001`.

## Mapa de Alocação Rápida (Anti-Colisão)
- **Mapas:** `Map001` Overworld (120×90, ts 1) · `Map002` Palco CG (17×13, ts 3, Start `(8,6)`) · `Map003` Bairro Residencial (36×22, ts 5) · `Map004` Floresta de Regalia (28×22, ts 2) · `Map005` Vilarejo 1 (40×32, ts 2) · `Map006` Distrito Corporativo (36×22, ts 5). `Map007`/`Map008` Casa da família (térreo/quartos) · `Map009` Porão · `Map010` Estalagem · `Map011` Igreja · `Map012` Caverna dos Bandidos · `Map013` Templo Escondido · `Map014` Casa da Clarice · `Map015` Ferraria.
- **Switches:** `#1–#20` Campanha Global (`#1–#18` nomeadas) · `#21–#30` Prólogo (`#21–#24` nomeadas). **Variáveis:** `#1–#10` (`#1–#5` nomeadas) · `#11–#15` Prólogo (`#11 PROLOGO_ETAPA`) · `#24 HORARIO_DO_DIA` · `#25 DIA_ATUAL` · `#31–#35` rotina e vez das missões. **Switches da vila:** `#26–#30` progresso, `#34` fim do Prólogo, `#35` Cenas +18, `#36` Conteúdo familiar, `#71–#75` rotina. **Reservado ao Ato I:** switches `#47–#64`, variável `#26`, CEs `#14–#15`.
- **Eventos Comuns:** `#1–#2` Selos (`#3–#4` reservados) · `#5` `UTIL_AVISO_EM_CONSTRUCAO` · `#6` `UTIL_CLEAR_CG` · `#7` `UTIL_TRANSICAO_ESCURA` · `#8` `PROLOGO_CENA_6A_NTR_MANUAL` · `#21` Mãe · `#22` Irmã · `#23` Padre · `#24` cama · `#25` resgate da Liora. Conferir `CommonEvents.json` antes de alocar.
- **Wrappers Visuais & Áudio:** `Aethelis_Protagonist`, `Aethelis_Prologo_Moderno`, `Aethelis_Prologo_Vila`, `Aethelis_Sovereigns`, `Aethelis_Cultists` + 12 CGs `img/pictures/PRO_*.png` (`816×624`) + `audio/se/Aethelis_CarEngine.ogg`.
- **DB Selos & Boss:** States `#31–#34`, Skills `#236–#242`, Enemy/Troop `#6`, Item `#31`. **Map001:** `EV1→Map005`, `EV2–EV4` placeholders Regalia.
