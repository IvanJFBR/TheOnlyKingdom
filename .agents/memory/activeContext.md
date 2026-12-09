# Active Context

> Meta: ≤ 45 linhas. Atualize sempre ao concluir uma issue, mudar de Wave ou encerrar uma sessão.

## Estado Atual
- **Título Oficial:** **The Only Kingdom: Aethelis** (pipeline 100% nativo RMMZ; `VisuMZ_5_TiledMZ: false`).
- **GitHub:** `gh` em `C:\Program Files\GitHub CLI\gh.exe` (`IvanJFBR`). **Project `#1`** `The Only Kingdom: Aethelis` (`PVT_kwHOAjQF9c4BuwRt`) — Épico `#1` e sub-issues `#2`–`#8` todos em `Done`.
- **Épico de Desenvolvimento Ativo:** *(nenhum — Épico `#1` Fundação concluído em 2026-12-05; **Épico `#9` Sustentação** aberto continuamente para bugs/ajustes pós-épico)*.

## Base Pronta no Repositório
- **Plugins (11 ativos):** `Aethelis_QuestLog`, `Aethelis_SealSkills`, `Aethelis_TextLogCompat`, `McKathlin_MessageControl`, `DarkPlasma_TextLog`, `MessageSkip`, `MessageWindowHidden`, `PictureAnimation`, `ButtonPicture`, `TextPicture`, `PluginCommonBase` (`docs/plugins-manifest.md`).
- **Assets & Troca Futura:** `docs/assets-credits.md` (§4 tabela Winlu), wrapper `Aethelis_Protagonist` no Ator `#1`, Blueprint permanente de `Map001` em `docs/story/fundacao-aethelis/regions.md`.
- **DB & Overworld:** Switches `#1–#18`, Variáveis `#1–#5`, Item `#31`, States `#31–#34`, Skills `#236–#242`, CE `#1–#2` (Selos) e `#5` (`UTIL_AVISO_EM_CONSTRUCAO`), Boss/Troop `#6 Cavaleiro Mágico` (provisório/esboço), `Map001` (`120×90`, início `(12,63)`, BGM `Field1`, EV1–EV4 `Player Touch` em Regalia).

## Governança Ativa (`kingdom-lead`)
- Delegação estrita (jogo + pesquisas extensas via Issue/Worker); **Vertical Slicing** em múltiplos Épicos coesos; **Orquestração DAG (Priority Ready Queue + Caminho Crítico + até 5 Workers)** sem barreira de Wave; padrão CG `img/pictures/<ARCO>_<ORDEM>_<slug>.png` (`816×624`) + `docs/guides/cg-pictures-guide.md`; Épico pai só fecha pós-testes manuais; Memory Bank exclusivo do Especialista.

## Próximo Passo Imediato
- **Issue `#10` concluída** (`docs/guides/asset-packs-research.md`: Winlu, Kokoro Reflections 7/7 e PVGames, licença `+18` verificada e carrinho cirúrgico).
- **Story Pack do Prólogo + Cânone Era Antiga prontos** (`docs/story/prologo/`, `era-antiga-canon.md`, `visual-bible.md`, `docs/guides/cg-pictures-guide.md`). Aguardando **aprovação do usuário** para abrir os **2 Épicos do Prólogo** no GitHub e iniciar execução DAG (até 5 workers).
