/* Erfolg: Pilzfarm-Pionier */

registerAchievement({
    category: "build",
    id: "mushroomFarmTen",
    order: 411,
    getProgress: () => ({
        current: GameState.structures.mushroomFarmCount,
        goal: 10
    })
});
