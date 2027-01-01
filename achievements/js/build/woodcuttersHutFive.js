/* Erfolg: 5 Holzfällerhütten */

registerAchievement({
    category: "build",
    id: "woodcuttersHutFive",
    order: 415,
    getProgress: () => ({
        current: GameState.structures.woodcuttersHutCount,
        goal: 5
    })
});
