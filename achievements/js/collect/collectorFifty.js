/* Erfolg: Sammler-Meilenstein 50 */

registerAchievement({
    category: "units",
    unitGroupOrder: 3,
    id: "collector50",
    order: 214,
    getProgress: () => ({ current: GameState.resources.collectors, goal: 50 })
});
