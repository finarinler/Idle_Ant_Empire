/* =========================
    Vorratshüterin (Definition)
    Basiswirkung: verdoppelt die dann geltende Nahrungslagerkapazität.
    Verbraucht 5 Nahrung/s (Überlebensressource) und 10 Wohnraum. Maximal 5.
    Die Freischaltung weiterer Exemplare erfolgt stufenweise über den Forschungsbaum.
    
    Kosten und Steigerung sind zentral in BALANCE.carriedOver.storageKeeper festgelegt.
========================= */

UnitRegistry.register({
    deathImmune: true,
    id: "storage-keeper",
    nameKey: "unit.storageGuardian.name",
    store: { kind: "number", section: "eliteUnits", key: "storageGuardianCount" },
    housing: 10,
    maxCount: BALANCE.carriedOver.storageKeeper.maxCount,
    unlockedCount: () => {
        const completed = GameState.research?.skillTree?.completedNodes || [];
        return 1 + [2, 3, 4, 5].filter(number => completed.includes("foodKeeperUnlock" + number)).length;
    },

    consumption: [
        { resource: "food", rate: BALANCE.upkeep["storage-keeper"], kind: "survival" },
        { resource: "larvae", rate: BALANCE.eliteLarvaeUpkeepPerSecond, kind: "survival" }
    ],
    production: [],
    capacityEffects: [{ resource: "food", type: "doubling" }],
    refund: { food: BALANCE.refunds["storage-keeper"] },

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
            BALANCE.carriedOver.storageKeeper.baseCost,
            BALANCE.carriedOver.storageKeeper.multiplier,
            GameState.eliteUnits.storageGuardianCount || 0
        ),
        announce: true,
        messageKey: "status.storageGuardian.trained"
    }
});
