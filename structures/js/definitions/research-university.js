/* Forschungsgebäude: Universität */
StructureRegistry.register({
    id: "research-university",
    nameKey: "research.science.university.name",
    store: { section: "structures", key: "researchUniversityCount" },
    maxCount: BALANCE.researchBuildings.university.maxCount,
    requirement: () => GameState.research.universityUnlocked === true ? null : { key: "status.requires.research" },
    production: [{ resource: "researchPoints", rate: BALANCE.researchBuildings.university.researchPointsPerSecond }],
    build: {
        requiresBuilder: true,
        getInfo: () => BALANCE.getResearchBuildingBuildInfo("university", GameState.structures.researchUniversityCount + 1)
    }
});
