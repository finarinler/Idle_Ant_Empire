/* Erfolg: Pilzfarm-Imperium */

registerAchievement({
    category: "build",
    id: "mushroomFarmTwentyFive",
    order: 413,
    getProgress: () => ({
        current: GameState.structures.mushroomFarmCount,
        goal: 25
    })
});
