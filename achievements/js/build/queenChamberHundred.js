/* Erfolg: Königinnen-Sanktum */

registerAchievement({
    category: "build",
    id: "queenChamberHundred",
    order: 426,
    getProgress: () => ({
        current: GameState.structures.queenChamberLevel,
        goal: 100
    })
});
