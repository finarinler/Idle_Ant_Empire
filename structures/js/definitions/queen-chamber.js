/* Königinnenkammer */

StructureRegistry.register({
    id: "queen-chamber",
    nameKey: "structure.royalChamber.name",
    store: { section: "structures", key: "queenChamberCount" },
    maxCount: 1,
    consumption: [{
        resource: "wood",
        rate: () => BALANCE.getQueenChamberInfo(GameState.structures.queenChamberLevel).woodUpkeep,
        enabled: () => GameState.structures.queenChamberCount > 0
    }],

    build: {
        requiresBuilder: true,
        getInfo: () => BALANCE.getQueenChamberInfo(1)
    },

    upgrade: {
        configured: true,
        requiresBuilder: true,
        levelKey: "queenChamberLevel",
        maxLevel: BALANCE.queenChamber.maxLevel,
        getUnlockedLevel: () => BALANCE.queenChamber.maxLevel,
        getInfo: targetLevel => BALANCE.getQueenChamberInfo(
            Math.max(1, Math.min(BALANCE.queenChamber.maxLevel, Math.floor(Number(targetLevel) || GameState.structures.queenChamberLevel + 1)))
        )
    }
});
