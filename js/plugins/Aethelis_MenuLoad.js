//=============================================================================
// Aethelis_MenuLoad.js
//=============================================================================
// Copyright (c) 2026 Projeto Aethelis
// Released under the MIT License
// https://opensource.org/licenses/mit-license.php
//=============================================================================

/*:
 * @target MZ
 * @plugindesc Adiciona o comando Carregar ao menu principal, junto de Salvar e Sair.
 * @author Projeto Aethelis
 * @url https://github.com/IvanJFBR/TheOnlyKingdom
 *
 * @param commandName
 * @text Nome do comando
 * @type string
 * @default Carregar
 *
 * @help
 * ============================================================================
 * Aethelis_MenuLoad.js
 * ============================================================================
 * Permite carregar um jogo salvo direto do menu, sem voltar à tela de título.
 * O comando fica desabilitado enquanto não houver nenhum arquivo salvo.
 *
 * O rótulo em inglês vem de ui.menu.load em data/aethelis_locale/en.json.
 * ============================================================================
 */

(() => {
    "use strict";

    const PLUGIN_NAME = "Aethelis_MenuLoad";
    const params = PluginManager.parameters(PLUGIN_NAME);
    const COMMAND_NAME = String(params.commandName || "Carregar");

    function commandLabel() {
        return window.AethelisLocale
            ? window.AethelisLocale.t("ui.menu.load", COMMAND_NAME)
            : COMMAND_NAME;
    }

    const _Window_MenuCommand_addSaveCommand = Window_MenuCommand.prototype.addSaveCommand;
    Window_MenuCommand.prototype.addSaveCommand = function() {
        _Window_MenuCommand_addSaveCommand.call(this);
        this.addCommand(commandLabel(), "aethelisLoad", DataManager.isAnySavefileExists());
    };

    const _Scene_Menu_createCommandWindow = Scene_Menu.prototype.createCommandWindow;
    Scene_Menu.prototype.createCommandWindow = function() {
        _Scene_Menu_createCommandWindow.call(this);
        this._commandWindow.setHandler("aethelisLoad", this.commandAethelisLoad.bind(this));
    };

    Scene_Menu.prototype.commandAethelisLoad = function() {
        SceneManager.push(Scene_Load);
    };

    const _Scene_Load_onLoadSuccess = Scene_Load.prototype.onLoadSuccess;
    Scene_Load.prototype.onLoadSuccess = function() {
        _Scene_Load_onLoadSuccess.call(this);
        SceneManager.clearStack();
    };
})();
