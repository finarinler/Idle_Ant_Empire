/* Erfolg: 100 Holzfällerhütten */

registerAchievement({
    category: "build",
    id: "woodcuttersHutHundred",
    order: 422,
    getProgress: () => ({
        current: GameState.structures.woodcuttersHutCount,
        goal: 100
    })
});
