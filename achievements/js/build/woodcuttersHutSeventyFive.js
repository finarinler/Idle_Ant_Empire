/* Erfolg: 75 Holzfällerhütten */

registerAchievement({
    category: "build",
    id: "woodcuttersHutSeventyFive",
    order: 428,
    getProgress: () => ({
        current: GameState.structures.woodcuttersHutCount,
        goal: 75
    })
});
