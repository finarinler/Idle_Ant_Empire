/* Erfolg: 100 Holzfällerhütten */

registerAchievement({
    category: "build",
    id: "woodcuttersHutHundred",
    order: 423,
    getProgress: () => ({
        current: GameState.structures.woodcuttersHutCount,
        goal: 100
    })
});
