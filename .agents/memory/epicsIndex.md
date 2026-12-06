# Índice de Épicos — The Only Kingdom (Aethelis)

> Fonte rápida para o Especialista (`kingdom-lead`) localizar épicos ativos sem varrer o GitHub inteiro.
> **Regra:** em caso de divergência, o GitHub (`IvanJFBR/TheOnlyKingdom`) é a fonte da verdade de status das issues — sincronize esta tabela ao detectar mudanças.

## Épicos Ativos
| Épico (GitHub) | Nome / Arco | Status | Wave Atual | Especificação | Observações |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `#9` | Sustentação — Correções e Ajustes Pós-Épico | Contínuo (`In Progress`) | Sob demanda | Issue `#9` | Recebe sub-issues `[FIX]`/`[AJUSTE]` de bugs encontrados após fechamento de Épicos |

## Épicos Concluídos (Resumo Compacto)
- **`#1` Fundação — The Only Kingdom: Aethelis** (2026-12-05, `#2`–`#8`, aprovado nos testes manuais): 11 plugins ativos, acervo base + plano de troca futura, DB base + 6 Selos + Cavaleiro Mágico (esboço provisório), Overworld `Map001` (`120×90`, nativo RMMZ, Blueprint em `docs/story/fundacao-aethelis/regions.md`) + eventos `Player Touch` de Regalia, QA integral e playtest aprovados.

## Mapa de Alocação Rápida (Anti-Colisão)
- **Mapas:** `Map001` = Overworld "Aethelis (Overworld)" (120×90, tileset 1). Ato I a partir de `Map002`.
- **Switches:** `#1–#20` Campanha Global (`#1–#18` nomeadas). **Variáveis:** `#1–#10` (`#1–#5` nomeadas).
- **Eventos Comuns:** `#1` `SELO_CELESTIA_BUFF_AGI`, `#2` `SELO_ONI_PURIFICACAO`, `#3–#4` reservados Selos, `#5` `UTIL_AVISO_EM_CONSTRUCAO`, `#6–#10` utilitários globais livres.
- **DB Selos & Boss:** States `#31–#34`, Skills `#236–#242`, Enemy/Troop `#6` (`Cavaleiro Mágico`), Item `#31` (`Carta de Acesso à Capital`).
- **Map001 eventos:** EV1–EV4 (`Player Touch`, placeholders Regalia). **Regiões Overworld:** 1 Regalia · 2 Feralis · 3 Sylvanel · 4 Celestia · 5 Eldorath · 6 Terras Oni.
