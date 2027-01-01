/* Erfolg: 15 Holzfällerhütten */

registerAchievement({
    category: "build",
    id: "woodcuttersHutFifteen",
    order: 418,
    getProgress: () => ({
        current: GameState.structures.woodcuttersHutCount,
        goal: 15
    })
});
