/* Erfolg: Zehn Holzfällerhütten */

registerAchievement({
    category: "build",
    id: "woodcuttersHutTen",
    order: 418,
    getProgress: () => ({
        current: GameState.structures.woodcuttersHutCount,
        goal: 10
    })
});
