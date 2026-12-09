/* Forschungsgebäude: Schule */
StructureRegistry.register({
    id: "research-school",
    nameKey: "research.science.school.name",
    store: { section: "structures", key: "researchSchoolCount" },
    maxCount: BALANCE.researchBuildings.school.maxCount,
    production: [{ resource: "researchPoints", rate: BALANCE.researchBuildings.school.researchPointsPerSecond }],
    build: {
        requiresBuilder: true,
        getInfo: () => BALANCE.getResearchBuildingBuildInfo("school", GameState.structures.researchSchoolCount + 1)
    }
});
