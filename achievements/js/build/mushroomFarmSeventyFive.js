/* Erfolg: Pilzfarm-Großbetrieb */

registerAchievement({
    category: "build",
    id: "mushroomFarmSeventyFive",
    order: 415,
    getProgress: () => ({ current: GameState.structures.mushroomFarmCount, goal: 75 })
});
