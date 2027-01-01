/* Erfolg: Pilzfarm-Neuling */

registerAchievement({
    category: "build",
    id: "mushroomFarmFive",
    order: 410,
    getProgress: () => ({ current: GameState.structures.mushroomFarmCount, goal: 5 })
});
