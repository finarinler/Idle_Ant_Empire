/* Erfolg: Pilzfarm-Meister */

registerAchievement({
    category: "build",
    id: "mushroomFarmFifty",
    order: 414,
    getProgress: () => ({ current: GameState.structures.mushroomFarmCount, goal: 50 })
});
