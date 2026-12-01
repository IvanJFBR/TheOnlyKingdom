# Active Context

> Meta: ≤ 45 linhas. Atualize sempre ao concluir uma issue, mudar de Wave ou encerrar uma sessão.

## Estado Atual
- **Ambiente & MCPs:** `github`, `rpgmaker-mz` (`Redseb/rpgmaker-mz-mcp` v1.4.0, 128 tools) e `tiled` (`sitapix/tiled-mcp-pro` v0.2.0, 52 tools + `tmxrasterizer.exe`) instalados e validados no Antigravity.
- **Governança:** Skill unificada `kingdom-lead` e Memory Bank enxuto configurados em `.agents/`.
- **Mapa Base:** `Map001` (17×13 tiles, 816×624 px) com grupos `Below`/`Same`/`Above`/`System` e parallax `img/parallaxes/!map1.png` sincronizado.
- **Épicos Ativos:** nenhum aberto ainda (ver `epicsIndex.md`).

## Decisões Recentes
- Adotado modelo de **1 Especialista Líder (`kingdom-lead`)** operando em modelo topo (Opus High / equivalente) com **autonomia total de Git (`commit`/`push` automáticos após QA)** que refina história → obtém aprovação do Story Pack → cria Épico/Issues com bloqueios no GitHub → despacha até 5 Workers paralelos (modelo médio+, nunca low/lite, com acesso a MCPs) → valida e revisa (máx. 3 retornos → escalonamento → circuit breaker).

## Próximos Passos Imediatos
1. Receber o primeiro trecho de história macro do usuário para rodar o fluxo completo (Story Pack → aprovação → Épico & Issues → execução).
