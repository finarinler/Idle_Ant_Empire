/* Erfolg: Holzfäller-Siedlung – schaltet den Waldläufer frei */

registerAchievement({
    category: "build",
    id: "woodcuttersHutTen",
    order: 417,
    getProgress: () => ({
        current: GameState.structures.woodcuttersHutCount,
        goal: 10
    })
});
