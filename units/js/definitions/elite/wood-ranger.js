/* =========================
    Waldläufer (Definition)
    Maximal 1. Wird durch den Erfolg für 10 Holzfällerhütten freigeschaltet.
    Ermöglicht später Holzexpeditionen; diese werden ausschließlich manuell gestartet.
    Rekrutierungskosten und Ausbildungszeit entsprechen der Kundschafterin.
========================= */

UnitRegistry.register({
    deathImmune: true,
    id: "wood-ranger",
    nameKey: "unit.woodRanger.name",
    store: { kind: "number", section: "eliteUnits", key: "woodRangerCount" },
    housing: 5,
    maxCount: BALANCE.woodRanger.maxCount,

    consumption: [
        { resource: "food", rate: BALANCE.upkeep["wood-ranger"], kind: "survival" },
        { resource: "larvae", rate: BALANCE.woodRangerLarvaeUpkeepPerSecond, kind: "survival" }
    ],
    production: [],
    refund: { food: BALANCE.refunds["wood-ranger"] },

    requirement: () => GameState.achievements.woodcuttersHutTen
        ? null
        : { key: "status.scout.needAchievement", params: { achievement: { key: "achievement.woodcuttersHutTen.title" } } },

    recruit: {
        getCost: () => BALANCE.carriedOver.scout.cost,
        announce: true,
        messageKey: "status.woodRanger.trained"
    }
});
