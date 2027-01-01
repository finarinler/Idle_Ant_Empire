/* Erfolg: Königliche Residenz */

registerAchievement({
    category: "build",
    id: "queenChamberFifty",
    order: 428,
    getProgress: () => ({
        current: GameState.structures.queenChamberLevel,
        goal: 50
    })
});
