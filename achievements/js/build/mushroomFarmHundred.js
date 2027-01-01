/* Erfolg: Pilzfarm-Magnat */

registerAchievement({
    category: "build",
    id: "mushroomFarmHundred",
    order: 416,
    getProgress: () => ({ current: GameState.structures.mushroomFarmCount, goal: 100 })
});
