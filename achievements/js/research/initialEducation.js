/* Erfolg: Anfängliche Bildung */

registerAchievement({
    category: "research",
    id: "initialEducation",
    order: 518,
    epReward: 10,
    getProgress: () => ({
        current: GameState.structures.researchSchoolCount,
        goal: 1
    }),
    onUnlock: (restored) =>
    {
        if (restored) return;
        GameState.resources.researchPoints = GameState.resources.researchPoints.add(100);
        if (typeof updateResources === "function") updateResources();
        if (typeof saveGame === "function") saveGame();
    }
});
