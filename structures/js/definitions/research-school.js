/* Forschungsgebäude: Schule */
StructureRegistry.register({
    id: "research-school",
    nameKey: "research.science.school.name",
    store: { section: "structures", key: "researchSchoolCount" },
    maxCount: BALANCE.researchBuildings.school.maxCount,
    unlockedCount: () => Math.min(BALANCE.researchBuildings.school.maxCount, Math.max(1, Number(GameState.research.researchSchoolLevel) || 1)),
    production: [{ resource: "researchPoints", rate: BALANCE.researchBuildings.school.researchPointsPerSecond }],
    build: {
        requiresBuilder: true,
        getInfo: () => BALANCE.getResearchBuildingBuildInfo("school", GameState.structures.researchSchoolCount + 1)
    }
});
