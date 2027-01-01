/* Erfolg: 50 Holzfällerhütten */

registerAchievement({
    category: "build",
    id: "woodcuttersHutFifty",
    order: 427,
    getProgress: () => ({
        current: GameState.structures.woodcuttersHutCount,
        goal: 50
    })
});
