/* Forschungsgebäude: Universität */
StructureRegistry.register({
    id: "research-university",
    nameKey: "research.science.university.name",
    store: { section: "structures", key: "researchUniversityCount" },
    maxCount: BALANCE.researchBuildings.university.maxCount,
    // Die erste Universität ist verfügbar; weitere benötigen ihre jeweilige Forschungsfreigabe.
    unlockedCount: () => Math.min(BALANCE.researchBuildings.university.maxCount, Math.max(1, Number(GameState.research.researchUniversityLevel) || 1)),
    production: [{ resource: "researchPoints", rate: BALANCE.researchBuildings.university.researchPointsPerSecond }],
    build: {
        requiresBuilder: true,
        getInfo: () => BALANCE.getResearchBuildingBuildInfo("university", GameState.structures.researchUniversityCount + 1)
    }
});
