/* Erfolg: Bau der Kolonie */

registerAchievement({
    category: "build",
    id: "buildColony",
    order: 410,
    getProgress: () => ({
        current: (GameState.structures.hasStorage ? 1 : 0) + (GameState.structures.hasNursery ? 1 : 0),
        goal: 2
    }),
    onUnlock: (restored) => unlockEliteUI(restored)
});
