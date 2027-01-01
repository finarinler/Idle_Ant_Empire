/* =========================
    Laden
    Spielstände ohne den aktuellen Reset-Marker (RESET_EPOCH) werden beim ersten Start
    dieser Version vollständig gelöscht (kein Backup, keine Migration).
========================= */

const SAVE_BACKUP_KEY_V1 = "ant_empire_save_backup_v1";
const SAVE_BACKUP_KEY_CORRUPT = "ant_empire_save_corrupt";

/**
 * Übernimmt nur Werte, die im aktuellen GameState existieren und denselben Typ haben.
 * Alte / fehlende / kaputte Felder im Spielstand ändern dadurch nichts an den Standardwerten.
 * Zahlen müssen endlich und nicht negativ sein.
 */
function mergeSavedSection(target, saved)
{
    if (!saved || typeof saved !== "object")
    {
        return;
    }

    Object.keys(target).forEach(key =>
    {
        if (!(key in saved) || typeof saved[key] !== typeof target[key])
        {
            return;
        }

        if (typeof saved[key] === "number" && (!Number.isFinite(saved[key]) || saved[key] < 0))
        {
            return;
        }

        target[key] = saved[key];
    });
}

/**
 * Liest die Ressourcen. Akzeptiert alte Spielstände (native Zahlen) und das
 * neue Format (Text). Ungültige oder negative Werte lassen den Standardwert stehen.
 */
function loadSavedResources(saved)
{
    if (!saved || typeof saved !== "object")
    {
        return;
    }

    BIG_RESOURCE_KEYS.forEach(key =>
    {
        if (!(key in saved))
        {
            return;
        }

        const value = BigNum.tryFrom(saved[key]);

        if (value === null || value.isNegative())
        {
            console.warn(`[Laden] Ungültiger Wert für Ressource "${key}" wird ignoriert:`, saved[key]);
            return;
        }

        GameState.resources[key] = value;
    });
}

function loadSavedEconomy(saved)
{
    const eco = GameState.economy;

    if (!saved || typeof saved !== "object")
    {
        eco.legacyQueenCount = GameState.resources.queens.toNumber();
        eco.queenRoster = [];
        eco.queenPurchases = 0;
        eco.queenChamberQueenTimer = 0;
        return;
    }

    eco.queenPurchases = Number.isSafeInteger(saved.queenPurchases) && saved.queenPurchases >= 0
        ? saved.queenPurchases : 0;
    eco.legacyQueenCount = Number.isFinite(saved.legacyQueenCount) && saved.legacyQueenCount >= 0
        ? Math.min(GameState.resources.queens.toNumber(), saved.legacyQueenCount)
        : GameState.resources.queens.toNumber();
    eco.queenRoster = Array.isArray(saved.queenRoster)
        ? saved.queenRoster.slice(0, Math.max(0, Math.floor(GameState.resources.queens.toNumber() - eco.legacyQueenCount)))
            .filter(queen => queen && Number.isFinite(queen.starterBonus) && queen.starterBonus >= 0 && queen.starterBonus <= 0.10)
            .map(queen => ({ starterBonus: queen.starterBonus }))
        : [];
    eco.queenChamberQueenTimer = Number.isFinite(saved.queenChamberQueenTimer)
        ? Math.max(0, Math.min(300, saved.queenChamberQueenTimer)) : 0;

    if (typeof saved.broodExpertEnabled === "boolean")
    {
        eco.broodExpertEnabled = saved.broodExpertEnabled;
    }

    if (saved.deathTimers && typeof saved.deathTimers === "object")
    {
        UnitRegistry.all().forEach(def =>
        {
            const value = saved.deathTimers[def.id];

            if (typeof value === "number" && Number.isFinite(value) && value >= 0)
            {
                eco.deathTimers[def.id] = Math.min(value, CORE_CONFIG.DEATH_TIMER_SECONDS);
            }
        });
    }

    const hatch = saved.hatch;

    if (hatch && hatch.active === true
        && Number.isFinite(hatch.remaining) && hatch.remaining >= 0
        && Number.isFinite(hatch.duration) && hatch.duration > 0)
    {
        eco.hatch = { active: true, remaining: Math.min(hatch.remaining, hatch.duration), duration: hatch.duration };
    }

    if (saved.trainings && typeof saved.trainings === "object")
    {
        Object.entries(saved.trainings).forEach(([unitId, training]) =>
        {
            if (!UnitRegistry.has(unitId) || !training || typeof training !== "object") { return; }
            if (!Number.isFinite(training.duration) || training.duration <= 0) { return; }
            if (!Number.isFinite(training.remaining) || training.remaining < 0) { return; }
            if (!Number.isFinite(BALANCE.trainingSeconds[unitId])) { return; }

            eco.trainings[unitId] = {
                duration: training.duration,
                remaining: Math.min(training.remaining, training.duration),
                ...(training.queueBatch ? { queueBatch: true } : {}),
                ...(unitId === "queen" && Number.isFinite(training.starterBonus)
                    && training.starterBonus >= 0 && training.starterBonus <= 0.10
                    ? { starterBonus: training.starterBonus } : {})
            };
        });
    }

    if (saved.trainingQueues && typeof saved.trainingQueues === "object")
    {
        Object.entries(saved.trainingQueues).forEach(([unitId, queue]) =>
        {
            if (!UnitRegistry.has(unitId) || !Array.isArray(queue)) { return; }
            eco.trainingQueues[unitId] = queue.slice(0, 1000).filter(job => job && Number.isInteger(job.count) && job.count > 0 && Number.isFinite(job.factor) && job.factor > 0 && job.factor <= 1).map(job => ({ count: job.count, factor: job.factor }));
            if (!eco.trainingQueues[unitId].length) { delete eco.trainingQueues[unitId]; }
            else if (!eco.trainingQueueProgress[unitId]) {
                const active = eco.trainings[unitId] ? 1 : 0;
                eco.trainingQueueProgress[unitId] = { completed: 0, total: active + eco.trainingQueues[unitId].reduce((sum, job) => sum + job.count, 0) };
            }
        });
    }

    if (saved.trainingQueueProgress && typeof saved.trainingQueueProgress === "object") {
        Object.entries(saved.trainingQueueProgress).forEach(([unitId, progress]) => {
            if (!UnitRegistry.has(unitId) || !progress || !Number.isInteger(progress.completed) || !Number.isInteger(progress.total) || progress.completed < 0 || progress.total < 1 || progress.completed > progress.total) return;
            eco.trainingQueueProgress[unitId] = { completed: progress.completed, total: progress.total };
        });
    }

    // Alte / verwaiste Zähler ohne laufenden Mehrfachauftrag nicht in den Spielzustand übernehmen.
    Object.keys(eco.trainingQueueProgress).forEach(unitId =>
    {
        const activeBatch = !!(eco.trainings[unitId] && eco.trainings[unitId].queueBatch && eco.trainings[unitId].remaining > 0);
        const queuedBatch = !!(eco.trainingQueues[unitId] && eco.trainingQueues[unitId].length);
        if (!activeBatch && !queuedBatch) { delete eco.trainingQueueProgress[unitId]; }
    });

    if (saved.unmet && typeof saved.unmet === "object")
    {
        Object.keys(eco.unmet).forEach(key =>
        {
            const value = BigNum.tryFrom(saved.unmet[key]);

            if (value !== null && !value.isNegative()) { eco.unmet[key] = value; }
        });
    }
}

function loadSavedConstruction(saved)
{
    if (!saved || typeof saved !== "object")
    {
        return;
    }

    ["free", "builder"].forEach(slot =>
    {
        const project = saved[slot];

        if (!project || typeof project !== "object" || !StructureRegistry.has(project.structureId)) { return; }
        if (project.kind !== "build" && project.kind !== "upgrade") { return; }
        if (!Number.isFinite(project.duration) || project.duration <= 0) { return; }
        if (!Number.isFinite(project.remaining) || project.remaining < 0) { return; }

        GameState.construction[slot] = {
            structureId: project.structureId,
            kind: project.kind,
            targetLevel: Number.isFinite(project.targetLevel) ? Math.floor(project.targetLevel) : 0,
            duration: project.duration,
            remaining: Math.min(project.remaining, project.duration),
            ...(project.queueBatch ? { queueBatch: true } : {})
        };
    });
    GameState.construction.queues = {};
    GameState.construction.queueProgress = {};
    if (saved.queueProgress && typeof saved.queueProgress === "object") Object.entries(saved.queueProgress).forEach(([id, progress]) => { if (!StructureRegistry.has(id) || !progress || !Number.isInteger(progress.completed) || !Number.isInteger(progress.total) || progress.completed < 0 || progress.total < 1 || progress.completed > progress.total) return; GameState.construction.queueProgress[id] = { completed: progress.completed, total: progress.total }; });
    if (saved.queues && typeof saved.queues === "object") Object.entries(saved.queues).forEach(([id, queue]) => {
        if (!StructureRegistry.has(id) || !Array.isArray(queue)) return;
        const clean = queue.slice(0, 1000).filter(job => job && Number.isInteger(job.count) && job.count > 0 && Number.isFinite(job.factor) && job.factor > 0 && job.factor <= 1).map(job => ({ count: job.count, factor: job.factor }));
        if (clean.length) { GameState.construction.queues[id] = clean; if (!GameState.construction.queueProgress[id]) { const active = ["free", "builder"].some(slot => GameState.construction[slot] && GameState.construction[slot].structureId === id && GameState.construction[slot].kind === "build") ? 1 : 0; GameState.construction.queueProgress[id] = { completed: 0, total: active + clean.reduce((sum, job) => sum + job.count, 0) }; } }
    });
}

// Hält den geladenen Zustand in sich konsistent
function sanitizeLoadedState()
{
    const state = GameState;
    const structures = state.structures;

    const integerOr = (value, fallback = 0) => {
        const number = Number(value);
        return Number.isFinite(number) ? Math.floor(number) : fallback;
    };

    ["storageCount", "nurseryCount", "woodChamberCount", "housingCount", "mushroomFarmCount", "woodcuttersHutCount", "researchSchoolCount", "researchUniversityCount", "researchLaboratoryCount", "housingLevel", "constructionLevel", "queenChamberCount", "queenChamberLevel"]
        .forEach(key => { structures[key] = integerOr(structures[key], key === "housingCount" || key === "housingLevel" ? 1 : 0); });

    structures.hasStorage = structures.storageCount > 0;
    structures.hasNursery = structures.nurseryCount > 0;
    structures.hasWoodChamber = structures.woodChamberCount > 0;
    structures.housingCount = Math.max(1, structures.housingCount);
    structures.housingLevel = Math.max(1, Math.min(BALANCE.housing.maxLevel, structures.housingLevel));
    structures.storageRoomLevel = Math.max(1, Math.min(STORAGE_ROOM_UPGRADE_MAX_LEVEL, integerOr(structures.storageRoomLevel, 1)));
    structures.broodChamberLevel = Math.max(1, Math.min(BROOD_CHAMBER_UPGRADE_MAX_LEVEL, integerOr(structures.broodChamberLevel, 1)));
    structures.woodChamberLevel = Math.max(1, Math.min(WOOD_CHAMBER_UPGRADE_MAX_LEVEL, integerOr(structures.woodChamberLevel, 1)));
    structures.constructionLevel = Math.max(0, Math.min(BALANCE.builder.maxBuilders, structures.constructionLevel));
    structures.queenChamberCount = Math.max(0, Math.min(1, structures.queenChamberCount));
    structures.queenChamberLevel = structures.queenChamberCount > 0
        ? Math.max(1, Math.min(BALANCE.queenChamber.maxLevel, structures.queenChamberLevel || 1))
        : 0;
    state.economy.queenChamberQueenTimer = Math.max(0, Math.min(300, Number(state.economy.queenChamberQueenTimer) || 0));
    if (structures.queenChamberLevel < BALANCE.queenChamber.maxLevel) state.economy.queenChamberQueenTimer = 0;

    if (!state.research || typeof state.research !== "object") state.research = {};
    const research = state.research;
    research.storageRoomUpgradeLevel = Math.max(1, Math.min(STORAGE_ROOM_UPGRADE_MAX_LEVEL, integerOr(research.storageRoomUpgradeLevel, 1)));
    research.broodChamberUpgradeLevel = Math.max(1, Math.min(BROOD_CHAMBER_UPGRADE_MAX_LEVEL, integerOr(research.broodChamberUpgradeLevel, 1)));
    research.woodChamberUpgradeLevel = Math.max(1, Math.min(WOOD_CHAMBER_UPGRADE_MAX_LEVEL, integerOr(research.woodChamberUpgradeLevel, 1)));
    research.structureUpgradesUnlocked = research.structureUpgradesUnlocked === true;
    research.universityUnlocked = research.universityUnlocked === true;
    research.laboratoryUnlocked = research.laboratoryUnlocked === true;

    const skillTree = research.skillTree && typeof research.skillTree === "object" ? research.skillTree : {};
    const validResearchNodes = new Set([
        "trialResearch", "students", "university", "universityStudents", "laboratory", "professors", "library", "librarian",
        "betterEducation", "continuingEducation", "educationExpert",
        "postgraduateSupport", "academicSupport", "scientificSupport"
    ]);
    for (let level = 1; level <= 9; level++) validResearchNodes.add("constructionChamberLevel" + level);
    validResearchNodes.add("builderEfficiencyUpgrade");
    ["foodKeeper", "grandNurse", "woodWarden"].forEach(prefix => {
        for (let unit = 1; unit <= 5; unit++) {
            validResearchNodes.add(prefix + "Upgrade" + unit);
            if (unit < 5) validResearchNodes.add(prefix + "Unlock" + (unit + 1));
        }
        validResearchNodes.add(prefix + "StorageDouble");
    });
    const repeatableResearchMaxLevels = {
        betterEducation: Math.max(0, BALANCE.researchBuildings.school.maxCount - 1),
        continuingEducation: Math.max(0, BALANCE.researchBuildings.university.maxCount - 1),
        educationExpert: Math.max(0, BALANCE.researchBuildings.laboratory.maxCount - 1)
    };
    skillTree.nodeLevels = skillTree.nodeLevels && typeof skillTree.nodeLevels === "object" ? Object.fromEntries(Object.entries(skillTree.nodeLevels).filter(([id, level]) => {
        if (!validResearchNodes.has(id) || !Number.isInteger(level) || level < 0) return false;
        if (Object.prototype.hasOwnProperty.call(repeatableResearchMaxLevels, id)) return level <= repeatableResearchMaxLevels[id];
        return id === "builderEfficiencyUpgrade" ? level <= 25 : /Upgrade[1-5]$/.test(id) && level <= 10;
    })) : {};
    skillTree.completedNodes = Array.isArray(skillTree.completedNodes)
        ? [...new Set(skillTree.completedNodes.filter(id => validResearchNodes.has(id)))]
        : [];
    const completed = new Set(skillTree.completedNodes);
    skillTree.branches = {
        research: completed.has("trialResearch"),
        researchSpecializations: completed.has("students"),
        colonyDevelopment: completed.has("students")
    };
    const active = skillTree.activeNode;
    skillTree.activeNode = active && validResearchNodes.has(active.id)
        && !completed.has(active.id)
        && Number.isFinite(active.startedAt) && Number.isFinite(active.endsAt)
        && active.endsAt > active.startedAt
        ? { id: active.id, startedAt: active.startedAt, endsAt: active.endsAt }
        : null;
    research.skillTree = skillTree;
    const researchedConstructionLevel = (() => {
        let level = 1;
        for (let step = 1; step <= 9; step++) {
            if (!completed.has("constructionChamberLevel" + step)) break;
            level = step + 1;
        }
        return level;
    })();
    research.constructionChamberLevel = Math.max(
        researchedConstructionLevel,
        1,
        Math.min(BALANCE.builder.maxBuilders, integerOr(research.constructionChamberLevel, 1))
    );

    Object.keys(state.eliteUnits).forEach(key => { state.eliteUnits[key] = Math.floor(state.eliteUnits[key]); });
    state.eliteUnits.scoutCount = Math.min(state.eliteUnits.scoutCount, BALANCE.carriedOver.scout.maxCount);
    state.eliteUnits.woodRangerCount = Math.min(state.eliteUnits.woodRangerCount, BALANCE.woodRanger.maxCount);

    // Preserve the previous 10-hut Wood Ranger unlock for existing saves.
    state.achievements.woodcuttersHutTwentyFive = state.achievements.woodcuttersHutTwentyFive === true
        || state.achievements.woodcuttersHutTen === true;

    const woodExpedition = state.woodExpedition;
    woodExpedition.rareMushroomsFound = Math.max(0, integerOr(woodExpedition.rareMushroomsFound, 0));
    woodExpedition.woodcuttersHutFinds = Math.max(0, integerOr(woodExpedition.woodcuttersHutFinds, 0));
    woodExpedition.progress = Math.max(0, Math.min(Number(woodExpedition.progress) || 0, 100));
    woodExpedition.isActive = woodExpedition.isActive === true;
    if (!woodExpedition.isActive)
    {
        woodExpedition.progress = 0;
        woodExpedition.startTime = 0;
    }
    else if (!Number.isFinite(woodExpedition.startTime) || woodExpedition.startTime <= 0)
    {
        woodExpedition.startTime = Date.now() - (woodExpedition.progress / 100) * CORE_CONFIG.WOOD_EXPEDITION_DURATION_MS;
    }

    const expedition = state.expedition;

    // Alte Spielstände ohne Starttyp gelten als manuell gestartete Expedition.
    expedition.startedByScout = expedition.startedByScout === true;
    expedition.progress = Math.min(expedition.progress, 100);

    if (!expedition.isActive)
    {
        expedition.progress = 0;
        expedition.startTime = 0;
        expedition.startedByScout = false;
    }

    // Eine manipulierte / in der Zukunft liegende Erholungszeit darf den Späher nie dauerhaft blockieren
    const latestRest = Date.now() + CORE_CONFIG.SCOUT_REST_MS;

    if (expedition.scoutRestUntil > latestRest)
    {
        expedition.scoutRestUntil = latestRest;
    }

    // Ohne gültigen Zeitstempel gibt es keinen Offline-Fortschritt
    if (!(state.time.lastSaveTimestamp > 0))
    {
        state.time.lastSaveTimestamp = 0;
    }
}

function backupRawSave(key, raw)
{
    try
    {
        if (localStorage.getItem(key) === null)
        {
            localStorage.setItem(key, raw);
        }
    }
    catch (e)
    {
        console.warn("Backup des Spielstands nicht möglich:", e);
    }
}

// Löscht den Spielstand samt aller (früheren) Backup-Schlüssel vollständig
function wipeAllSaveData()
{
    try
    {
        localStorage.removeItem(CORE_CONFIG.SAVE_KEY);
        localStorage.removeItem(SAVE_BACKUP_KEY_V1);
        localStorage.removeItem(SAVE_BACKUP_KEY_CORRUPT);
        localStorage.removeItem(SAVE_BACKUP_KEY_PREVIOUS);
    }
    catch (e)
    {
        console.warn("Spielstand konnte nicht gelöscht werden:", e);
    }
}

function loadGame()
{
    let savedData = null;

    try
    {
        savedData = localStorage.getItem(CORE_CONFIG.SAVE_KEY);
    }
    catch (e)
    {
        console.error("Spielstand nicht lesbar:", e);
        return;
    }

    // Ein früherer Backup-Schlüssel darf nach dem Reset nirgends erhalten bleiben
    try
    {
        if (savedData === null || !savedData.includes(`"resetEpoch":"${RESET_EPOCH}"`))
        {
            localStorage.removeItem(SAVE_BACKUP_KEY_V1);
            localStorage.removeItem(SAVE_BACKUP_KEY_CORRUPT);
        }
    }
    catch (e) { /* ignorieren */ }

    if (!savedData)
    {
        return;
    }

    let parsed = null;

    try
    {
        parsed = JSON.parse(savedData);
    }
    catch (e)
    {
        // Beschädigter Spielstand: nur sichern, wenn er zur aktuellen Version gehört
        if (savedData.includes(`"resetEpoch":"${RESET_EPOCH}"`))
        {
            console.error("Fehler beim Laden:", e);
            backupRawSave(SAVE_BACKUP_KEY_CORRUPT, savedData);
            updateStatus("status.loadFailed", "warning");
        }
        else
        {
            wipeAllSaveData();
            updateStatus("status.versionReset", "system", true);
        }

        return;
    }

    // Einmaliger Reset: anderer / fehlender Marker = vollständiger Neustart
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed) || parsed.resetEpoch !== RESET_EPOCH)
    {
        wipeAllSaveData();
        updateStatus("status.versionReset", "system", true);
        return;
    }

    try
    {
        loadSavedResources(parsed.resources);
        mergeSavedSection(GameState.structures, parsed.structures);
        mergeSavedSection(GameState.eliteUnits, parsed.eliteUnits);
        mergeSavedSection(GameState.stats, parsed.stats);
        // Ältere Spielstände kennen den Lebenszeit-Zähler noch nicht.
        // Der aktuell vorhandene gekaufte Bestand ist die verlässlichste Untergrenze.
        if (!parsed.stats || !Number.isFinite(parsed.stats.totalPurchasedAnts))
        {
            GameState.stats.totalPurchasedAnts = GameState.resources.ants.toNumber();
        }
        mergeSavedSection(GameState.achievements, parsed.achievements);
        mergeSavedSection(GameState.research, parsed.research);
        mergeSavedSection(GameState.expedition, parsed.expedition);
        mergeSavedSection(GameState.woodExpedition, parsed.woodExpedition);
        mergeSavedSection(GameState.time, parsed.time);
        loadSavedEconomy(parsed.economy);
        loadSavedConstruction(parsed.construction);

        sanitizeLoadedState();

        rebuildAchievementsUI();
        updateStatus("status.loadSuccess", "system");
    }
    catch (e)
    {
        console.error("Fehler beim Laden:", e);
        backupRawSave(SAVE_BACKUP_KEY_CORRUPT, savedData);
        updateStatus("status.loadFailed", "warning");
    }
}
