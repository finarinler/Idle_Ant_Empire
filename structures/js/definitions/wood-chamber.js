/* =========================
    Holzkammer (Definition)
    Stufe 1 setzt die Holzkapazität auf 7.500 W.
    Neun weitere Ausbaustufen erhöhen das Lager jeweils um 7.500 W.
    Freischaltung der Ausbaustufen erfolgt wie bei Vorrats- und Brutkammer über Forschung.
    Baukosten und Bauzeit entsprechen der festgelegten Balance für die Holzkammer.
========================= */

const WOOD_CHAMBER_BASE_CAPACITY = 7500;
const WOOD_CHAMBER_UPGRADE_INCREMENT = 7500;
const WOOD_CHAMBER_UPGRADE_MAX_LEVEL = 10;

function woodChamberCapacityAtLevel(level)
{
    return WOOD_CHAMBER_BASE_CAPACITY
        + Math.max(0, Number(level || 1) - 1) * WOOD_CHAMBER_UPGRADE_INCREMENT;
}

StructureRegistry.register({
    id: "wood-chamber",
    nameKey: "structure.woodChamber.name",
    store: { section: "structures", key: "woodChamberCount" },
    flagKey: "hasWoodChamber",
    maxCount: 1,

    capacity: {
        resource: "wood",
        total: () => woodChamberCapacityAtLevel(GameState.structures.woodChamberLevel)
    },
    capacityAtLevel: woodChamberCapacityAtLevel,

    requirement: () => GameState.achievements.smallColony ? null : {
        key: "status.scout.needAchievement",
        params: { achievement: { key: "achievement.smallColony.title" } }
    },

    build: {
        requiresBuilder: true,
        getInfo: () => ({ cost: BALANCE.carriedOver.woodChamber.cost, seconds: BALANCE.provisional.storageRoomBuildSeconds })
    },

    upgrade: {
        configured: true,
        requiresBuilder: true,
        levelKey: "woodChamberLevel",
        maxLevel: WOOD_CHAMBER_UPGRADE_MAX_LEVEL,
        getUnlockedLevel: () => GameState.research.woodChamberUpgradeLevel || 1,
        getInfo: targetLevel => {
            const from = GameState.structures.woodChamberLevel;
            const to = Math.max(from + 1, Math.min(WOOD_CHAMBER_UPGRADE_MAX_LEVEL, targetLevel || from + 1));
            return BALANCE.getCapacityUpgradeInfo(from, to);
        }
    }
});
