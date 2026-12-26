# Índice de Épicos — The Only Kingdom (Aethelis)

> Fonte rápida para o Especialista (`kingdom-lead`) localizar épicos ativos sem varrer o GitHub inteiro.
> **Regra:** em caso de divergência, o GitHub (`IvanJFBR/TheOnlyKingdom`) é a fonte da verdade de status das issues — sincronize esta tabela ao detectar mudanças.

## Épicos Ativos
| Épico (GitHub) | Nome / Arco | Status | Wave Atual | Especificação | Observações |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `#100` | Redesign do Prólogo — Narrativa, Quests e Espaços +18 | Onda 3 no disco, aguardando playtest | wave-3-scene | `#106`–`#108`, `#112` | Branch `feat/prologue-redesign-winlu`. Onda 2 commitada (`78e4186`) |
| `#101` | Redesign do Prólogo — Combate Tático e Clímax | `#111` implementada, aguardando playtest | wave-3/4 | `#109`–`#111` | `#109`/`#110` concluídas. `#111` no disco, sem commit |
| `#70` | Builds Separadas (Steam limpa vs. Completa) | Implementado, aguardando aprovação | QA | Issue `#70` | `tools/build_editions.js`, `tools/audit_steam_build.js`, `config/editions.json` |
| `#69` | Multi-Idioma PT-BR / EN | Implementado, aguardando aprovação | QA | Issue `#69` | `Aethelis_Locale.js`, `data/aethelis_locale/en.json`, `tools/validate_locale.js` |
| `#9` | Sustentação — Correções e Ajustes Pós-Épico | Contínuo (`In Progress`) | Sob demanda | Issue `#9` | **0 sub-issues abertas**. Map005 Anti-Caixote no disco (2026-12-25), sem commit |

## Épicos Concluídos (Resumo Compacto)
- **`#1` Fundação — The Only Kingdom: Aethelis** (2026-12-05, `#2`–`#8`): 11 plugins, acervo base + `Aethelis_Protagonist`, DB/Selos + Boss `#6`, Overworld `Map001` (`120×90`).
- **`#11` Prólogo Parte 1 — Mundo Real & Chamado de Elaria** (2026-12-09, `#13`–`#20`, `#27`; polido em `#29`, `#30`, `#32`): DB/CEs `#6–#8`, 12 CGs (`816×624`), `Aethelis_CarEngine.ogg`, wrapper `Aethelis_Prologo_Moderno`, `Map002` (Cenas 0–8 + Name Input), `Map003` (Bairro Residencial) e `Map006` (Distrito Corporativo).
- **`#12` Prólogo Parte 2 — Reencarnação, Floresta & Vilarejo 1** (2026-12-09, `#21`–`#26`, `#28`, aprovado no playtest manual): `Map004` Floresta (Cena 9), `Map005` Vilarejo 1 provisório (Cena 10 Funeral + `[INÍCIO DA JOGABILIDADE]` + Quest Log), wrapper `Aethelis_Prologo_Vila`, conexões bidirecionais `Map005 ↔ Map004` e `Map005 ↔ Map001`.

## Mapa de Alocação Rápida (Anti-Colisão)
- **Mapas:** `Map001` Overworld (120×90, ts 12) · `Map002` Palco CG · `Map003` Bairro Residencial · `Map004` Floresta de Regalia (60×52, ts 8) · `Map005` Vilarejo 1 (60×45, ts 8) · `Map006` Distrito Corporativo. Interiores ts 10: `Map007`/`Map008`/`Map009` casa · `Map010` Estalagem · `Map011` Igreja · `Map014` Clarice · `Map015` Ferraria. `Map012` Caverna (42×34, ts 11) · `Map013` Templo (34×28, ts 11).
- **Switches:** `#1–#20` Campanha Global (`#1–#18` nomeadas) · `#21–#30` Prólogo (`#21–#24` nomeadas). **Variáveis:** `#1–#10` (`#1–#5` nomeadas) · `#11–#15` Prólogo (`#11 PROLOGO_ETAPA`) · `#24 HORARIO_DO_DIA` · `#25 DIA_ATUAL` · `#31–#35` rotina e vez das missões. **Switches da vila:** `#26–#30` progresso, `#34` fim do Prólogo, `#35` Cenas +18, `#36` Conteúdo familiar, `#71–#75` rotina. **Reservado ao Ato I:** switches `#47–#64`, variável `#26`, CEs `#14–#15`.
- **Eventos Comuns:** `#1–#2` Selos (`#3–#4` reservados) · `#5` `UTIL_AVISO_EM_CONSTRUCAO` · `#6` `UTIL_CLEAR_CG` · `#7` `UTIL_TRANSICAO_ESCURA` · `#8` `PROLOGO_CENA_6A_NTR_MANUAL` · `#9`/`#13` Ravena · `#11`/`#12` Clarice · `#16` Irmã noite (só Completa) · `#19`/`#20`/`#26`/`#27` batalha do Guardião · `#21` Mãe · `#22` Irmã · `#23` Padre · `#24` cama · `#25` resgate da Liora. Conferir `CommonEvents.json` antes de alocar.
- **Wrappers Visuais & Áudio:** `Aethelis_Protagonist`, `Aethelis_Prologo_Moderno`, `Aethelis_Prologo_Vila`, `Aethelis_Sovereigns`, `Aethelis_Cultists` + 12 CGs `img/pictures/PRO_*.png` (`816×624`) + `audio/se/Aethelis_CarEngine.ogg`.
- **DB Selos & Boss:** States `#31–#34`, Skills `#236–#242`, Enemy/Troop `#6`, Item `#31`. **Map001:** `EV1→Map005`, `EV2–EV4` placeholders Regalia.
