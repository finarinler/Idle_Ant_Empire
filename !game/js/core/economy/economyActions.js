/* =========================================================
    Zentrale Wirtschaft – Aktionen
    Käufe, Rekrutierungen, Bauprojekte, Gutschriften.
    Einmalige Aktionskosten müssen VOLLSTÄNDIG verfügbar sein und werden beim
    Start vollständig abgezogen (atomar, nie negativ, nie teilweise).
    Prüfungen verwenden immer den tatsächlichen internen Bestand.
========================================================= */

(function ()
{
    "use strict";

    const COST_KEYS = ["ants", "food", "larvae", "queens", "wood", "researchPoints"];

    /* ---------- Kosten ---------- */

    function amountOf(cost, key)
    {
        return Big((cost && cost[key]) || 0);
    }

    Economy.canAfford = function (cost)
    {
        const resources = GameState.resources;

        return getTotalAnts().gte(amountOf(cost, "ants"))
            && resources.food.gte(amountOf(cost, "food"))
            && resources.larvae.gte(amountOf(cost, "larvae"))
            && resources.queens.gte(amountOf(cost, "queens"))
            && resources.wood.gte(amountOf(cost, "wood"))
            && resources.researchPoints.gte(amountOf(cost, "researchPoints"));
    };

    // Intern (nur Wirtschaft): Kosten abziehen. Gibt false zurück und ändert NICHTS, wenn nicht bezahlbar.
    Economy._spend = function (cost)
    {
        if (!Economy.canAfford(cost))
        {
            return false;
        }

        const resources = GameState.resources;
        const queenCost = amountOf(cost, "queens");

        Economy._removeAnts(amountOf(cost, "ants"));
        resources.food = resources.food.sub(amountOf(cost, "food"));
        resources.larvae = resources.larvae.sub(amountOf(cost, "larvae"));
        resources.queens = resources.queens.sub(queenCost);
        if (queenCost.gt(0)) { Economy._removeQueenIdentity(queenCost); }
        resources.wood = resources.wood.sub(amountOf(cost, "wood"));
        resources.researchPoints = resources.researchPoints.sub(amountOf(cost, "researchPoints"));

        return true;
    };

    // Intern: Ressource einlagern. Liegt der Bestand an/über der Kapazität, verfällt alles.
    Economy._store = function (resource, amount)
    {
        const add = Big(amount);

        if (!add.isPositive()) { return BigNum.ZERO; }

        const capacity = Economy.computeFlows().capacity[resource];
        const stock = GameState.resources[resource];

        if (stock.gte(capacity)) { return BigNum.ZERO; }

        const next = BigNum.min(capacity, stock.add(add));
        GameState.resources[resource] = next;

        return next.sub(stock);
    };

    // Gutschrift (z. B. Expeditionsfund) unter Beachtung der Lagergrenzen
    Economy.grant = function (resource, amount)
    {
        updateEconomyWithEvents();
        return Economy._store(resource, amount);
    };

    // Gefundene Ameisen können nur aufgenommen werden, wenn ausreichend Wohnraum frei ist.
    Economy.addFoundAnt = function (amount = 1)
    {
        updateEconomyWithEvents();

        const count = Math.max(0, Math.floor(Number(amount) || 0));
        if (count === 0 || Economy.getHousingFree().lt(count))
        {
            return false;
        }

        GameState.resources.antsFound = GameState.resources.antsFound.add(count);
        return true;
    };

    /* ---------- Vorschau für Bau- und Ausbildungsaktionen ---------- */

    Economy.getActionPreview = function (kind, id, quantity = 1, targetLevel)
    {
        const amount = Math.max(1, Math.min(1000, Math.floor(Number(quantity) || 1)));
        const costs = { ants: Big(0), food: Big(0), larvae: Big(0), queens: Big(0), wood: Big(0), researchPoints: Big(0) };
        const before = Economy.computeFlows();
        let seconds = 0;
        let factor = BALANCE.getBatchFactor(amount);
        let completed = 0;
        let after = before;

        if (kind === "unit")
        {
            try
            {
                for (; completed < amount; completed++)
                {
                    const cost = Economy.getRecruitCost(id);
                    Object.keys(costs).forEach(key => { costs[key] = costs[key].add(amountOf(cost, key)); });
                    seconds += Economy.getTrainingSeconds(id) * factor;
                    Economy._addUnits(id, 1);
                }
                after = Economy.computeFlows();
            }
            finally
            {
                if (completed) { Economy._removeUnits(id, completed); }
            }
        }
        else if (kind === "upgrade")
        {
            const def = StructureRegistry.get(id);
            if (!def || !def.upgrade) { throw new Error("Unbekanntes Struktur-Upgrade: " + id); }
            const levelKey = def.upgrade.levelKey;
            const originalLevel = GameState.structures[levelKey];
            const target = Math.max(Number(originalLevel) + 1, Math.floor(Number(targetLevel) || Number(originalLevel) + 1));
            const info = Economy.getProjectInfo(id, "upgrade", target);
            Object.keys(costs).forEach(key => { costs[key] = costs[key].add(amountOf(info.cost, key)); });
            seconds = info.seconds;
            completed = 1;
            try
            {
                GameState.structures[levelKey] = Math.min(def.upgrade.maxLevel || target, target);
                after = Economy.computeFlows();
            }
            finally
            {
                GameState.structures[levelKey] = originalLevel;
            }
        }
        else
        {
            const def = StructureRegistry.get(id), store = def.store;
            try
            {
                for (; completed < amount; completed++)
                {
                    const info = Economy.getProjectInfo(id, "build");
                    Object.keys(costs).forEach(key => { costs[key] = costs[key].add(amountOf(info.cost, key)); });
                    seconds += info.seconds * factor;
                    GameState[store.section][store.key]++;
                }
                after = Economy.computeFlows();
            }
            finally
            {
                GameState[store.section][store.key] -= completed;
            }
        }

        return {
            quantity: completed,
            costs,
            seconds,
            factor,
            produced: Object.fromEntries(RESOURCE_IDS.map(key => [key, after.produced[key].sub(before.produced[key])])),
            consumed: Object.fromEntries(RESOURCE_IDS.map(key => [key, after.consumed[key].sub(before.consumed[key])])),
            capacity: Object.fromEntries(RESOURCE_IDS.map(key => [key, after.capacity[key].sub(before.capacity[key])]))
        };
    };

    /* ---------- Rekrutierung ---------- */

    Economy.getUnitMaxCount = function (def)
    {
        let max = typeof def.maxCount === "function" ? def.maxCount() : def.maxCount;

        if (max === undefined || max === null) { max = Infinity; }

        return max;
    };

    Economy.getUnitUnlockedCount = function (def)
    {
        const unlocked = typeof def.unlockedCount === "function" ? def.unlockedCount() : Infinity;
        return Math.min(Economy.getUnitMaxCount(def), unlocked);
    };

    Economy.getRecruitCost = function (id)
    {
        return UnitRegistry.get(id).recruit.getCost();
    };

    // Ausbildungszeit abhängig von der Nummer des neu ausgebildeten Sammlers.
    Economy.getTrainingSeconds = function (id)
    {
        if (["storage-keeper", "grand-nurse", "wood-warden"].includes(id))
        {
            const nextElite = Economy.getUnitNumber(id) + 1;
            return BALANCE.eliteStorageTrainingSecondsByCount[Math.min(5, nextElite) - 1];
        }

        if (id === "collector")
        {
            const nextCollector = Economy.getUnitNumber(id) + 1;
            return BALANCE.getCountBasedSeconds(nextCollector, BALANCE.collector.trainingSecondsByCount);
        }

        if (id === "builder")
        {
            const nextBuilder = Economy.getUnitNumber(id) + 1;
            return BALANCE.builder.trainingSecondsByCount[Math.min(BALANCE.builder.maxBuilders, nextBuilder) - 1];
        }

        return BALANCE.trainingSeconds[id];
    };

    // { state: available | missing | locked | max, hint, reason }
    //   hint   = Text für die Karte,   reason = Text für die Fehlermeldung
    Economy.getRecruitState = function (id)
    {
        const def = UnitRegistry.get(id);
        const blocked = def.requirement ? def.requirement() : null;

        if (blocked)
        {
            return { state: "locked", hint: blocked.key || blocked.text ? blocked : undefined, reason: blocked };
        }

        if (GameState.economy.trainings && GameState.economy.trainings[id])
        {
            return { state: "training", hint: { key: "status.unit.trainingInProgress" } };
        }

        const count = Economy.getUnitCount(id);
        const maxCount = Economy.getUnitMaxCount(def);
        const unlockedCount = Economy.getUnitUnlockedCount(def);

        // BigNum kann keine unendliche Grenze vergleichen. Unbegrenzte Einheiten
        // (z. B. Königinnen) überspringen deshalb diese beiden Grenzprüfungen.
        if (Number.isFinite(maxCount) && count.gte(maxCount))
        {
            const info = { key: id === "builder" ? "status.basic.maxReached" : "status.elite.maxReached" };
            return { state: "max", hint: info, reason: info };
        }

        if (Number.isFinite(unlockedCount) && count.gte(unlockedCount))
        {
            const info = { key: "status.requires.research" };
            return { state: "locked", hint: info, reason: info };
        }

        if (def.housing > 0 && Economy.getHousingFree().lt(def.housing))
        {
            const info = { key: "status.housing.full" };
            return { state: "missing", hint: info, reason: info };
        }

        if (!Economy.canAfford(def.recruit.getCost()))
        {
            return { state: "missing", reason: { key: "status.elite.cannotAfford" } };
        }

        return { state: "available" };
    };

    Economy.getTrainingBatchOptions = function (id)
    {
        // Keine neuen Batch-Aufträge annehmen, solange diese Einheit ausgebildet wird.
        if (GameState.economy.trainings && GameState.economy.trainings[id])
        {
            return { ten: false, twentyFive: false, max: 0 };
        }

        const def = UnitRegistry.get(id);
        const current = Economy.getUnitCount(id).toNumber();
        const queue = GameState.economy.trainingQueues[id] || [];
        const queued = queue.reduce((sum, job) => sum + (Number(job.count) || 0), 0);
        const active = GameState.economy.trainings[id] ? 1 : 0;
        const pending = active + queued;
        const max = Economy.getUnitMaxCount(def);
        const unlocked = Economy.getUnitUnlockedCount(def);

        // Laufende Ausbildungen sind in getHousingFree() bereits reserviert.
        // Vorgemerkte Aufträge müssen zusätzlich berücksichtigt werden.
        const housingLimit = def.housing > 0
            ? Math.max(0, Math.floor((Economy.getHousingFree().toNumber() - queued * def.housing) / def.housing))
            : 1000;
        const limit = Math.max(0, Math.min(
            1000,
            Math.floor(max - current - pending),
            Math.floor(unlocked - current - pending),
            housingLimit
        ));
        if (limit < 1) { return { ten: false, twentyFive: false, max: 0 }; }

        // Dynamische Preise (z. B. Ameisen und Sammler) für jede geplante Einheit
        // einzeln berechnen, ohne Ressourcen tatsächlich auszugeben.
        const stock = {
            ants: getTotalAnts(),
            food: GameState.resources.food,
            larvae: GameState.resources.larvae,
            queens: GameState.resources.queens,
            wood: GameState.resources.wood,
            researchPoints: GameState.resources.researchPoints
        };
        let affordable = 0;
        try
        {
            for (; affordable < limit; affordable++)
            {
                const cost = Economy.getRecruitCost(id);
                let canPay = true;
                for (const key of COST_KEYS)
                {
                    if (stock[key].lt(amountOf(cost, key))) { canPay = false; break; }
                }
                if (!canPay) { break; }
                COST_KEYS.forEach(key => { stock[key] = stock[key].sub(amountOf(cost, key)); });
                Economy._addUnits(id, 1);
            }
        }
        finally
        {
            if (affordable > 0) { Economy._removeUnits(id, affordable); }
        }

        return { ten: affordable >= 10, twentyFive: affordable >= 25, max: affordable };
    };

    Economy.recruitBatch = function (id, amount, factorOverride)
    {
        updateEconomyWithEvents();
        const quantity = Math.floor(Number(amount));
        const factor = Number.isFinite(factorOverride) ? factorOverride : BALANCE.getBatchFactor(quantity);
        if (!Number.isFinite(quantity) || quantity < 1 || quantity > 1000 || factor <= 0 || factor > 1 || (factor <= 0.80 && quantity < 26)) { return { ok: false, reason: { key: "status.elite.cannotAfford" } }; }
        const options = Economy.getTrainingBatchOptions(id);
        if (quantity > options.max) { return { ok: false, reason: { key: "status.elite.cannotAfford" } }; }
        const progress = GameState.economy.trainingQueueProgress[id];
        if (!progress || progress.completed >= progress.total) GameState.economy.trainingQueueProgress[id] = { completed: 0, total: quantity };
        else progress.total += quantity;
        const queue = GameState.economy.trainingQueues[id] || [];
        const last = queue[queue.length - 1];
        if (last && last.factor === factor) { last.count += quantity; }
        else { queue.push({ count: quantity, factor }); }
        GameState.economy.trainingQueues[id] = queue;
        Economy._startQueuedTraining(id);
        return { ok: true, queued: quantity };
    };

    Economy.getTrainingQueueProgress = function (id)
    {
        const eco = GameState.economy;
        const progress = eco.trainingQueueProgress && eco.trainingQueueProgress[id];
        if (!progress || progress.total <= 1 || progress.completed >= progress.total) { return null; }

        // Die Mehrfachanzeige ist nur sichtbar, solange der Batch noch läuft.
        const training = eco.trainings && eco.trainings[id];
        const hasActiveBatch = !!(training && training.queueBatch && training.remaining > 0);
        const hasQueuedBatch = !!(eco.trainingQueues[id] && eco.trainingQueues[id].length);
        if (!hasActiveBatch && !hasQueuedBatch)
        {
            // Verwaiste Fortschrittsdaten aus älteren Spielständen dürfen keinen Button-Zähler anzeigen.
            delete eco.trainingQueueProgress[id];
            return null;
        }

        return { completed: progress.completed, total: progress.total };
    };

    Economy._startQueuedTraining = function (id)
    {
        const eco = GameState.economy;
        if (eco.trainings[id]) { return false; }
        const queue = eco.trainingQueues[id];
        if (!queue || !queue.length) { delete eco.trainingQueues[id]; return false; }
        const job = queue[0];
        const state = Economy.getRecruitState(id);
        if (state.state !== "available") { return false; }
        const duration = Economy.getTrainingSeconds(id) * job.factor;
        if (!Number.isFinite(duration) || duration <= 0 || !Economy._spend(Economy.getRecruitCost(id))) { return false; }
        eco.trainings[id] = { duration, remaining: duration, batchFactor: job.factor, queueBatch: true };
        if (id === "queen") { Economy.registerQueenPurchase(eco.trainings[id]); }
        job.count--;
        if (job.count <= 0) { queue.shift(); }
        if (!queue.length) { delete eco.trainingQueues[id]; }
        if (id === "normal-ant") { GameState.stats.totalPurchasedAnts = (GameState.stats.totalPurchasedAnts || 0) + 1; }
        return true;
    };

    Economy.recruit = function (id)
    {
        updateEconomyWithEvents();

        const state = Economy.getRecruitState(id);

        if (state.state !== "available")
        {
            return { ok: false, reason: state.reason };
        }

        const duration = Economy.getTrainingSeconds(id);

        if (!Number.isFinite(duration) || duration <= 0)
        {
            return { ok: false, reason: { key: "status.elite.cannotAfford" } };
        }

        if (!Economy._spend(Economy.getRecruitCost(id)))
        {
            return { ok: false, reason: { key: "status.elite.cannotAfford" } };
        }

        GameState.economy.trainings[id] = { duration, remaining: duration };
        if (id === "queen") { Economy.registerQueenPurchase(GameState.economy.trainings[id]); }

        // Nur tatsächlich bezahlte Käufe normaler Ameisen zählen – unabhängig davon,
        // wann die Ausbildung endet oder ob die Ameise später stirbt.
        if (id === "normal-ant")
        {
            GameState.stats.totalPurchasedAnts = (GameState.stats.totalPurchasedAnts || 0) + 1;
        }

        return { ok: true, durationSeconds: duration };
    };

    Economy.getTrainingProgress = function (id)
    {
        const training = GameState.economy.trainings && GameState.economy.trainings[id];
        if (!training || training.duration <= 0) { return 0; }
        return Math.max(0, Math.min(1, 1 - training.remaining / training.duration));
    };

    /* ---------- Schlupf (Anzeige) ---------- */

    Economy.getHatchProgress = function ()
    {
        const hatch = GameState.economy.hatch;

        if (!hatch.active || hatch.duration <= 0) { return 0; }

        return Math.max(0, Math.min(1, 1 - hatch.remaining / hatch.duration));
    };

    /* ---------- Bauprojekte ---------- */

    Economy.getBuilderReductionPerUnit = function ()
    {
        const researchLevel = Math.max(0, Math.min(25,
            Number(GameState.research?.skillTree?.nodeLevels?.builderEfficiencyUpgrade) || 0
        ));
        return Math.min(0.075, BALANCE.builder.reductionPerBuilder + researchLevel * 0.001);
    };

    Economy.getBuildTimeFactor = function (assignedBuilders)
    {
        const available = Economy.getUnitNumber("builder");
        const builders = Math.min(
            assignedBuilders === undefined ? available : assignedBuilders,
            BALANCE.builder.maxBuilders
        );
        return 1 - Economy.getBuilderReductionPerUnit() * builders;
    };

    function getStructureMaxCount(def)
    {
        const max = typeof def.maxCount === "function" ? def.maxCount() : def.maxCount;
        return max === undefined || max === null ? Infinity : max;
    }

    // Forschungsfreigabe für weitere Gebäude derselben Stufe/Art.
    // Ohne implementierte Forschung bleibt mindestens das erste Gebäude freigeschaltet.
    function getStructureUnlockedCount(def)
    {
        const max = getStructureMaxCount(def);
        const unlocked = typeof def.unlockedCount === "function" ? def.unlockedCount() : def.unlockedCount;
        return unlocked === undefined || unlocked === null
            ? max
            : Math.min(max, Math.max(0, Number(unlocked) || 0));
    }

    function getOperation(def, kind)
    {
        return kind === "upgrade" ? def.upgrade : def.build;
    }

    // { cost, baseSeconds, seconds, requiresBuilder }
    Economy.getProjectInfo = function (structureId, kind, targetLevel)
    {
        const def = StructureRegistry.get(structureId);
        const operation = getOperation(def, kind);
        const info = kind === "upgrade"
            ? operation.getInfo(targetLevel)
            : operation.getInfo();

        let requiredBuilders = operation.requiresBuilder ? 1 : 0;

        // Baukammern nutzen und binden alle bereits ausgebildeten Baumeister.
        // Die erste Baukammer kann deshalb auch ohne Baumeister gestartet werden.
        if (kind === "build" && structureId === "construction-chamber")
        {
            requiredBuilders = Math.min(Economy.getUnitNumber("builder"), BALANCE.builder.maxBuilders);
        }

        // Forschungsgebäude binden alle verfügbaren Baumeister (mindestens einen).
        if (kind === "build" && ["research-school", "research-university", "research-laboratory"].includes(structureId))
        {
            requiredBuilders = Math.max(1, Math.min(Economy.getUnitNumber("builder"), BALANCE.builder.maxBuilders));
        }

        // Ausbauprojekte reservieren die für ihre sichtbare Zielstufe festgelegte Baumeisterzahl.
        if (kind === "upgrade" && structureId === "housing-chamber")
        {
            requiredBuilders = BALANCE.builder.housingUpgradeRequirements[Math.max(0, (targetLevel || GameState.structures.housingLevel + 1) - 2)] || 1;
        }
        else if (kind === "upgrade" && (structureId === "storage-room" || structureId === "brood-chamber" || structureId === "wood-chamber"))
        {
            requiredBuilders = BALANCE.builder.capacityUpgradeRequirements[Math.max(0, (targetLevel || GameState.structures[operation.levelKey] + 1) - 2)] || 1;
        }
        else if (structureId === "queen-chamber")
        {
            const nextLevel = kind === "upgrade"
                ? Math.max(1, Math.floor(Number(targetLevel) || GameState.structures.queenChamberLevel + 1))
                : 1;
            // Zielstufen 1–9 benötigen keinen Baumeister; ab jeder Zehnerstufe
            // steigt der Bedarf bis auf 10 Baumeister bei Stufe 100.
            requiredBuilders = Math.floor(nextLevel / 10);
        }

        let requiresBuilder = requiredBuilders > 0;

        // Wohnkammern und Pilzfarmen verwenden dieselbe Baumeisterstaffel.
        if (kind === "build" && (structureId === "housing-chamber" || structureId === "mushroom-farm" || structureId === "woodcutters-hut"))
        {
            const nextNumber = Economy.getStructureNumber(structureId) + 1;
            requiredBuilders = Math.max(requiredBuilders, BALANCE.getBasicStructureRequiredBuilders(nextNumber));
            requiresBuilder = requiredBuilders > 0;
        }

        // Auch ältere Bauprojekte mit einfachem Baumeisterbedarf reservieren mindestens einen.
        if (requiresBuilder) { requiredBuilders = Math.max(1, requiredBuilders); }

        const isResearchBuilding = kind === "build"
            && ["research-school", "research-university", "research-laboratory"].includes(structureId);
        // Die Basiszeit der Forschungsgebäude enthält bereits einen Baumeister.
        // Daher reduziert erst jeder weitere Baumeister die Zeit um zusätzliche 5 %.
        const buildTimeFactor = isResearchBuilding
            ? 1 - Economy.getBuilderReductionPerUnit() * (requiredBuilders - 1)
            : Economy.getBuildTimeFactor(requiresBuilder ? requiredBuilders : 0);

        return {
            cost: info.cost,
            baseSeconds: info.seconds,
            seconds: info.seconds * buildTimeFactor,
            requiresBuilder,
            requiredBuilders
        };
    };

    function findProject(structureId, kind)
    {
        return ["free", "builder"]
            .map(slot => GameState.construction[slot])
            .find(project => project && project.structureId === structureId && project.kind === kind) || null;
    }

    Economy.getProject = findProject;

    Economy.getProjectProgress = function (structureId, kind)
    {
        const project = findProject(structureId, kind || "build");

        if (!project || project.duration <= 0) { return 0; }

        return Math.max(0, Math.min(1, 1 - project.remaining / project.duration));
    };

    // { state: available | missing | locked | max | built, hint, reason }
    Economy.getProjectState = function (structureId, kind, targetLevel)
    {
        const def = StructureRegistry.get(structureId);
        const operation = getOperation(def, kind);

        if (!operation) { return { state: "soon" }; }

        const blocked = def.requirement ? def.requirement() : null;

        if (blocked)
        {
            return { state: "locked", hint: blocked.key ? blocked : undefined, reason: blocked };
        }

        if (kind === "upgrade" && Economy.getStructureNumber(structureId) <= 0)
        {
            const info = { key: "status.requires.structure", params: { structure: I18N.t(def.nameKey) } };
            return { state: "locked", hint: info, reason: info };
        }

        if (kind === "build")
        {
            const maxCount = getStructureMaxCount(def);

            if (findProject(structureId, "build"))
            {
                return { state: "missing", hint: { key: "status.build.inProgress" }, reason: { key: "status.build.inProgress" } };
            }

            const currentCount = Economy.getStructureNumber(structureId);
            if (currentCount >= maxCount)
            {
                return { state: "built" };
            }

            if (currentCount >= getStructureUnlockedCount(def))
            {
                const info = { key: "status.requires.research" };
                return { state: "locked", hint: info, reason: info };
            }
        }
        else
        {
            // Wohnkammer-Ausbau bleibt vollständig deaktiviert, bis das Forschungssystem umgesetzt ist.
            if (structureId === "housing-chamber" && kind === "upgrade")
            {
                const info = { key: "status.requires.research" };
                return { state: "locked", hint: info, reason: info };
            }

            const level = GameState.structures[operation.levelKey];

            if (level >= operation.maxLevel) { return { state: "max", hint: { key: "status.elite.maxReached" } }; }

            if (targetLevel > operation.getUnlockedLevel())
            {
                const info = { key: "status.requires.research" };
                return { state: "locked", hint: info, reason: info };
            }

            // Lager-Upgrades bleiben bis zur späteren Balance-Festlegung deaktiviert.
            if (operation.configured === false)
            {
                const info = { key: "status.structureUpgrade.balancePending" };
                return { state: "soon", hint: info, reason: info };
            }

            if (findProject(structureId, "upgrade"))
            {
                return { state: "missing", hint: { key: "status.build.inProgress" }, reason: { key: "status.build.inProgress" } };
            }
        }

        const info = Economy.getProjectInfo(structureId, kind, targetLevel);
        const slot = info.requiresBuilder ? "builder" : "free";

        if (GameState.construction[slot])
        {
            const message = { key: "status.build.slotBusy" };
            return { state: "missing", hint: message, reason: message };
        }

        if (info.requiresBuilder && Economy.getUnitNumber("builder") < info.requiredBuilders)
        {
            const message = { key: "status.build.needBuilder", params: { count: info.requiredBuilders } };
            return { state: "missing", hint: message, reason: message };
        }

        if (!Economy.canAfford(info.cost))
        {
            return { state: "missing", reason: { key: "status.elite.cannotAfford" } };
        }

        return { state: "available" };
    };

    Economy.getProjectBatchOptions = function (id)
    {
        const def = StructureRegistry.get(id), store = def.store;
        if (!def.build) { return { ten: false, twentyFive: false, max: 0 }; }
        const current = Economy.getStructureNumber(id), queue = (GameState.construction.queues || {})[id] || [];
        const info = Economy.getProjectInfo(id, "build");
        const slot = info.requiresBuilder ? "builder" : "free";
        const buildingSlotBusy = Boolean(GameState.construction[slot]);
        const active = ["free", "builder"].filter(slot => GameState.construction[slot] && GameState.construction[slot].structureId === id && GameState.construction[slot].kind === "build").length;
        // Während dieses Gebäudes bereits gebaut wird, sind alle weiteren Batch-Buttons gesperrt.
        if (active > 0) { return { ten: false, twentyFive: false, max: 0 }; }
        const pending = active + queue.reduce((n, job) => n + (Number(job.count) || 0), 0);
        const limit = Math.max(0, Math.min(1000, Math.floor(getStructureUnlockedCount(def) - current - pending)));
        const stock = { ants: getTotalAnts(), food: GameState.resources.food, larvae: GameState.resources.larvae, queens: GameState.resources.queens, wood: GameState.resources.wood, researchPoints: GameState.resources.researchPoints };
        let affordable = 0;
        // Aktive und bereits vorgemerkte Bauaufträge bei dynamischen Folgekosten berücksichtigen.
        GameState[store.section][store.key] += pending;
        try {
            for (; affordable < limit; affordable++) {
                const info = Economy.getProjectInfo(id, "build");
                if (info.requiredBuilders > Economy.getUnitNumber("builder")) { break; }
                const cost = info.cost;
                if (COST_KEYS.some(key => stock[key].lt(amountOf(cost, key)))) { break; }
                COST_KEYS.forEach(key => { stock[key] = stock[key].sub(amountOf(cost, key)); });
                GameState[store.section][store.key]++;
            }
        } finally { GameState[store.section][store.key] -= pending + affordable; }
        // MAX bleibt deaktiviert, solange der für dieses Gebäude benötigte Bauplatz belegt ist.
        return { ten: affordable >= 10, twentyFive: affordable >= 25, max: buildingSlotBusy ? 0 : affordable };
    };

    Economy.queueProjectBatch = function (id, amount)
    {
        updateEconomyWithEvents();
        const quantity = Math.floor(Number(amount)), factor = BALANCE.getBatchFactor(quantity);
        if (!Number.isFinite(quantity) || quantity < 1 || quantity > 1000 || (factor === 0.80 && quantity < 26)) return { ok: false, reason: { key: "status.elite.cannotAfford" } };
        // Zusätzliche serverseitige Sperre: kein neuer Bau-Batch während desselben Gebäudes.
        if (findProject(id, "build")) return { ok: false, reason: { key: "status.build.inProgress" } };
        const options = Economy.getProjectBatchOptions(id);
        if (quantity > options.max) return { ok: false, reason: { key: "status.elite.cannotAfford" } };
        GameState.construction.queues = GameState.construction.queues || {};
        GameState.construction.queueProgress = GameState.construction.queueProgress || {};
        const progress = GameState.construction.queueProgress[id];
        if (!progress || progress.completed >= progress.total) GameState.construction.queueProgress[id] = { completed: 0, total: quantity };
        else progress.total += quantity;
        const queue = GameState.construction.queues[id] || [], last = queue[queue.length - 1];
        if (last && last.factor === factor) last.count += quantity; else queue.push({ count: quantity, factor });
        GameState.construction.queues[id] = queue;
        Economy._startQueuedProject(id);
        return { ok: true, queued: quantity };
    };

    Economy.getProjectQueueProgress = function (id)
    {
        const progress = GameState.construction.queueProgress && GameState.construction.queueProgress[id];
        const queues = GameState.construction.queues && GameState.construction.queues[id];
        const active = ["free", "builder"].some(slot => {
            const project = GameState.construction[slot];
            return project && project.structureId === id && project.kind === "build" && project.queueBatch;
        });
        if (!progress || progress.total <= 1 || progress.completed >= progress.total || (!active && !(queues && queues.length))) { return null; }
        return { completed: progress.completed, total: progress.total };
    };

    Economy._startQueuedProject = function (id)
    {
        const queues = GameState.construction.queues || {}, queue = queues[id];
        if (!queue || !queue.length) { delete queues[id]; return false; }
        if (["free", "builder"].some(slot => GameState.construction[slot] && GameState.construction[slot].structureId === id && GameState.construction[slot].kind === "build")) return false;
        const def = StructureRegistry.get(id);
        if ((def.requirement && def.requirement())
            || Economy.getStructureNumber(id) >= getStructureMaxCount(def)
            || Economy.getStructureNumber(id) >= getStructureUnlockedCount(def)) return false;
        const job = queue[0], info = Economy.getProjectInfo(id, "build"), slot = info.requiresBuilder ? "builder" : "free";
        if (GameState.construction[slot] || (info.requiresBuilder && Economy.getUnitNumber("builder") < info.requiredBuilders) || !Economy._spend(info.cost)) return false;
        const duration = info.seconds * job.factor;
        GameState.construction[slot] = { structureId: id, kind: "build", targetLevel: 0, duration, remaining: duration, batchFactor: job.factor, queueBatch: true };
        if (--job.count <= 0) queue.shift();
        if (!queue.length) delete queues[id];
        return true;
    };

    Economy.startProject = function (structureId, kind, targetLevel)
    {
        updateEconomyWithEvents();

        const state = Economy.getProjectState(structureId, kind, targetLevel);

        if (state.state !== "available")
        {
            return { ok: false, reason: state.reason };
        }

        const info = Economy.getProjectInfo(structureId, kind, targetLevel);

        if (!Economy._spend(info.cost))
        {
            return { ok: false, reason: { key: "status.elite.cannotAfford" } };
        }

        // Baugeschwindigkeit wird beim Start festgeschrieben
        GameState.construction[info.requiresBuilder ? "builder" : "free"] = {
            structureId,
            kind,
            targetLevel: kind === "upgrade" ? targetLevel : 0,
            duration: info.seconds,
            remaining: info.seconds,
            // Baumeister sind während der gesamten Laufzeit diesem Projekt zugeordnet.
            buildersAssigned: info.requiredBuilders
        };

        return { ok: true, durationSeconds: info.seconds };
    };

    // Intern: Abschluss eines Projekts
    Economy._applyProject = function (project)
    {
        const def = StructureRegistry.get(project.structureId);

        if (project.kind === "upgrade")
        {
            const currentLevel = Math.max(1, Number(GameState.structures[def.upgrade.levelKey]) || 1);
            const requestedLevel = Number(project.targetLevel);
            const nextLevel = Math.max(currentLevel + 1, Number.isFinite(requestedLevel) ? Math.floor(requestedLevel) : 0);
            GameState.structures[def.upgrade.levelKey] = Math.min(def.upgrade.maxLevel || nextLevel, nextLevel);
            if (project.structureId === "queen-chamber" && nextLevel >= BALANCE.queenChamber.maxLevel) {
                GameState.economy.queenChamberQueenTimer = 300;
            }
            return;
        }

        const store = def.store;
        GameState[store.section][store.key] = (GameState[store.section][store.key] || 0) + 1;
        if (project.structureId === "queen-chamber") {
            GameState.structures.queenChamberLevel = 1;
        }

        if (def.flagKey)
        {
            GameState.structures[def.flagKey] = true;
        }
    };
})();
