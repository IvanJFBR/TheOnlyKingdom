//=============================================================================
// Aethelis_TextLogCompat.js
//=============================================================================
// Copyright (c) 2026 Projeto Aethelis
// Released under the MIT License
// https://opensource.org/licenses/mit-license.php
//=============================================================================

/*:
 * @target MZ
 * @plugindesc Compatibilidade entre McKathlin_MessageControl (<br> e word-wrap) e DarkPlasma_TextLog.
 * @author Projeto Aethelis
 * @url https://github.com/IvanJFBR/TheOnlyKingdom
 * @orderAfter DarkPlasma_TextLog
 *
 * @help
 * ============================================================================
 * Aethelis_TextLogCompat.js — Compatibilidade TextLog + MessageControl (MIT)
 * ============================================================================
 * Deve ser carregado imediatamente após DarkPlasma_TextLog.js em js/plugins.js.
 * Mantém DarkPlasma_TextLog.js 100% intacto (upstream) e corrige dois pontos
 * de interoperabilidade com McKathlin_MessageControl.js:
 *
 * 1) Normalização de tags <br> / <br/> / <br /> (case-insensitive):
 *    Converte <br> em quebra de linha real ("\n") ao registrar mensagens no
 *    Game_EventTextLog e ao exibir/medir textos em Window_TextLog, evitando
 *    a exibição literal de "<br>" no histórico (Tab).
 *
 * 2) Word-wrap automático em Window_TextLog:
 *    Quebra linhas longas (geradas pelo startSameLineText de
 *    McKathlin_MessageControl) dentro de innerWidth usando measureTextWidth,
 *    preservando códigos de escape \x1b (\C[n], \I[n], \FS[n], \{, \}, etc.)
 *    e garantindo que calcMessageHeight(), overallHeight() e drawTextLog()
 *    utilizem exatamente o texto quebrado (sem overflow horizontal nem
 *    sobreposição vertical entre mensagens).
 *
 * Licença MIT: uso livre (comercial, adulto +18, modificação e redistribuição).
 * ============================================================================
 */

(() => {
    "use strict";

    if (
        typeof Game_EventTextLog === "undefined" ||
        typeof Game_LogMessage === "undefined" ||
        typeof Scene_TextLog === "undefined"
    ) {
        return;
    }

    const RE_BR_TAG = /<br\s*\/?> ?/gi;
    const RE_ESCAPE_SEQ = /\x1b(?:[$.|^!><{}\\]|[A-Z]+(?:\[[^\]]*\])?)/gi;
    const RE_ICON_SEQ = /^\x1bI\[\d+\]$/i;
    const RE_FS_SEQ = /^\x1bFS\[(\d+)\]$/i;

    function normalizeLineBreakTags(text) {
        if (typeof text !== "string") {
            return text;
        }
        return text.replace(RE_BR_TAG, "\n");
    }

    function splitSubTokens(str) {
        const subTokens = [];
        RE_ESCAPE_SEQ.lastIndex = 0;
        let lastIndex = 0;
        let match;
        while ((match = RE_ESCAPE_SEQ.exec(str)) !== null) {
            if (match.index > lastIndex) {
                for (const ch of str.slice(lastIndex, match.index)) {
                    subTokens.push({ type: "char", value: ch });
                }
            }
            subTokens.push({ type: "esc", value: match[0] });
            lastIndex = RE_ESCAPE_SEQ.lastIndex;
        }
        if (lastIndex < str.length) {
            for (const ch of str.slice(lastIndex)) {
                subTokens.push({ type: "char", value: ch });
            }
        }
        return subTokens;
    }

    function measureLineWithEscapes(windowObj, text, startFontSize) {
        let fontSize = startFontSize;
        let width = 0;
        RE_ESCAPE_SEQ.lastIndex = 0;
        let lastIndex = 0;
        let match;

        const measurePlain = plain => {
            if (!plain) return 0;
            windowObj.contents.fontSize = fontSize;
            return windowObj.textWidth(plain);
        };

        while ((match = RE_ESCAPE_SEQ.exec(text)) !== null) {
            if (match.index > lastIndex) {
                width += measurePlain(text.slice(lastIndex, match.index));
            }
            const seq = match[0];
            if (RE_ICON_SEQ.test(seq)) {
                width += ImageManager.standardIconWidth + 4;
            } else {
                const fsMatch = RE_FS_SEQ.exec(seq);
                if (fsMatch) {
                    const nextSize = parseInt(fsMatch[1], 10);
                    if (nextSize > 0) {
                        fontSize = nextSize;
                    }
                } else if (seq === "\x1b{") {
                    if (fontSize <= 96) {
                        fontSize += 12;
                    }
                } else if (seq === "\x1b}") {
                    if (fontSize >= 24) {
                        fontSize -= 12;
                    }
                }
            }
            lastIndex = RE_ESCAPE_SEQ.lastIndex;
        }

        if (lastIndex < text.length) {
            width += measurePlain(text.slice(lastIndex));
        }

        return { width, endFontSize: fontSize };
    }

    //=========================================================================
    // Normalização de <br> ao registrar e formatar logs
    //=========================================================================

    const _Game_EventTextLog_pushLog = Game_EventTextLog.prototype.pushLog;
    Game_EventTextLog.prototype.pushLog = function(speakerName, text) {
        return _Game_EventTextLog_pushLog.call(
            this,
            normalizeLineBreakTags(speakerName),
            normalizeLineBreakTags(text)
        );
    };

    const _Game_LogMessage_text = Game_LogMessage.prototype.text;
    Game_LogMessage.prototype.text = function() {
        return normalizeLineBreakTags(_Game_LogMessage_text.call(this));
    };

    //=========================================================================
    // Patch em Window_TextLog via Scene_TextLog (sem alterar DarkPlasma_TextLog)
    //=========================================================================

    function patchWindowTextLogPrototype(proto) {
        if (!proto || proto._aethelisTextLogCompatPatched) {
            return;
        }
        proto._aethelisTextLogCompatPatched = true;

        proto.wrapAethelisLogText = function(text, maxWidth) {
            if (
                typeof text !== "string" ||
                !text ||
                !this.contents ||
                !Number.isFinite(maxWidth) ||
                maxWidth <= 0
            ) {
                return text;
            }

            const savedFontSize = this.contents.fontSize;
            let activeFontSize = savedFontSize;
            const paragraphs = text.replace(/\r\n/g, "\n").split("\n");
            const outputLines = [];

            for (const para of paragraphs) {
                if (para === "") {
                    outputLines.push("");
                    continue;
                }

                const tokens = para.split(/(\s+)/).filter(t => t.length > 0);
                let currentLine = "";
                let lineStartFontSize = activeFontSize;
                let pendingSpace = "";

                const flushCurrentLine = () => {
                    const measured = measureLineWithEscapes(
                        this,
                        currentLine,
                        lineStartFontSize
                    );
                    outputLines.push(currentLine);
                    activeFontSize = measured.endFontSize;
                    lineStartFontSize = activeFontSize;
                    currentLine = "";
                    pendingSpace = "";
                };

                const appendOversizedWord = word => {
                    const subTokens = splitSubTokens(word);
                    for (const sub of subTokens) {
                        const candidate = currentLine + sub.value;
                        if (sub.type === "esc") {
                            currentLine = candidate;
                            continue;
                        }
                        const measured = measureLineWithEscapes(
                            this,
                            candidate,
                            lineStartFontSize
                        );
                        if (
                            measured.width <= maxWidth ||
                            measureLineWithEscapes(this, currentLine, lineStartFontSize).width === 0
                        ) {
                            currentLine = candidate;
                        } else {
                            flushCurrentLine();
                            currentLine = sub.value;
                        }
                    }
                };

                for (let i = 0; i < tokens.length; i++) {
                    const token = tokens[i];
                    if (/^\s+$/.test(token)) {
                        if (currentLine.length === 0) {
                            if (i === 0) {
                                currentLine = token;
                            }
                        } else {
                            pendingSpace += token;
                        }
                        continue;
                    }

                    if (currentLine.length === 0) {
                        const wordMeasure = measureLineWithEscapes(
                            this,
                            token,
                            lineStartFontSize
                        );
                        if (wordMeasure.width <= maxWidth) {
                            currentLine = token;
                        } else {
                            appendOversizedWord(token);
                        }
                    } else {
                        const candidate = currentLine + pendingSpace + token;
                        const candidateMeasure = measureLineWithEscapes(
                            this,
                            candidate,
                            lineStartFontSize
                        );
                        if (candidateMeasure.width <= maxWidth) {
                            currentLine = candidate;
                            pendingSpace = "";
                        } else {
                            flushCurrentLine();
                            const wordMeasure = measureLineWithEscapes(
                                this,
                                token,
                                lineStartFontSize
                            );
                            if (wordMeasure.width <= maxWidth) {
                                currentLine = token;
                            } else {
                                appendOversizedWord(token);
                            }
                        }
                    }
                }

                if (currentLine.length > 0 || outputLines.length === 0) {
                    const finalMeasure = measureLineWithEscapes(
                        this,
                        currentLine,
                        lineStartFontSize
                    );
                    outputLines.push(currentLine);
                    activeFontSize = finalMeasure.endFontSize;
                }
            }

            this.contents.fontSize = savedFontSize;
            return outputLines.join("\n");
        };

        const _createTextState = proto.createTextState;
        proto.createTextState = function(text, x, y, width) {
            const textState = _createTextState.call(this, text, x, y, width);
            if (textState && typeof textState.text === "string" && this.contents) {
                const normalized = normalizeLineBreakTags(textState.text);
                const leftOffset = Number.isFinite(x) ? x : 4;
                const maxWrapWidth = Math.max(40, this.innerWidth - leftOffset - 4);
                textState.text = this.wrapAethelisLogText(normalized, maxWrapWidth);
                textState.height = this.calcTextHeight(textState);
            }
            return textState;
        };
    }

    const _Scene_TextLog_createTextLogWindow =
        Scene_TextLog.prototype.createTextLogWindow;
    Scene_TextLog.prototype.createTextLogWindow = function() {
        const hadGlobalWindowTextLog = typeof globalThis.Window_TextLog !== "undefined";
        _Scene_TextLog_createTextLogWindow.call(this);
        if (this._textLogWindow) {
            const proto = Object.getPrototypeOf(this._textLogWindow);
            const firstPatch = !proto._aethelisTextLogCompatPatched;
            patchWindowTextLogPrototype(proto);
            if (!hadGlobalWindowTextLog && !globalThis.Window_TextLog) {
                globalThis.Window_TextLog = this._textLogWindow.constructor;
            }
            if (firstPatch) {
                this._textLogWindow.setupLogMessages();
                this._textLogWindow._scrollY = this._textLogWindow.maxScrollY();
                this._textLogWindow.refresh();
            }
        }
    };
})();
