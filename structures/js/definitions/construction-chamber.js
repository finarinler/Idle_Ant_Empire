/* =========================
    Baukammer (Definition)
    Von Spielbeginn an verfügbar. Stufe 1 erlaubt 1 Baumeister, jede weitere Stufe
    einen weiteren (maximal Stufe 10). Kosten und Bauzeiten bleiben unverändert.
========================= */

StructureRegistry.register({
    id: "construction-chamber",
    nameKey: "structure.construction.name",
    store: { section: "structures", key: "constructionLevel" },
    // Die nächste Baukammer wird erst nach ihrer jeweiligen Forschung freigeschaltet.
    maxCount: BALANCE.builder.maxBuilders,

    build: {
        requiresBuilder: BALANCE.provisional.requiresBuilder.constructionChamber,
        getInfo: () => ({
            cost: BALANCE.provisional.constructionChamber.cost,
            seconds: BALANCE.provisional.constructionChamber.buildSecondsByCount[Math.min(BALANCE.builder.maxBuilders, Economy.getStructureNumber("construction-chamber") + 1) - 1]
        })
    }
});
