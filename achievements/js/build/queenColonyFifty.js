/* Erfolg: Königinnenherrschaft */

registerAchievement({
    category: "units",
    unitGroupOrder: 2,
    id: "queenColonyFifty",
    order: 408,
    getProgress: () => ({
        current: GameState.resources.queens,
        goal: 50
    })
});
