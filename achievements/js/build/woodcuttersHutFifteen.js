/* Erfolg: 15 Holzfällerhütten */

registerAchievement({
    category: "build",
    id: "woodcuttersHutFifteen",
    order: 419,
    getProgress: () => ({
        current: GameState.structures.woodcuttersHutCount,
        goal: 15
    })
});
