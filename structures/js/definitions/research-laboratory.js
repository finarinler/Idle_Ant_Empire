/* Forschungsgebäude: Labor */
StructureRegistry.register({
    id: "research-laboratory",
    nameKey: "research.science.lab.name",
    store: { section: "structures", key: "researchLaboratoryCount" },
    maxCount: BALANCE.researchBuildings.laboratory.maxCount,
    // Das erste Labor benötigt bereits eine Forschungsfreigabe.
    unlockedCount: () => Math.min(BALANCE.researchBuildings.laboratory.maxCount, Math.max(0, Number(GameState.research.researchLaboratoryLevel) || 0)),
    production: [{ resource: "researchPoints", rate: BALANCE.researchBuildings.laboratory.researchPointsPerSecond }],
    build: {
        requiresBuilder: true,
        getInfo: () => BALANCE.getResearchBuildingBuildInfo("laboratory", GameState.structures.researchLaboratoryCount + 1)
    }
});
