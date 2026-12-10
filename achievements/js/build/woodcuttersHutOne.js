/* Erfolg: Erste Holzfällerhütte */

registerAchievement({
    category: "build",
    id: "woodcuttersHutOne",
    order: 416,
    getProgress: () => ({
        current: GameState.structures.woodcuttersHutCount,
        goal: 1
    })
});
