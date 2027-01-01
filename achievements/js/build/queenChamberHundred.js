/* Erfolg: Königinnen-Sanktum */

registerAchievement({
    category: "build",
    id: "queenChamberHundred",
    order: 430,
    getProgress: () => ({
        current: GameState.structures.queenChamberLevel,
        goal: 100
    })
});
