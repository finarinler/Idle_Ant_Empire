/* Erfolg: Königlicher Palast */

registerAchievement({
    category: "build",
    id: "queenChamberSeventyFive",
    order: 429,
    getProgress: () => ({
        current: GameState.structures.queenChamberLevel,
        goal: 75
    })
});
