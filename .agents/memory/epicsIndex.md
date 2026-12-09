# Índice de Épicos — The Only Kingdom (Aethelis)

> Fonte rápida para o Especialista (`kingdom-lead`) localizar épicos ativos sem varrer o GitHub inteiro.
> **Regra:** em caso de divergência, o GitHub (`IvanJFBR/TheOnlyKingdom`) é a fonte da verdade de status das issues — sincronize esta tabela ao detectar mudanças.

## Épicos Ativos
| Épico (GitHub) | Nome / Arco | Status | Wave Atual | Especificação | Observações |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `#9` | Sustentação — Correções e Ajustes Pós-Épico | Contínuo (`In Progress`) | Sob demanda | Issue `#9` | Recebe sub-issues `[FIX]`/`[AJUSTE]` de bugs encontrados após fechamento de Épicos |
| `#11` | Prólogo Parte 1 — Mundo Real & Chamado de Elaria (Cenas 0–8) | `In Progress` | Execução DAG | `docs/story/prologo/` | 9 sub-issues (`#13–#20`, `#27`): `Map002`, `Map003`, 12 CGs (`PRO_*`), DB/CEs `#6–#8` |
| `#12` | Prólogo Parte 2 — Reencarnação, Floresta & Vilarejo 1 (Cenas 9–10) | `In Progress` | Execução DAG | `docs/story/prologo/` | 7 sub-issues (`#21–#26`, `#28`): `Map004`, `Map005`, wrapper Vila, Cenas 9–10, conexão `Map001` |

## Épicos Concluídos (Resumo Compacto)
- **`#1` Fundação — The Only Kingdom: Aethelis** (2026-12-05, `#2`–`#8`, aprovado nos testes manuais): 11 plugins ativos, acervo base + wrapper `Aethelis_Protagonist` + plano Winlu (`docs/assets-credits.md`), DB base + 6 Selos + Cavaleiro Mágico (esboço provisório), Overworld `Map001` (`120×90`, nativo RMMZ, Blueprint em `docs/story/fundacao-aethelis/regions.md`) + eventos `Player Touch` de Regalia, QA integral e playtest aprovados.

## Mapa de Alocação Rápida (Anti-Colisão)
- **Mapas:** `Map001` Overworld (120×90, ts 1) · `Map002` Palco CG (17×13, ts 3) · `Map003` Mundo Real (36×22, ts 5) · `Map004` Floresta de Regalia (28×22, ts 2) · `Map005` Vilarejo 1 (40×32, ts 2). Ato I a partir de `Map006`.
- **Switches:** `#1–#20` Campanha Global (`#1–#18` nomeadas) · `#21–#30` Prólogo (`#21–#24` nomeadas). **Variáveis:** `#1–#10` (`#1–#5` nomeadas) · `#11–#15` Prólogo (`#11 PROLOGO_ETAPA`).
- **Eventos Comuns:** `#1–#2` Selos (`#3–#4` reservados Selos) · `#5` `UTIL_AVISO_EM_CONSTRUCAO` · `#6` `UTIL_CLEAR_CG` · `#7` `UTIL_TRANSICAO_ESCURA` · `#8` `PROLOGO_CENA_6A_NTR_MANUAL` · `#9–#10` utilitários livres.
- **DB Selos & Boss:** States `#31–#34`, Skills `#236–#242`, Enemy/Troop `#6` (`Cavaleiro Mágico`), Item `#31` (`Carta de Acesso à Capital`).
- **Map001 eventos:** EV1→`Map005` (Vilarejo 1), EV2–EV4 placeholders Regalia. **Regiões Overworld:** 1 Regalia · 2 Feralis · 3 Sylvanel · 4 Celestia · 5 Eldorath · 6 Terras Oni.
