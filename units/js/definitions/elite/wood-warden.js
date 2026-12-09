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
    unlockedCount: () => BALANCE.provisional.unlockedByResearch.woodWarden,

    consumption: [
        { resource: "food", rate: BALANCE.upkeep["wood-warden"], kind: "survival" },
        { resource: "larvae", rate: BALANCE.eliteLarvaeUpkeepPerSecond, kind: "survival" }
    ],
    production: [],
    capacityEffects: [{ resource: "wood", type: "doubling" }],
    refund: { food: BALANCE.refunds["wood-warden"] },

    requirement: () => (GameState.structures.storageCount > 0
        && GameState.structures.nurseryCount > 0
        && GameState.structures.woodChamberCount > 0)
        ? null
        : { key: "status.elite.requirements" },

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
