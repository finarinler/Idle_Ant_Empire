/* Erfolg: Königlicher Ausbau */

registerAchievement({
    category: "build",
    id: "queenChamberTen",
    order: 421,
    getProgress: () => ({
        current: GameState.structures.queenChamberLevel,
        goal: 10
    })
});
