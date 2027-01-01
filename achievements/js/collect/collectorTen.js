/* Erfolg: Sammler-Meilenstein 10 */

registerAchievement({
    category: "units",
    unitGroupOrder: 3,
    id: "collector10",
    order: 211,
    getProgress: () => ({ current: GameState.resources.collectors, goal: 10 })
});
