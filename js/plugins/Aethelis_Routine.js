//=============================================================================
// Aethelis_Routine.js
//=============================================================================
// Copyright (c) 2026 Projeto Aethelis
// Released under the MIT License
// https://opensource.org/licenses/mit-license.php
//=============================================================================

/*:
 * @target MZ
 * @plugindesc Rotina diária (Manhã / Tarde / Noite) dos moradores e encadeamento das missões da vila.
 * @author Projeto Aethelis
 * @url https://github.com/IvanJFBR/TheOnlyKingdom
 *
 * @param outdoorMapIds
 * @text Mapas externos
 * @desc Mapas que recebem o tom de tela do horário atual.
 * @type number[]
 * @default ["1","4","5"]
 *
 * @help
 * ============================================================================
 * Aethelis_Routine.js
 * ============================================================================
 * Calcula, a partir do progresso da história e do horário, onde cada morador
 * está. Os eventos dos mapas usam essas variáveis como condição de página, de
 * modo que cada NPC existe em um único lugar por vez.
 *
 * Entrada:
 *   Variável #24 HORARIO_DO_DIA   0 Manhã | 1 Tarde | 2 Noite
 *
 * Saída (somente leitura nos eventos):
 *   Variável #31 LOCAL_MAE        1 cozinha | 2 praça | 3 quarto
 *   Variável #32 LOCAL_IRMA       1 sala | 2 lenheiro | 3 quarto | 4 floresta
 *   Variável #33 LOCAL_PADRE      1 igreja | 2 cemitério | 3 casa da família
 *   Variável #34 MISSAO_VILA      0 casa | 1 Mãe | 2 Irmã | 3 Ravena |
 *                                 4 Padre | 5 todas concluídas
 *   Variável #35 LOCAL_MARIDO     0 ausente | 1 quintal
 *
 * O tom de tela do horário é aplicado nos mapas externos e removido nos
 * internos depois do funeral.
 * ============================================================================
 */

(() => {
    "use strict";

    const PLUGIN_NAME = "Aethelis_Routine";
    const params = PluginManager.parameters(PLUGIN_NAME);
    const OUTDOOR_MAPS = JSON.parse(params.outdoorMapIds || '["1","4","5"]').map(Number);

    const SW = {
        funeral: 24,
        homeDone: 28,
        sisterDefended: 29,
        lioraMissing: 30,
        templeOpen: 33,
        dinner: 72,
        priestCalled: 73,
        altarSeen: 75
    };
    const VAR = {
        clarice: 18,
        ravena: 20,
        mother: 21,
        sister: 22,
        priest: 23,
        period: 24,
        motherPlace: 31,
        sisterPlace: 32,
        priestPlace: 33,
        mission: 34,
        husbandPlace: 35
    };

    const TONES = [
        [0, 0, 0, 0],
        [34, -8, -34, 0],
        [-68, -68, 0, 68]
    ];

    const sw = id => $gameSwitches.value(id);
    const val = id => $gameVariables.value(id);

    function missionTurn() {
        if (!sw(SW.homeDone)) return 0;
        if (val(VAR.mother) < 3) return 1;
        if (val(VAR.sister) < 3) return 2;
        if (val(VAR.ravena) < 4) return 3;
        if (val(VAR.priest) < 3) return 4;
        return 5;
    }

    function currentPeriod() {
        return sw(SW.homeDone) ? val(VAR.period).clamp(0, 2) : 0;
    }

    function motherPlace(period) {
        return sw(SW.dinner) ? 1 : period + 1;
    }

    function sisterPlace(period) {
        if (sw(SW.dinner)) return 1;
        if (val(VAR.sister) === 2) return 4;
        return period + 1;
    }

    function priestPlace(period, turn) {
        if (sw(SW.priestCalled) && !sw(SW.lioraMissing)) return 3;
        if (period === 1 && turn < 4 && !sw(SW.lioraMissing)) return 2;
        return 1;
    }

    function husbandPlace(period) {
        return period === 2 || val(VAR.clarice) === 5 ? 0 : 1;
    }

    function store(id, value) {
        if ($gameVariables._data[id] !== value) {
            $gameVariables._data[id] = value;
        }
    }

    function updateRoutine() {
        if (!$gameSwitches || !$gameVariables) return;
        const active = sw(SW.funeral);
        const period = currentPeriod();
        const turn = missionTurn();
        store(VAR.mission, turn);
        store(VAR.motherPlace, active ? motherPlace(period) : 0);
        store(VAR.sisterPlace, active ? sisterPlace(period) : 0);
        store(VAR.priestPlace, active ? priestPlace(period, turn) : 0);
        store(VAR.husbandPlace, husbandPlace(period));
        if (sw(SW.templeOpen) && $gameSelfSwitches && $gameSelfSwitches.value([13, 4, "A"])) {
            $gameSwitches._data[SW.altarSeen] = true;
        }
    }

    function applyPeriodTone(mapId) {
        if (!$gameScreen || !sw(SW.funeral)) return;
        const tone = OUTDOOR_MAPS.includes(mapId) ? TONES[currentPeriod()] : TONES[0];
        $gameScreen.startTint(tone.slice(), 0);
    }

    const _Game_Map_setup = Game_Map.prototype.setup;
    Game_Map.prototype.setup = function(mapId) {
        updateRoutine();
        _Game_Map_setup.call(this, mapId);
        applyPeriodTone(mapId);
    };

    const _Game_Map_refresh = Game_Map.prototype.refresh;
    Game_Map.prototype.refresh = function() {
        updateRoutine();
        _Game_Map_refresh.call(this);
    };

    const _Game_Variables_setValue = Game_Variables.prototype.setValue;
    Game_Variables.prototype.setValue = function(variableId, value) {
        const previous = this.value(variableId);
        _Game_Variables_setValue.call(this, variableId, value);
        if (variableId === VAR.period && previous !== this.value(variableId) && $gameMap) {
            applyPeriodTone($gameMap.mapId());
        }
    };

    const _DataManager_extractSaveContents = DataManager.extractSaveContents;
    DataManager.extractSaveContents = function(contents) {
        _DataManager_extractSaveContents.call(this, contents);
        updateRoutine();
        applyPeriodTone($gameMap.mapId());
        $gameMap.requestRefresh();
    };

    window.AethelisRoutine = {
        update: updateRoutine,
        missionTurn,
        period: currentPeriod
    };
})();
