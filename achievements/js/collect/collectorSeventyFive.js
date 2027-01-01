/* Erfolg: Sammler-Meilenstein 75 */

registerAchievement({
    category: "units",
    unitGroupOrder: 3,
    id: "collector75",
    order: 215,
    getProgress: () => ({ current: GameState.resources.collectors, goal: 75 })
});
