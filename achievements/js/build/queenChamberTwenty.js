/* Erfolg: Wachsende Königinnenkammer */

registerAchievement({
    category: "build",
    id: "queenChamberTwenty",
    order: 422,
    getProgress: () => ({
        current: GameState.structures.queenChamberLevel,
        goal: 20
    })
});
