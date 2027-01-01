/* Erfolg: 5 Holzfällerhütten */

registerAchievement({
    category: "build",
    id: "woodcuttersHutFive",
    order: 417,
    getProgress: () => ({
        current: GameState.structures.woodcuttersHutCount,
        goal: 5
    })
});
