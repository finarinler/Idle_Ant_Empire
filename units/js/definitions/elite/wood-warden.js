/* =========================
    Holzwart (Definition)
    Verdoppelt die Holzlagerkapazität.
    Kosten und Steigerung entsprechen der Vorrats-Hüterin; Ausbildungszeiten sind zentral konfiguriert.
========================= */

UnitRegistry.register({
    deathImmune: true,
    id: "wood-warden",
    nameKey: "unit.woodWarden.name",
    store: { kind: "number", section: "eliteUnits", key: "woodWardenCount" },
    housing: 10,
    maxCount: BALANCE.carriedOver.woodWarden.maxCount,
    unlockedCount: () => {
        const completed = GameState.research?.skillTree?.completedNodes || [];
        return 1 + [2, 3, 4, 5].filter(number => completed.includes("woodWardenUnlock" + number)).length;
    },

    consumption: [
        { resource: "food", rate: BALANCE.upkeep["wood-warden"], kind: "survival" },
        { resource: "larvae", rate: BALANCE.eliteLarvaeUpkeepPerSecond, kind: "survival" }
    ],
    production: [],
    capacityEffects: [{ resource: "wood", type: "doubling" }],
    refund: { food: BALANCE.refunds["wood-warden"] },

    requirement: () =>
    {
        if (!GameState.achievements.buildColony) {
            return { key: "status.scout.needAchievement", params: { achievement: { key: "achievement.buildColony.title" } } };
        }
        const missing = [];
        if (!(GameState.structures.storageCount > 0)) { missing.push("structure.storage.name"); }
        if (!(GameState.structures.nurseryCount > 0)) { missing.push("structure.nursery.name"); }
        if (!(GameState.structures.woodChamberCount > 0)) { missing.push("structure.woodChamber.name"); }
        return missing.length
            ? { text: missing.map(key => I18N.t("status.requires.structure", { structure: I18N.t(key) })).join(" ") }
            : null;
    },

    recruit: {
        getCost: () => getScaledCost(
            BALANCE.carriedOver.woodWarden.baseCost,
            BALANCE.carriedOver.woodWarden.multiplier,
            GameState.eliteUnits.woodWardenCount || 0
        ),
        announce: true,
        messageKey: "status.woodWarden.trained"
    }
});
