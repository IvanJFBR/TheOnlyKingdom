//=============================================================================
// Aethelis_Options.js
//=============================================================================
// Copyright (c) 2026 Projeto Aethelis
// Released under the MIT License
// https://opensource.org/licenses/mit-license.php
//=============================================================================

/*:
 * @target MZ
 * @plugindesc Adiciona toggles de Cenas +18 e Conteúdo familiar ao menu de Opções.
 * @author Projeto Aethelis
 * @url https://github.com/IvanJFBR/TheOnlyKingdom
 *
 * @param adultScenesLabel
 * @text Rótulo — Cenas +18
 * @type string
 * @default Cenas +18
 *
 * @param adultScenesSwitchId
 * @text Switch — Cenas +18
 * @type switch
 * @default 35
 *
 * @param familyContentLabel
 * @text Rótulo — Conteúdo familiar
 * @type string
 * @default Conteúdo familiar
 *
 * @param familyContentSwitchId
 * @text Switch — Conteúdo familiar
 * @type switch
 * @default 36
 *
 * @help
 * ============================================================================
 * Aethelis_Options.js
 * ============================================================================
 * Adiciona os toggles de conteúdo ao menu de Opções do RPG Maker MZ:
 *   1. Cenas +18          -> sincronizado com a Switch #35 (OPT_CENAS_ADULTAS)
 *   2. Conteúdo familiar  -> sincronizado com a Switch #36 (OPT_CONTEUDO_FAMILIAR)
 *
 * Ambos começam desativados (OFF) por padrão, são salvos no ConfigManager
 * e sincronizados com $gameSwitches ao iniciar novo jogo, carregar save ou
 * alterar o valor no menu de Opções.
 *
 * Lê data/aethelis_edition.json para identificar a edição ativa ("full" ou
 * "steam"). Quando a edição não habilita Conteúdo familiar, apenas Cenas +18
 * é exibido e sincronizado.
 * ============================================================================
 */

(() => {
    "use strict";

    const PLUGIN_NAME = "Aethelis_Options";
    const params = PluginManager.parameters(PLUGIN_NAME);

    const ADULT_LABEL = String(params.adultScenesLabel || "Cenas +18");
    const ADULT_SWITCH_ID = Number(params.adultScenesSwitchId || 35);
    const FAMILY_LABEL = String(params.familyContentLabel || "Conteúdo familiar");
    const FAMILY_SWITCH_ID = Number(params.familyContentSwitchId || 36);

    window.$dataAethelisEdition = null;

    function getEdition() {
        const desc = window.$dataAethelisEdition;
        if (desc && typeof desc.edition === "string" && desc.edition.length > 0) {
            return desc.edition;
        }
        return "full";
    }

    function hasFamilyContent() {
        const desc = window.$dataAethelisEdition;
        if (desc && desc.edition === "steam") {
            return false;
        }
        if (desc && desc.features && desc.features.familyContent === false) {
            return false;
        }
        return true;
    }

    const _DataManager_loadDatabase = DataManager.loadDatabase;
    DataManager.loadDatabase = function() {
        _DataManager_loadDatabase.call(this);
        this.loadDataFile("$dataAethelisEdition", "aethelis_edition.json");
    };

    const _DataManager_isDatabaseLoaded = DataManager.isDatabaseLoaded;
    DataManager.isDatabaseLoaded = function() {
        if (!_DataManager_isDatabaseLoaded.call(this)) {
            return false;
        }
        return window.$dataAethelisEdition !== null;
    };

    ConfigManager.aethelisAdultScenes = false;
    ConfigManager.aethelisFamilyContent = false;

    function syncSwitchesFromConfig() {
        if (!$gameSwitches) {
            return;
        }
        if (ADULT_SWITCH_ID > 0) {
            $gameSwitches.setValue(ADULT_SWITCH_ID, Boolean(ConfigManager.aethelisAdultScenes));
        }
        if (hasFamilyContent() && FAMILY_SWITCH_ID > 0) {
            $gameSwitches.setValue(FAMILY_SWITCH_ID, Boolean(ConfigManager.aethelisFamilyContent));
        }
    }

    const _ConfigManager_makeData = ConfigManager.makeData;
    ConfigManager.makeData = function() {
        const config = _ConfigManager_makeData.call(this);
        config.aethelisAdultScenes = Boolean(this.aethelisAdultScenes);
        if (hasFamilyContent()) {
            config.aethelisFamilyContent = Boolean(this.aethelisFamilyContent);
        }
        return config;
    };

    const _ConfigManager_applyData = ConfigManager.applyData;
    ConfigManager.applyData = function(config) {
        _ConfigManager_applyData.call(this, config);
        this.aethelisAdultScenes = this.readFlag(config, "aethelisAdultScenes", false);
        if (hasFamilyContent()) {
            this.aethelisFamilyContent = this.readFlag(config, "aethelisFamilyContent", false);
        } else {
            this.aethelisFamilyContent = false;
        }
    };

    const _DataManager_setupNewGame = DataManager.setupNewGame;
    DataManager.setupNewGame = function() {
        _DataManager_setupNewGame.call(this);
        syncSwitchesFromConfig();
    };

    const _DataManager_extractSaveContents = DataManager.extractSaveContents;
    DataManager.extractSaveContents = function(contents) {
        _DataManager_extractSaveContents.call(this, contents);
        syncSwitchesFromConfig();
    };

    const _Window_Options_addGeneralOptions = Window_Options.prototype.addGeneralOptions;
    Window_Options.prototype.addGeneralOptions = function() {
        _Window_Options_addGeneralOptions.call(this);
        const adultLabel = window.AethelisLocale
            ? window.AethelisLocale.t("ui.options.adultScenes", ADULT_LABEL)
            : ADULT_LABEL;
        this.addCommand(adultLabel, "aethelisAdultScenes");
        if (hasFamilyContent()) {
            const familyLabel = window.AethelisLocale
                ? window.AethelisLocale.t("ui.options.familyContent", FAMILY_LABEL)
                : FAMILY_LABEL;
            this.addCommand(familyLabel, "aethelisFamilyContent");
        }
    };

    const _Window_Options_changeValue = Window_Options.prototype.changeValue;
    Window_Options.prototype.changeValue = function(symbol, value) {
        _Window_Options_changeValue.call(this, symbol, value);
        if (symbol === "aethelisAdultScenes" || symbol === "aethelisFamilyContent") {
            syncSwitchesFromConfig();
        }
    };

    const _Scene_Options_maxCommands = Scene_Options.prototype.maxCommands;
    Scene_Options.prototype.maxCommands = function() {
        return _Scene_Options_maxCommands.call(this) + (hasFamilyContent() ? 2 : 1);
    };

    window.AethelisOptions = {
        getEdition,
        sync: syncSwitchesFromConfig,
        isAdultEnabled: () => Boolean(ConfigManager.aethelisAdultScenes),
        isFamilyEnabled: () => hasFamilyContent() && Boolean(ConfigManager.aethelisFamilyContent)
    };
})();
