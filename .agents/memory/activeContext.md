# Active Context

> Meta: ≤ 45 linhas. Atualize sempre ao concluir uma issue, mudar de Wave ou encerrar uma sessão.

## Estado Atual
- **Ambiente & MCPs:** `github`, `rpgmaker-mz` (`Redseb/rpgmaker-mz-mcp` v1.4.0, 128 tools) e `tiled` (`sitapix/tiled-mcp-pro` v0.2.0, 52 tools + `tmxrasterizer.exe`) instalados e validados no Antigravity.
- **Governança:** Plugin **`the-only-kingdom`** (skill `kingdom-lead` + regra `AGENTS.md` do Memory Bank) registrado em `.agents/plugins/the-only-kingdom/` e descoberto pelo Antigravity no workspace.
- **Pipeline de Mapas (Regra Absoluta):** Mapas criados **somente no Tiled** (`maps/Map<ID>.tmj` + `maps/*.tsj`), exportados para o VisuStella `VisuMZ_5_TiledMZ.js` (já instalado e ativo) via `Tiled\tools\export_to_rmmz.ps1 -MapId <ID>` → `maps/Map<ID>.json` + `img/parallaxes/!map<ID>.png`.
- **Mapa Base:** `Map001` (`maps/Map1.tmj` → `maps/Map1.json`, 17×13 tiles, 816×624 px) com grupos `Below`/`Same`/`Above`/`System` e parallax `img/parallaxes/!map1.png` validado via MCP `tiled`.
- **Épicos Ativos:** nenhum aberto ainda (ver `epicsIndex.md`).

## Decisões Recentes
- Adotado modelo de **1 Especialista Líder (`kingdom-lead`)** operando em modelo topo (Opus High / equivalente) com **autonomia total de Git (`commit`/`push` automáticos após QA)** que refina história → obtém aprovação do Story Pack → cria Épico/Issues com bloqueios no GitHub → despacha até 5 Workers paralelos (modelo médio+, nunca low/lite, com acesso a MCPs) → valida e revisa (máx. 3 retornos → escalonamento → circuit breaker).

## Próximos Passos Imediatos
1. Receber o primeiro trecho de história macro do usuário para rodar o fluxo completo (Story Pack → aprovação → Épico & Issues → execução).
