/* Erfolg: Pilzfarm-Meister */

registerAchievement({
    category: "build",
    id: "mushroomFarmFifty",
    order: 413,
    getProgress: () => ({ current: GameState.structures.mushroomFarmCount, goal: 50 })
});
