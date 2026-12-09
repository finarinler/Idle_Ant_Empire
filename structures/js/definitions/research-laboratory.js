/* Forschungsgebäude: Labor */
StructureRegistry.register({
    id: "research-laboratory",
    nameKey: "research.science.lab.name",
    store: { section: "structures", key: "researchLaboratoryCount" },
    maxCount: BALANCE.researchBuildings.laboratory.maxCount,
    // Das erste Labor ist verfügbar; weitere benötigen ihre jeweilige Forschungsfreigabe.
    unlockedCount: () => Math.min(BALANCE.researchBuildings.laboratory.maxCount, Math.max(1, Number(GameState.research.researchLaboratoryLevel) || 1)),
    production: [{ resource: "researchPoints", rate: BALANCE.researchBuildings.laboratory.researchPointsPerSecond }],
    build: {
        requiresBuilder: true,
        getInfo: () => BALANCE.getResearchBuildingBuildInfo("laboratory", GameState.structures.researchLaboratoryCount + 1)
    }
});
