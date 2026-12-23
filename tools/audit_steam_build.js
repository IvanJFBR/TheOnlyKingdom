#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

function parseArgs(argv) {
    const args = { buildDir: null, manifestPath: null, reportPath: null };
    for (let i = 2; i < argv.length; i++) {
        const a = argv[i];
        if (a === "--manifest" && argv[i + 1]) {
            args.manifestPath = argv[++i];
        } else if (a === "--report" && argv[i + 1]) {
            args.reportPath = argv[++i];
        } else if (!a.startsWith("-") && !args.buildDir) {
            args.buildDir = a;
        }
    }
    return args;
}

function walkFiles(dir, baseDir, out = []) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const ent of entries) {
        const full = path.join(dir, ent.name);
        const rel = path.relative(baseDir, full).replace(/\\/g, "/");
        if (ent.isDirectory()) {
            walkFiles(full, baseDir, out);
        } else {
            out.push({ full, rel });
        }
    }
    return out;
}

function lookupDotPath(obj, dotPath) {
    const parts = String(dotPath).split(".");
    let cur = obj;
    for (const p of parts) {
        if (cur == null || typeof cur !== "object" || !Object.prototype.hasOwnProperty.call(cur, p)) {
            return { exists: false, value: undefined };
        }
        cur = cur[p];
    }
    return { exists: true, value: cur };
}

function scanCommandList(cmds, forbiddenSwitchIds, contextLabel, relFile, violations) {
    if (!Array.isArray(cmds)) return;
    const swSet = new Set(forbiddenSwitchIds);
    for (let i = 0; i < cmds.length; i++) {
        const cmd = cmds[i];
        if (!cmd) continue;
        if (cmd.code === 111 && Array.isArray(cmd.parameters) && cmd.parameters[0] === 0 && swSet.has(cmd.parameters[1])) {
            violations.push({
                file: relFile,
                rule: "forbidden_switch_condition",
                detail: contextLabel + " cmd#" + i + " references forbidden Switch #" + cmd.parameters[1]
            });
        }
        if (cmd.code === 121 && Array.isArray(cmd.parameters)) {
            const [startId, endId] = cmd.parameters;
            for (const swId of swSet) {
                if (startId <= swId && endId >= swId) {
                    violations.push({
                        file: relFile,
                        rule: "forbidden_switch_control",
                        detail: contextLabel + " cmd#" + i + " modifies forbidden Switch #" + swId
                    });
                }
            }
        }
    }
}

function auditSteamBuild(buildDir, manifestPath) {
    const resolvedBuildDir = path.resolve(buildDir);
    if (!fs.existsSync(resolvedBuildDir) || !fs.statSync(resolvedBuildDir).isDirectory()) {
        throw new Error("Build directory not found: " + resolvedBuildDir);
    }

    const defaultManifestPath = path.resolve(__dirname, "..", "config", "editions.json");
    const mPath = manifestPath ? path.resolve(manifestPath) : defaultManifestPath;
    const manifest = JSON.parse(fs.readFileSync(mPath, "utf8"));
    const auditCfg = manifest.steamAudit || {};
    const inventory = manifest.inventory || {};

    const forbiddenSwitchIds = Array.isArray(auditCfg.forbiddenSwitchIds) ? auditCfg.forbiddenSwitchIds : [36];
    const forbiddenLocalePaths = Array.isArray(auditCfg.forbiddenLocalePaths) ? auditCfg.forbiddenLocalePaths : [];
    const forbiddenPluginParams = auditCfg.forbiddenPluginParams || {};
    const forbiddenTextRegexes = (auditCfg.forbiddenTextPatterns || []).map(p => new RegExp(p, "i"));
    const forbiddenFileRegexes = (auditCfg.forbiddenFilenamePatterns || []).map(p => new RegExp(p, "i"));
    const forbiddenAssets = new Set((inventory.assets || []).map(a => String(a).replace(/\\/g, "/").toLowerCase()));
    const forbiddenCEIds = new Set((inventory.commonEvents || []).map(ce => Number(typeof ce === "object" ? ce.id : ce)));

    const files = walkFiles(resolvedBuildDir, resolvedBuildDir);
    const violations = [];
    const textExtensions = new Set([".json", ".js", ".html", ".css", ".txt", ".md"]);

    let textFilesScanned = 0;

    for (const { full, rel } of files) {
        const lowerRel = rel.toLowerCase();

        if (forbiddenAssets.has(lowerRel)) {
            violations.push({
                file: rel,
                rule: "forbidden_asset",
                detail: "Asset listed in family-content inventory is present in Steam build"
            });
        }

        const encryptedBase = lowerRel.replace(/\.(rpgmvp|rpgmvo|rpgmvm|png_|ogg_|m4a_)$/i, "");
        for (const fa of forbiddenAssets) {
            const faBase = fa.replace(/\.[^.]+$/, "");
            if (encryptedBase === faBase) {
                violations.push({
                    file: rel,
                    rule: "forbidden_encrypted_asset",
                    detail: "Encrypted or renamed asset matches forbidden inventory entry: " + fa
                });
            }
        }

        for (const re of forbiddenFileRegexes) {
            if (re.test(rel)) {
                violations.push({
                    file: rel,
                    rule: "forbidden_filename",
                    detail: "Filename matches forbidden pattern /" + re.source + "/i"
                });
            }
        }

        const ext = path.extname(rel).toLowerCase();
        if (!textExtensions.has(ext)) continue;

        textFilesScanned++;
        const content = fs.readFileSync(full, "utf8");
        const lines = content.split(/\r?\n/);

        for (let lineIdx = 0; lineIdx < lines.length; lineIdx++) {
            const line = lines[lineIdx];
            for (const re of forbiddenTextRegexes) {
                const match = line.match(re);
                if (match) {
                    violations.push({
                        file: rel,
                        rule: "forbidden_text",
                        detail: "Line " + (lineIdx + 1) + " matches /" + re.source + "/i: " + line.trim().slice(0, 140)
                    });
                }
            }
        }
    }

    const editionPath = path.join(resolvedBuildDir, "data", "aethelis_edition.json");
    if (!fs.existsSync(editionPath)) {
        violations.push({
            file: "data/aethelis_edition.json",
            rule: "missing_edition_descriptor",
            detail: "data/aethelis_edition.json is missing in Steam build"
        });
    } else {
        const desc = JSON.parse(fs.readFileSync(editionPath, "utf8"));
        if (desc.edition !== "steam") {
            violations.push({
                file: "data/aethelis_edition.json",
                rule: "invalid_edition_flag",
                detail: 'Expected edition "steam", got "' + desc.edition + '"'
            });
        }
        if (desc.features && Object.prototype.hasOwnProperty.call(desc.features, "familyContent")) {
            violations.push({
                file: "data/aethelis_edition.json",
                rule: "forbidden_feature_key",
                detail: "features.familyContent key must not exist in Steam edition descriptor"
            });
        }
    }

    const systemPath = path.join(resolvedBuildDir, "data", "System.json");
    if (fs.existsSync(systemPath)) {
        const sys = JSON.parse(fs.readFileSync(systemPath, "utf8"));
        if (Array.isArray(sys.switches)) {
            for (const swId of forbiddenSwitchIds) {
                const swName = sys.switches[swId];
                if (swName && String(swName).trim().length > 0) {
                    violations.push({
                        file: "data/System.json",
                        rule: "forbidden_switch_name",
                        detail: "Switch #" + swId + ' still has non-empty name "' + swName + '"'
                    });
                }
            }
        }
    }

    const enLocalePath = path.join(resolvedBuildDir, "data", "aethelis_locale", "en.json");
    if (fs.existsSync(enLocalePath)) {
        const en = JSON.parse(fs.readFileSync(enLocalePath, "utf8"));
        for (const lp of forbiddenLocalePaths) {
            const res = lookupDotPath(en, lp);
            if (res.exists) {
                violations.push({
                    file: "data/aethelis_locale/en.json",
                    rule: "forbidden_locale_key",
                    detail: "Locale key " + lp + " still exists"
                });
            }
        }
    }

    const pluginsJsPath = path.join(resolvedBuildDir, "js", "plugins.js");
    if (fs.existsSync(pluginsJsPath)) {
        const pluginsTxt = fs.readFileSync(pluginsJsPath, "utf8");
        const arrMatch = pluginsTxt.match(/\[[\s\S]*\]/);
        if (arrMatch) {
            const pluginsArr = JSON.parse(arrMatch[0]);
            for (const p of pluginsArr) {
                const bannedParams = forbiddenPluginParams[p.name];
                if (Array.isArray(bannedParams) && p.parameters) {
                    for (const bp of bannedParams) {
                        if (Object.prototype.hasOwnProperty.call(p.parameters, bp)) {
                            violations.push({
                                file: "js/plugins.js",
                                rule: "forbidden_plugin_param",
                                detail: "Plugin " + p.name + " still defines parameter " + bp
                            });
                        }
                    }
                }
            }
        }
    }

    const cePath = path.join(resolvedBuildDir, "data", "CommonEvents.json");
    if (fs.existsSync(cePath)) {
        const ces = JSON.parse(fs.readFileSync(cePath, "utf8"));
        for (const ce of ces) {
            if (!ce) continue;
            if (forbiddenSwitchIds.includes(ce.switchId)) {
                violations.push({
                    file: "data/CommonEvents.json",
                    rule: "forbidden_ce_trigger_switch",
                    detail: "CE#" + ce.id + " (" + ce.name + ") triggers on forbidden Switch #" + ce.switchId
                });
            }
            if (forbiddenCEIds.has(ce.id)) {
                const nonEnd = (ce.list || []).filter(c => c && c.code !== 0);
                if (nonEnd.length > 0 || (ce.name && ce.name.trim().length > 0)) {
                    violations.push({
                        file: "data/CommonEvents.json",
                        rule: "forbidden_ce_not_stripped",
                        detail: "CE#" + ce.id + " still contains commands or name"
                    });
                }
            }
            scanCommandList(ce.list, forbiddenSwitchIds, "CE#" + ce.id + "(" + ce.name + ")", "data/CommonEvents.json", violations);
        }
    }

    const dataDir = path.join(resolvedBuildDir, "data");
    if (fs.existsSync(dataDir)) {
        const mapFiles = fs.readdirSync(dataDir).filter(f => /^Map\d+\.json$/.test(f));
        for (const mf of mapFiles) {
            const rel = "data/" + mf;
            const mapObj = JSON.parse(fs.readFileSync(path.join(dataDir, mf), "utf8"));
            for (const ev of mapObj.events || []) {
                if (!ev) continue;
                (ev.pages || []).forEach((pg, pi) => {
                    if (pg.conditions) {
                        if (pg.conditions.switch1Valid && forbiddenSwitchIds.includes(pg.conditions.switch1Id)) {
                            violations.push({
                                file: rel,
                                rule: "forbidden_page_switch1",
                                detail: "EV#" + ev.id + " P" + (pi + 1) + " switch1Id=" + pg.conditions.switch1Id
                            });
                        }
                        if (pg.conditions.switch2Valid && forbiddenSwitchIds.includes(pg.conditions.switch2Id)) {
                            violations.push({
                                file: rel,
                                rule: "forbidden_page_switch2",
                                detail: "EV#" + ev.id + " P" + (pi + 1) + " switch2Id=" + pg.conditions.switch2Id
                            });
                        }
                    }
                    scanCommandList(pg.list, forbiddenSwitchIds, "EV#" + ev.id + "(" + ev.name + ") P" + (pi + 1), rel, violations);
                });
            }
        }
    }

    return {
        auditedDir: resolvedBuildDir,
        manifestPath: mPath,
        timestamp: new Date().toISOString(),
        totalFilesScanned: files.length,
        textFilesScanned,
        violationCount: violations.length,
        passed: violations.length === 0,
        violations
    };
}

if (require.main === module) {
    const args = parseArgs(process.argv);
    if (!args.buildDir) {
        console.error("Usage: node tools/audit_steam_build.js <buildDir> [--manifest config/editions.json] [--report <path>]");
        process.exit(2);
    }

    try {
        const result = auditSteamBuild(args.buildDir, args.manifestPath);
        if (args.reportPath) {
            fs.mkdirSync(path.dirname(path.resolve(args.reportPath)), { recursive: true });
            fs.writeFileSync(path.resolve(args.reportPath), JSON.stringify(result, null, 2) + "\n", "utf8");
        }

        console.log("=== Aethelis Steam Build Audit ===");
        console.log("Target:       " + result.auditedDir);
        console.log("Files:        " + result.totalFilesScanned + " total (" + result.textFilesScanned + " text/data/code)");
        console.log("Violations:   " + result.violationCount);
        console.log("Status:       " + (result.passed ? "PASS (0 violations)" : "FAIL"));
        if (!result.passed) {
            for (const v of result.violations) {
                console.log("  [" + v.rule + "] " + v.file + " -> " + v.detail);
            }
        }
        process.exit(result.passed ? 0 : 1);
    } catch (err) {
        console.error("Audit error:", err.message);
        process.exit(2);
    }
}

module.exports = { auditSteamBuild };
