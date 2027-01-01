/* Erfolg: Sammler-Meilenstein 250 */

registerAchievement({
    category: "units",
    unitGroupOrder: 3,
    id: "collector250",
    order: 217,
    getProgress: () => ({ current: GameState.resources.collectors, goal: 250 })
});
