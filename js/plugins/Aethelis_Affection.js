//=============================================================================
// Aethelis_Affection.js
//=============================================================================
// Copyright (c) 2026 Projeto Aethelis
// Released under the MIT License
// https://opensource.org/licenses/mit-license.php
//=============================================================================

/*:
 * @target MZ
 * @plugindesc Sistema de Afeição da party (-100 a +100) com bônus de combate.
 * @author Projeto Aethelis
 * @url https://github.com/IvanJFBR/TheOnlyKingdom
 *
 * @param minValue
 * @text Valor Mínimo
 * @type number
 * @min -999
 * @max 0
 * @default -100
 *
 * @param maxValue
 * @text Valor Máximo
 * @type number
 * @min 0
 * @max 999
 * @default 100
 *
 * @param actorVariables
 * @text Mapa Ator -> Variável
 * @type struct<ActorAffectionEntry>[]
 * @default ["{\"actorId\":\"2\",\"variableId\":\"13\",\"name\":\"Liora\"}"]
 *
 * @command AddAffection
 * @text Alterar Afeição
 * @desc Soma ou subtrai pontos de afeição de um ator da party (aceita negativos).
 *
 * @arg actorId
 * @text Ator
 * @type actor
 * @default 2
 *
 * @arg delta
 * @text Variação
 * @type number
 * @min -100
 * @max 100
 * @default 5
 *
 * @command SetAffection
 * @text Definir Afeição
 * @desc Define um valor exato de afeição para um ator da party (-100 a +100).
 *
 * @arg actorId
 * @text Ator
 * @type actor
 * @default 2
 *
 * @arg value
 * @text Valor
 * @type number
 * @min -100
 * @max 100
 * @default 0
 *
 * @help
 * ============================================================================
 * Aethelis_Affection.js
 * ============================================================================
 * Gerencia a Afeição dos membros da party (suportando valores negativos de
 * -100 até +100), vinculada às variáveis do banco de dados (ex.: Ator #2
 * Liora -> Variável #13 AFEICAO_LIORA).
 *
 * Faixas de Afeição e Bônus em Combate (ataques, curas e buffs):
 *   -100 .. -50 : Hostil       (0.90x em ataques/curas, +0 turnos de buff)
 *    -49 .. -15 : Desconfiada  (0.95x em ataques/curas, +0 turnos de buff)
 *    -14 .. +14 : Neutra       (1.00x em ataques/curas, +0 turnos de buff)
 *    +15 .. +39 : Amigável     (1.05x em ataques/curas, +0 turnos de buff)
 *    +40 .. +69 : Próxima      (1.12x em ataques/curas, +1 turno de buff)
 *    +70 ..+100 : Devota       (1.20x em ataques/curas, +2 turnos de buff)
 *
 * API JavaScript:
 *   AethelisAffection.get(actorId)
 *   AethelisAffection.set(actorId, value)
 *   AethelisAffection.add(actorId, delta)
 *   AethelisAffection.tier(actorId)
 *   AethelisAffection.meets(actorId, minValue)
 * ============================================================================
 */

/*~struct~ActorAffectionEntry:
 * @param actorId
 * @text ID do Ator
 * @type actor
 * @default 2
 *
 * @param variableId
 * @text Variável de Afeição
 * @type variable
 * @default 13
 *
 * @param name
 * @text Rótulo
 * @type string
 * @default Liora
 */

(() => {
    "use strict";

    const PLUGIN_NAME = "Aethelis_Affection";
    const params = PluginManager.parameters(PLUGIN_NAME);

    const MIN_VALUE = Number(params.minValue !== undefined ? params.minValue : -100);
    const MAX_VALUE = Number(params.maxValue !== undefined ? params.maxValue : 100);

    const actorVarMap = new Map();
    try {
        const rawList = JSON.parse(params.actorVariables || "[]");
        for (const item of rawList) {
            const parsed = typeof item === "string" ? JSON.parse(item) : item;
            const actorId = Number(parsed.actorId || 0);
            const variableId = Number(parsed.variableId || 0);
            if (actorId > 0 && variableId > 0) {
                actorVarMap.set(actorId, variableId);
            }
        }
    } catch (_e) {
        actorVarMap.set(2, 13);
    }

    if (actorVarMap.size === 0) {
        actorVarMap.set(2, 13);
    }

    function clamp(value) {
        const n = Math.trunc(Number(value) || 0);
        return Math.max(MIN_VALUE, Math.min(MAX_VALUE, n));
    }

    function variableIdFor(actorId) {
        return actorVarMap.get(Number(actorId)) || 0;
    }

    function getAffection(actorId) {
        const varId = variableIdFor(actorId);
        if (!varId || !$gameVariables) {
            return 0;
        }
        return clamp($gameVariables.value(varId));
    }

    function setAffection(actorId, value) {
        const varId = variableIdFor(actorId);
        if (!varId || !$gameVariables) {
            return 0;
        }
        const next = clamp(value);
        $gameVariables.setValue(varId, next);
        return next;
    }

    function addAffection(actorId, delta) {
        return setAffection(actorId, getAffection(actorId) + (Number(delta) || 0));
    }

    function getTier(actorId) {
        const value = getAffection(actorId);
        if (value <= -50) {
            return { name: "Hostil", multiplier: 0.90, bonusBuffTurns: 0 };
        }
        if (value <= -15) {
            return { name: "Desconfiada", multiplier: 0.95, bonusBuffTurns: 0 };
        }
        if (value < 15) {
            return { name: "Neutra", multiplier: 1.00, bonusBuffTurns: 0 };
        }
        if (value < 40) {
            return { name: "Amigável", multiplier: 1.05, bonusBuffTurns: 0 };
        }
        if (value < 70) {
            return { name: "Próxima", multiplier: 1.12, bonusBuffTurns: 1 };
        }
        return { name: "Devota", multiplier: 1.20, bonusBuffTurns: 2 };
    }

    function meetsAffection(actorId, minRequired) {
        return getAffection(actorId) >= Number(minRequired || 0);
    }

    PluginManager.registerCommand(PLUGIN_NAME, "AddAffection", args => {
        addAffection(Number(args.actorId || 0), Number(args.delta || 0));
    });

    PluginManager.registerCommand(PLUGIN_NAME, "SetAffection", args => {
        setAffection(Number(args.actorId || 0), Number(args.value || 0));
    });

    const _Game_Action_evalDamageFormula = Game_Action.prototype.evalDamageFormula;
    Game_Action.prototype.evalDamageFormula = function(target) {
        const base = _Game_Action_evalDamageFormula.call(this, target);
        const subject = this.subject();
        if (subject && subject.isActor && subject.isActor()) {
            const actorId = subject.actorId();
            if (variableIdFor(actorId) > 0 && base !== 0) {
                const tier = getTier(actorId);
                return base * tier.multiplier;
            }
        }
        return base;
    };

    const _Game_Action_itemEffectAddBuff = Game_Action.prototype.itemEffectAddBuff;
    Game_Action.prototype.itemEffectAddBuff = function(target, effect) {
        const subject = this.subject();
        if (subject && subject.isActor && subject.isActor()) {
            const actorId = subject.actorId();
            if (variableIdFor(actorId) > 0) {
                const tier = getTier(actorId);
                if (tier.bonusBuffTurns > 0) {
                    target.addBuff(effect.dataId, effect.value1 + tier.bonusBuffTurns);
                    this.makeSuccess(target);
                    return;
                }
            }
        }
        _Game_Action_itemEffectAddBuff.call(this, target, effect);
    };

    const _Game_Action_itemEffectRecoverHp = Game_Action.prototype.itemEffectRecoverHp;
    Game_Action.prototype.itemEffectRecoverHp = function(target, effect) {
        const subject = this.subject();
        if (subject && subject.isActor && subject.isActor()) {
            const actorId = subject.actorId();
            if (variableIdFor(actorId) > 0) {
                const tier = getTier(actorId);
                const scaledEffect = {
                    code: effect.code,
                    dataId: effect.dataId,
                    value1: effect.value1 * tier.multiplier,
                    value2: Math.round(effect.value2 * tier.multiplier)
                };
                _Game_Action_itemEffectRecoverHp.call(this, target, scaledEffect);
                return;
            }
        }
        _Game_Action_itemEffectRecoverHp.call(this, target, effect);
    };

    window.AethelisAffection = {
        get: getAffection,
        set: setAffection,
        add: addAffection,
        tier: getTier,
        meets: meetsAffection,
        hasActor: actorId => variableIdFor(actorId) > 0
    };
})();
