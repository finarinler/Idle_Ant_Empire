/* Forschungsgebäude: Labor */
StructureRegistry.register({
    id: "research-laboratory",
    nameKey: "research.science.lab.name",
    store: { section: "structures", key: "researchLaboratoryCount" },
    maxCount: BALANCE.researchBuildings.laboratory.maxCount,
    requirement: () => GameState.research.laboratoryUnlocked === true ? null : { key: "status.requires.research" },
    production: [{ resource: "researchPoints", rate: BALANCE.researchBuildings.laboratory.researchPointsPerSecond }],
    build: {
        requiresBuilder: true,
        getInfo: () => BALANCE.getResearchBuildingBuildInfo("laboratory", GameState.structures.researchLaboratoryCount + 1)
    }
});
