#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const rootDir = process.cwd();
const dataDir = path.join(rootDir, "data");
const enPath = path.join(dataDir, "aethelis_locale", "en.json");

const errors = [];
const warnings = [];
const stats = {
    ui: 0,
    system: 0,
    database: 0,
    speakers: 0,
    quests: 0,
    mapDisplayNames: 0,
    mapTextBlocks: 0,
    mapChoices: 0,
    commonEventBlocks: 0
};

function err(msg) {
    errors.push(msg);
}

function warn(msg) {
    warnings.push(msg);
}

function loadJson(filePath) {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function extractCodes(text) {
    if (typeof text !== "string") return [];
    const normalized = text.replace(/(^|[^\\])N\[(\d+)\]/g, "$1\\N[$2]");
    const matches = normalized.match(/\\(?:[NVCIPG]\[\d+\]|G)|%\d+/g);
    return matches ? matches.sort() : [];
}

function checkCodes(ctx, ptText, enText) {
    const ptCodes = extractCodes(ptText);
    const enCodes = extractCodes(enText);
    if (ptCodes.join("|") !== enCodes.join("|")) {
        err(ctx + ": control/placeholder codes mismatch (PT=" + JSON.stringify(ptCodes) + ", EN=" + JSON.stringify(enCodes) + ")");
    }
}

const ALLOWED_IDENTICAL = new Set([
    "The Only Kingdom: Aethelis",
    "G",
    "EXP",
    "Item",
    "Status",
    "Aethelis",
    "Klegor",
    "Liora",
    "Elaria",
    "Ravena",
    "Clarice",
    "Goblin",
    "Treant",
    "Falchion",
    "Bardiche",
    "Bagh Naka",
    "Elixir",
    "Bandana",
    "Flash",
    "Tsunami",
    "Tornado I",
    "Tornado II",
    "Qigong",
    "\N[1]",
    "\N[9]",
    "\N[10]",
    "N[1]",
    "N[9]",
    "N[10]",
    "\\N[1]."
]);

function isReservedPlaceholder(text) {
    return typeof text === "string" && text.indexOf("[ESPAÇO RESERVADO") !== -1;
}

if (!fs.existsSync(enPath)) {
    console.error("ERROR: Missing locale file:", enPath);
    process.exit(1);
}

let en;
try {
    en = loadJson(enPath);
} catch (e) {
    console.error("ERROR: Invalid JSON in", enPath, e.message);
    process.exit(1);
}

function countStrings(obj, prefix) {
    for (const [k, v] of Object.entries(obj || {})) {
        const keyPath = prefix ? prefix + "." + k : k;
        if (typeof v === "string") {
            if (!v.trim()) err("ui." + keyPath + ": empty string");
            else stats.ui++;
        } else if (v && typeof v === "object") {
            countStrings(v, keyPath);
        }
    }
}

if (!en.ui || typeof en.ui !== "object") {
    err("Missing en.ui section");
} else {
    const requiredUi = [
        "options.language",
        "options.languagePt",
        "options.languageEn",
        "options.adultScenes",
        "options.familyContent",
        "questLog.menuCommand",
        "affection.label",
        "sealSkills.autoReviveMessage",
        "sealSkills.antiHitKillBlockMessage"
    ];
    for (const req of requiredUi) {
        const parts = req.split(".");
        let cur = en.ui;
        for (const p of parts) cur = cur && cur[p];
        if (typeof cur !== "string" || !cur.trim()) {
            err("Missing required ui key: ui." + req);
        }
    }
    countStrings(en.ui, "");
}

const ptSystem = loadJson(path.join(dataDir, "System.json"));
if (!en.system) {
    err("Missing en.system section");
} else {
    for (const arrField of ["armorTypes", "elements", "equipTypes", "skillTypes", "weaponTypes"]) {
        const ptArr = ptSystem[arrField] || [];
        const enArr = en.system[arrField];
        if (!Array.isArray(enArr) || enArr.length !== ptArr.length) {
            err("system." + arrField + ": length mismatch");
        } else {
            for (let i = 0; i < ptArr.length; i++) {
                if (ptArr[i] && (!enArr[i] || !enArr[i].trim())) {
                    err("system." + arrField + "[" + i + "]: empty translation");
                } else if (ptArr[i]) {
                    stats.system++;
                }
            }
        }
    }
    for (const termArr of ["basic", "commands", "params"]) {
        const ptArr = (ptSystem.terms && ptSystem.terms[termArr]) || [];
        const enArr = en.system.terms && en.system.terms[termArr];
        if (!Array.isArray(enArr) || enArr.length !== ptArr.length) {
            err("system.terms." + termArr + ": length mismatch");
        } else {
            for (let i = 0; i < ptArr.length; i++) {
                if (ptArr[i] !== null && ptArr[i] !== "" && (!enArr[i] || !enArr[i].trim())) {
                    err("system.terms." + termArr + "[" + i + "]: empty translation");
                } else if (ptArr[i]) {
                    stats.system++;
                }
            }
        }
    }
    const ptMsgs = (ptSystem.terms && ptSystem.terms.messages) || {};
    const enMsgs = (en.system.terms && en.system.terms.messages) || {};
    for (const [k, ptVal] of Object.entries(ptMsgs)) {
        if (!Object.prototype.hasOwnProperty.call(enMsgs, k)) {
            err("system.terms.messages." + k + ": missing");
        } else if (ptVal && !String(enMsgs[k] || "").trim()) {
            err("system.terms.messages." + k + ": empty");
        } else {
            checkCodes("system.terms.messages." + k, ptVal, enMsgs[k]);
            if (ptVal && enMsgs[k] === ptVal && !ALLOWED_IDENTICAL.has(ptVal)) {
                err("system.terms.messages." + k + ": untranslated (" + ptVal + ")");
            }
            stats.system++;
        }
    }
}

const dbSpecs = [
    { key: "actors", file: "Actors.json", fields: ["name", "nickname", "profile"] },
    { key: "classes", file: "Classes.json", fields: ["name"] },
    { key: "skills", file: "Skills.json", fields: ["name", "description", "message1", "message2"] },
    { key: "items", file: "Items.json", fields: ["name", "description"] },
    { key: "weapons", file: "Weapons.json", fields: ["name", "description"] },
    { key: "armors", file: "Armors.json", fields: ["name", "description"] },
    { key: "enemies", file: "Enemies.json", fields: ["name"] },
    { key: "states", file: "States.json", fields: ["name", "message1", "message2", "message3", "message4"] }
];

for (const spec of dbSpecs) {
    const ptArr = loadJson(path.join(dataDir, spec.file));
    const enMap = (en.database && en.database[spec.key]) || {};
    const activeIds = new Set();

    for (const item of ptArr) {
        if (!item) continue;
        const hasContent = spec.fields.some(f => typeof item[f] === "string" && item[f].length > 0);
        if (!hasContent) continue;
        const idStr = String(item.id);
        activeIds.add(idStr);
        const tr = enMap[idStr];
        if (!tr) {
            err("database." + spec.key + "." + idStr + ": missing translation");
            continue;
        }
        stats.database++;
        for (const f of spec.fields) {
            const ptVal = item[f] || "";
            const enVal = tr[f] || "";
            if (ptVal && !enVal.trim()) {
                err("database." + spec.key + "." + idStr + "." + f + ": empty translation");
            } else if (ptVal) {
                checkCodes("database." + spec.key + "." + idStr + "." + f, ptVal, enVal);
            }
        }
    }
    for (const idStr of Object.keys(enMap)) {
        if (!activeIds.has(idStr)) {
            err("database." + spec.key + "." + idStr + ": orphaned key not present in " + spec.file);
        }
    }
}

const ptMapInfos = loadJson(path.join(dataDir, "MapInfos.json"));
const enMapInfos = (en.database && en.database.mapInfos) || {};
for (const mi of ptMapInfos) {
    if (!mi) continue;
    const idStr = String(mi.id);
    if (!enMapInfos[idStr] || !String(enMapInfos[idStr]).trim()) {
        err("database.mapInfos." + idStr + ": missing or empty");
    } else {
        stats.database++;
    }
}

const seenSpeakers = new Set();
const seenQuests = {};

function validateList(list, enCmds, scopeLabel, isCommonEvent) {
    const expectedKeys = new Set();
    for (let i = 0; i < (list || []).length; i++) {
        const cmd = list[i];
        if (!cmd) continue;
        if (cmd.code === 101) {
            const speaker = (cmd.parameters && cmd.parameters[4]) ? String(cmd.parameters[4]) : "";
            if (speaker) seenSpeakers.add(speaker);
            const ptLines = [];
            let j = i + 1;
            while (j < list.length && list[j] && list[j].code === 401) {
                ptLines.push(String(list[j].parameters[0] || ""));
                j++;
            }
            if (ptLines.length > 0) {
                const cKey = "c" + i;
                expectedKeys.add(cKey);
                const tr = enCmds && enCmds[cKey];
                if (!tr || tr.type !== "text" || !Array.isArray(tr.lines) || tr.lines.length === 0) {
                    err(scopeLabel + "." + cKey + ": missing text translation");
                } else {
                    const ptJoined = ptLines.join(" ");
                    const enJoined = tr.lines.join(" ");
                    if (!enJoined.trim()) {
                        err(scopeLabel + "." + cKey + ": empty text translation");
                    }
                    if (isReservedPlaceholder(ptJoined)) {
                        if (enJoined !== ptJoined) {
                            err(scopeLabel + "." + cKey + ": reserved +18 placeholder must remain unchanged");
                        }
                    } else {
                        checkCodes(scopeLabel + "." + cKey, ptJoined, enJoined);
                        if (tr.lines.length > ptLines.length) {
                            err(scopeLabel + "." + cKey + ": EN has more lines (" + tr.lines.length + ") than PT 401 slots (" + ptLines.length + ")");
                        }
                        if (enJoined === ptJoined && !ALLOWED_IDENTICAL.has(ptJoined)) {
                            err(scopeLabel + "." + cKey + ": untranslated text identical to PT");
                        }
                        for (const line of tr.lines) {
                            if (line.length > 72) {
                                warn(scopeLabel + "." + cKey + ": long line (" + line.length + " chars): " + line);
                            }
                        }
                    }
                    if (isCommonEvent) stats.commonEventBlocks++;
                    else stats.mapTextBlocks++;
                }
            }
            i = j - 1;
        } else if (cmd.code === 102) {
            const ptChoices = (cmd.parameters && Array.isArray(cmd.parameters[0])) ? cmd.parameters[0].map(String) : [];
            if (ptChoices.length > 0) {
                const cKey = "c" + i;
                expectedKeys.add(cKey);
                const tr = enCmds && enCmds[cKey];
                if (!tr || tr.type !== "choices" || !Array.isArray(tr.choices) || tr.choices.length !== ptChoices.length) {
                    err(scopeLabel + "." + cKey + ": missing or mismatched choices translation");
                } else {
                    for (let c = 0; c < ptChoices.length; c++) {
                        if (!String(tr.choices[c] || "").trim()) {
                            err(scopeLabel + "." + cKey + ".choice[" + c + "]: empty");
                        }
                        checkCodes(scopeLabel + "." + cKey + ".choice[" + c + "]", ptChoices[c], tr.choices[c]);
                        if (tr.choices[c] === ptChoices[c] && !ALLOWED_IDENTICAL.has(ptChoices[c])) {
                            err(scopeLabel + "." + cKey + ".choice[" + c + "]: untranslated");
                        }
                    }
                    stats.mapChoices++;
                }
            }
        } else if (cmd.code === 357 && cmd.parameters[0] === "Aethelis_QuestLog") {
            const sub = cmd.parameters[1];
            const args = cmd.parameters[3] || {};
            if (sub === "StartQuest" && args.id) {
                if (!seenQuests[args.id]) seenQuests[args.id] = { objectives: {} };
                seenQuests[args.id].title = args.title || "";
                seenQuests[args.id].description = args.description || "";
                seenQuests[args.id].location = args.location || "";
                seenQuests[args.id].requester = args.requester || "";
            } else if (sub === "SetObjective" && args.questId && args.objectiveId) {
                if (!seenQuests[args.questId]) seenQuests[args.questId] = { objectives: {} };
                seenQuests[args.questId].objectives[args.objectiveId] = args.text || "";
            }
        }
    }
    if (enCmds) {
        for (const k of Object.keys(enCmds)) {
            if (!expectedKeys.has(k)) {
                err(scopeLabel + "." + k + ": orphaned command key");
            }
        }
    }
}

const mapFiles = fs.readdirSync(dataDir).filter(f => /^Map\d{3}\.json$/.test(f)).sort();
for (const mf of mapFiles) {
    const mKey = mf.replace(".json", "");
    const ptMap = loadJson(path.join(dataDir, mf));
    const enMap = en.maps && en.maps[mKey];
    if (!enMap) {
        err("maps." + mKey + ": missing map entry");
        continue;
    }
    if (ptMap.displayName) {
        if (!enMap.displayName || !enMap.displayName.trim()) {
            err("maps." + mKey + ".displayName: empty");
        } else {
            stats.mapDisplayNames++;
        }
    }
    const expectedScopes = new Set();
    for (const ev of (ptMap.events || [])) {
        if (!ev) continue;
        for (let p = 0; p < (ev.pages || []).length; p++) {
            const epKey = "ev" + ev.id + ".p" + p;
            const enCmds = enMap.events ? enMap.events[epKey] : null;
            const list = ev.pages[p].list || [];
            const hasTranslatable = list.some(c => c && (c.code === 401 || c.code === 102 || c.code === 405));
            if (hasTranslatable) expectedScopes.add(epKey);
            validateList(list, enCmds, "maps." + mKey + "." + epKey, false);
        }
    }
    for (const epKey of Object.keys(enMap.events || {})) {
        if (!expectedScopes.has(epKey)) {
            err("maps." + mKey + "." + epKey + ": orphaned event/page key");
        }
    }
}

const ptCEs = loadJson(path.join(dataDir, "CommonEvents.json"));
const expectedCEs = new Set();
for (const ce of ptCEs) {
    if (!ce) continue;
    const ceKey = "CE" + ce.id;
    const list = ce.list || [];
    const hasTranslatable = list.some(c => c && (c.code === 401 || c.code === 102 || c.code === 405));
    if (hasTranslatable) expectedCEs.add(ceKey);
    validateList(list, en.commonEvents ? en.commonEvents[ceKey] : null, "commonEvents." + ceKey, true);
}
for (const ceKey of Object.keys(en.commonEvents || {})) {
    if (!expectedCEs.has(ceKey)) {
        err("commonEvents." + ceKey + ": orphaned CommonEvent key");
    }
}

for (const sp of seenSpeakers) {
    if (!en.speakers || !Object.prototype.hasOwnProperty.call(en.speakers, sp) || !String(en.speakers[sp]).trim()) {
        err("speakers." + sp + ": missing or empty");
    } else {
        stats.speakers++;
    }
}

for (const [qid, qData] of Object.entries(seenQuests)) {
    const tr = en.quests && en.quests[qid];
    if (!tr) {
        err("quests." + qid + ": missing quest translation");
        continue;
    }
    stats.quests++;
    for (const f of ["title", "description", "location", "requester"]) {
        if (qData[f] && (!tr[f] || !String(tr[f]).trim())) {
            err("quests." + qid + "." + f + ": empty");
        } else if (qData[f]) {
            checkCodes("quests." + qid + "." + f, qData[f], tr[f]);
        }
    }
    for (const [oid, ptText] of Object.entries(qData.objectives)) {
        const enText = tr.objectives && tr.objectives[oid];
        if (!enText || !String(enText).trim()) {
            err("quests." + qid + ".objectives." + oid + ": missing or empty");
        } else {
            checkCodes("quests." + qid + ".objectives." + oid, ptText, enText);
            stats.quests++;
        }
    }
}

console.log("=== Aethelis Locale Validation Summary ===");
console.log(JSON.stringify(stats, null, 2));
console.log("Warnings:", warnings.length);
for (const w of warnings) console.log("  WARN:", w);
console.log("Errors:", errors.length);
for (const e of errors) console.log("  ERR:", e);

process.exit(errors.length > 0 ? 1 : 0);
