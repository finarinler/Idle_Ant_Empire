/* Erfolg: Erste Erweiterung */

registerAchievement({
    category: "build",
    id: "queenChamberFive",
    order: 420,
    getProgress: () => ({
        current: GameState.structures.queenChamberLevel,
        goal: 5
    })
});
