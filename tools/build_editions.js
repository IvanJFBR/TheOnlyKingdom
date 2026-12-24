#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const { auditSteamBuild } = require("./audit_steam_build");

const STEAM_AETHELIS_OPTIONS_JS = `//=============================================================================
// Aethelis_Options.js
//=============================================================================
// Copyright (c) 2026 Projeto Aethelis
// Released under the MIT License
// https://opensource.org/licenses/mit-license.php
//=============================================================================

/*:
 * @target MZ
 * @plugindesc Adiciona toggle de Cenas +18 ao menu de Opções.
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
 * @help
 * ============================================================================
 * Aethelis_Options.js
 * ============================================================================
 * Adiciona o toggle de Cenas +18 ao menu de Opções do RPG Maker MZ,
 * sincronizado com a Switch #35 (OPT_CENAS_ADULTAS).
 *
 * Começa desativado (OFF) por padrão, é salvo no ConfigManager e sincronizado
 * com $gameSwitches ao iniciar novo jogo, carregar save ou alterar o valor no
 * menu de Opções.
 *
 * Ao escolher Novo Jogo, a preferência é perguntada antes do início da
 * história.
 * ============================================================================
 */

(() => {
    "use strict";

    const PLUGIN_NAME = "Aethelis_Options";
    const params = PluginManager.parameters(PLUGIN_NAME);

    const ADULT_LABEL = String(params.adultScenesLabel || "Cenas +18");
    const ADULT_SWITCH_ID = Number(params.adultScenesSwitchId || 35);

    window.$dataAethelisEdition = null;

    function getEdition() {
        const desc = window.$dataAethelisEdition;
        if (desc && typeof desc.edition === "string" && desc.edition.length > 0) {
            return desc.edition;
        }
        return "steam";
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

    function syncSwitchesFromConfig() {
        if (!$gameSwitches) {
            return;
        }
        if (ADULT_SWITCH_ID > 0) {
            $gameSwitches.setValue(ADULT_SWITCH_ID, Boolean(ConfigManager.aethelisAdultScenes));
        }
    }

    const _ConfigManager_makeData = ConfigManager.makeData;
    ConfigManager.makeData = function() {
        const config = _ConfigManager_makeData.call(this);
        config.aethelisAdultScenes = Boolean(this.aethelisAdultScenes);
        return config;
    };

    const _ConfigManager_applyData = ConfigManager.applyData;
    ConfigManager.applyData = function(config) {
        _ConfigManager_applyData.call(this, config);
        this.aethelisAdultScenes = this.readFlag(config, "aethelisAdultScenes", false);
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
    };

    const _Window_Options_changeValue = Window_Options.prototype.changeValue;
    Window_Options.prototype.changeValue = function(symbol, value) {
        _Window_Options_changeValue.call(this, symbol, value);
        if (symbol === "aethelisAdultScenes") {
            syncSwitchesFromConfig();
        }
    };

    const _Scene_Options_maxCommands = Scene_Options.prototype.maxCommands;
    Scene_Options.prototype.maxCommands = function() {
        return _Scene_Options_maxCommands.call(this) + 1;
    };

    const NEW_GAME_STEPS = [
        {
            symbol: "aethelisAdultScenes",
            textKey: "ui.newGame.adultQuestion",
            text: "Deseja ativar as Cenas +18?",
            enabled: () => true
        }
    ];

    function localized(key, fallback) {
        return window.AethelisLocale ? window.AethelisLocale.t(key, fallback) : fallback;
    }

    function Window_AethelisYesNo() {
        this.initialize(...arguments);
    }

    Window_AethelisYesNo.prototype = Object.create(Window_Command.prototype);
    Window_AethelisYesNo.prototype.constructor = Window_AethelisYesNo;

    Window_AethelisYesNo.prototype.makeCommandList = function() {
        this.addCommand(localized("ui.newGame.yes", "Sim"), "yes");
        this.addCommand(localized("ui.newGame.no", "Não"), "no");
    };

    function Scene_AethelisNewGame() {
        this.initialize(...arguments);
    }

    Scene_AethelisNewGame.prototype = Object.create(Scene_MenuBase.prototype);
    Scene_AethelisNewGame.prototype.constructor = Scene_AethelisNewGame;

    Scene_AethelisNewGame.prototype.initialize = function() {
        Scene_MenuBase.prototype.initialize.call(this);
        this._steps = NEW_GAME_STEPS.filter(step => step.enabled());
        this._stepIndex = 0;
    };

    Scene_AethelisNewGame.prototype.create = function() {
        Scene_MenuBase.prototype.create.call(this);
        this._questionWindow = new Window_Help(this.questionWindowRect());
        this.addWindow(this._questionWindow);
        this._answerWindow = new Window_AethelisYesNo(this.answerWindowRect());
        this._answerWindow.setHandler("yes", this.onAnswer.bind(this, true));
        this._answerWindow.setHandler("no", this.onAnswer.bind(this, false));
        this._answerWindow.setHandler("cancel", this.onCancel.bind(this));
        this.addWindow(this._answerWindow);
        this.showStep();
    };

    Scene_AethelisNewGame.prototype.questionWindowRect = function() {
        const ww = Math.min(Graphics.boxWidth, 720);
        const wh = this.calcWindowHeight(3, false);
        const wx = (Graphics.boxWidth - ww) / 2;
        const wy = Math.floor((Graphics.boxHeight - wh) / 2) - 72;
        return new Rectangle(wx, wy, ww, wh);
    };

    Scene_AethelisNewGame.prototype.answerWindowRect = function() {
        const above = this.questionWindowRect();
        const ww = 240;
        const wh = this.calcWindowHeight(2, true);
        const wx = (Graphics.boxWidth - ww) / 2;
        return new Rectangle(wx, above.y + above.height, ww, wh);
    };

    Scene_AethelisNewGame.prototype.showStep = function() {
        const step = this._steps[this._stepIndex];
        const question = localized(step.textKey, step.text);
        const note = localized("ui.newGame.note", "Você pode mudar esta escolha depois, no menu Opções.");
        this._questionWindow.setText(question + "\\n" + note);
        this._answerWindow.selectSymbol(ConfigManager[step.symbol] ? "yes" : "no");
        this._answerWindow.activate();
    };

    Scene_AethelisNewGame.prototype.onAnswer = function(value) {
        ConfigManager[this._steps[this._stepIndex].symbol] = value;
        this._stepIndex++;
        if (this._stepIndex < this._steps.length) {
            this.showStep();
        } else {
            this.startNewGame();
        }
    };

    Scene_AethelisNewGame.prototype.onCancel = function() {
        if (this._stepIndex > 0) {
            this._stepIndex--;
            this.showStep();
        } else {
            this.popScene();
        }
    };

    Scene_AethelisNewGame.prototype.startNewGame = function() {
        ConfigManager.save();
        DataManager.setupNewGame();
        this._answerWindow.close();
        this._questionWindow.close();
        this.fadeOutAll();
        SceneManager.clearStack();
        SceneManager.goto(Scene_Map);
    };

    Scene_Title.prototype.commandNewGame = function() {
        this._commandWindow.close();
        SceneManager.push(Scene_AethelisNewGame);
    };

    window.Scene_AethelisNewGame = Scene_AethelisNewGame;

    window.AethelisOptions = {
        getEdition,
        sync: syncSwitchesFromConfig,
        isAdultEnabled: () => Boolean(ConfigManager.aethelisAdultScenes)
    };
})();
`;

function parseArgs(argv) {
    const args = {
        edition: "all",
        nwjsDir: null,
        outDir: null,
        noZip: false,
        skipAudit: false
    };
    for (let i = 2; i < argv.length; i++) {
        const a = argv[i];
        if (a === "--edition" && argv[i + 1]) {
            args.edition = argv[++i].toLowerCase();
        } else if (a === "--nwjs" && argv[i + 1]) {
            args.nwjsDir = argv[++i];
        } else if (a === "--out" && argv[i + 1]) {
            args.outDir = argv[++i];
        } else if (a === "--no-zip") {
            args.noZip = true;
        } else if (a === "--skip-audit") {
            args.skipAudit = true;
        }
    }
    return args;
}

function copyRecursive(src, dest) {
    const stat = fs.statSync(src);
    if (stat.isDirectory()) {
        fs.mkdirSync(dest, { recursive: true });
        for (const ent of fs.readdirSync(src, { withFileTypes: true })) {
            copyRecursive(path.join(src, ent.name), path.join(dest, ent.name));
        }
    } else {
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.copyFileSync(src, dest);
    }
}

function deleteDotPath(obj, dotPath) {
    const parts = String(dotPath).split(".");
    let cur = obj;
    for (let i = 0; i < parts.length - 1; i++) {
        if (cur == null || typeof cur !== "object") return false;
        cur = cur[parts[i]];
    }
    const leaf = parts[parts.length - 1];
    if (cur && typeof cur === "object" && Object.prototype.hasOwnProperty.call(cur, leaf)) {
        delete cur[leaf];
        return true;
    }
    return false;
}

function stripForbiddenSwitchBranches(list, forbiddenSwitchIds) {
    if (!Array.isArray(list)) return { list, strippedCount: 0 };
    const swSet = new Set(forbiddenSwitchIds);
    const out = [];
    let strippedCount = 0;
    let i = 0;

    while (i < list.length) {
        const cmd = list[i];
        if (cmd && cmd.code === 111 && Array.isArray(cmd.parameters) && cmd.parameters[0] === 0 && swSet.has(cmd.parameters[1])) {
            const baseIndent = cmd.indent;
            const checkOn = cmd.parameters[2] === 0;
            let elseIdx = -1;
            let endIdx = -1;

            for (let j = i + 1; j < list.length; j++) {
                if (list[j].indent === baseIndent && list[j].code === 411 && elseIdx === -1) {
                    elseIdx = j;
                } else if (list[j].indent === baseIndent && list[j].code === 412) {
                    endIdx = j;
                    break;
                }
            }

            if (endIdx !== -1) {
                strippedCount++;
                const keepStart = checkOn ? (elseIdx !== -1 ? elseIdx + 1 : endIdx) : i + 1;
                const keepEnd = checkOn ? endIdx : (elseIdx !== -1 ? elseIdx : endIdx);

                for (let k = keepStart; k < keepEnd; k++) {
                    const c = list[k];
                    if (c && c.code === 0 && c.indent === baseIndent + 1) continue;
                    out.push(Object.assign({}, c, { indent: Math.max(0, c.indent - 1) }));
                }
                i = endIdx + 1;
                continue;
            }
        }
        out.push(cmd);
        i++;
    }

    return { list: out, strippedCount };
}

function applySteamStripping(buildDir, manifest) {
    const log = [];
    const inventory = manifest.inventory || {};
    const forbiddenSwitchIds = (inventory.switches || []).map(s => s.id);

    const editionPath = path.join(buildDir, "data", "aethelis_edition.json");
    fs.writeFileSync(
        editionPath,
        JSON.stringify(manifest.editions.steam.runtimeDescriptor, null, 2) + "\n",
        "utf8"
    );
    log.push("Wrote Steam edition descriptor: data/aethelis_edition.json");

    const sysPath = path.join(buildDir, "data", "System.json");
    const sys = JSON.parse(fs.readFileSync(sysPath, "utf8"));
    for (const sw of inventory.switches || []) {
        if (Array.isArray(sys.switches) && sw.id < sys.switches.length) {
            const oldName = sys.switches[sw.id];
            sys.switches[sw.id] = "";
            log.push("Cleared System.json Switch #" + sw.id + ' (was "' + oldName + '")');
        }
    }
    fs.writeFileSync(sysPath, JSON.stringify(sys), "utf8");

    for (const lk of inventory.localeKeys || []) {
        const lPath = path.join(buildDir, lk.file);
        if (fs.existsSync(lPath)) {
            const obj = JSON.parse(fs.readFileSync(lPath, "utf8"));
            if (deleteDotPath(obj, lk.path)) {
                fs.writeFileSync(lPath, JSON.stringify(obj, null, 2) + "\n", "utf8");
                log.push("Removed locale key " + lk.path + " from " + lk.file);
            }
        }
    }

    const pluginsJsPath = path.join(buildDir, "js", "plugins.js");
    const pluginsTxt = fs.readFileSync(pluginsJsPath, "utf8");
    const arrMatch = pluginsTxt.match(/\[[\s\S]*\]/);
    if (arrMatch) {
        const pluginsArr = JSON.parse(arrMatch[0]);
        for (const pSpec of inventory.plugins || []) {
            const entry = pluginsArr.find(p => p.name === pSpec.name);
            if (entry) {
                if (pSpec.steamDescription) {
                    entry.description = pSpec.steamDescription;
                }
                if (entry.parameters && Array.isArray(pSpec.removeParams)) {
                    for (const rp of pSpec.removeParams) {
                        delete entry.parameters[rp];
                    }
                }
                log.push("Cleaned plugin config in js/plugins.js for " + pSpec.name);
            }
        }
        const header = "// Generated by RPG Maker.\n// Do not edit this file directly.\nvar $plugins =\n";
        const body = "[\n" + pluginsArr.map(p => JSON.stringify(p)).join(",\n") + "\n];\n";
        fs.writeFileSync(pluginsJsPath, header + body, "utf8");
    }

    const optionsPluginPath = path.join(buildDir, "js", "plugins", "Aethelis_Options.js");
    fs.writeFileSync(optionsPluginPath, STEAM_AETHELIS_OPTIONS_JS, "utf8");
    log.push("Rewrote js/plugins/Aethelis_Options.js with Steam-only implementation");

    const cePath = path.join(buildDir, "data", "CommonEvents.json");
    if (fs.existsSync(cePath)) {
        const ces = JSON.parse(fs.readFileSync(cePath, "utf8"));
        const stripCEIds = new Set((inventory.commonEvents || []).map(ce => Number(typeof ce === "object" ? ce.id : ce)));
        let ceModified = false;
        for (const ce of ces) {
            if (!ce) continue;
            if (stripCEIds.has(ce.id)) {
                ce.name = "";
                ce.trigger = 0;
                ce.switchId = 1;
                ce.list = [{ code: 0, indent: 0, parameters: [] }];
                ceModified = true;
                log.push("Stripped Common Event #" + ce.id);
            } else {
                const res = stripForbiddenSwitchBranches(ce.list, forbiddenSwitchIds);
                if (res.strippedCount > 0) {
                    ce.list = res.list;
                    ceModified = true;
                    log.push("Stripped " + res.strippedCount + " forbidden branch(es) from CE#" + ce.id);
                }
            }
        }
        if (ceModified) {
            fs.writeFileSync(cePath, JSON.stringify(ces), "utf8");
        }
    }

    const dataDir = path.join(buildDir, "data");
    const stripMapEvents = new Map();
    for (const me of inventory.mapEvents || []) {
        const list = stripMapEvents.get(me.map) || new Set();
        list.add(me.eventId);
        stripMapEvents.set(me.map, list);
    }
    const mapFiles = fs.readdirSync(dataDir).filter(f => /^Map\d+\.json$/.test(f));
    for (const mf of mapFiles) {
        const mPath = path.join(dataDir, mf);
        const mapObj = JSON.parse(fs.readFileSync(mPath, "utf8"));
        let mapModified = false;
        const bannedEvIds = stripMapEvents.get(mf);

        for (let idx = 0; idx < (mapObj.events || []).length; idx++) {
            const ev = mapObj.events[idx];
            if (!ev) continue;
            if (bannedEvIds && bannedEvIds.has(ev.id)) {
                mapObj.events[idx] = null;
                mapModified = true;
                log.push("Removed event EV#" + ev.id + " from " + mf);
                continue;
            }
            for (const pg of ev.pages || []) {
                const res = stripForbiddenSwitchBranches(pg.list, forbiddenSwitchIds);
                if (res.strippedCount > 0) {
                    pg.list = res.list;
                    mapModified = true;
                    log.push("Stripped " + res.strippedCount + " forbidden branch(es) from " + mf + " EV#" + ev.id);
                }
            }
        }
        if (mapModified) {
            fs.writeFileSync(mPath, JSON.stringify(mapObj), "utf8");
        }
    }

    for (const assetRel of inventory.assets || []) {
        const aPath = path.join(buildDir, assetRel);
        if (fs.existsSync(aPath)) {
            fs.rmSync(aPath, { force: true });
            log.push("Deleted asset: " + assetRel);
        }
    }

    return log;
}

function getDirStats(dir) {
    let files = 0;
    let bytes = 0;
    const walk = (d) => {
        for (const ent of fs.readdirSync(d, { withFileTypes: true })) {
            const full = path.join(d, ent.name);
            if (ent.isDirectory()) walk(full);
            else {
                files++;
                bytes += fs.statSync(full).size;
            }
        }
    };
    walk(dir);
    return { files, bytes };
}

function createZip(sourceDir, zipPath) {
    if (fs.existsSync(zipPath)) {
        fs.rmSync(zipPath, { force: true });
    }
    if (process.platform === "win32") {
        const psCmd =
            "$ErrorActionPreference = 'Stop'; " +
            "Add-Type -AssemblyName System.IO.Compression.FileSystem; " +
            "[System.IO.Compression.ZipFile]::CreateFromDirectory(" +
            JSON.stringify(sourceDir) + ", " + JSON.stringify(zipPath) +
            ", [System.IO.Compression.CompressionLevel]::Optimal, $false)";
        execFileSync("powershell.exe", ["-NoProfile", "-Command", psCmd], { stdio: "inherit" });
    } else {
        execFileSync("zip", ["-rq", zipPath, "."], { cwd: sourceDir, stdio: "inherit" });
    }
    return fs.statSync(zipPath).size;
}

function buildEdition(editionId, repoRoot, manifest, nwjsDir, outDir, options) {
    const ed = manifest.editions[editionId];
    if (!ed) {
        throw new Error("Unknown edition: " + editionId);
    }

    const editionRoot = path.join(outDir, ed.outputSubdir);
    const targetDir = path.join(editionRoot, ed.packageName);
    const zipPath = path.join(editionRoot, ed.packageName + ".zip");

    console.log("\n========================================");
    console.log("Building edition: " + ed.id + " (" + ed.label + ")");
    console.log("Output directory: " + targetDir);
    console.log("========================================");

    if (fs.existsSync(targetDir)) {
        fs.rmSync(targetDir, { recursive: true, force: true });
    }
    fs.mkdirSync(targetDir, { recursive: true });

    for (const item of manifest.packaging.nwjsInclude) {
        const src = path.join(nwjsDir, item);
        if (!fs.existsSync(src)) {
            throw new Error("Missing NW.js runtime item: " + src);
        }
        copyRecursive(src, path.join(targetDir, item));
    }

    const nwExe = path.join(nwjsDir, "nw.exe");
    if (!fs.existsSync(nwExe)) {
        throw new Error("Missing nw.exe in: " + nwjsDir);
    }
    fs.copyFileSync(nwExe, path.join(targetDir, "Game.exe"));

    for (const item of manifest.packaging.gameInclude) {
        const src = path.join(repoRoot, item);
        if (!fs.existsSync(src)) {
            throw new Error("Missing game asset/folder: " + src);
        }
        copyRecursive(src, path.join(targetDir, item));
    }

    let stripLog = [];
    let auditResult = null;

    if (ed.stripFamilyContent) {
        stripLog = applySteamStripping(targetDir, manifest);
        console.log("Steam strip actions (" + stripLog.length + "):");
        for (const line of stripLog) {
            console.log("  - " + line);
        }
        if (!options.skipAudit) {
            const manifestPath = path.join(repoRoot, "config", "editions.json");
            auditResult = auditSteamBuild(targetDir, manifestPath);
            console.log(
                "Steam audit: " +
                (auditResult.passed ? "PASS (0 violations)" : "FAIL (" + auditResult.violationCount + " violations)")
            );
            if (!auditResult.passed) {
                for (const v of auditResult.violations) {
                    console.error("  [" + v.rule + "] " + v.file + " -> " + v.detail);
                }
                throw new Error("Steam build audit failed with " + auditResult.violationCount + " violation(s).");
            }
        }
    } else {
        const editionPath = path.join(targetDir, "data", "aethelis_edition.json");
        fs.writeFileSync(
            editionPath,
            JSON.stringify(ed.runtimeDescriptor, null, 2) + "\n",
            "utf8"
        );
    }

    const dirStats = getDirStats(targetDir);
    let zipBytes = null;
    if (!options.noZip) {
        console.log("Creating ZIP archive: " + zipPath);
        zipBytes = createZip(targetDir, zipPath);
    }

    const report = {
        edition: ed.id,
        label: ed.label,
        timestamp: new Date().toISOString(),
        targetDir,
        zipPath: options.noZip ? null : zipPath,
        fileCount: dirStats.files,
        uncompressedBytes: dirStats.bytes,
        zipBytes,
        stripActions: stripLog,
        steamAudit: auditResult
            ? {
                  passed: auditResult.passed,
                  totalFilesScanned: auditResult.totalFilesScanned,
                  textFilesScanned: auditResult.textFilesScanned,
                  violationCount: auditResult.violationCount
              }
            : null
    };

    const reportPath = path.join(editionRoot, ed.id + "-build-report.json");
    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2) + "\n", "utf8");
    console.log(
        "Done (" + ed.id + "): " +
        dirStats.files + " files, " +
        (dirStats.bytes / (1024 * 1024)).toFixed(2) + " MiB" +
        (zipBytes != null ? ", ZIP " + (zipBytes / (1024 * 1024)).toFixed(2) + " MiB" : "")
    );
    return report;
}

function main() {
    const args = parseArgs(process.argv);
    const repoRoot = path.resolve(__dirname, "..");
    const manifestPath = path.join(repoRoot, "config", "editions.json");
    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));

    const nwjsDir = path.resolve(args.nwjsDir || manifest.packaging.defaultNwjsDir);
    const outDir = path.resolve(args.outDir || manifest.packaging.defaultOutputDir);

    if (!fs.existsSync(nwjsDir)) {
        console.error("NW.js runtime directory not found: " + nwjsDir);
        process.exit(1);
    }

    const targets = args.edition === "all" ? ["full", "steam"] : [args.edition];
    const results = [];
    for (const edId of targets) {
        results.push(buildEdition(edId, repoRoot, manifest, nwjsDir, outDir, args));
    }

    console.log("\n=== Build Summary ===");
    for (const r of results) {
        console.log(
            "- " + r.edition + ": " + r.targetDir +
            " (" + r.fileCount + " files, " + (r.uncompressedBytes / (1024 * 1024)).toFixed(2) + " MiB" +
            (r.zipBytes != null ? ", ZIP " + (r.zipBytes / (1024 * 1024)).toFixed(2) + " MiB" : "") + ")"
        );
    }
}

main();
