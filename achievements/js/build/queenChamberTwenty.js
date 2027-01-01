/* Erfolg: Wachsende Königinnenkammer */

registerAchievement({
    category: "build",
    id: "queenChamberTwenty",
    order: 426,
    getProgress: () => ({
        current: GameState.structures.queenChamberLevel,
        goal: 20
    })
});
