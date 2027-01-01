/* Erfolg: Königliche Residenz */

registerAchievement({
    category: "build",
    id: "queenChamberFifty",
    order: 424,
    getProgress: () => ({
        current: GameState.structures.queenChamberLevel,
        goal: 50
    })
});
