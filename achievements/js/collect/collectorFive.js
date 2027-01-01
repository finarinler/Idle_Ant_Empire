/* Erfolg: Sammler-Meilenstein 5 */

registerAchievement({
    category: "units",
    unitGroupOrder: 3,
    id: "collector5",
    order: 210,
    getProgress: () => ({ current: GameState.resources.collectors, goal: 5 })
});
