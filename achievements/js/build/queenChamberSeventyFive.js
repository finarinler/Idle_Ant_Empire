/* Erfolg: Königlicher Palast */

registerAchievement({
    category: "build",
    id: "queenChamberSeventyFive",
    order: 425,
    getProgress: () => ({
        current: GameState.structures.queenChamberLevel,
        goal: 75
    })
});
