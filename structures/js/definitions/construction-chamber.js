/* =========================
    Baukammer (Definition)
    Von Spielbeginn an verfügbar. Stufe 1 erlaubt 1 Baumeister, jede weitere Stufe
    einen weiteren (maximal Stufe 10). Kosten steigen je Stufe um 50 %.
========================= */

StructureRegistry.register({
    id: "construction-chamber",
    nameKey: "structure.construction.name",
    store: { section: "structures", key: "constructionLevel" },
    // Das technische Maximum bleibt konstant; die Forschungsfreigabe wird separat geprüft,
    // damit gesperrte weitere Baukammern als Forschungsvoraussetzung angezeigt werden.
    maxCount: BALANCE.builder.maxBuilders,
    unlockedCount: () => Math.min(BALANCE.builder.maxBuilders, Math.max(1, Number(GameState.research.constructionChamberLevel) || 1)),

    build: {
        requiresBuilder: BALANCE.provisional.requiresBuilder.constructionChamber,
        getInfo: () => ({
            cost: BALANCE.getConstructionChamberBuildCost(Economy.getStructureNumber("construction-chamber") + 1),
            seconds: BALANCE.provisional.constructionChamber.buildSecondsByCount[Math.min(BALANCE.builder.maxBuilders, Economy.getStructureNumber("construction-chamber") + 1) - 1]
        })
    }
});
