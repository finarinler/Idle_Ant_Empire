/* Erfolg: Königliche Gemächer */

registerAchievement({
    category: "build",
    id: "queenChamberThirty",
    order: 427,
    getProgress: () => ({
        current: GameState.structures.queenChamberLevel,
        goal: 30
    })
});
