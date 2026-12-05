//=============================================================================
// Aethelis_SealSkills.js
//=============================================================================
// Copyright (c) 2026 Projeto Aethelis
// Released under the MIT License
// https://opensource.org/licenses/mit-license.php
//=============================================================================

/*:
 * @target MZ
 * @plugindesc Suporte de combate aos Selos de Aethelis: Vontade do Rei (Auto-Revive 1x/batalha) e Escudo Anti-Hit-Kill.
 * @author Projeto Aethelis
 * @url https://github.com/IvanJFBR/TheOnlyKingdom
 *
 * @help
 * ============================================================================
 * Aethelis_SealSkills.js — Habilidades Especiais dos Selos (MIT License)
 * ============================================================================
 * Implementa as mecânicas exclusivas dos Selos de Aethelis (docs/story/aethelis-base.md
 * §4.2 e docs/epics/01-fundacao.md):
 *
 * 1) Passiva "Vontade do Rei" (Auto-Revive 1x por batalha com 100% de PV):
 *    - Notetag: <VontadeDoRei> ou <AutoRevive> (case-insensitive).
 *    - Pode ser colocada no campo Notas de Habilidades (Skills), Estados (States),
 *      Armas (Weapons), Armaduras (Armors), Classes ou Atores (Actors).
 *    - Sincronizada com a Switch configurada (padrão: Switch #18 —
 *      VONTADE_REI_USADA_NA_BATALHA):
 *        * Resetada para OFF em BattleManager.startBattle e BattleManager.endBattle.
 *        * Ao morrer em batalha pela primeira vez (se Switch estiver OFF),
 *          ativa a Switch (#18 = ON), remove o estado de morte (#1), restaura
 *          o PV conforme autoReviveRestorePercent (padrão 100%), exibe mensagem
 *          no BattleLog e toca animação opcional.
 *        * Mortes subsequentes na mesma batalha seguem o fluxo normal de derrota.
 *
 * 2) Estado "Escudo Anti-Hit-Kill" (4 turnos no banco de dados):
 *    - Notetag de proteção: <AntiHitKill> (case-insensitive), verificado em
 *      traitObjects() (Estados, Armaduras, Armas, Classes, Atores) e skills().
 *    - IMPORTANTE para Issue #5 (States.json): NÃO adicione o traço nativo
 *      TRAIT_STATE_RESIST (Resistir Estado #1 Morto) no estado Escudo Anti-Hit-Kill,
 *      pois isso impede Game_Battler.prototype.refresh() de aplicar Morte quando
 *      PV chega a 0 por dano normal, tornando o ator imortal por 4 turnos.
 *      Use apenas <AntiHitKill> nas Notas do Estado (duração 4 turnos).
 *    - Bloqueia efeitos de aplicação do estado Morte (#1) via Add State ou
 *      Attack State — inclusive em habilidades Certain Hit (Acerto Certo).
 *    - Notetag ofensiva opcional para habilidades/itens de dano letal:
 *      <InstantKill> ou <HitKill> (case-insensitive) em Skills/Items.
 *      Quando usada contra alvo com <AntiHitKill>, impede o abate em 1 golpe
 *      (sobrevive com 1 PV em "surviveAt1Hp", ou anula em "nullify").
 *    - Dano normal de habilidades comuns continua funcionando normalmente.
 *
 * Licença MIT: uso livre (comercial, adulto +18, modificação e redistribuição).
 * ============================================================================
 *
 * @param autoReviveSwitchId
 * @text Switch de Uso (Vontade do Rei)
 * @desc Switch usada para garantir 1 ativação por batalha (padrão #18: VONTADE_REI_USADA_NA_BATALHA).
 * @type switch
 * @default 18
 *
 * @param autoReviveSkillId
 * @text ID da Skill Vontade do Rei (Opcional)
 * @desc ID opcional de fallback em Skills.json caso a skill não possua a notetag <VontadeDoRei>. 0 = apenas por notetag.
 * @type skill
 * @default 0
 *
 * @param autoReviveRestorePercent
 * @text Percentual de PV Restaurado (%)
 * @desc Percentual do PV máximo restaurado ao reviver pela Vontade do Rei.
 * @type number
 * @min 1
 * @max 100
 * @default 100
 *
 * @param autoReviveMessage
 * @text Mensagem de Auto-Revive
 * @desc Mensagem exibida no log de batalha ao ativar Vontade do Rei (%1 = nome do ator).
 * @type string
 * @default Vontade do Rei ativada! %1 revive com 100% de PV!
 *
 * @param autoReviveAnimationId
 * @text Animação de Auto-Revive
 * @desc ID da animação exibida no ator ao reviver (0 = sem animação).
 * @type animation
 * @default 0
 *
 * @param antiHitKillBehavior
 * @text Comportamento vs <InstantKill>
 * @desc Como tratar habilidades de dano marcadas com <InstantKill>/<HitKill> contra alvos com <AntiHitKill>.
 * @type select
 * @option Sobreviver com 1 PV (surviveAt1Hp)
 * @value surviveAt1Hp
 * @option Anular dano letal (nullify)
 * @value nullify
 * @default surviveAt1Hp
 *
 * @param antiHitKillBlockMessage
 * @text Mensagem de Bloqueio Anti-Hit-Kill
 * @desc Mensagem exibida no log quando o Escudo Anti-Hit-Kill bloqueia um golpe mortal (%1 = alvo).
 * @type string
 * @default %1 resistiu ao golpe mortal com o Escudo!
 */

(() => {
    "use strict";

    const pluginName = "Aethelis_SealSkills";
    const rawParams = PluginManager.parameters(pluginName);

    const paramAutoReviveSwitchId = Number(rawParams.autoReviveSwitchId || 18);
    const paramAutoReviveSkillId = Number(rawParams.autoReviveSkillId || 0);
    const paramAutoReviveRestorePercent = Math.max(
        1,
        Math.min(100, Number(rawParams.autoReviveRestorePercent || 100))
    );
    const paramAutoReviveMessage = String(
        rawParams.autoReviveMessage !== undefined && rawParams.autoReviveMessage !== ""
            ? rawParams.autoReviveMessage
            : "Vontade do Rei ativada! %1 revive com 100% de PV!"
    );
    const paramAutoReviveAnimationId = Number(rawParams.autoReviveAnimationId || 0);
    const paramAntiHitKillBehavior = String(
        rawParams.antiHitKillBehavior || "surviveAt1Hp"
    );
    const paramAntiHitKillBlockMessage = String(
        rawParams.antiHitKillBlockMessage !== undefined && rawParams.antiHitKillBlockMessage !== ""
            ? rawParams.antiHitKillBlockMessage
            : "%1 resistiu ao golpe mortal com o Escudo!"
    );

    const RE_AUTO_REVIVE = /<(?:VontadeDoRei|AutoRevive)>/i;
    const RE_ANTI_HIT_KILL = /<AntiHitKill>/i;
    const RE_INSTANT_KILL = /<(?:InstantKill|HitKill)>/i;

    function objHasNoteTag(obj, regex) {
        return !!(obj && typeof obj.note === "string" && regex.test(obj.note));
    }

    function resetAutoReviveSwitch() {
        if (paramAutoReviveSwitchId > 0 && $gameSwitches) {
            $gameSwitches.setValue(paramAutoReviveSwitchId, false);
        }
    }

    function clearAutoRevivePendingFlags() {
        if (!$gameParty) return;
        for (const actor of $gameParty.allMembers()) {
            if (actor) {
                actor._aethelisAutoRevivePending = false;
            }
        }
    }

    //=========================================================================
    // Game_BattlerBase — Detecção de <VontadeDoRei> e <AntiHitKill>
    //=========================================================================

    const _Game_BattlerBase_initMembers = Game_BattlerBase.prototype.initMembers;
    Game_BattlerBase.prototype.initMembers = function() {
        _Game_BattlerBase_initMembers.call(this);
        this._aethelisAutoRevivePending = false;
    };

    const _Game_BattlerBase_die = Game_BattlerBase.prototype.die;
    Game_BattlerBase.prototype.die = function() {
        if (
            $gameParty &&
            $gameParty.inBattle() &&
            typeof this.isActor === "function" &&
            this.isActor() &&
            this.hasAethelisAutoRevive()
        ) {
            this._aethelisAutoRevivePending = true;
        }
        _Game_BattlerBase_die.call(this);
    };

    const _Game_BattlerBase_revive = Game_BattlerBase.prototype.revive;
    Game_BattlerBase.prototype.revive = function() {
        this._aethelisAutoRevivePending = false;
        _Game_BattlerBase_revive.call(this);
    };

    Game_BattlerBase.prototype.hasAethelisAutoRevive = function() {
        if (this.traitObjects().some(obj => objHasNoteTag(obj, RE_AUTO_REVIVE))) {
            return true;
        }
        if (typeof this.skills === "function") {
            const skills = this.skills();
            for (const skill of skills) {
                if (!skill) continue;
                if (paramAutoReviveSkillId > 0 && skill.id === paramAutoReviveSkillId) {
                    return true;
                }
                if (objHasNoteTag(skill, RE_AUTO_REVIVE)) {
                    return true;
                }
            }
        }
        return false;
    };

    Game_BattlerBase.prototype.hasAethelisAntiHitKill = function() {
        if (this.traitObjects().some(obj => objHasNoteTag(obj, RE_ANTI_HIT_KILL))) {
            return true;
        }
        if (typeof this.skills === "function") {
            if (this.skills().some(skill => objHasNoteTag(skill, RE_ANTI_HIT_KILL))) {
                return true;
            }
        }
        return false;
    };

    //=========================================================================
    // Game_ActionResult & Game_Action — Bloqueio de Hit-Kill
    //=========================================================================

    const _Game_ActionResult_clear = Game_ActionResult.prototype.clear;
    Game_ActionResult.prototype.clear = function() {
        _Game_ActionResult_clear.call(this);
        this._aethelisAntiHitKillBlocked = false;
    };

    Game_Action.prototype.isAethelisInstantKill = function() {
        return objHasNoteTag(this.item(), RE_INSTANT_KILL);
    };

    const _Game_Action_itemEffectAddNormalState =
        Game_Action.prototype.itemEffectAddNormalState;
    Game_Action.prototype.itemEffectAddNormalState = function(target, effect) {
        if (
            target &&
            effect &&
            effect.dataId === target.deathStateId() &&
            target.hasAethelisAntiHitKill()
        ) {
            target.result()._aethelisAntiHitKillBlocked = true;
            return;
        }
        _Game_Action_itemEffectAddNormalState.call(this, target, effect);
    };

    const _Game_Action_itemEffectAddAttackState =
        Game_Action.prototype.itemEffectAddAttackState;
    Game_Action.prototype.itemEffectAddAttackState = function(target, effect) {
        if (target && target.hasAethelisAntiHitKill()) {
            const deathStateId = target.deathStateId();
            const attackStates = this.subject().attackStates();
            if (attackStates.includes(deathStateId)) {
                for (const stateId of attackStates) {
                    if (stateId === deathStateId) {
                        target.result()._aethelisAntiHitKillBlocked = true;
                        continue;
                    }
                    let chance = effect.value1;
                    chance *= target.stateRate(stateId);
                    chance *= this.subject().attackStatesRate(stateId);
                    chance *= this.lukEffectRate(target);
                    if (Math.random() < chance) {
                        target.addState(stateId);
                        this.makeSuccess(target);
                    }
                }
                return;
            }
        }
        _Game_Action_itemEffectAddAttackState.call(this, target, effect);
    };

    const _Game_Action_executeHpDamage = Game_Action.prototype.executeHpDamage;
    Game_Action.prototype.executeHpDamage = function(target, value) {
        if (
            target &&
            this.isAethelisInstantKill() &&
            target.hasAethelisAntiHitKill() &&
            value > 0 &&
            value >= target.hp
        ) {
            if (paramAntiHitKillBehavior === "nullify") {
                value = 0;
            } else {
                value = target.hp >= 1 ? Math.max(0, target.hp - 1) : 0;
            }
            target.result()._aethelisAntiHitKillBlocked = true;
        }
        _Game_Action_executeHpDamage.call(this, target, value);
    };

    //=========================================================================
    // Window_BattleLog — Feedback do Escudo Anti-Hit-Kill
    //=========================================================================

    const _Window_BattleLog_displayFailure = Window_BattleLog.prototype.displayFailure;
    Window_BattleLog.prototype.displayFailure = function(target) {
        const result = target ? target.result() : null;
        if (result && result._aethelisAntiHitKillBlocked) {
            result._aethelisAntiHitKillBlocked = false;
            if (paramAntiHitKillBlockMessage) {
                this.push("addText", paramAntiHitKillBlockMessage.format(target.name()));
            }
            return;
        }
        _Window_BattleLog_displayFailure.call(this, target);
    };

    //=========================================================================
    // BattleManager — Vontade do Rei (Auto-Revive 1x/batalha + Switch #18)
    //=========================================================================

    BattleManager.processAethelisAutoRevive = function() {
        if (!$gameParty || !$gameParty.inBattle()) {
            return false;
        }
        const switchAlreadyUsed =
            paramAutoReviveSwitchId > 0 &&
            $gameSwitches &&
            $gameSwitches.value(paramAutoReviveSwitchId);
        if (switchAlreadyUsed) {
            for (const actor of $gameParty.battleMembers()) {
                if (actor && (actor.isDead() || actor.hp <= 0)) {
                    actor._aethelisAutoRevivePending = false;
                }
            }
            return false;
        }
        for (const actor of $gameParty.battleMembers()) {
            if (!actor) continue;
            if (
                (actor.isDead() || actor.hp <= 0) &&
                (actor._aethelisAutoRevivePending || actor.hasAethelisAutoRevive())
            ) {
                actor._aethelisAutoRevivePending = false;
                if (paramAutoReviveSwitchId > 0 && $gameSwitches) {
                    $gameSwitches.setValue(paramAutoReviveSwitchId, true);
                }
                actor.removeState(actor.deathStateId());
                const restoredHp = Math.max(
                    1,
                    Math.min(
                        actor.mhp,
                        Math.round((actor.mhp * paramAutoReviveRestorePercent) / 100)
                    )
                );
                actor.setHp(restoredHp);
                actor.refresh();

                if (
                    paramAutoReviveAnimationId > 0 &&
                    $gameTemp &&
                    typeof $gameTemp.requestAnimation === "function"
                ) {
                    $gameTemp.requestAnimation([actor], paramAutoReviveAnimationId);
                }
                if (this._logWindow && paramAutoReviveMessage) {
                    this._logWindow.push(
                        "addText",
                        paramAutoReviveMessage.format(actor.name())
                    );
                    this._logWindow.push("wait");
                    this._logWindow.push("clear");
                }
                return true;
            }
        }
        return false;
    };

    const _BattleManager_startBattle = BattleManager.startBattle;
    BattleManager.startBattle = function() {
        resetAutoReviveSwitch();
        clearAutoRevivePendingFlags();
        _BattleManager_startBattle.call(this);
    };

    const _BattleManager_endBattle = BattleManager.endBattle;
    BattleManager.endBattle = function(result) {
        _BattleManager_endBattle.call(this, result);
        resetAutoReviveSwitch();
        clearAutoRevivePendingFlags();
    };

    const _BattleManager_endAction = BattleManager.endAction;
    BattleManager.endAction = function() {
        _BattleManager_endAction.call(this);
        this.processAethelisAutoRevive();
    };

    const _BattleManager_endAllBattlersTurn = BattleManager.endAllBattlersTurn;
    BattleManager.endAllBattlersTurn = function() {
        _BattleManager_endAllBattlersTurn.call(this);
        this.processAethelisAutoRevive();
    };

    if (typeof BattleManager.updateTpbBattler === "function") {
        const _BattleManager_updateTpbBattler = BattleManager.updateTpbBattler;
        BattleManager.updateTpbBattler = function(battler) {
            _BattleManager_updateTpbBattler.call(this, battler);
            this.processAethelisAutoRevive();
        };
    }

    const _BattleManager_checkBattleEnd = BattleManager.checkBattleEnd;
    BattleManager.checkBattleEnd = function() {
        this.processAethelisAutoRevive();
        return _BattleManager_checkBattleEnd.call(this);
    };
})();
