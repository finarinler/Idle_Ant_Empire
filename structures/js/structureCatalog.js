/* =========================================================
    Gebäude-Katalog
    Zentrale Definition aller Gebäude-Karten (Daten und Aktionen).
    Die Darstellung übernimmt der gemeinsame CardBuilder.
    Konfiguration: structures/js/definitions/*.js · Bau: structureActions.js · Rechnung: core/economy
========================================================= */

(() =>
{
    "use strict";

    const SECOND = () => I18N.t("statistics.unit.second");
    const COST_ORDER = ["larvae", "ants", "queens", "food", "wood"];

    const totalProductionStat = (structureId, resource) => ({
        label: { key: "card.stat.totalProduction" },
        value: () =>
        {
            const total = Economy.computeFlows().structureProduced[structureId][resource].roundTo(1);
            const abbreviation = resource === "food" ? "F" : resource === "wood" ? "W" : "L";
            return `${total.isPositive() ? "+" : ""}${formatRate(total)} [[${abbreviation}]]/s`;
        },
        tone: "positive"
    });

    const buildAction = (structureId) => ({
        label: { key: "button.build" },
        missingLabel: { key: "button.missingResources" },
        preview: { kind: "structure", id: structureId },
        batchOptions: () => Economy.getProjectBatchOptions(structureId),
        batchRun: amount => startStructureProjectBatch(structureId, amount),
        queueProgress: () => {
            const batch = Economy.getProjectQueueProgress(structureId);
            if (batch) { return { ...batch, key: "queue.progress.build" }; }
            const progress = Economy.getProjectProgress(structureId, "build");
            return Economy.getProject(structureId, "build") ? { fraction: progress, key: "button.build" } : null;
        },
        run: () => startStructureProject(structureId, "build")
    });

    // Status direkt aus der Wirtschaft; bei laufendem Projekt wird die Restzeit angezeigt
    function projectStatus(structureId, kind, targetLevel)
    {
        const state = Economy.getProjectState(structureId, kind, targetLevel);

        if (state.hint && state.hint.key === "status.build.inProgress")
        {
            const project = Economy.getProject(structureId, kind);
            return { state: state.state, hint: { key: state.hint.key, params: { time: formatDuration(project ? project.remaining : 0) } } };
        }

        return { state: state.state, hint: state.hint || state.reason, reason: state.reason };
    }

    const buildCost = (structureId, order) => () => {
        const values = Economy.getProjectInfo(structureId, "build").cost;
        const requestedOrder = order || COST_ORDER;
        return { values, order: requestedOrder.filter(resource => values[resource] && Big(values[resource]).isPositive()) };
    };

    const buildTimeStat = (structureId, kind, target) => ({
        label: { key: "card.stat.buildTime" },
        value: () => `${formatDuration(Economy.getProjectInfo(structureId, kind, target ? target() : undefined).seconds)}`
    });

    // Wohnkammern werden ausschließlich um genau eine Stufe pro Ausbau verbessert.
    function getNextHousingUpgradeTarget()
    {
        return Math.min(BALANCE.housing.maxLevel, GameState.structures.housingLevel + 1);
    }

    function getNextQueenChamberLevel()
    {
        return Math.min(BALANCE.queenChamber.maxLevel, Math.max(1, GameState.structures.queenChamberLevel + 1));
    }

    // Karten für Kapazitäts-Upgrades von Vorrats- und Brutkammer.
    function createCapacityUpgradeCard(config)
    {
        const getLevel = () => Number(GameState.structures[config.levelKey] || 1);
        const getTarget = () => Math.min(config.maxLevel, getLevel() + 1);
        return {
            id: config.id,
            icon: "⇧",
            type: { key: "card.type.structureUpgrade" },
            name: { key: config.nameKey },
            desc: { key: config.descKey },
            count: { value: () => Math.max(0, getLevel() - 1), max: config.maxLevel - 1 },
            stats: [
                { label: { key: config.capacityLabel }, value: () => { const def = StructureRegistry.get(config.structureId); return formatGameNumber(def.capacityAtLevel(getLevel())) + " → " + formatGameNumber(def.capacityAtLevel(getTarget())); }, tone: "positive" },
                { label: { key: "card.stat.buildTime" }, value: () => formatDuration(Economy.getProjectInfo(config.structureId, "upgrade", getTarget()).seconds) },
                { label: { key: "card.stat.needsBuilder" }, value: { key: "card.value.yes" } }
            ],
            cost: () => { const values = Economy.getProjectInfo(config.structureId, "upgrade", getTarget()).cost; return { values, order: COST_ORDER.filter(resource => values[resource] && Big(values[resource]).isPositive()) }; },
            action: {
                label: { key: "button.upgrade" },
                missingLabel: { key: "button.missingResources" },
                preview: { kind: "upgrade", id: config.structureId, targetLevel: getTarget },
                run: () => startStructureProject(config.structureId, "upgrade", getTarget())
            },
            status: () => projectStatus(config.structureId, "upgrade", getTarget())
        };
    }
    CardBuilder.register("structures-basic", [
        {
            id: "housing",
            icon: "⌂",
            type: { key: "card.type.structureBasic" },
            name: { key: "structure.housing.name" },
            desc: { key: "structure.housing.desc" },
            count: { value: () => GameState.structures.housingCount },
            stats: [
                { label: { key: "card.stat.housing" }, value: () => `${formatGameNumber(Economy.getHousingUsed())} / ${formatGameNumber(Economy.getHousingCapacity())}`, tone: "positive" },
                { label: { key: "card.stat.perChamber" }, value: () => formatGameNumber(Economy.getHousingPerChamber()) },
                buildTimeStat("housing-chamber", "build")
            ],
            cost: buildCost("housing-chamber", ["food", "wood"]),
            action: buildAction("housing-chamber"),
            status: () => projectStatus("housing-chamber", "build")
        },
        {
            id: "mushroom-farm",
            icon: "❀",
            type: { key: "card.type.structureBasic" },
            name: { key: "structure.mushroomFarm.name" },
            desc: { key: "structure.mushroomFarm.desc" },
            count: { value: () => GameState.structures.mushroomFarmCount },
            stats: [
                { label: { key: "card.stat.foodProduction" }, value: () => `+${formatDecimal(BALANCE.mushroomFarm.foodPerSecond, 0)} [[F]]/s`, tone: "positive" },
                { label: { key: "card.stat.mushroomFarmTotalBonus" }, value: () => {
                    const flows = Economy.computeFlows();
                    const collectorBonus = Economy.getUnitNumber("collector") * BALANCE.collector.bonusPerCollector * (flows.efficiency.collector ?? 1);
                    const totalBonus = Economy.modifiers.getProductionBonus("mushroom-farm", "food") + collectorBonus;
                    return `+${formatDecimal(totalBonus * 100, 2)} %`;
                }, tone: "positive" },
                totalProductionStat("mushroom-farm", "food"),
                buildTimeStat("mushroom-farm", "build")
            ],
            cost: buildCost("mushroom-farm", ["food", "wood"]),
            action: buildAction("mushroom-farm"),
            status: () => projectStatus("mushroom-farm", "build")
        },
        {
            id: "woodcutters-hut",
            icon: "♧",
            type: { key: "card.type.structureBasic" },
            name: { key: "structure.woodcuttersHut.name" },
            desc: { key: "structure.woodcuttersHut.desc" },
            count: { value: () => GameState.structures.woodcuttersHutCount },
            stats: [
                { label: { key: "card.stat.woodProduction" }, value: () => `+${formatDecimal(BALANCE.woodcuttersHut.woodPerSecond, 1)} [[W]]/s`, tone: "positive", cardOrder: 0 },
                { label: { key: "card.stat.woodcuttersHutTotalBonus" }, value: () => `+${formatDecimal(Economy.modifiers.getProductionBonus("woodcutters-hut", "wood") * 100, 2)} %`, tone: "positive", cardOrder: 1 },
                { ...totalProductionStat("woodcutters-hut", "wood"), cardOrder: 2 },
                { ...buildTimeStat("woodcutters-hut", "build"), cardOrder: 3 }
            ],
            cost: buildCost("woodcutters-hut", ["food", "wood"]),
            action: buildAction("woodcutters-hut"),
            status: () => projectStatus("woodcutters-hut", "build")
        },
    ]);

    CardBuilder.register("structures-elite", [
        {
            id: "construction",
            icon: "⚒",
            type: { key: "card.type.structureElite" },
            name: { key: "structure.construction.name" },
            desc: { key: "structure.construction.desc" },
            count: { value: () => GameState.structures.constructionLevel, max: BALANCE.builder.maxBuilders },
            stats: [
                { label: { key: "card.stat.builderLimit" }, value: () => formatGameNumber(GameState.structures.constructionLevel), tone: "positive" },
                buildTimeStat("construction-chamber", "build")
            ],
            progressId: "progress-construction",
            cost: buildCost("construction-chamber"),
            action: buildAction("construction-chamber"),
            status: () =>
            {
                const level = Number(GameState.structures.constructionLevel) || 0;
                const unlockedLevel = Math.min(
                    BALANCE.builder.maxBuilders,
                    Math.max(1, Number(GameState.research.constructionChamberLevel) || 1)
                );

                // Erst die vollständig ausgebaute Baukammer gilt als errichtet.
                if (level >= BALANCE.builder.maxBuilders)
                {
                    return { state: "built", hint: { key: "status.elite.maxReached" } };
                }

                // Weitere Stufen werden einzeln durch Forschung freigeschaltet.
                if (level >= unlockedLevel)
                {
                    const info = { key: "status.requires.research" };
                    return { state: "locked", hint: info, reason: info };
                }

                return projectStatus("construction-chamber", "build");
            }
        },
        {
            id: "storage",
            icon: "⌂",
            type: { key: "card.type.structureElite" },
            name: { key: "structure.storage.name" },
            desc: { key: "structure.storage.desc" },
            count: { value: () => GameState.structures.storageCount, max: 1 },
            stats: [
                { label: { key: "card.stat.foodLimit" }, value: () => formatGameNumber(BALANCE.carriedOver.storageRoom.totalFoodCapacity), tone: "positive" },
                buildTimeStat("storage-room", "build")
            ],
            progressId: "progress-storage",
            cost: buildCost("storage-room"),
            action: buildAction("storage-room"),
            status: () => projectStatus("storage-room", "build")
        },
        {
            id: "nursery",
            icon: "⌂",
            type: { key: "card.type.structureElite" },
            name: { key: "structure.nursery.name" },
            desc: { key: "structure.nursery.desc" },
            count: { value: () => GameState.structures.nurseryCount, max: 1 },
            stats: [
                { label: { key: "card.stat.larvaeLimit" }, value: () => formatGameNumber(BALANCE.carriedOver.broodChamber.totalLarvaeCapacity), tone: "positive" },
                buildTimeStat("brood-chamber", "build")
            ],
            progressId: "progress-nursery",
            cost: buildCost("brood-chamber"),
            action: buildAction("brood-chamber"),
            status: () => projectStatus("brood-chamber", "build")
        },
        {
            id: "wood-chamber",
            icon: "▤",
            type: { key: "card.type.structureElite" },
            name: { key: "structure.woodChamber.name" },
            desc: { key: "structure.woodChamber.desc" },
            count: { value: () => GameState.structures.woodChamberCount, max: 1 },
            stats: [
                { label: { key: "card.stat.woodLimit" }, value: () => formatGameNumber(WOOD_CHAMBER_BASE_CAPACITY), tone: "positive" },
                buildTimeStat("wood-chamber", "build")
            ],
            progressId: "progress-wood-chamber",
            cost: buildCost("wood-chamber"),
            action: buildAction("wood-chamber"),
            status: () => projectStatus("wood-chamber", "build")
        },
        {
            id: "royal-chamber",
            icon: "♕",
            type: { key: "card.type.structureElite" },
            name: { key: "structure.royalChamber.name" },
            desc: { key: "structure.royalChamber.desc" },
            count: { value: () => GameState.structures.queenChamberLevel, max: BALANCE.queenChamber.maxLevel },
            stats: [
                {
                    label: { key: "card.stat.queenProductionBonus" },
                    value: () => `+${formatDecimal((GameState.structures.queenChamberCount > 0 ? BALANCE.getQueenChamberInfo(GameState.structures.queenChamberLevel).larvaeBonus : 0) * 100, 0)} %`,
                    tone: "positive"
                },
                {
                    label: { key: "card.stat.woodUpkeep" },
                    value: () => `${GameState.structures.queenChamberCount > 0 ? formatDecimal(BALANCE.getQueenChamberInfo(GameState.structures.queenChamberLevel).woodUpkeep, 0) : "0"} [[W]]/s`,
                    tone: "negative"
                },
                {
                    label: { key: "card.stat.buildTime" },
                    value: () => formatDuration(Economy.getProjectInfo(
                        "queen-chamber",
                        GameState.structures.queenChamberCount > 0 ? "upgrade" : "build",
                        GameState.structures.queenChamberCount > 0 ? getNextQueenChamberLevel() : undefined
                    ).seconds)
                },
                {
                    label: { key: "card.stat.specialBonus" },
                    value: () => GameState.structures.queenChamberLevel >= BALANCE.queenChamber.maxLevel
                        ? I18N.t("structure.royalChamber.special")
                        : "—"
                },
                {
                    label: { key: "card.stat.needsBuilder" },
                    value: () => {
                        const built = GameState.structures.queenChamberCount > 0;
                        const info = Economy.getProjectInfo("queen-chamber", built ? "upgrade" : "build", built ? getNextQueenChamberLevel() : undefined);
                        return formatGameNumber(info.requiredBuilders);
                    }
                }
            ],
            cost: () => {
                const built = GameState.structures.queenChamberCount > 0;
                const info = Economy.getProjectInfo("queen-chamber", built ? "upgrade" : "build", built ? getNextQueenChamberLevel() : undefined);
                return { values: info.cost, order: ["food", "ants", "queens", "larvae", "wood"].filter(resource => info.cost[resource] && Big(info.cost[resource]).isPositive()) };
            },
            action: {
                label: { key: "button.develop" },
                missingLabel: { key: "button.missingResources" },
                queueProgress: () => {
                    const kind = GameState.structures.queenChamberCount > 0 ? "upgrade" : "build";
                    const project = Economy.getProject("queen-chamber", kind);
                    return project ? { fraction: Economy.getProjectProgress("queen-chamber", kind), key: "button.develop" } : null;
                },
                run: () => GameState.structures.queenChamberCount > 0
                    ? startStructureProject("queen-chamber", "upgrade", getNextQueenChamberLevel())
                    : startStructureProject("queen-chamber", "build")
            },
            status: () => {
                if (GameState.structures.queenChamberCount <= 0) return projectStatus("queen-chamber", "build");
                if (GameState.structures.queenChamberLevel >= BALANCE.queenChamber.maxLevel) return { state: "max", hint: { key: "status.elite.maxReached" } };
                return projectStatus("queen-chamber", "upgrade", getNextQueenChamberLevel());
            }
        }
    ]);

    CardBuilder.register("structures-upgrades", [
        {
            id: "housing-upgrade",
            icon: "⇧",
            type: { key: "card.type.structureUpgrade" },
            name: { key: "structure.housingUpgrade.name" },
            desc: { key: "structure.housingUpgrade.desc" },
            count: { value: () => Math.max(0, GameState.structures.housingLevel - 1), max: BALANCE.housing.maxLevel - 1 },
            stats: [
                { label: { key: "card.stat.perChamber" }, value: () => `${formatGameNumber(Economy.getHousingPerChamber())} → ${formatGameNumber(StructureRegistry.get("housing-chamber").housingCapacity(getNextHousingUpgradeTarget()))}`, tone: "positive" },
                {
                    label: { key: "card.stat.buildTime" },
                    value: () => GameState.structures.housingLevel >= BALANCE.housing.maxLevel
                        ? "—"
                        : formatDuration(Economy.getProjectInfo("housing-chamber", "upgrade", getNextHousingUpgradeTarget()).seconds)
                },
                { label: { key: "card.stat.needsBuilder" }, value: { key: "card.value.yes" } }
            ],
            progressId: "progress-housing-upgrade",
            cost: () => ({
                values: GameState.structures.housingLevel >= BALANCE.housing.maxLevel
                    ? {}
                    : Economy.getProjectInfo("housing-chamber", "upgrade", getNextHousingUpgradeTarget()).cost,
                order: ["food"]
            }),
            action: {
                label: { key: "button.upgrade" },
                missingLabel: { key: "button.missingResources" },
                preview: { kind: "upgrade", id: "housing-chamber", targetLevel: getNextHousingUpgradeTarget },
                run: () => startStructureProject("housing-chamber", "upgrade", getNextHousingUpgradeTarget())
            },
            status: () => GameState.structures.housingLevel >= BALANCE.housing.maxLevel
                ? { state: "max", hint: { key: "status.elite.maxReached" } }
                : projectStatus("housing-chamber", "upgrade", getNextHousingUpgradeTarget())
        },
        createCapacityUpgradeCard({ id: "storage-room-upgrade", structureId: "storage-room", levelKey: "storageRoomLevel", maxLevel: 10, nameKey: "structure.storageUpgrade.name", descKey: "structure.storageUpgrade.desc", capacityLabel: "card.stat.foodLimit", resource: "food" }),
        createCapacityUpgradeCard({ id: "brood-chamber-upgrade", structureId: "brood-chamber", levelKey: "broodChamberLevel", maxLevel: 10, nameKey: "structure.broodUpgrade.name", descKey: "structure.broodUpgrade.desc", capacityLabel: "card.stat.larvaeLimit", resource: "larvae" }),
        createCapacityUpgradeCard({ id: "wood-chamber-upgrade", structureId: "wood-chamber", levelKey: "woodChamberLevel", maxLevel: 10, nameKey: "structure.woodChamberUpgrade.name", descKey: "structure.woodChamberUpgrade.desc", capacityLabel: "card.stat.woodLimit", resource: "wood" })
    ]);
})();
