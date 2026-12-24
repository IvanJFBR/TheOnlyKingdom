# Manifesto de Plugins — The Only Kingdom: Aethelis

> **Escopo:** Épico #1 — Fundação (`Wave 1`, Issue `#2` `[W1-PLUGIN]`)
> **Engine alvo:** RPG Maker MZ `v1.10.0` (`pt_BR`, sistema de batalha por turnos)
> **Invariante de Mapas:** Mapas 100% nativos do RPG Maker MZ — `VisuMZ_5_TiledMZ` **DEVE** permanecer com `"status": false` em `js/plugins.js`.

---

## 1. Inventário Completo e Ordem de Carga (`js/plugins.js`)

Todos os 15 arquivos presentes em `js/plugins/` (`11` ativos, `4` inativos) estão registrados em `js/plugins.js` na ordem exata abaixo:

| Ordem | Arquivo (`js/plugins/`) | Status | Versão | Autor | Licença | Origem / Fonte | Propósito |
| :---: | :--- | :---: | :---: | :--- | :--- | :--- | :--- |
| 1 | `VisuMZ_5_TiledMZ.js` | **`false`** | `0.16` | VisuStella / Daniel "Kaliya" Deptula | VisuStella (legado do projeto) | Pré-existente em `js/plugins/` | Pipeline Tiled descontinuado. **Manter `false` permanentemente.** |
| 2 | `AltMenuScreen.js` | `false` | Stock MZ | Yoji Ojima | RPG Maker MZ Official | Pré-existente em `js/plugins/` | Layout alternativo de menu (preservado inativo). |
| 3 | `AltSaveScreen.js` | `false` | Stock MZ | Yoji Ojima | RPG Maker MZ Official | Pré-existente em `js/plugins/` | Layout alternativo de save/load (preservado inativo). |
| 4 | `PluginCommonBase.js` | **`true`** | `1.0.6` | Triacontane | RPG Maker MZ Official DLC | Steam DLC `dlc\BasicResources\plugins\official\PluginCommonBase.js` | Base oficial exigida por `PictureAnimation.js`, `MessageSkip.js` e `AdjustPictureGraphical.js`; habilita `\v[n]`, `\s[n]`, `\ss[n]` e parsing unificado. |
| 5 | `ButtonPicture.js` | **`true`** | Stock MZ | Yoji Ojima | RPG Maker MZ Official | Pré-existente em `js/plugins/` | Torna Pictures clicáveis para acionar Eventos Comuns (menus/CGs interativos). |
| 6 | `TextPicture.js` | **`true`** | Stock MZ | Yoji Ojima | RPG Maker MZ Official | Pré-existente em `js/plugins/` | Renderiza texto formatado com códigos de controle como Picture (legendas/rótulos em CGs). |
| 7 | `PictureAnimation.js` | **`true`** | `1.1.3` | Triacontane | MIT | Steam DLC `dlc\BasicResources\plugins\launch\PictureAnimation.js` | Animação de quadros/folhas em Pictures com crossfade e vínculo por variável para CGs/busts +18. |
| 8 | `McKathlin_MessageControl.js` | **`true`** | `3.0.0` | McKathlin & Tyruswoo | MIT | `https://raw.githubusercontent.com/TyruswooStudio/McKathlin_MessageControl-MZ/main/McKathlin_MessageControl.js` | Word-wrap automático compatível com UTF-8 `pt_BR`, `<br>`, `Window_NameBox`, estilos/presets de janela (ex.: `Center`, `Black`, `Center Large`). |
| 9 | `MessageWindowHidden.js` | **`true`** | `2.8.2` | Triacontane (EN: munokura) | MIT | `https://raw.githubusercontent.com/munokura/triacontane-MZ-plugins/master/MessageWindowHidden.js` | Permite ocultar/reexibir a caixa de diálogo (botão direito) para visualizar CGs +18 sem obstrução. |
| 10 | `MessageSkip.js` | **`true`** | `1.19.0.final` | Triacontane (EN: munokura) | MIT | `https://raw.githubusercontent.com/munokura/triacontane-MZ-plugins/master/MessageSkip.js` | Modo Skip (`S`) e Auto (`A`) para cenas narrativas e VN/+18 (`@base PluginCommonBase`). |
| 11 | `DarkPlasma_TextLog.js` | **`true`** | `2.3.0` | DarkPlasma (EN: munokura) | MIT | `https://raw.githubusercontent.com/munokura/DarkPlasma-MZ-Plugins/main/DarkPlasma_TextLog.js` | Histórico/Backlog de falas e escolhas (`Tab`), com parâmetros localizados em `pt_BR`. |
| 12 | `Aethelis_TextLogCompat.js` | **`true`** | `1.0.0` | Projeto Aethelis | MIT | Customizado do projeto (`js/plugins/Aethelis_TextLogCompat.js`) | Compatibilidade entre `McKathlin_MessageControl` e `DarkPlasma_TextLog`: normaliza `<br>`/`<br/>` para `\n` e aplica word-wrap em `Window_TextLog` preservando `\x1b`. |
| 13 | `Aethelis_QuestLog.js` | **`true`** | `1.0.0` | Projeto Aethelis | MIT | Customizado do projeto (`js/plugins/Aethelis_QuestLog.js`) | Diário de Missões (`"Diário"` no menu), categorias (`Principal`, `Reinos`, `Secundária`), filtros (`Ativas`, `Concluídas`, `Falhas`, `Todas`), word-wrap `pt_BR` e checklist `[✓]`/`[ ]`. |
| 14 | `Aethelis_SealSkills.js` | **`true`** | `1.0.0` | Projeto Aethelis | MIT | Customizado do projeto (`js/plugins/Aethelis_SealSkills.js`) | Suporte de combate aos Selos: Passiva *Vontade do Rei* (Auto-Revive 1×/batalha com Switch `#18`) e *Escudo Anti-Hit-Kill* (4 turnos). |
| 15 | `AdjustPictureGraphical.js` | `false` | `1.0.1` | Triacontane | MIT | Steam DLC `dlc\BasicResources\plugins\launch\AdjustPictureGraphical.js` | Auxiliar **dev-only** para posicionar CGs/busts via arrastar e soltar em Event Test (`Ctrl+R`). Manter `false` em produção. |

---

## 2. Alocação de Switches & Variáveis (Verificação Anti-Colisão)

Faixas reservadas em `docs/epics/01-fundacao.md`:
- **Switches `#1–#20`**: Campanha Global (`#18` = `VONTADE_REI_USADA_NA_BATALHA`).
- **Variáveis `#1–#10`**: Progresso de Atos e Reinos.

Auditoria dos parâmetros configurados em `js/plugins.js`:
- `PluginCommonBase`, `ButtonPicture`, `TextPicture`, `PictureAnimation`, `McKathlin_MessageControl`: **0** switches e **0** variáveis fixas.
- `MessageWindowHidden`: `triggerSwitch: 0`, `disableLinkSwitchId: 0`, `disableSwitchId: 0`.
- `MessageSkip`: `スキップスイッチ: 0`, `オートスイッチ: 0`, `終了解除スイッチID: 0`, `スイッチピクチャトリガー: 0`, `ボタン表示スイッチID: 0`, `無効化スイッチ: 0`.
- `DarkPlasma_TextLog`, `Aethelis_TextLogCompat`: `disableLoggingSwitch: 0`, `disableLogWindowSwitch: 0` (**0** variáveis consumidas).
- `Aethelis_QuestLog`: `enableSwitchId: 0`, persistência integral em `$gameSystem._aethelisQuests` (**0** variáveis consumidas).
- `Aethelis_SealSkills`: `autoReviveSwitchId: 18` (`VONTADE_REI_USADA_NA_BATALHA` — único uso intencional e canônico dentro da faixa `#1–#20`).
- `AdjustPictureGraphical` (`status: false`), `VisuMZ_5_TiledMZ` (`status: false`): inativos.

**Resultado:** Zero colisões com Switches `#1–#17`, `#19–#20` ou Variáveis `#1–#10`.

---

## 3. Contrato de Integração — Issue `#5` (`[W1-DB]` Selos)

Os hooks de `Aethelis_SealSkills.js` permitem configurar as habilidades e estados dos Selos diretamente no banco de dados (`Skills.json`, `States.json`, `Items.json`, `Actors.json`) sem editar código JavaScript.

### 3.1 Passiva *Vontade do Rei* (Auto-Revive 1×/batalha, 100% PV)
- **Notetags aceitas (case-insensitive):** `<VontadeDoRei>` ou `<AutoRevive>`.
- **Onde colocar:** No campo `note` da Skill *Vontade do Rei* em `Skills.json` (ou em `States.json` / `Armors.json` / `Weapons.json` / `Classes.json` / `Actors.json` — o plugin verifica `actor.skills()` e `actor.traitObjects()`).
- **Parâmetros configurados:**
  - `autoReviveSwitchId = 18` (`VONTADE_REI_USADA_NA_BATALHA`)
  - `autoReviveRestorePercent = 100`
  - `autoReviveMessage = "Vontade do Rei ativada! %1 revive com 100% de PV!"`
  - `autoReviveAnimationId = 0` (pode ser ajustado em `js/plugins.js` ou no Plugin Manager após criação da animação em `#5`)
- **Ciclo de vida da Switch `#18`:**
  1. Resetada automaticamente para `false` em `BattleManager.startBattle` e `BattleManager.endBattle`.
  2. Quando um membro ativo da party morre (`isDead()` ou `hp <= 0`), possui `<VontadeDoRei>` (ou `<AutoRevive>` / `autoReviveSkillId`) e Switch `#18 === false`:
     - Marca Switch `#18 = true`;
     - Remove Estado `#1` (`Morto`), restaura `100%` do `mhp`, executa `refresh()`;
     - Exibe mensagem no `Window_BattleLog` (e animação se `autoReviveAnimationId > 0`).
  3. Executado em `BattleManager.endAction`, `BattleManager.endAllBattlersTurn`, `BattleManager.updateTpbBattler` (se TPB) e antes de `$gameParty.isAllDead()` em `BattleManager.checkBattleEnd`.
  4. Mortes subsequentes na mesma batalha (com Switch `#18 === true`) seguem para derrota normal.

### 3.2 *Escudo Anti-Hit-Kill* (4 turnos)
- **Notetag de defesa (case-insensitive):** `<AntiHitKill>` no campo `note` do Estado *Escudo Anti-Hit-Kill* em `States.json` (configurado com remoção automática ao fim do turno: `autoRemovalTiming: 2`, `minTurns: 4`, `maxTurns: 4`).
- **AVISO CRÍTICO PARA `#5` (`States.json`):**
  > **NÃO adicione o traço nativo `TRAIT_STATE_RESIST` (code `14`, dataId `1` — Resistir Estado `#1` Morto) no Estado *Escudo Anti-Hit-Kill*.**
  > No núcleo do RPG Maker MZ (`js/rmmz_objects.js`), `Game_Battler.prototype.refresh()` chama `this.addState(1)` quando `hp === 0`. Se o alvo tiver `TRAIT_STATE_RESIST(1)`, o estado `#1` falha ao ser aplicado e o ator permanece vivo com `0 PV` — ficando imortal contra qualquer dano normal pelos 4 turnos. Use **apenas** a notetag `<AntiHitKill>` (opcionalmente combinada com `TRAIT_STATE_RATE` de Morte `0%`, nunca `TRAIT_STATE_RESIST(1)`).
- **Comportamento garantido por `Aethelis_SealSkills.js`:**
  - Bloqueia aplicação do Estado `#1` (`Morto`) em `Game_Action.prototype.itemEffectAddNormalState` e `itemEffectAddAttackState`, **inclusive** em habilidades `Certain Hit` (Acerto Certo).
  - **Notetag ofensiva opcional:** `<InstantKill>` ou `<HitKill>` (case-insensitive) no `note` de Skills/Items de dano letal. Contra um alvo com `<AntiHitKill>`, o parâmetro `antiHitKillBehavior = "surviveAt1Hp"` garante sobrevivência com `1 PV` (ou anula com `"nullify"`).
  - Dano normal de habilidades sem `<InstantKill>` continua reduzindo PV normalmente até `0`, permitindo morte normal.
  - Exibe no `Window_BattleLog`: `"%1 resistiu ao golpe mortal com o Escudo!"`.

---

## 4. Contrato de Uso — Narrativa +18, CGs e Diário de Missões

### 4.1 `Aethelis_QuestLog.js`
- **Acesso no Menu:** Comando `"Diário"` adicionado automaticamente em `Scene_Menu` (`enableSwitchId: 0`, `hideWhenEmpty: false`).
- **Comandos de Plugin (`PluginManager`):**
  - `StartQuest` (`id`, `title`, `category` [`Principal` | `Reinos` | `Secundária`], `requester`, `location`, `description`)
  - `SetObjective` (`questId`, `objectiveId`, `text`, `done` [`true`/`false`])
  - `CompleteQuest` (`id`)
  - `FailQuest` (`id`)
  - `OpenQuestLog`
- **API Script (`$gameSystem`):** `startAethelisQuest(...)`, `setAethelisQuestObjective(...)`, `completeAethelisQuest(id)`, `failAethelisQuest(id)`, `getAethelisQuest(id)`, `getAethelisQuests(filter)`.

### 4.2 Stack Narrativo & CGs (+18)
- **`McKathlin_MessageControl.js`:**
  - Word-wrap ativado por padrão para `Window_Message` e `Window_Help` (`pt_BR` UTF-8 seguro via Canvas `measureTextWidth`).
  - Use `<br>` no texto para forçar quebra manual quando word-wrap estiver ativo; quebras de linha do editor dentro de um mesmo comando `Show Text` são unidas automaticamente em parágrafo.
  - **Correções de compatibilidade aplicadas (permitidas pela Licença MIT):**
    1. Adicionado `var Tyruswoo = Tyruswoo || {};` na linha 34 de `js/plugins/McKathlin_MessageControl.js` para corrigir `ReferenceError: Tyruswoo is not defined` (linha 889) do upstream v3.0.0 quando usado sem outro plugin Tyruswoo.
    2. `"Default Battle Message Style"` configurado como `"Default"` em `js/plugins.js` para evitar referência indefinida ao preset `"Short"` no início de batalha.
  - Presets prontos via Comando de Plugin: `preset_center`, `preset_center_large`, `preset_black`, `preset_poem`, `default` (`Reset to Default`).
- **`MessageWindowHidden.js`:** Botão direito do mouse oculta/exibe a janela de mensagem (e `NameBox` / escolhas conforme configuração) para apreciar ilustrações/CGs +18.
- **`MessageSkip.js`:** Tecla `S` alterna modo Skip; tecla `A` alterna modo Auto.
- **`DarkPlasma_TextLog.js` + `Aethelis_TextLogCompat.js`:** Tecla `Tab` abre o histórico de diálogos e escolhas (`Escolha: {choice}` / `Cancelar`). `Aethelis_TextLogCompat.js` (carregado logo após `DarkPlasma_TextLog`) converte `<br>`/`<br/>` em quebras `\n` e aplica word-wrap automático em `Window_TextLog` preservando códigos `\x1b` (`\C[n]`, `\I[n]`, `\FS[n]`, `\{`, `\}`).
- **`PictureAnimation.js`:** Use comandos `INIT` → `Show Picture` → `START` / `SET_CELL` / `LINK_VARIABLE` → `STOP` para busts expressivos e CGs animados.
- **`ButtonPicture.js` / `TextPicture.js`:** Comandos `set` para hotspots clicáveis e texto dinâmico em CGs.
- **`AdjustPictureGraphical.js` (`status: false`):** Ative temporariamente apenas durante Event Tests (`Ctrl+R`) para alinhar coordenadas de CGs/busts e desative antes de commitar.


## Adições — Épico #37 (Opções & Afeição)

| Arquivo (`js/plugins/`) | Status | Versão | Autor | Licença | Propósito |
| :--- | :---: | :---: | :--- | :--- | :--- |
| `Aethelis_Options.js` | **`true`** | `1.0.0` | Projeto Aethelis | MIT | Toggles **Cenas +18** (`SW #35`) e **Conteúdo familiar** (`SW #36`) no menu de Opções (padrão OFF). |
| `Aethelis_Affection.js` | **`true`** | `1.0.0` | Projeto Aethelis | MIT | Sistema de Afeição da party (`-100` a `+100`, iniciando com Liora em `VAR #13`) com bônus em ataques, curas e buffs. |

## Adições — Épico #69 (Multi-Idioma PT-BR / EN)

| Arquivo (`js/plugins/`) | Status | Versão | Autor | Licença | Propósito |
| :--- | :---: | :---: | :--- | :---: | :--- |
| `Aethelis_Locale.js` | **`true`** | `1.0.0` | Projeto Aethelis | MIT | Suporte multi-idioma (`Português` / `English`) com seletor no menu de Opções, persistido em `ConfigManager.aethelisLanguage`, carregando `data/aethelis_locale/en.json` sem alterar os textos originais em PT-BR nem quebrar saves. |

## Adições — Vilarejo 1 (Rotina & Carregar)

| Arquivo (`js/plugins/`) | Status | Versão | Autor | Licença | Propósito |
| :--- | :---: | :---: | :--- | :---: | :--- |
| `Aethelis_Routine.js` | **`true`** | `1.0.0` | Projeto Aethelis | MIT | Calcula onde Mãe, Irmã, Padre e o marido de Clarice estão (`VAR #31–#33`, `#35`) e de quem é a vez na sequência de missões (`VAR #34`) a partir de `VAR #24 HORARIO_DO_DIA` e do progresso; ajusta o tom da tela em `Map001`, `Map004` e `Map005`. |
| `Aethelis_MenuLoad.js` | **`true`** | `1.0.0` | Projeto Aethelis | MIT | Comando **Carregar** no menu do jogo, desabilitado sem arquivos salvos. |

- **Ordem de carga:** ambos antes de `Aethelis_Locale.js`.
- **`Aethelis_QuestLog`:** a lista separa as missões em **Principais** e **Secundárias**.
- **`Aethelis_Options`:** **Novo Jogo** pergunta por **Cenas +18** e **Conteúdo familiar**; a edição Steam pergunta só por **Cenas +18**.
- **`McKathlin_MessageControl`:** `Message Padding Right = 8` para o texto não encostar na borda em falas com retrato.

### Convenção de Chaves (`data/aethelis_locale/en.json`)
- `ui.*`: rótulos do menu de Opções, `Aethelis_QuestLog`, `Aethelis_Affection`, `Aethelis_SealSkills` e `DarkPlasma_TextLog`.
- `system.*`: campos e termos de `data/System.json`.
- `database.<tipo>.<id>`: entradas de `Actors`, `Classes`, `Skills`, `Items`, `Weapons`, `Armors`, `Enemies`, `States` e `MapInfos`.
- `speakers.<nomePT>`: nomes de falantes usados em comandos `101`.
- `quests.<questId>`: títulos, descrições, locais, solicitantes e objetivos (`objectives.<objectiveId>`) do Diário.
- `maps.MapNNN`: `displayName` e eventos (`events.ev<id>.p<page>.c<cmdIdx>`) para diálogos (`101`/`401`), escolhas (`102`) e texto rolante (`105`/`405`).
- `commonEvents.CE<id>.c<cmdIdx>`: comandos de Eventos Comuns (mantendo espaços reservados `[ESPAÇO RESERVADO ...]` intactos).
