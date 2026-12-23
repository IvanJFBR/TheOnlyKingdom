//=============================================================================
// Aethelis_Locale.js
//=============================================================================
// Copyright (c) 2026 Projeto Aethelis
// Released under the MIT License
// https://opensource.org/licenses/mit-license.php
//=============================================================================

/*:
 * @target MZ
 * @plugindesc Suporte multi-idioma (Português / English) com seletor no menu de Opções.
 * @author Projeto Aethelis
 * @url https://github.com/IvanJFBR/TheOnlyKingdom
 *
 * @param defaultLanguage
 * @text Idioma padrão
 * @type select
 * @option Português (pt)
 * @value pt
 * @option English (en)
 * @value en
 * @default pt
 *
 * @help
 * ============================================================================
 * Aethelis_Locale.js
 * ============================================================================
 * Carrega traduções em data/aethelis_locale/en.json e aplica em tempo de
 * execução sem alterar os arquivos originais em PT-BR nem quebrar saves.
 *
 * Persistência:
 *   ConfigManager.aethelisLanguage ("pt" ou "en")
 *
 * Convenção de chaves em data/aethelis_locale/en.json:
 *   - ui.*                    : rótulos de Opções e plugins Aethelis_*
 *   - system.*                : campos e termos de System.json
 *   - database.<tipo>.<id>    : entradas do banco de dados
 *   - speakers.<nomePT>       : nomes de falantes em comandos 101
 *   - quests.<questId>        : títulos, descrições e objetivos do Diário
 *   - maps.MapNNN             : displayName e eventos (ev<id>.p<page>.c<idx>)
 *   - commonEvents.CE<id>     : comandos de Eventos Comuns (c<idx>)
 * ============================================================================
 */

(() => {
    "use strict";

    const PLUGIN_NAME = "Aethelis_Locale";
    const params = PluginManager.parameters(PLUGIN_NAME);
    const DEFAULT_LANG = normalizeLang(params.defaultLanguage || "pt");

    let dbInitialized = false;
    let currentMapId = 0;
    const ptSnapshot = {
        system: null,
        actors: null,
        classes: null,
        skills: null,
        items: null,
        weapons: null,
        armors: null,
        enemies: null,
        states: null,
        mapInfos: null,
        commonEvents: new WeakMap(),
        maps: new WeakMap()
    };

    window.$dataAethelisLocaleEn = null;

    function normalizeLang(value) {
        return String(value || "").toLowerCase() === "en" ? "en" : "pt";
    }

    function getLanguage() {
        return normalizeLang(ConfigManager.aethelisLanguage || DEFAULT_LANG);
    }

    function isEnglish() {
        return getLanguage() === "en";
    }

    function getEnDict() {
        return window.$dataAethelisLocaleEn && typeof window.$dataAethelisLocaleEn === "object"
            ? window.$dataAethelisLocaleEn
            : null;
    }

    function lookupPath(obj, dotPath) {
        if (!obj || !dotPath) return undefined;
        const parts = String(dotPath).split(".");
        let cur = obj;
        for (let i = 0; i < parts.length; i++) {
            if (cur == null || typeof cur !== "object") return undefined;
            cur = cur[parts[i]];
        }
        return cur;
    }

    function t(key, fallback) {
        if (!isEnglish()) {
            return fallback;
        }
        const dict = getEnDict();
        const val = lookupPath(dict, key);
        if (typeof val === "string" && val.length > 0) {
            return val;
        }
        return fallback;
    }

    function deepClone(obj) {
        return obj == null ? obj : JSON.parse(JSON.stringify(obj));
    }

    function captureSystemSnapshot() {
        if (!$dataSystem) return;
        ptSnapshot.system = {
            gameTitle: $dataSystem.gameTitle,
            currencyUnit: $dataSystem.currencyUnit,
            armorTypes: deepClone($dataSystem.armorTypes),
            elements: deepClone($dataSystem.elements),
            equipTypes: deepClone($dataSystem.equipTypes),
            skillTypes: deepClone($dataSystem.skillTypes),
            weaponTypes: deepClone($dataSystem.weaponTypes),
            terms: deepClone($dataSystem.terms)
        };
    }

    function captureDbArraySnapshot(arr, fields) {
        const snap = {};
        if (!Array.isArray(arr)) return snap;
        for (let i = 0; i < arr.length; i++) {
            const entry = arr[i];
            if (!entry) continue;
            const rec = {};
            for (const f of fields) {
                if (Object.prototype.hasOwnProperty.call(entry, f)) {
                    rec[f] = entry[f];
                }
            }
            snap[String(entry.id != null ? entry.id : i)] = rec;
        }
        return snap;
    }

    function captureListSnapshot(list) {
        const cmds = [];
        if (!Array.isArray(list)) return cmds;
        for (let i = 0; i < list.length; i++) {
            const cmd = list[i];
            if (!cmd) continue;
            if (cmd.code === 101 || cmd.code === 401 || cmd.code === 102 || cmd.code === 405) {
                cmds.push({
                    index: i,
                    code: cmd.code,
                    parameters: deepClone(cmd.parameters)
                });
            }
        }
        return cmds;
    }

    function restoreListFromSnapshot(list, snapCmds) {
        if (!Array.isArray(list) || !Array.isArray(snapCmds)) return;
        for (let i = 0; i < snapCmds.length; i++) {
            const s = snapCmds[i];
            if (list[s.index] && list[s.index].code === s.code) {
                list[s.index].parameters = deepClone(s.parameters);
            }
        }
    }

    function translateSpeaker(name) {
        if (!name || !isEnglish()) return name;
        const dict = getEnDict();
        if (dict && dict.speakers && Object.prototype.hasOwnProperty.call(dict.speakers, name)) {
            return dict.speakers[name];
        }
        return name;
    }

    function applyListTranslation(list, cmdMap) {
        if (!Array.isArray(list)) return;
        for (let i = 0; i < list.length; i++) {
            const cmd = list[i];
            if (!cmd) continue;
            if (cmd.code === 101) {
                if (cmd.parameters && cmd.parameters[4]) {
                    cmd.parameters[4] = translateSpeaker(cmd.parameters[4]);
                }
                const entry = cmdMap ? cmdMap["c" + i] : null;
                if (entry && entry.type === "text" && Array.isArray(entry.lines)) {
                    let j = i + 1;
                    let lineIdx = 0;
                    const slots = [];
                    while (j < list.length && list[j] && list[j].code === 401) {
                        slots.push(j);
                        j++;
                    }
                    if (slots.length > 0) {
                        for (let s = 0; s < slots.length; s++) {
                            if (s < entry.lines.length) {
                                if (s === slots.length - 1 && entry.lines.length > slots.length) {
                                    list[slots[s]].parameters[0] = entry.lines.slice(s).join(" ");
                                } else {
                                    list[slots[s]].parameters[0] = entry.lines[s];
                                }
                            } else {
                                list[slots[s]].parameters[0] = "";
                            }
                            lineIdx++;
                        }
                    }
                    i = j - 1;
                }
            } else if (cmd.code === 102) {
                const entry = cmdMap ? cmdMap["c" + i] : null;
                if (entry && entry.type === "choices" && Array.isArray(entry.choices)) {
                    cmd.parameters[0] = entry.choices.slice();
                }
            } else if (cmd.code === 105) {
                const entry = cmdMap ? cmdMap["c" + i] : null;
                if (entry && entry.type === "scroll" && Array.isArray(entry.lines)) {
                    let j = i + 1;
                    const slots = [];
                    while (j < list.length && list[j] && list[j].code === 405) {
                        slots.push(j);
                        j++;
                    }
                    for (let s = 0; s < slots.length; s++) {
                        list[slots[s]].parameters[0] = s < entry.lines.length ? entry.lines[s] : "";
                    }
                    i = j - 1;
                }
            }
        }
    }

    function captureDatabaseSnapshots() {
        if (dbInitialized) return;
        captureSystemSnapshot();
        ptSnapshot.actors = captureDbArraySnapshot($dataActors, ["name", "nickname", "profile"]);
        ptSnapshot.classes = captureDbArraySnapshot($dataClasses, ["name"]);
        ptSnapshot.skills = captureDbArraySnapshot($dataSkills, ["name", "description", "message1", "message2"]);
        ptSnapshot.items = captureDbArraySnapshot($dataItems, ["name", "description"]);
        ptSnapshot.weapons = captureDbArraySnapshot($dataWeapons, ["name", "description"]);
        ptSnapshot.armors = captureDbArraySnapshot($dataArmors, ["name", "description"]);
        ptSnapshot.enemies = captureDbArraySnapshot($dataEnemies, ["name"]);
        ptSnapshot.states = captureDbArraySnapshot($dataStates, ["name", "message1", "message2", "message3", "message4"]);
        ptSnapshot.mapInfos = captureDbArraySnapshot($dataMapInfos, ["name"]);

        if (Array.isArray($dataCommonEvents)) {
            for (let i = 0; i < $dataCommonEvents.length; i++) {
                const ce = $dataCommonEvents[i];
                if (ce && Array.isArray(ce.list)) {
                    ptSnapshot.commonEvents.set(ce, captureListSnapshot(ce.list));
                }
            }
        }
        dbInitialized = true;
    }

    function applyArrayFromSnapshot(arr, snap, overlay) {
        if (!Array.isArray(arr) || !snap) return;
        for (let i = 0; i < arr.length; i++) {
            const entry = arr[i];
            if (!entry) continue;
            const key = String(entry.id != null ? entry.id : i);
            const base = snap[key];
            if (base) {
                for (const field of Object.keys(base)) {
                    entry[field] = base[field];
                }
            }
            if (overlay && overlay[key]) {
                const tr = overlay[key];
                if (typeof tr === "string") {
                    if (Object.prototype.hasOwnProperty.call(entry, "name")) {
                        entry.name = tr;
                    }
                } else if (typeof tr === "object") {
                    for (const field of Object.keys(tr)) {
                        if (Object.prototype.hasOwnProperty.call(entry, field) && typeof tr[field] === "string") {
                            entry[field] = tr[field];
                        }
                    }
                }
            }
        }
    }

    function captureMapSnapshot(mapObj) {
        if (!mapObj || ptSnapshot.maps.has(mapObj)) return;
        const evSnaps = {};
        if (Array.isArray(mapObj.events)) {
            for (let i = 0; i < mapObj.events.length; i++) {
                const ev = mapObj.events[i];
                if (!ev || !Array.isArray(ev.pages)) continue;
                for (let p = 0; p < ev.pages.length; p++) {
                    const page = ev.pages[p];
                    if (page && Array.isArray(page.list)) {
                        evSnaps["ev" + ev.id + ".p" + p] = captureListSnapshot(page.list);
                    }
                }
            }
        }
        ptSnapshot.maps.set(mapObj, {
            displayName: mapObj.displayName || "",
            events: evSnaps
        });
    }

    function applyMapLocale(mapObj, mapId) {
        if (!mapObj) return;
        captureMapSnapshot(mapObj);
        const snap = ptSnapshot.maps.get(mapObj);
        if (!snap) return;

        mapObj.displayName = snap.displayName;
        if (Array.isArray(mapObj.events)) {
            for (let i = 0; i < mapObj.events.length; i++) {
                const ev = mapObj.events[i];
                if (!ev || !Array.isArray(ev.pages)) continue;
                for (let p = 0; p < ev.pages.length; p++) {
                    const page = ev.pages[p];
                    const epKey = "ev" + ev.id + ".p" + p;
                    if (page && Array.isArray(page.list) && snap.events[epKey]) {
                        restoreListFromSnapshot(page.list, snap.events[epKey]);
                    }
                }
            }
        }

        if (!isEnglish()) return;
        const dict = getEnDict();
        if (!dict || !dict.maps || !mapId) return;
        const mapKey = "Map" + String(mapId).padStart(3, "0");
        const mDict = dict.maps[mapKey];
        if (!mDict) return;

        if (typeof mDict.displayName === "string") {
            mapObj.displayName = mDict.displayName;
        }
        if (mDict.events && Array.isArray(mapObj.events)) {
            for (let i = 0; i < mapObj.events.length; i++) {
                const ev = mapObj.events[i];
                if (!ev || !Array.isArray(ev.pages)) continue;
                for (let p = 0; p < ev.pages.length; p++) {
                    const page = ev.pages[p];
                    const epKey = "ev" + ev.id + ".p" + p;
                    if (page && Array.isArray(page.list)) {
                        applyListTranslation(page.list, mDict.events[epKey]);
                    }
                }
            }
        }
    }

    function syncGameActorsForLocale() {
        if (!$gameActors || !ptSnapshot.actors) return;
        const dict = getEnDict();
        const enActors = dict && dict.database ? dict.database.actors : null;
        const useEn = isEnglish();
        for (const idStr of Object.keys(ptSnapshot.actors)) {
            const id = Number(idStr);
            const actor = $gameActors._data ? $gameActors._data[id] : null;
            if (!actor) continue;
            const ptA = ptSnapshot.actors[idStr];
            const enA = enActors ? enActors[idStr] : null;
            if (!ptA || !enA) continue;

            if (useEn) {
                if (actor._name === ptA.name && enA.name) actor._name = enA.name;
                if (actor._nickname === ptA.nickname && typeof enA.nickname === "string") actor._nickname = enA.nickname;
                if (actor._profile === ptA.profile && typeof enA.profile === "string") actor._profile = enA.profile;
            } else {
                if (actor._name === enA.name && ptA.name) actor._name = ptA.name;
                if (actor._nickname === enA.nickname && typeof ptA.nickname === "string") actor._nickname = ptA.nickname;
                if (actor._profile === enA.profile && typeof ptA.profile === "string") actor._profile = ptA.profile;
            }
        }
    }

    function applyLocale(lang) {
        ConfigManager.aethelisLanguage = normalizeLang(lang || ConfigManager.aethelisLanguage || DEFAULT_LANG);
        if (!dbInitialized) return;

        const useEn = isEnglish();
        const dict = useEn ? getEnDict() : null;

        if ($dataSystem && ptSnapshot.system) {
            $dataSystem.gameTitle = ptSnapshot.system.gameTitle;
            $dataSystem.currencyUnit = ptSnapshot.system.currencyUnit;
            $dataSystem.armorTypes = deepClone(ptSnapshot.system.armorTypes);
            $dataSystem.elements = deepClone(ptSnapshot.system.elements);
            $dataSystem.equipTypes = deepClone(ptSnapshot.system.equipTypes);
            $dataSystem.skillTypes = deepClone(ptSnapshot.system.skillTypes);
            $dataSystem.weaponTypes = deepClone(ptSnapshot.system.weaponTypes);
            $dataSystem.terms = deepClone(ptSnapshot.system.terms);

            if (dict && dict.system) {
                const s = dict.system;
                if (typeof s.gameTitle === "string") $dataSystem.gameTitle = s.gameTitle;
                if (typeof s.currencyUnit === "string") $dataSystem.currencyUnit = s.currencyUnit;
                if (Array.isArray(s.armorTypes)) $dataSystem.armorTypes = deepClone(s.armorTypes);
                if (Array.isArray(s.elements)) $dataSystem.elements = deepClone(s.elements);
                if (Array.isArray(s.equipTypes)) $dataSystem.equipTypes = deepClone(s.equipTypes);
                if (Array.isArray(s.skillTypes)) $dataSystem.skillTypes = deepClone(s.skillTypes);
                if (Array.isArray(s.weaponTypes)) $dataSystem.weaponTypes = deepClone(s.weaponTypes);
                if (s.terms) {
                    if (Array.isArray(s.terms.basic)) $dataSystem.terms.basic = deepClone(s.terms.basic);
                    if (Array.isArray(s.terms.commands)) $dataSystem.terms.commands = deepClone(s.terms.commands);
                    if (Array.isArray(s.terms.params)) $dataSystem.terms.params = deepClone(s.terms.params);
                    if (s.terms.messages && typeof s.terms.messages === "object") {
                        Object.assign($dataSystem.terms.messages, s.terms.messages);
                    }
                }
            }
        }

        const dbOverlay = dict && dict.database ? dict.database : null;
        applyArrayFromSnapshot($dataActors, ptSnapshot.actors, dbOverlay ? dbOverlay.actors : null);
        applyArrayFromSnapshot($dataClasses, ptSnapshot.classes, dbOverlay ? dbOverlay.classes : null);
        applyArrayFromSnapshot($dataSkills, ptSnapshot.skills, dbOverlay ? dbOverlay.skills : null);
        applyArrayFromSnapshot($dataItems, ptSnapshot.items, dbOverlay ? dbOverlay.items : null);
        applyArrayFromSnapshot($dataWeapons, ptSnapshot.weapons, dbOverlay ? dbOverlay.weapons : null);
        applyArrayFromSnapshot($dataArmors, ptSnapshot.armors, dbOverlay ? dbOverlay.armors : null);
        applyArrayFromSnapshot($dataEnemies, ptSnapshot.enemies, dbOverlay ? dbOverlay.enemies : null);
        applyArrayFromSnapshot($dataStates, ptSnapshot.states, dbOverlay ? dbOverlay.states : null);
        applyArrayFromSnapshot($dataMapInfos, ptSnapshot.mapInfos, dbOverlay ? dbOverlay.mapInfos : null);

        if (Array.isArray($dataCommonEvents)) {
            for (let i = 0; i < $dataCommonEvents.length; i++) {
                const ce = $dataCommonEvents[i];
                if (!ce || !Array.isArray(ce.list)) continue;
                const snap = ptSnapshot.commonEvents.get(ce);
                if (snap) restoreListFromSnapshot(ce.list, snap);
                if (useEn && dict && dict.commonEvents) {
                    applyListTranslation(ce.list, dict.commonEvents["CE" + ce.id]);
                }
            }
        }

        if ($dataMap) {
            const mapId = ($gameMap && $gameMap.mapId()) ? $gameMap.mapId() : currentMapId;
            applyMapLocale($dataMap, mapId);
        }

        syncGameActorsForLocale();

        if ($dataSystem && $dataSystem.gameTitle) {
            document.title = $dataSystem.gameTitle;
        }
    }

    function translateQuest(quest) {
        if (!quest || !isEnglish()) return quest;
        const dict = getEnDict();
        const qDict = dict && dict.quests ? dict.quests[quest.id] : null;
        if (!qDict) return quest;
        const copy = Object.assign({}, quest);
        if (typeof qDict.title === "string") copy.title = qDict.title;
        if (typeof qDict.description === "string") copy.description = qDict.description;
        if (typeof qDict.location === "string") copy.location = qDict.location;
        if (typeof qDict.requester === "string") copy.requester = qDict.requester;
        if (Array.isArray(quest.objectives) && qDict.objectives) {
            copy.objectives = quest.objectives.map(obj => {
                const trText = qDict.objectives[obj.id];
                return typeof trText === "string"
                    ? Object.assign({}, obj, { text: trText })
                    : obj;
            });
        }
        return copy;
    }

    ConfigManager.aethelisLanguage = DEFAULT_LANG;

    const _ConfigManager_makeData = ConfigManager.makeData;
    ConfigManager.makeData = function() {
        const config = _ConfigManager_makeData.call(this);
        config.aethelisLanguage = getLanguage();
        return config;
    };

    const _ConfigManager_applyData = ConfigManager.applyData;
    ConfigManager.applyData = function(config) {
        _ConfigManager_applyData.call(this, config);
        this.aethelisLanguage = config && config.aethelisLanguage
            ? normalizeLang(config.aethelisLanguage)
            : DEFAULT_LANG;
        if (dbInitialized) {
            applyLocale(this.aethelisLanguage);
        }
    };

    const _DataManager_loadDatabase = DataManager.loadDatabase;
    DataManager.loadDatabase = function() {
        _DataManager_loadDatabase.call(this);
        this.loadDataFile("$dataAethelisLocaleEn", "aethelis_locale/en.json");
    };

    const _DataManager_isDatabaseLoaded = DataManager.isDatabaseLoaded;
    DataManager.isDatabaseLoaded = function() {
        const ready = _DataManager_isDatabaseLoaded.call(this) && window.$dataAethelisLocaleEn !== null;
        if (ready && !dbInitialized) {
            captureDatabaseSnapshots();
            applyLocale(ConfigManager.aethelisLanguage);
        }
        return ready;
    };

    const _DataManager_loadMapData = DataManager.loadMapData;
    DataManager.loadMapData = function(mapId) {
        currentMapId = mapId;
        _DataManager_loadMapData.call(this, mapId);
    };

    const _DataManager_onLoad = DataManager.onLoad;
    DataManager.onLoad = function(object) {
        _DataManager_onLoad.call(this, object);
        if (object === $dataMap && currentMapId > 0) {
            applyMapLocale($dataMap, currentMapId);
        }
    };

    const _DataManager_setupNewGame = DataManager.setupNewGame;
    DataManager.setupNewGame = function() {
        _DataManager_setupNewGame.call(this);
        syncGameActorsForLocale();
    };

    const _DataManager_extractSaveContents = DataManager.extractSaveContents;
    DataManager.extractSaveContents = function(contents) {
        _DataManager_extractSaveContents.call(this, contents);
        syncGameActorsForLocale();
        if ($dataMap && $gameMap) {
            applyMapLocale($dataMap, $gameMap.mapId());
        }
    };

    const _Window_Options_addGeneralOptions = Window_Options.prototype.addGeneralOptions;
    Window_Options.prototype.addGeneralOptions = function() {
        this.addCommand(t("ui.options.language", "Idioma"), "aethelisLanguage");
        _Window_Options_addGeneralOptions.call(this);
    };

    const _Window_Options_statusText = Window_Options.prototype.statusText;
    Window_Options.prototype.statusText = function(index) {
        const symbol = this.commandSymbol(index);
        if (symbol === "aethelisLanguage") {
            return normalizeLang(this.getConfigValue(symbol)) === "en" ? "English" : "Português";
        }
        return _Window_Options_statusText.call(this, index);
    };

    function toggleLanguageInOptions(win) {
        const current = normalizeLang(win.getConfigValue("aethelisLanguage"));
        const next = current === "en" ? "pt" : "en";
        win.changeValue("aethelisLanguage", next);
        applyLocale(next);
        win.refresh();
    }

    const _Window_Options_processOk = Window_Options.prototype.processOk;
    Window_Options.prototype.processOk = function() {
        if (this.commandSymbol(this.index()) === "aethelisLanguage") {
            toggleLanguageInOptions(this);
            return;
        }
        _Window_Options_processOk.call(this);
    };

    const _Window_Options_cursorRight = Window_Options.prototype.cursorRight;
    Window_Options.prototype.cursorRight = function() {
        if (this.commandSymbol(this.index()) === "aethelisLanguage") {
            toggleLanguageInOptions(this);
            return;
        }
        _Window_Options_cursorRight.call(this);
    };

    const _Window_Options_cursorLeft = Window_Options.prototype.cursorLeft;
    Window_Options.prototype.cursorLeft = function() {
        if (this.commandSymbol(this.index()) === "aethelisLanguage") {
            toggleLanguageInOptions(this);
            return;
        }
        _Window_Options_cursorLeft.call(this);
    };

    const _Scene_Options_maxCommands = Scene_Options.prototype.maxCommands;
    Scene_Options.prototype.maxCommands = function() {
        return _Scene_Options_maxCommands.call(this) + 1;
    };

    const _Window_MenuCommand_addOriginalCommands = Window_MenuCommand.prototype.addOriginalCommands;
    Window_MenuCommand.prototype.addOriginalCommands = function() {
        _Window_MenuCommand_addOriginalCommands.call(this);
        if (isEnglish() && Array.isArray(this._list)) {
            for (let i = 0; i < this._list.length; i++) {
                if (this._list[i].symbol === "aethelisQuestLog") {
                    this._list[i].name = t("ui.questLog.menuCommand", this._list[i].name);
                }
            }
        }
    };

    if (window.Window_AethelisQuestFilter) {
        const _QF_makeCommandList = window.Window_AethelisQuestFilter.prototype.makeCommandList;
        window.Window_AethelisQuestFilter.prototype.makeCommandList = function() {
            _QF_makeCommandList.call(this);
            if (isEnglish() && Array.isArray(this._list)) {
                for (let i = 0; i < this._list.length; i++) {
                    const sym = this._list[i].symbol;
                    this._list[i].name = t("ui.questLog.tabs." + sym, this._list[i].name);
                }
            }
        };
    }

    if (window.Window_AethelisQuestList) {
        const _QL_drawEmptyMessage = window.Window_AethelisQuestList.prototype.drawEmptyMessage;
        window.Window_AethelisQuestList.prototype.drawEmptyMessage = function() {
            if (!isEnglish()) {
                _QL_drawEmptyMessage.call(this);
                return;
            }
            const rect = this.itemLineRect(0);
            this.changePaintOpacity(false);
            this.resetTextColor();
            this.drawText(t("ui.questLog.emptyList", "No quests."), rect.x, rect.y, rect.width, "center");
            this.changePaintOpacity(true);
        };

        const _QL_categoryShortTag = window.Window_AethelisQuestList.prototype.categoryShortTag;
        window.Window_AethelisQuestList.prototype.categoryShortTag = function(category) {
            if (!isEnglish()) {
                return _QL_categoryShortTag.call(this, category);
            }
            return t("ui.questLog.categoryTags." + category, _QL_categoryShortTag.call(this, category));
        };

        const _QL_drawItem = window.Window_AethelisQuestList.prototype.drawItem;
        window.Window_AethelisQuestList.prototype.drawItem = function(index) {
            if (!isEnglish()) {
                _QL_drawItem.call(this, index);
                return;
            }
            const orig = this._data[index];
            if (!orig) return;
            this._data[index] = translateQuest(orig);
            try {
                _QL_drawItem.call(this, index);
            } finally {
                this._data[index] = orig;
            }
        };
    }

    if (window.Window_AethelisQuestDetail) {
        const _QD_rebuildLayout = window.Window_AethelisQuestDetail.prototype.rebuildLayout;
        window.Window_AethelisQuestDetail.prototype.rebuildLayout = function() {
            const orig = this._quest;
            if (isEnglish() && orig) {
                this._quest = translateQuest(orig);
            }
            try {
                _QD_rebuildLayout.call(this);
            } finally {
                this._quest = orig;
            }
            if (!isEnglish() || !Array.isArray(this._layoutRows)) return;

            const rows = this._layoutRows;
            if (!orig) {
                const allCount = $gameSystem ? $gameSystem.getAethelisQuests().length : 0;
                const joined = rows
                    .filter(row => row && row.type === "text")
                    .map(row => row.text)
                    .join(" ");
                const key = joined.indexOf("Seu Diário de Missões está vazio") === 0
                    ? "emptyJournal"
                    : joined === "Nenhuma missão encontrada nesta aba de filtro."
                    ? "emptyFilter"
                    : null;
                if (!key || rows.length === 0) return;
                const template = rows[0];
                const text = t(
                    "ui.questLog." + key,
                    allCount === 0
                        ? "Your Quest Journal is currently empty. Explore Aethelis and talk to inhabitants to record new quests."
                        : "No quests found in this filter tab."
                );
                const lines = this.wrapParagraphLines(text, template.width, template.fontSize);
                const lineH = template.height;
                this._layoutRows = lines.map((line, i) => Object.assign({}, template, {
                    text: line,
                    y: template.y + i * lineH
                }));
                this._totalContentHeight = template.y + lines.length * lineH + 8;
                return;
            }

            for (let i = 0; i < rows.length; i++) {
                const row = rows[i];
                if (!row || row.type !== "text" || typeof row.text !== "string") continue;
                if (row.text.indexOf("Categoria: ") === 0) {
                    const cat = orig.category || "Principal";
                    const st = orig.status || "active";
                    const catEn = t("ui.questLog.categories." + cat, cat);
                    const stEn = t("ui.questLog.status." + st, st);
                    row.text = t("ui.questLog.categoryLabel", "Category") + ": " + catEn + "   |   " + t("ui.questLog.statusLabel", "Status") + ": " + stEn;
                } else if (row.text.indexOf("Local: ") === 0) {
                    row.text = t("ui.questLog.locationLabel", "Location") + ": " + row.text.slice(7);
                } else if (row.text.indexOf("Solicitante: ") === 0) {
                    row.text = t("ui.questLog.requesterLabel", "Requester") + ": " + row.text.slice(13);
                } else if (row.text === "Sem descrição registrada.") {
                    row.text = t("ui.questLog.noDescription", row.text);
                } else if (row.text === "Objetivos:") {
                    row.text = t("ui.questLog.objectivesLabel", row.text);
                }
            }
        };
    }

    if (window.AethelisAffection && typeof window.AethelisAffection.tier === "function") {
        const _affTier = window.AethelisAffection.tier;
        window.AethelisAffection.tier = function(actorId) {
            const res = _affTier(actorId);
            if (!isEnglish() || !res) return res;
            return Object.assign({}, res, {
                name: t("ui.affection.tiers." + res.name, res.name)
            });
        };
    }

    const _Window_BattleLog_addText = Window_BattleLog.prototype.addText;
    Window_BattleLog.prototype.addText = function(text) {
        if (isEnglish() && typeof text === "string") {
            const reviveMatch = text.match(/^Vontade do Rei ativada! (.+) revive com 100% de PV!$/);
            if (reviveMatch) {
                const tpl = t("ui.sealSkills.autoReviveMessage", text);
                text = tpl.replace("%1", reviveMatch[1]);
            } else {
                const shieldMatch = text.match(/^(.+) resistiu ao golpe mortal com o Escudo!$/);
                if (shieldMatch) {
                    const tpl = t("ui.sealSkills.antiHitKillBlockMessage", text);
                    text = tpl.replace("%1", shieldMatch[1]);
                }
            }
        }
        _Window_BattleLog_addText.call(this, text);
    };

    window.AethelisLocale = {
        getLanguage,
        setLanguage: applyLocale,
        isEnglish,
        t,
        applyLocale,
        translateSpeaker,
        translateQuest
    };
})();
