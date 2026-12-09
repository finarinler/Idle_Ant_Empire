/* =========================
    Baukammer (Definition)
    Von Spielbeginn an verfügbar. Stufe 1 erlaubt 1 Baumeister, jede weitere Stufe
    einen weiteren (maximal Stufe 10). Kosten steigen je Stufe um 50 %.
========================= */

StructureRegistry.register({
    id: "construction-chamber",
    nameKey: "structure.construction.name",
    store: { section: "structures", key: "constructionLevel" },
    // Stufe 1 ist sofort verfügbar; weitere Stufen werden später über Forschung freigeschaltet.
    maxCount: () => Math.min(BALANCE.builder.maxBuilders, Math.max(1, Number(GameState.research.constructionChamberLevel) || 1)),

    build: {
        requiresBuilder: BALANCE.provisional.requiresBuilder.constructionChamber,
        getInfo: () => ({
            cost: BALANCE.getConstructionChamberBuildCost(Economy.getStructureNumber("construction-chamber") + 1),
            seconds: BALANCE.provisional.constructionChamber.buildSecondsByCount[Math.min(BALANCE.builder.maxBuilders, Economy.getStructureNumber("construction-chamber") + 1) - 1]
        })
    }
});
