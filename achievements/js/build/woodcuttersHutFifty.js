/* Erfolg: 50 Holzfällerhütten */

registerAchievement({
    category: "build",
    id: "woodcuttersHutFifty",
    order: 421,
    getProgress: () => ({
        current: GameState.structures.woodcuttersHutCount,
        goal: 50
    })
});
