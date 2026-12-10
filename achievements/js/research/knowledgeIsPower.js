/* Erfolg: Wissen ist Macht */

registerAchievement({
    category: "basic",
    id: "knowledgeIsPower",
    order: 517,
    getProgress: () =>
    {
        const guardians = Math.min(GameState.eliteUnits.storageGuardianCount, 1);
        const nurses = Math.min(GameState.eliteUnits.grandNurseCount, 1);
        const woodWardens = Math.min(GameState.eliteUnits.woodWardenCount, 1);

        return {
            current: guardians + nurses + woodWardens,
            goal: 3,
            textKey: "achievement.knowledgeIsPower.progress",
            textParams: { guardians, nurses, woodWardens }
        };
    },
    onUnlock: () => {}
});
