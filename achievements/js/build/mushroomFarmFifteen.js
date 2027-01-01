/* Erfolg: Pilzfarm-Ausbau */

registerAchievement({
    category: "build",
    id: "mushroomFarmFifteen",
    order: 412,
    getProgress: () => ({ current: GameState.structures.mushroomFarmCount, goal: 15 })
});
