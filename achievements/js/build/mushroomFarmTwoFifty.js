/* Erfolg: Pilzfarm-Legende */

registerAchievement({
    category: "build",
    id: "mushroomFarmTwoFifty",
    order: 415,
    getProgress: () => ({ current: GameState.structures.mushroomFarmCount, goal: 250 })
});
