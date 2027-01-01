/* Erfolg: Königliche Gemächer */

registerAchievement({
    category: "build",
    id: "queenChamberThirty",
    order: 423,
    getProgress: () => ({
        current: GameState.structures.queenChamberLevel,
        goal: 30
    })
});
