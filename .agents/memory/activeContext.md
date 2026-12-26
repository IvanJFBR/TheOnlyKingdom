# Active Context

> Meta: ≤ 45 linhas. Atualize sempre ao concluir uma issue, mudar de Wave ou encerrar uma sessão.

## Estado Atual
- **Título Oficial:** **The Only Kingdom: Aethelis** (pipeline 100% nativo RMMZ; tilesets Winlu `7`–`12`).
- **Branch:** `feat/prologue-redesign-winlu`. Onda 2 já commitada (`78e4186`). Onda 3 no disco, **sem commit/push** (pedido explícito).
- **Épicos ativos:** `#100` e `#101` abertos até o playtest do Ivan. `#111` implementada; **não fechar** o Épico pai.
- **Onda 3 (`#111`) implementada (2026-12-24), aguardando playtest.** Arquivos: `Map012`/`Map013`/`Troops` `#17`/`CommonEvents` `#19/#20/#23/#26/#27`/`en.json`.
- **Map005 Anti-Caixote (2026-12-25), no disco, sem commit:** igreja com frontão, torre e vitral; Estalagem, Klegor, Clarice, Ferraria e Casa C com frontão + L ou dois níveis. KB `ART_AND_MAPPING_KB.md` §3.8. Render: `C:\Users\Ivan\AppData\Local\Temp\map05_arch_full.png`.
- **Proteções Map005 preservadas:** chaminés EV28–EV31, escada da igreja `(41–43,14–15)`, placa sul EV51 `(27,39)`, varal nos postes, horta 2×3 da Clarice, portas EV13–EV18/EV24, saídas `(29–31,0)` e `(29–31,44)`.
- **Validações Lead (Map005):** `check_passability` nas portas/rotas · `validate_references` ok · `validate_project` só avisos pré-existentes de diálogo/plugin.

## Pontos de Atenção
- Fluxo canônico: Caverna → Templo → volta → Vila → Igreja/Padre → saída sul → Overworld `(12,63)` → Ponte.
- Portas rentes ao chão em `Map005`. Torre da igreja bloqueada com tile 771 sob o cone 982.
- Épicos `#100`/`#101` permanecem abertos até o playtest.

## Próximo Passo Imediato
- Ivan revisa visualmente `Map005` (`map05_arch_full.png`) e o playtest da Onda 3. Sem commit até o Ivan pedir.
