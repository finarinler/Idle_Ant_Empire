/* Erfolg: Pilzfarm-Legende */

registerAchievement({
    category: "build",
    id: "mushroomFarmTwoFifty",
    order: 417,
    getProgress: () => ({ current: GameState.structures.mushroomFarmCount, goal: 250 })
});
