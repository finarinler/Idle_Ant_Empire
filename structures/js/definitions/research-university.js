/* Forschungsgebäude: Universität */
StructureRegistry.register({
    id: "research-university",
    nameKey: "research.science.university.name",
    store: { section: "structures", key: "researchUniversityCount" },
    maxCount: BALANCE.researchBuildings.university.maxCount,
    // Die erste Universität benötigt bereits eine Forschungsfreigabe.
    unlockedCount: () => Math.min(BALANCE.researchBuildings.university.maxCount, Math.max(0, Number(GameState.research.researchUniversityLevel) || 0)),
    production: [{ resource: "researchPoints", rate: BALANCE.researchBuildings.university.researchPointsPerSecond }],
    build: {
        requiresBuilder: true,
        getInfo: () => BALANCE.getResearchBuildingBuildInfo("university", GameState.structures.researchUniversityCount + 1)
    }
});
