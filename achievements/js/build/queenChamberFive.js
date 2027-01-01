/* Erfolg: Erste Erweiterung */

registerAchievement({
    category: "build",
    id: "queenChamberFive",
    order: 424,
    getProgress: () => ({
        current: GameState.structures.queenChamberLevel,
        goal: 5
    })
});
