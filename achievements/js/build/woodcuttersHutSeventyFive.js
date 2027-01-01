/* Erfolg: 75 Holzfällerhütten */

registerAchievement({
    category: "build",
    id: "woodcuttersHutSeventyFive",
    order: 422,
    getProgress: () => ({
        current: GameState.structures.woodcuttersHutCount,
        goal: 75
    })
});
