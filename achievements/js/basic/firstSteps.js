/* Erfolg: Erste Schritte */

registerAchievement({
    category: "basic",
    id: "firstSteps",
    order: 100,
    getProgress: () => ({
        current: GameState.stats.expeditionsCount,
        goal: 5
    })
});
