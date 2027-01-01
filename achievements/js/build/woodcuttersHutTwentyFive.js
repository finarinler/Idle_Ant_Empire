/* Erfolg: 25 Holzfällerhütten – schaltet den Waldläufer frei */

registerAchievement({
    category: "build",
    id: "woodcuttersHutTwentyFive",
    order: 419,
    getProgress: () => ({
        current: GameState.structures.woodcuttersHutCount,
        goal: 25
    })
});
