//=============================================================================
// Aethelis_QuestLog.js
//=============================================================================
// Copyright (c) 2026 Projeto Aethelis
// Released under the MIT License
// https://opensource.org/licenses/mit-license.php
//=============================================================================

/*:
 * @target MZ
 * @plugindesc Diário de Missões (Quest Log) nativo para The Only Kingdom: Aethelis.
 * @author Projeto Aethelis
 * @url https://github.com/IvanJFBR/TheOnlyKingdom
 *
 * @help
 * ============================================================================
 * Aethelis_QuestLog.js — Diário de Missões (MIT License)
 * ============================================================================
 * Plugin leve, gratuito e 100% em português (pt_BR) para gerenciamento de
 * missões principais, dos reinos e secundárias sem consumir Variáveis do jogo.
 *
 * Persistência:
 * - Armazenado diretamente em $gameSystem._aethelisQuests (salvo e carregado
 *   automaticamente nos arquivos de save do RPG Maker MZ; consome 0 variáveis).
 *
 * Modelo de Missão:
 * - id: identificador único (ex.: "regalia_carta")
 * - title: título exibido na lista e nos detalhes
 * - category: "Principal" | "Reinos" | "Secundária"
 * - location: local da missão
 * - requester: solicitante / NPC
 * - description: texto descritivo (com quebra automática por palavra via
 *   Canvas measureTextWidth, respeitando UTF-8 pt_BR e quebras \n)
 * - status: "active" | "completed" | "failed"
 * - objectives: [{ id, text, done }]
 *
 * Comandos de Plugin:
 * - StartQuest     : Inicia ou atualiza os metadados de uma missão ativa.
 * - SetObjective   : Cria ou atualiza um objetivo ([ ] / [✓]) em uma missão.
 * - CompleteQuest  : Marca a missão como concluída ("completed").
 * - FailQuest      : Marca a missão como falhada ("failed").
 * - OpenQuestLog   : Abre a tela do Diário de Missões.
 *
 * API JavaScript ($gameSystem):
 * - $gameSystem.startAethelisQuest(id, title, category, requester, location, description)
 * - $gameSystem.setAethelisQuestObjective(questId, objectiveId, text, done)
 * - $gameSystem.completeAethelisQuest(id)
 * - $gameSystem.failAethelisQuest(id)
 * - $gameSystem.getAethelisQuest(id)
 * - $gameSystem.getAethelisQuests(filter)
 *
 * Licença MIT: uso livre (comercial, adulto +18, modificação e redistribuição).
 * ============================================================================
 *
 * @param menuCommandName
 * @text Nome no Menu
 * @desc Texto exibido no menu principal para abrir o Diário de Missões.
 * @type string
 * @default Diário
 *
 * @param enableSwitchId
 * @text Switch de Habilitação
 * @desc Se > 0, o comando do menu só fica habilitado quando esta Switch estiver ON. 0 = sempre habilitado.
 * @type switch
 * @default 0
 *
 * @param hideWhenEmpty
 * @text Ocultar Quando Vazio
 * @desc Se verdadeiro, oculta o comando do menu enquanto não houver missões registradas.
 * @type boolean
 * @default false
 *
 * @param showInMenu
 * @text Exibir no Menu Principal
 * @desc Se verdadeiro, adiciona o comando do Diário no Menu Principal.
 * @type boolean
 * @default true
 *
 * @command StartQuest
 * @text Iniciar Missão
 * @desc Registra uma nova missão ativa no Diário (ou atualiza se já existir).
 *
 * @arg id
 * @text ID da Missão
 * @desc Identificador único da missão (ex.: regalia_carta).
 * @type string
 * @default
 *
 * @arg title
 * @text Título
 * @desc Título exibido no Diário.
 * @type string
 * @default Nova Missão
 *
 * @arg category
 * @text Categoria
 * @desc Categoria da missão.
 * @type select
 * @option Principal
 * @option Reinos
 * @option Secundária
 * @default Principal
 *
 * @arg requester
 * @text Solicitante
 * @desc Quem solicitou a missão (opcional).
 * @type string
 * @default
 *
 * @arg location
 * @text Local
 * @desc Região ou localidade da missão (opcional).
 * @type string
 * @default
 *
 * @arg description
 * @text Descrição
 * @desc Descrição da missão (quebra automática por palavra).
 * @type multiline_string
 * @default
 *
 * @command SetObjective
 * @text Definir Objetivo
 * @desc Adiciona ou atualiza um objetivo dentro de uma missão existente.
 *
 * @arg questId
 * @text ID da Missão
 * @desc ID da missão alvo.
 * @type string
 * @default
 *
 * @arg objectiveId
 * @text ID do Objetivo
 * @desc Identificador único do objetivo dentro da missão.
 * @type string
 * @default obj_1
 *
 * @arg text
 * @text Texto do Objetivo
 * @desc Texto exibido na lista de objetivos.
 * @type string
 * @default
 *
 * @arg done
 * @text Concluído
 * @desc Marcar objetivo como concluído ([✓]) ou pendente ([ ]).
 * @type boolean
 * @default false
 *
 * @command CompleteQuest
 * @text Concluir Missão
 * @desc Marca a missão especificada como concluída.
 *
 * @arg id
 * @text ID da Missão
 * @desc ID da missão a concluir.
 * @type string
 * @default
 *
 * @command FailQuest
 * @text Falhar Missão
 * @desc Marca a missão especificada como falhada.
 *
 * @arg id
 * @text ID da Missão
 * @desc ID da missão a marcar como falha.
 * @type string
 * @default
 *
 * @command OpenQuestLog
 * @text Abrir Diário
 * @desc Abre a cena do Diário de Missões.
 */

(() => {
    "use strict";

    const pluginName = "Aethelis_QuestLog";
    const rawParams = PluginManager.parameters(pluginName);

    const paramMenuCommandName = String(rawParams.menuCommandName || "Diário");
    const paramEnableSwitchId = Number(rawParams.enableSwitchId || 0);
    const paramHideWhenEmpty = String(rawParams.hideWhenEmpty || "false") === "true";
    const paramShowInMenu = String(rawParams.showInMenu || "true") !== "false";

    const VALID_CATEGORIES = ["Principal", "Reinos", "Secundária"];
    const SECTION_LABELS = {
        "Principal": "Principais",
        "Reinos": "Reinos",
        "Secundária": "Secundárias"
    };
    const STATUS_LABELS = {
        active: "Ativa",
        completed: "Concluída",
        failed: "Falhada"
    };

    function normalizeCategory(category) {
        const str = String(category || "").trim();
        if (!str) return "Principal";
        const lower = str.toLowerCase();
        if (lower === "principal") return "Principal";
        if (lower === "reinos" || lower === "reino") return "Reinos";
        if (lower === "secundária" || lower === "secundaria" || lower === "secundárias" || lower === "secundarias") {
            return "Secundária";
        }
        return VALID_CATEGORIES.includes(str) ? str : "Principal";
    }

    function normalizeStatus(status) {
        if (status === "completed" || status === "failed" || status === "active") {
            return status;
        }
        return "active";
    }

    function toBoolean(value) {
        if (typeof value === "boolean") return value;
        return String(value).trim().toLowerCase() === "true";
    }

    //=========================================================================
    // Game_System — Persistência e API do Diário
    //=========================================================================

    const _Game_System_initialize = Game_System.prototype.initialize;
    Game_System.prototype.initialize = function() {
        _Game_System_initialize.call(this);
        this.ensureAethelisQuestData();
    };

    Game_System.prototype.ensureAethelisQuestData = function() {
        if (!Array.isArray(this._aethelisQuests)) {
            this._aethelisQuests = [];
        }
        return this._aethelisQuests;
    };

    Game_System.prototype.getAethelisQuest = function(id) {
        const key = String(id || "").trim();
        if (!key) return null;
        const list = this.ensureAethelisQuestData();
        return list.find(q => q && q.id === key) || null;
    };

    Game_System.prototype.getAethelisQuests = function(filter) {
        const list = this.ensureAethelisQuestData();
        if (!filter || filter === "all") {
            return list.slice();
        }
        if (typeof filter === "string") {
            return list.filter(q => q && (q.status === filter || q.category === filter));
        }
        return list.filter(q => {
            if (!q) return false;
            if (filter.status && filter.status !== "all" && q.status !== filter.status) {
                return false;
            }
            if (filter.category && filter.category !== "all" && q.category !== filter.category) {
                return false;
            }
            return true;
        });
    };

    Game_System.prototype.startAethelisQuest = function(
        id,
        title,
        category,
        requester,
        location,
        description
    ) {
        const questId = String(id || "").trim();
        if (!questId) return null;
        const list = this.ensureAethelisQuestData();
        let quest = this.getAethelisQuest(questId);
        if (quest) {
            if (title !== undefined && title !== null && String(title).trim() !== "") {
                quest.title = String(title);
            }
            if (category !== undefined && category !== null && String(category).trim() !== "") {
                quest.category = normalizeCategory(category);
            }
            if (requester !== undefined && requester !== null && String(requester).trim() !== "") {
                quest.requester = String(requester);
            }
            if (location !== undefined && location !== null && String(location).trim() !== "") {
                quest.location = String(location);
            }
            if (description !== undefined && description !== null && String(description) !== "") {
                quest.description = String(description);
            }
            quest.status = normalizeStatus(quest.status);
            if (!Array.isArray(quest.objectives)) {
                quest.objectives = [];
            }
            return quest;
        }
        quest = {
            id: questId,
            title: String(title || questId),
            category: normalizeCategory(category),
            location: String(location || ""),
            requester: String(requester || ""),
            description: String(description || ""),
            status: "active",
            objectives: []
        };
        list.push(quest);
        return quest;
    };

    Game_System.prototype.setAethelisQuestObjective = function(questId, objectiveId, text, done) {
        const quest = this.getAethelisQuest(questId);
        if (!quest) return null;
        const objId = String(objectiveId || "").trim();
        if (!objId) return null;
        if (!Array.isArray(quest.objectives)) {
            quest.objectives = [];
        }
        const isDone = toBoolean(done);
        let obj = quest.objectives.find(o => o && o.id === objId);
        if (obj) {
            if (text !== undefined && String(text) !== "") {
                obj.text = String(text);
            }
            obj.done = isDone;
        } else {
            obj = {
                id: objId,
                text: String(text || objId),
                done: isDone
            };
            quest.objectives.push(obj);
        }
        return obj;
    };

    Game_System.prototype.completeAethelisQuest = function(id) {
        const quest = this.getAethelisQuest(id);
        if (!quest) return false;
        quest.status = "completed";
        return true;
    };

    Game_System.prototype.failAethelisQuest = function(id) {
        const quest = this.getAethelisQuest(id);
        if (!quest) return false;
        quest.status = "failed";
        return true;
    };

    //=========================================================================
    // Comandos de Plugin
    //=========================================================================

    PluginManager.registerCommand(pluginName, "StartQuest", args => {
        if (!$gameSystem) return;
        $gameSystem.startAethelisQuest(
            args.id,
            args.title,
            args.category,
            args.requester,
            args.location,
            args.description
        );
    });

    PluginManager.registerCommand(pluginName, "SetObjective", args => {
        if (!$gameSystem) return;
        $gameSystem.setAethelisQuestObjective(
            args.questId,
            args.objectiveId,
            args.text,
            args.done
        );
    });

    PluginManager.registerCommand(pluginName, "CompleteQuest", args => {
        if (!$gameSystem) return;
        $gameSystem.completeAethelisQuest(args.id);
    });

    PluginManager.registerCommand(pluginName, "FailQuest", args => {
        if (!$gameSystem) return;
        $gameSystem.failAethelisQuest(args.id);
    });

    PluginManager.registerCommand(pluginName, "OpenQuestLog", () => {
        SceneManager.push(Scene_AethelisQuestLog);
    });

    //=========================================================================
    // Integração com o Menu Principal
    //=========================================================================

    const _Window_MenuCommand_addOriginalCommands =
        Window_MenuCommand.prototype.addOriginalCommands;
    Window_MenuCommand.prototype.addOriginalCommands = function() {
        _Window_MenuCommand_addOriginalCommands.call(this);
        if (!paramShowInMenu) return;
        const quests = $gameSystem ? $gameSystem.getAethelisQuests() : [];
        if (paramHideWhenEmpty && quests.length === 0) return;
        const enabled =
            paramEnableSwitchId <= 0 ||
            ($gameSwitches && $gameSwitches.value(paramEnableSwitchId));
        this.addCommand(paramMenuCommandName, "aethelisQuestLog", enabled);
    };

    const _Scene_Menu_createCommandWindow = Scene_Menu.prototype.createCommandWindow;
    Scene_Menu.prototype.createCommandWindow = function() {
        _Scene_Menu_createCommandWindow.call(this);
        if (this._commandWindow) {
            this._commandWindow.setHandler(
                "aethelisQuestLog",
                this.commandAethelisQuestLog.bind(this)
            );
        }
    };

    Scene_Menu.prototype.commandAethelisQuestLog = function() {
        SceneManager.push(Scene_AethelisQuestLog);
    };

    //=========================================================================
    // Window_AethelisQuestFilter — Abas de Filtro por Status
    //=========================================================================

    function Window_AethelisQuestFilter() {
        this.initialize(...arguments);
    }

    Window_AethelisQuestFilter.prototype = Object.create(Window_HorzCommand.prototype);
    Window_AethelisQuestFilter.prototype.constructor = Window_AethelisQuestFilter;

    Window_AethelisQuestFilter.prototype.initialize = function(rect) {
        this._listWindow = null;
        Window_HorzCommand.prototype.initialize.call(this, rect);
    };

    Window_AethelisQuestFilter.prototype.maxCols = function() {
        return 4;
    };

    Window_AethelisQuestFilter.prototype.makeCommandList = function() {
        this.addCommand("Ativas", "active");
        this.addCommand("Concluídas", "completed");
        this.addCommand("Falhas", "failed");
        this.addCommand("Todas", "all");
    };

    Window_AethelisQuestFilter.prototype.setListWindow = function(listWindow) {
        this._listWindow = listWindow;
        if (this._listWindow) {
            this._listWindow.setStatusFilter(this.currentSymbol() || "active");
        }
    };

    Window_AethelisQuestFilter.prototype.update = function() {
        Window_HorzCommand.prototype.update.call(this);
        if (this._listWindow) {
            this._listWindow.setStatusFilter(this.currentSymbol() || "active");
        }
    };

    //=========================================================================
    // Window_AethelisQuestList — Lista de Missões
    //=========================================================================

    function Window_AethelisQuestList() {
        this.initialize(...arguments);
    }

    Window_AethelisQuestList.prototype = Object.create(Window_Selectable.prototype);
    Window_AethelisQuestList.prototype.constructor = Window_AethelisQuestList;

    Window_AethelisQuestList.prototype.initialize = function(rect) {
        this._statusFilter = "";
        this._data = [];
        this._detailWindow = null;
        Window_Selectable.prototype.initialize.call(this, rect);
    };

    Window_AethelisQuestList.prototype.setDetailWindow = function(detailWindow) {
        this._detailWindow = detailWindow;
        this.updateDetailWindow(true);
    };

    Window_AethelisQuestList.prototype.setStatusFilter = function(statusFilter, force) {
        const next = statusFilter || "active";
        if (force || this._statusFilter !== next) {
            this._statusFilter = next;
            this.refresh();
            this.scrollTo(0, 0);
            this.forceSelect(this.firstQuestIndex());
            this.updateDetailWindow(true);
        }
    };

    Window_AethelisQuestList.prototype.maxItems = function() {
        return this._data ? this._data.length : 0;
    };

    Window_AethelisQuestList.prototype.item = function() {
        const entry = this.index() >= 0 && this._data ? this._data[this.index()] : null;
        return entry && !entry.isSection ? entry : null;
    };

    Window_AethelisQuestList.prototype.isSectionIndex = function(index) {
        const entry = this._data ? this._data[index] : null;
        return Boolean(entry && entry.isSection);
    };

    Window_AethelisQuestList.prototype.firstQuestIndex = function() {
        return this._data.findIndex(entry => entry && !entry.isSection);
    };

    Window_AethelisQuestList.prototype.moveCursorBy = function(step, wrap) {
        const max = this.maxItems();
        if (this.firstQuestIndex() < 0) return;
        let index = this.index();
        for (let i = 0; i < max; i++) {
            index += step;
            if (index < 0 || index >= max) {
                if (!wrap) return;
                index = (index + max) % max;
            }
            if (!this.isSectionIndex(index)) {
                this.smoothSelect(index);
                return;
            }
        }
    };

    Window_AethelisQuestList.prototype.cursorDown = function(wrap) {
        this.moveCursorBy(1, wrap);
    };

    Window_AethelisQuestList.prototype.cursorUp = function(wrap) {
        this.moveCursorBy(-1, wrap);
    };

    Window_AethelisQuestList.prototype.hitIndex = function() {
        const index = Window_Selectable.prototype.hitIndex.call(this);
        return this.isSectionIndex(index) ? -1 : index;
    };

    Window_AethelisQuestList.prototype.ensureCursorVisible = function(smooth) {
        Window_Selectable.prototype.ensureCursorVisible.call(this, smooth);
        const above = this.index() - 1;
        if (above >= 0 && this.isSectionIndex(above)) {
            const top = above * this.itemHeight();
            if (this._scrollTargetY > top || this.scrollY() > top) {
                if (smooth) {
                    this.smoothScrollTo(0, top);
                } else {
                    this.scrollTo(0, top);
                }
            }
        }
    };

    Window_AethelisQuestList.prototype.makeItemList = function() {
        if (!$gameSystem) {
            this._data = [];
            return;
        }
        const quests = $gameSystem.getAethelisQuests(this._statusFilter);
        this._data = [];
        for (const category of VALID_CATEGORIES) {
            const entries = quests.filter(q => q && normalizeCategory(q.category) === category);
            if (entries.length > 0) {
                this._data.push({ isSection: true, category });
                this._data.push(...entries);
            }
        }
    };

    Window_AethelisQuestList.prototype.refresh = function() {
        this.makeItemList();
        Window_Selectable.prototype.refresh.call(this);
        if (this._data.length === 0) {
            this.drawEmptyMessage();
        }
    };

    Window_AethelisQuestList.prototype.drawEmptyMessage = function() {
        const rect = this.itemLineRect(0);
        this.changePaintOpacity(false);
        this.resetTextColor();
        this.drawText("Nenhuma missão.", rect.x, rect.y, rect.width, "center");
        this.changePaintOpacity(true);
    };

    Window_AethelisQuestList.prototype.sectionLabel = function(category) {
        return SECTION_LABELS[category] || category;
    };

    Window_AethelisQuestList.prototype.drawItemBackground = function(index) {
        if (!this.isSectionIndex(index)) {
            Window_Selectable.prototype.drawItemBackground.call(this, index);
        }
    };

    Window_AethelisQuestList.prototype.drawSection = function(index) {
        const rect = this.itemLineRect(index);
        this.changePaintOpacity(true);
        this.changeTextColor(ColorManager.systemColor());
        this.drawText(this.sectionLabel(this._data[index].category), rect.x, rect.y, rect.width);
        this.contents.fillRect(rect.x, rect.y + rect.height - 3, rect.width, 2, ColorManager.systemColor());
        this.resetTextColor();
    };

    Window_AethelisQuestList.prototype.drawItem = function(index) {
        const quest = this._data[index];
        if (!quest) return;
        if (quest.isSection) {
            this.drawSection(index);
            return;
        }
        const rect = this.itemLineRect(index);
        this.resetTextColor();
        this.changePaintOpacity(quest.status !== "failed");

        if (quest.status === "completed") {
            this.changeTextColor(ColorManager.powerUpColor());
        } else if (quest.status === "failed") {
            this.changeTextColor(ColorManager.powerDownColor());
        } else {
            this.resetTextColor();
        }
        this.drawText(
            resolveActorNameCodes(quest.title || quest.id),
            rect.x,
            rect.y,
            rect.width
        );
        this.changePaintOpacity(true);
    };

    Window_AethelisQuestList.prototype.select = function(index) {
        Window_Selectable.prototype.select.call(this, index);
        this.updateDetailWindow();
    };

    Window_AethelisQuestList.prototype.updateDetailWindow = function(force) {
        if (this._detailWindow) {
            this._detailWindow.setQuest(this.item(), this._statusFilter, force);
        }
    };

    //=========================================================================
    // Window_AethelisQuestDetail — Detalhes com Word-Wrap pt_BR e Checklist
    //=========================================================================

    function Window_AethelisQuestDetail() {
        this.initialize(...arguments);
    }

    Window_AethelisQuestDetail.prototype = Object.create(Window_Scrollable.prototype);
    Window_AethelisQuestDetail.prototype.constructor = Window_AethelisQuestDetail;

    Window_AethelisQuestDetail.prototype.initialize = function(rect) {
        this._quest = null;
        this._statusFilter = "active";
        this._layoutRows = [];
        this._totalContentHeight = 0;
        Window_Scrollable.prototype.initialize.call(this, rect);
        this.rebuildLayout();
        this.paint();
    };

    Window_AethelisQuestDetail.prototype.itemHeight = function() {
        return 28;
    };

    Window_AethelisQuestDetail.prototype.scrollBlockHeight = function() {
        return 28;
    };

    Window_AethelisQuestDetail.prototype.contentsHeight = function() {
        return this.innerHeight + this.scrollBlockHeight();
    };

    Window_AethelisQuestDetail.prototype.overallHeight = function() {
        return Math.max(this.innerHeight, this._totalContentHeight);
    };

    Window_AethelisQuestDetail.prototype.setQuest = function(quest, statusFilter, force) {
        const nextFilter = statusFilter || "active";
        if (force || this._quest !== quest || this._statusFilter !== nextFilter) {
            this._quest = quest || null;
            this._statusFilter = nextFilter;
            this.rebuildLayout();
            this.scrollTo(0, 0);
            this.paint();
        }
    };

    Window_AethelisQuestDetail.prototype.wrapParagraphLines = function(text, maxWidth, fontSize) {
        const raw = String(text || "").replace(/\r\n/g, "\n");
        if (!raw) return [];
        const savedSize = this.contents.fontSize;
        this.contents.fontSize = fontSize || $gameSystem.mainFontSize();

        const paragraphs = raw.split("\n");
        const output = [];

        for (const para of paragraphs) {
            const trimmed = para.trim();
            if (!trimmed) {
                output.push("");
                continue;
            }
            const words = para.split(/\s+/).filter(w => w.length > 0);
            let currentLine = "";

            for (const word of words) {
                const candidate = currentLine ? currentLine + " " + word : word;
                if (this.textWidth(candidate) <= maxWidth) {
                    currentLine = candidate;
                } else {
                    if (currentLine) {
                        output.push(currentLine);
                        currentLine = "";
                    }
                    if (this.textWidth(word) <= maxWidth) {
                        currentLine = word;
                    } else {
                        // Palavra maior que a largura útil: quebra por caractere com segurança
                        let chunk = "";
                        for (const ch of word) {
                            if (this.textWidth(chunk + ch) <= maxWidth) {
                                chunk += ch;
                            } else {
                                if (chunk) output.push(chunk);
                                chunk = ch;
                            }
                        }
                        currentLine = chunk;
                    }
                }
            }
            if (currentLine) {
                output.push(currentLine);
            }
        }

        this.contents.fontSize = savedSize;
        return output;
    };

    function resolveActorNameCodes(text) {
        const raw = String(text || "");
        if (!raw || typeof $gameActors === "undefined" || !$gameActors) return raw;
        return raw.replace(/\\N\[(\d+)\]/gi, (match, idStr) => {
            const actor = $gameActors.actor(Number(idStr));
            return actor ? actor.name() : match;
        });
    }

    Window_AethelisQuestDetail.prototype.rebuildLayout = function() {
        this._layoutRows = [];
        this._totalContentHeight = 0;

        const pad = 8;
        const maxWidth = Math.max(80, this.innerWidth - pad * 2);
        const mainFont = $gameSystem ? $gameSystem.mainFontSize() : 26;
        const smallFont = Math.max(18, mainFont - 4);
        const lineH = 28;
        const storedQuest = this._quest;
        const quest = storedQuest
            ? Object.assign({}, storedQuest, {
                title: resolveActorNameCodes(storedQuest.title || storedQuest.id),
                requester: resolveActorNameCodes(storedQuest.requester),
                location: resolveActorNameCodes(storedQuest.location),
                description: resolveActorNameCodes(storedQuest.description),
                objectives: Array.isArray(storedQuest.objectives)
                    ? storedQuest.objectives.map(o =>
                        o ? Object.assign({}, o, { text: resolveActorNameCodes(o.text || o.id) }) : o
                    )
                    : storedQuest.objectives
            })
            : storedQuest;

        if (!quest) {
            const allCount = $gameSystem ? $gameSystem.getAethelisQuests().length : 0;
            const emptyText =
                allCount === 0
                    ? "Seu Diário de Missões está vazio no momento. Explore Aethelis e converse com habitantes para registrar novas missões."
                    : "Nenhuma missão encontrada nesta aba de filtro.";
            const lines = this.wrapParagraphLines(emptyText, maxWidth, smallFont);
            let y = 16;
            for (const line of lines) {
                this._layoutRows.push({
                    type: "text",
                    text: line,
                    x: pad,
                    y: y,
                    width: maxWidth,
                    height: lineH,
                    fontSize: smallFont,
                    color: "muted"
                });
                y += lineH;
            }
            this._totalContentHeight = y + 8;
            return;
        }

        let y = 4;

        // Título
        const titleLines = this.wrapParagraphLines(quest.title || quest.id, maxWidth, mainFont);
        for (const line of titleLines) {
            this._layoutRows.push({
                type: "text",
                text: line,
                x: pad,
                y: y,
                width: maxWidth,
                height: 32,
                fontSize: mainFont,
                color: "title"
            });
            y += 32;
        }

        // Categoria e Status
        const statusText = STATUS_LABELS[quest.status] || "Ativa";
        const catText = quest.category || "Principal";
        this._layoutRows.push({
            type: "text",
            text: `Categoria: ${catText}   |   Status: ${statusText}`,
            x: pad,
            y: y,
            width: maxWidth,
            height: lineH,
            fontSize: smallFont,
            color: quest.status === "completed"
                ? "positive"
                : quest.status === "failed"
                ? "negative"
                : "system"
        });
        y += lineH;

        if (quest.location) {
            this._layoutRows.push({
                type: "text",
                text: `Local: ${quest.location}`,
                x: pad,
                y: y,
                width: maxWidth,
                height: lineH,
                fontSize: smallFont,
                color: "normal"
            });
            y += lineH;
        }

        if (quest.requester) {
            this._layoutRows.push({
                type: "text",
                text: `Solicitante: ${quest.requester}`,
                x: pad,
                y: y,
                width: maxWidth,
                height: lineH,
                fontSize: smallFont,
                color: "normal"
            });
            y += lineH;
        }

        // Separador
        this._layoutRows.push({
            type: "divider",
            x: pad,
            y: y + 6,
            width: maxWidth
        });
        y += 14;

        // Descrição
        const descLines = this.wrapParagraphLines(
            quest.description || "Sem descrição registrada.",
            maxWidth,
            smallFont
        );
        for (const line of descLines) {
            this._layoutRows.push({
                type: "text",
                text: line,
                x: pad,
                y: y,
                width: maxWidth,
                height: lineH,
                fontSize: smallFont,
                color: "normal"
            });
            y += lineH;
        }

        // Objetivos
        const objectives = Array.isArray(quest.objectives) ? quest.objectives : [];
        if (objectives.length > 0) {
            y += 6;
            this._layoutRows.push({
                type: "divider",
                x: pad,
                y: y,
                width: maxWidth
            });
            y += 10;

            this._layoutRows.push({
                type: "text",
                text: "Objetivos:",
                x: pad,
                y: y,
                width: maxWidth,
                height: lineH,
                fontSize: smallFont,
                color: "system"
            });
            y += lineH;

            const prefixWidth = this.textWidth("[✓] ") + 4;
            const objTextWidth = Math.max(60, maxWidth - prefixWidth);

            for (const obj of objectives) {
                if (!obj) continue;
                const mark = obj.done ? "[✓]" : "[ ]";
                const objLines = this.wrapParagraphLines(obj.text || obj.id, objTextWidth, smallFont);
                if (objLines.length === 0) objLines.push("");
                for (let i = 0; i < objLines.length; i++) {
                    if (i === 0) {
                        this._layoutRows.push({
                            type: "text",
                            text: mark,
                            x: pad,
                            y: y,
                            width: prefixWidth,
                            height: lineH,
                            fontSize: smallFont,
                            color: obj.done ? "positive" : "normal"
                        });
                    }
                    this._layoutRows.push({
                        type: "text",
                        text: objLines[i],
                        x: pad + prefixWidth,
                        y: y,
                        width: objTextWidth,
                        height: lineH,
                        fontSize: smallFont,
                        color: obj.done ? "positive" : "normal"
                    });
                    y += lineH;
                }
            }
        }

        this._totalContentHeight = y + 8;
    };

    Window_AethelisQuestDetail.prototype.resolveRowColor = function(colorKey) {
        switch (colorKey) {
            case "title":
                return ColorManager.textColor(14);
            case "system":
                return ColorManager.systemColor();
            case "positive":
                return ColorManager.powerUpColor();
            case "negative":
                return ColorManager.powerDownColor();
            default:
                return ColorManager.normalColor();
        }
    };

    Window_AethelisQuestDetail.prototype.paint = function() {
        if (!this.contents) return;
        this.contents.clear();
        const scrollY = this._scrollBaseY || 0;
        const savedFont = this.contents.fontSize;

        for (const row of this._layoutRows) {
            const drawY = row.y - scrollY;
            if (drawY + (row.height || 4) < -16 || drawY > this.contentsHeight()) {
                continue;
            }
            if (row.type === "divider") {
                this.contents.fillRect(
                    row.x,
                    drawY,
                    row.width,
                    2,
                    "rgba(255, 255, 255, 0.25)"
                );
            } else if (row.type === "text") {
                this.contents.fontSize = row.fontSize;
                this.changePaintOpacity(row.color !== "muted");
                this.changeTextColor(this.resolveRowColor(row.color));
                this.drawText(row.text, row.x, drawY, row.width, "left");
            }
        }

        this.changePaintOpacity(true);
        this.resetTextColor();
        this.contents.fontSize = savedFont;
    };

    //=========================================================================
    // Scene_AethelisQuestLog — Cena do Diário de Missões
    //=========================================================================

    function Scene_AethelisQuestLog() {
        this.initialize(...arguments);
    }

    Scene_AethelisQuestLog.prototype = Object.create(Scene_MenuBase.prototype);
    Scene_AethelisQuestLog.prototype.constructor = Scene_AethelisQuestLog;

    Scene_AethelisQuestLog.prototype.initialize = function() {
        Scene_MenuBase.prototype.initialize.call(this);
    };

    Scene_AethelisQuestLog.prototype.helpAreaHeight = function() {
        return 0;
    };

    Scene_AethelisQuestLog.prototype.create = function() {
        Scene_MenuBase.prototype.create.call(this);
        if ($gameSystem) {
            $gameSystem.ensureAethelisQuestData();
        }
        this.createFilterWindow();
        this.createDetailWindow();
        this.createListWindow();
        this._filterWindow.setListWindow(this._listWindow);
        this._listWindow.setDetailWindow(this._detailWindow);
        this._filterWindow.activate();
    };

    Scene_AethelisQuestLog.prototype.createFilterWindow = function() {
        const rect = this.filterWindowRect();
        this._filterWindow = new Window_AethelisQuestFilter(rect);
        this._filterWindow.setHandler("ok", this.onFilterOk.bind(this));
        this._filterWindow.setHandler("cancel", this.popScene.bind(this));
        this.addWindow(this._filterWindow);
    };

    Scene_AethelisQuestLog.prototype.filterWindowRect = function() {
        const wx = 0;
        const wy = this.mainAreaTop();
        const ww = Graphics.boxWidth;
        const wh = this.calcWindowHeight(1, true);
        return new Rectangle(wx, wy, ww, wh);
    };

    Scene_AethelisQuestLog.prototype.createListWindow = function() {
        const rect = this.listWindowRect();
        this._listWindow = new Window_AethelisQuestList(rect);
        this._listWindow.setHandler("ok", this.onListOk.bind(this));
        this._listWindow.setHandler("cancel", this.onListCancel.bind(this));
        this._listWindow.setHandler("pageup", this.onDetailPageUp.bind(this));
        this._listWindow.setHandler("pagedown", this.onDetailPageDown.bind(this));
        this.addWindow(this._listWindow);
    };

    Scene_AethelisQuestLog.prototype.listWindowRect = function() {
        const wx = 0;
        const wy = this._filterWindow.y + this._filterWindow.height;
        const ww = Math.floor(Graphics.boxWidth * 0.36);
        const wh = this.mainAreaBottom() - wy;
        return new Rectangle(wx, wy, ww, wh);
    };

    Scene_AethelisQuestLog.prototype.createDetailWindow = function() {
        const rect = this.detailWindowRect();
        this._detailWindow = new Window_AethelisQuestDetail(rect);
        this.addWindow(this._detailWindow);
    };

    Scene_AethelisQuestLog.prototype.detailWindowRect = function() {
        const listWidth = Math.floor(Graphics.boxWidth * 0.36);
        const wx = listWidth;
        const wy = this._filterWindow.y + this._filterWindow.height;
        const ww = Graphics.boxWidth - listWidth;
        const wh = this.mainAreaBottom() - wy;
        return new Rectangle(wx, wy, ww, wh);
    };

    Scene_AethelisQuestLog.prototype.onFilterOk = function() {
        if (this._listWindow.firstQuestIndex() >= 0) {
            this._listWindow.activate();
            if (this._listWindow.index() < 0) {
                this._listWindow.select(this._listWindow.firstQuestIndex());
            }
        } else {
            this._filterWindow.activate();
        }
    };

    Scene_AethelisQuestLog.prototype.onListOk = function() {
        this._listWindow.activate();
    };

    Scene_AethelisQuestLog.prototype.onListCancel = function() {
        this._listWindow.deselect();
        this._filterWindow.activate();
    };

    Scene_AethelisQuestLog.prototype.onDetailPageUp = function() {
        if (this._detailWindow) {
            this._detailWindow.smoothScrollUp(3);
        }
        if (this._listWindow) {
            this._listWindow.activate();
        }
    };

    Scene_AethelisQuestLog.prototype.onDetailPageDown = function() {
        if (this._detailWindow) {
            this._detailWindow.smoothScrollDown(3);
        }
        if (this._listWindow) {
            this._listWindow.activate();
        }
    };

    window.Scene_AethelisQuestLog = Scene_AethelisQuestLog;
    window.Window_AethelisQuestFilter = Window_AethelisQuestFilter;
    window.Window_AethelisQuestList = Window_AethelisQuestList;
    window.Window_AethelisQuestDetail = Window_AethelisQuestDetail;
})();
