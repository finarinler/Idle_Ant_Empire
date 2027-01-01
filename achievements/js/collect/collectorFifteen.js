/* Erfolg: Sammler-Meilenstein 15 */

registerAchievement({
    category: "units",
    unitGroupOrder: 3,
    id: "collector15",
    order: 212,
    getProgress: () => ({ current: GameState.resources.collectors, goal: 15 })
});
