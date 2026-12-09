# Índice de Épicos — The Only Kingdom (Aethelis)

> Fonte rápida para o Especialista (`kingdom-lead`) localizar épicos ativos sem varrer o GitHub inteiro.
> **Regra:** em caso de divergência, o GitHub (`IvanJFBR/TheOnlyKingdom`) é a fonte da verdade de status das issues — sincronize esta tabela ao detectar mudanças.

## Épicos Ativos
| Épico (GitHub) | Nome / Arco | Status | Wave Atual | Especificação | Observações |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `#9` | Sustentação — Correções e Ajustes Pós-Épico | Contínuo (`In Progress`) | Sob demanda | Issue `#9` | Sub-issues abertas em `Todo`: `#29` (som de carro `Map003`) e `#30` (polimento 3 CGs pós-reset de cota) |

## Épicos Concluídos (Resumo Compacto)
- **`#1` Fundação — The Only Kingdom: Aethelis** (2026-12-05, `#2`–`#8`): 11 plugins, acervo base + `Aethelis_Protagonist`, DB/Selos + Boss `#6`, Overworld `Map001` (`120×90`).
- **`#11` Prólogo Parte 1 — Mundo Real & Chamado de Elaria** (2026-12-09, `#13`–`#20`, `#27`, aprovado no playtest manual): DB/CEs `#6–#8`, 11 CGs anime VN + placeholder Cena 6A (`816×624`, `docs/guides/cg-pictures-guide.md`), wrapper `Aethelis_Prologo_Moderno`, `Map002` (Cenas 0–8 + Name Input) e `Map003` (Cenas 2/5/7a).
- **`#12` Prólogo Parte 2 — Reencarnação, Floresta & Vilarejo 1** (2026-12-09, `#21`–`#26`, `#28`, aprovado no playtest manual): `Map004` Floresta (Cena 9), `Map005` Vilarejo 1 provisório (Cena 10 Funeral + `[INÍCIO DA JOGABILIDADE]` + Quest Log), wrapper `Aethelis_Prologo_Vila`, conexões bidirecionais `Map005 ↔ Map004` e `Map005 ↔ Map001`.

## Mapa de Alocação Rápida (Anti-Colisão)
- **Mapas:** `Map001` Overworld (120×90, ts 1) · `Map002` Palco CG (17×13, ts 3, Start `(8,6)`) · `Map003` Mundo Real (36×22, ts 5) · `Map004` Floresta de Regalia (28×22, ts 2) · `Map005` Vilarejo 1 (40×32, ts 2). Ato I a partir de `Map006`.
- **Switches:** `#1–#20` Campanha Global (`#1–#18` nomeadas) · `#21–#30` Prólogo (`#21–#24` nomeadas). **Variáveis:** `#1–#10` (`#1–#5` nomeadas) · `#11–#15` Prólogo (`#11 PROLOGO_ETAPA`).
- **Eventos Comuns:** `#1–#2` Selos (`#3–#4` reservados) · `#5` `UTIL_AVISO_EM_CONSTRUCAO` · `#6` `UTIL_CLEAR_CG` · `#7` `UTIL_TRANSICAO_ESCURA` · `#8` `PROLOGO_CENA_6A_NTR_MANUAL` · `#9–#10` livres.
- **Wrappers Visuais:** `Aethelis_Protagonist`, `Aethelis_Prologo_Moderno`, `Aethelis_Prologo_Vila`, `Aethelis_Sovereigns`, `Aethelis_Cultists` + 12 CGs `img/pictures/PRO_*.png` (`816×624`).
- **DB Selos & Boss:** States `#31–#34`, Skills `#236–#242`, Enemy/Troop `#6`, Item `#31`. **Map001:** `EV1→Map005`, `EV2–EV4` placeholders Regalia.
