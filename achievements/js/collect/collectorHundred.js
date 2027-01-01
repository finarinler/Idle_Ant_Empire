/* Erfolg: Sammler-Meilenstein 100 */

registerAchievement({
    category: "units",
    unitGroupOrder: 3,
    id: "collector100",
    order: 216,
    getProgress: () => ({ current: GameState.resources.collectors, goal: 100 })
});
