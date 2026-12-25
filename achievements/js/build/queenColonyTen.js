/* Erfolg: Königinnenkolonie */

registerAchievement({
    category: "units",
    unitGroupOrder: 2,
    id: "queenColonyTen",
    order: 401,
    getProgress: () => ({
        current: GameState.resources.queens,
        goal: 10
    })
});
