/* =========================================================
    Zentrale Balance-Konfiguration
    ALLE Zahlenwerte der Wirtschaft, die nicht direkt zu einer Einheit
    gehören, stehen hier. Die Definitionsdateien lesen sie von hier.

    Kennzeichnung:
      VERBINDLICH   Vom Auftrag oder bestehenden Code festgelegt.
      ÜBERNOMMEN    Aus dem bisherigen Code übernommen.
      VORLÄUFIG     Vorschlag, wartet auf Freigabe (siehe Balanceübersicht).
========================================================= */

const BALANCE = {

    // Liefert die Dauer anhand der Nummer des neu gebauten/ausgebildeten Objekts.
    getCountBasedSeconds(count, tiers) {
        const tier = tiers.find(item => count <= item.max);
        return (tier || tiers[tiers.length - 1]).seconds;
    },

    getBatchFactor(quantity) {
        return quantity >= 26 ? 0.80 : quantity >= 25 ? 0.85 : quantity >= 10 ? 0.90 : 1;
    },

    getQueenChamberInfo(level) {
        const stage = Math.max(1, Math.min(BALANCE.queenChamber.maxLevel, Math.floor(Number(level) || 1)));
        const row = BALANCE.queenChamber.upgradeCosts[stage - 1];
        const bonusPercent = stage <= 50 ? stage : 50 + 2 * (stage - 50);
        const buildMinutes = stage === 100 ? 60 : stage <= 9 ? 5 : (Math.floor(stage / 10) + 1) * 5;
        const woodUpkeep = stage === 100 ? 15 : stage <= 9 ? 1 : Math.floor(stage / 10) + 1;
        return {
            cost: { food: row[0], ants: row[1], queens: row[2], larvae: row[3], wood: row[4] },
            seconds: buildMinutes * 60,
            larvaeBonus: bonusPercent / 100,
            woodUpkeep
        };
    },

    // Gemeinsame Ausbaukosten und Bauzeiten für alle drei Lagerkammern.
    // Internes Level 1 entspricht der sichtbaren Stufe 0.
    getCapacityUpgradeInfo(fromLevel, toLevel) {
        const tiers = BALANCE.provisional.capacityUpgrade.upgrades;
        const cost = { larvae: Big(0), ants: Big(0), food: Big(0), wood: Big(0), queens: Big(0) };
        let seconds = 0;
        for (let level = fromLevel; level < toLevel; level++) {
            const tier = tiers[level - 1];
            if (!tier) continue;
            Object.keys(cost).forEach(resource => {
                cost[resource] = cost[resource].add(tier.cost[resource] || 0);
            });
            seconds += tier.seconds;
        }
        return { cost, seconds };
    },

    getResearchBuildingSlots(id) {
        const config = BALANCE.researchBuildings[id];
        if (!config) return 0;
        const researchNode = {
            school: "postgraduateSupport",
            university: "academicSupport",
            laboratory: "scientificSupport"
        }[id];
        const completed = typeof GameState !== "undefined"
            && GameState.research?.skillTree?.completedNodes?.includes(researchNode);
        return Math.ceil(config.slotsPerBuilding * (completed ? 1.5 : 1));
    },

    getResearchBuildingSlots(id) {
        const config = BALANCE.researchBuildings[id];
        if (!config) return 0;
        const researchNode = {
            school: "postgraduateSupport",
            university: "academicSupport",
            laboratory: "scientificSupport"
        }[id];
        const completed = typeof GameState !== "undefined"
            && GameState.research?.skillTree?.completedNodes?.includes(researchNode);
        return Math.ceil(config.slotsPerBuilding * (completed ? 1.5 : 1));
    },

    getResearchBuildingBuildInfo(id, count) {
        const configs = BALANCE.researchBuildings;
        const config = configs[id];
        const number = Math.max(1, Math.floor(Number(count) || 1));
        const steps = number - 1;
        const factor125 = Big(1.25).pow(steps);
        let cost;

        if (id === "school") {
            cost = {
                larvae: Big(10).mul(factor125),
                ants: Big(10).mul(factor125),
                queens: Big(number),
                food: Big(250).mul(Big(1.20).pow(steps)),
                wood: Big(300).mul(Big(1.15).pow(steps))
            };
        } else if (id === "university") {
            cost = {
                researchPoints: Big(5 + 10 * steps),
                larvae: Big(20).mul(factor125),
                ants: Big(20).mul(factor125),
                queens: Big(2 * number),
                food: Big(500).mul(Big(1.20).pow(steps)),
                wood: Big(600).mul(Big(1.15).pow(steps))
            };
        } else if (id === "laboratory") {
            cost = {
                researchPoints: Big(50).mul(Big(2).pow(steps)),
                larvae: Big(100).mul(factor125),
                ants: Big(100).mul(factor125),
                queens: Big(25 + 10 * steps),
                food: Big(7500).mul(factor125),
                wood: Big(10000).mul(factor125)
            };
        } else {
            throw new Error("Unbekanntes Forschungsgebäude: " + id);
        }

        // Bauzeit für einen Baumeister.
        const firstBuilderSeconds = config.firstBuildSeconds + steps * config.additionalSecondsPerBuilding;
        return { cost, seconds: firstBuilderSeconds };
    },

    getConstructionChamberBuildCost(count) {
        const config = BALANCE.provisional.constructionChamber;
        const number = Math.max(1, Math.min(BALANCE.builder.maxBuilders, Math.floor(Number(count) || 1)));
        const factor = Big(config.costGrowth).pow(number - 1);
        return {
            larvae: Big(config.baseCost.larvae).mul(factor),
            ants: Big(config.baseCost.ants).mul(factor),
            food: Big(config.baseCost.food).mul(factor),
            wood: Big(config.baseCost.wood).mul(factor),
            queens: Big(number)
        };
    },

    getBasicStructureBuildCost(structureId, count) {
        const config = BALANCE.provisional.basicStructureBuild;
        const number = Math.max(1, Math.floor(Number(count) || 1));
        let food = 0;

        if (number === 1) {
            food = structureId === "mushroom-farm" || structureId === "woodcutters-hut" ? config.firstMushroomFarmFood : 0;
        } else if (number === 2) {
            food = config.secondFood;
        } else if (number === 3) {
            food = config.thirdFood;
        } else {
            food = Big(config.thirdFood).mul(Big(config.foodGrowth).pow(number - 3));
        }

        const wood = number >= config.woodStartCount
            ? Big(config.woodBaseCost).mul(Big(config.woodGrowth).pow(number - config.woodStartCount))
            : Big(0);

        return { food: Big(food), wood };
    },

    getBasicStructureRequiredBuilders(count) {
        const number = Math.max(1, Math.floor(Number(count) || 1));
        const tier = BALANCE.provisional.basicStructureBuild.builderRequirements
            .filter(item => number >= item.from)
            .pop();
        return tier ? tier.builders : 0;
    },

    /* ---------- VERBINDLICH ---------- */

    // Feste Ausbildungszeiten für alle rekrutierbaren Einheitentypen (Sekunden)
    trainingSeconds: {
        "normal-ant": 5,
        "queen": 15,
        "collector": 30,
        "student": 45,
        "storage-keeper": 150,
        "grand-nurse": 150,
        "wood-warden": 150,
        "builder": 300, // Basiswert; die tatsächliche Ausbildungszeit steht in BALANCE.builder.trainingSecondsByCount
        "brood-expert": 300,
        "scout": 600,
        "wood-ranger": 600
    },

    // Ausbildungszeit je Nummer für Vorrats-Hüterin, Groß-Amme und Holzwart.
    eliteStorageTrainingSecondsByCount: [150, 300, 450, 600, 900],

    // Schlupfzeit pro Ameise je Anzahl Brutexpertinnen (Sekunden)
    hatchSecondsByExperts: { 1: 10, 2: 9, 3: 7, 4: 5, 5: 3 },

    builder: {
        reductionPerBuilder: 0.05,   // 5 % je Baumeister
        maxBuilders: 10,
        // Benötigte und für das jeweilige Ausbauprojekt gebundene Baumeister.
        housingUpgradeRequirements: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        capacityUpgradeRequirements: [2, 3, 4, 5, 6, 7, 8, 9, 10],
        // Ausbildungszeit je Baumeister Nr. 1 bis 10 (Sekunden).
        initialCost: { ants: 25, food: 750, larvae: 100, queens: 1 },
        trainingSecondsByCount: [300, 450, 600, 750, 900, 1050, 1200, 1350, 1500, 1800]
    },

    housing: {
        baseCapacityPerChamber: 10,
        costGrowth: 1.075,                                            // gemeinsame Steigerung der Gebäudekosten: +7,5 %
        // Internes Level 1 entspricht der sichtbaren Ausbaustufe 0.
        maxLevel: 11,
        // Bauzeit je sichtbarer Ausbaustufe: 0→1 ... 9→10 (Sekunden)
        upgradeSeconds: [120, 300, 600, 900, 1200, 1800, 2700, 3600, 5400, 7200],
        skipCostSurcharge: 1.2,                                       // übersprungene Stufen: Kosten +20 %
        skipTimeFactor: 2                                             // übersprungene Stufen: Zeit ×2
    },

    collector: {
        baseCost: { ants: 10, food: 100, larvae: 5 },
        // Steigerung gegenüber den Kosten des VORHERIGEN Sammlers, nach Sammlernummer
        costSteps: [
            { from: 2,     to: 10,       percent: 1 },
            { from: 11,    to: 20,       percent: 2 },
            { from: 21,    to: 30,       percent: 3 },
            { from: 31,    to: 40,       percent: 4 },
            { from: 41,    to: 100,      percent: 5 },
            { from: 101,   to: 250,      percent: 0.75 },
            { from: 251,   to: 500,      percent: 0.5 },
            { from: 501,   to: 1000,     percent: 0.25 },
            { from: 1001,  to: 2000,     percent: 0.125 },
            { from: 2001,  to: 5000,     percent: 0.075 },
            { from: 5001,  to: 10000,    percent: 0.05 },
            { from: 10001, to: 15000,    percent: 0.025 },
            { from: 15001, to: Infinity, percent: 0.01 }
        ],
        bonusPerCollector: 0.0001, // +0,01 % Pilzfarmproduktion je Pilzsammler (additiv, effizienzabhängig)
        bonusPerCollectorPerResearchLevel: 0.001, // +0,1 Prozentpunkte je Sammler und Forschungsstufe
        maxBonusResearchLevel: 10,
        foodPerSecond: 1,
        trainingSecondsByCount: [
            { max: 25, seconds: 20 },
            { max: 50, seconds: 30 },
            { max: 75, seconds: 40 },
            { max: 100, seconds: 50 },
            { max: Infinity, seconds: 60 }
        ]
    },

    mushroomFarm: { foodPerSecond: 1, researchPerLevel: 0.5, maxResearchLevel: 8 },

    woodcuttersHut: { woodPerSecond: 0.1 },

    scout: { foodPerSecond: 0.3, inactiveFoodPerSecond: 0.1 },

    // Der Waldläufer ist eine einmalige, dauerhaft vorhandene Eliteeinheit.
    woodRanger: { maxCount: 1 },

    broodExpert: {
        // Kostenfaktor je Brutexpertin Nr. 1..5 (auf die bisherigen Grundkosten)
        costFactors: [1, 5, 10, 17.5, 35]
    },

    refunds: {   // feste Nahrungsgutschrift je gestorbener Einheit
        "normal-ant": 1,
        "queen": 10,
        "collector": 2,
        "scout": 3,
        "wood-ranger": 3,
        "brood-expert": 15,
        "builder": 5,
        "storage-keeper": 8,
        "grand-nurse": 8,
        "wood-warden": 8
    },

    upkeep: {   // Nahrungsverbrauch pro Sekunde (Überlebensressource)
        "brood-expert": 5,
        "normal-ant": 0.5,               // vereinbart
        "queen": 1.0,                    // vereinbart
        "collector": 0.25,
        "storage-keeper": 5,
        "grand-nurse": 5,
        "wood-warden": 5,
        "wood-ranger": 5
    },

    larvaeProductionPerQueen: 0.1,       // ÜBERNOMMEN
    woodRangerLarvaeUpkeepPerSecond: 0.5,
    eliteLarvaeUpkeepPerSecond: 0.1,

    /* ---------- ÜBERNOMMEN (bisheriger Code) ---------- */

    carriedOver: {
        queen: {
            baseFood: 500, foodScaling: 1.075
            // Ameisenkosten: linear nach Königinnen-Nummer (1 A, 2 A, 3 A, ...).
        },
        scout: { cost: { ants: 50, food: 5000, larvae: 1000, queens: 1 }, maxCount: 1 },
        broodExpert: { baseCost: { ants: 100, food: 1000, larvae: 250, queens: 1 }, maxCount: 5 },
        storageKeeper: {
            baseCost: { ants: 100, food: 7500, larvae: 1500, queens: 2 },
            multiplier: { ants: 2, food: 1.75, larvae: 1.5, queens: 2 },
            maxCount: 5
        },
        grandNurse: {
            baseCost: { ants: 100, food: 7500, larvae: 1500, queens: 2 },
            multiplier: { ants: 2, food: 1.75, larvae: 1.5, queens: 2 },
            maxCount: 5
        },
        // Vorläufige Werte für den Holzwart.
        woodWarden: {
            baseCost: { ants: 100, food: 7500, larvae: 1500, queens: 2 },
            multiplier: { ants: 2, food: 1.75, larvae: 1.5, queens: 2 },
            maxCount: 5
        },
        storageRoom: { cost: { larvae: 50, ants: 50, queens: 0, food: 1000, wood: 200 }, totalFoodCapacity: 10000 },
        broodChamber: { cost: { food: 1500, larvae: 75, ants: 75, queens: 0, wood: 200 }, totalLarvaeCapacity: 2500 },
        woodChamber: { cost: { food: 2000, larvae: 100, ants: 100, wood: 200, queens: 0 } }
    },

    researchBuildings: {
        // Forschungsgebäude mit aktuellen Kapazitäten und Bauzeiten.
        school: { maxCount: 20, slotsPerBuilding: 10, researchPointsPerSecond: 0, firstBuildSeconds: 600, additionalSecondsPerBuilding: 300 },
        university: { maxCount: 10, slotsPerBuilding: 15, researchPointsPerSecond: 0.1, firstBuildSeconds: 1800, additionalSecondsPerBuilding: 600 },
        laboratory: { maxCount: 5, slotsPerBuilding: 20, researchPointsPerSecond: 0.3, firstBuildSeconds: 3600, additionalSecondsPerBuilding: 900 }
    },

    queenChamber: {
        maxLevel: 100,
        // Reihenfolge je Stufe: Nahrung, Ameisen, Königinnen, Larven, Holz.
        upgradeCosts: [
            [250, 25, 1, 25, 50],
            [500, 30, 1, 50, 75],
            [750, 40, 1, 75, 100],
            [1000, 50, 1, 100, 150],
            [1250, 60, 1, 125, 200],
            [1500, 75, 1, 150, 250],
            [1750, 80, 1, 175, 300],
            [2000, 90, 1, 200, 350],
            [2250, 100, 1, 225, 400],
            [3000, 125, 2, 300, 500],
            [3500, 125, 2, 350, 600],
            [4000, 125, 2, 400, 700],
            [4500, 125, 2, 450, 800],
            [5000, 125, 2, 500, 900],
            [5500, 125, 2, 550, 1000],
            [6000, 125, 2, 600, 1100],
            [6500, 125, 2, 650, 1200],
            [7000, 125, 2, 700, 1300],
            [7500, 125, 2, 750, 1400],
            [10000, 150, 3, 1000, 1900],
            [11000, 150, 3, 1100, 2100],
            [12000, 150, 3, 1200, 2300],
            [13000, 150, 3, 1300, 2500],
            [14000, 150, 3, 1400, 2700],
            [15000, 150, 3, 1500, 2900],
            [16000, 150, 3, 1600, 3100],
            [17000, 150, 3, 1700, 3300],
            [18000, 150, 3, 1800, 3500],
            [19000, 150, 3, 1900, 3700],
            [22500, 175, 4, 2250, 4400],
            [25000, 175, 4, 2500, 4900],
            [27500, 175, 4, 2750, 5400],
            [30000, 175, 4, 3000, 5900],
            [32500, 175, 4, 3250, 6400],
            [35000, 175, 4, 3500, 6900],
            [37500, 175, 4, 3750, 7400],
            [40000, 175, 4, 4000, 7900],
            [42500, 175, 4, 4250, 8400],
            [45000, 175, 4, 4500, 8900],
            [50000, 200, 5, 5000, 9900],
            [55000, 200, 5, 5500, 10900],
            [60000, 200, 5, 6000, 11900],
            [65000, 200, 5, 6500, 12900],
            [70000, 200, 5, 7000, 13900],
            [75000, 200, 5, 7500, 14900],
            [80000, 200, 5, 8000, 15900],
            [85000, 200, 5, 8500, 16900],
            [90000, 200, 5, 9000, 17900],
            [95000, 200, 5, 9500, 18900],
            [100000, 250, 6, 10000, 19900],
            [110000, 250, 6, 11000, 21900],
            [120000, 250, 6, 12000, 23900],
            [130000, 250, 6, 13000, 25900],
            [140000, 250, 6, 14000, 27900],
            [150000, 250, 6, 15000, 29900],
            [160000, 250, 6, 16000, 31900],
            [170000, 250, 6, 17000, 33900],
            [180000, 250, 6, 18000, 35900],
            [190000, 250, 6, 19000, 37900],
            [205000, 300, 7, 20500, 40900],
            [220000, 300, 7, 22000, 43900],
            [235000, 300, 7, 23500, 46900],
            [250000, 300, 7, 25000, 49900],
            [265000, 300, 7, 26500, 52900],
            [280000, 300, 7, 28000, 55900],
            [295000, 300, 7, 29500, 58900],
            [310000, 300, 7, 31000, 61900],
            [325000, 300, 7, 32500, 64900],
            [340000, 300, 7, 34000, 67900],
            [360000, 350, 8, 36000, 71900],
            [380000, 350, 8, 38000, 75900],
            [400000, 350, 8, 40000, 79900],
            [420000, 350, 8, 42000, 83900],
            [440000, 350, 8, 44000, 87900],
            [460000, 350, 8, 46000, 91900],
            [480000, 350, 8, 48000, 95900],
            [500000, 350, 8, 50000, 99900],
            [520000, 350, 8, 52000, 103900],
            [540000, 350, 8, 54000, 107900],
            [590000, 400, 9, 59000, 117900],
            [640000, 400, 9, 64000, 127900],
            [690000, 400, 9, 69000, 137900],
            [740000, 400, 9, 74000, 147900],
            [790000, 400, 9, 79000, 157900],
            [840000, 400, 9, 84000, 167900],
            [890000, 400, 9, 89000, 177900],
            [940000, 400, 9, 94000, 187900],
            [990000, 400, 9, 99000, 197900],
            [1040000, 400, 9, 104000, 207900],
            [1140000, 450, 10, 114000, 227900],
            [1240000, 450, 10, 124000, 247900],
            [1340000, 450, 10, 134000, 267900],
            [1440000, 450, 10, 144000, 287900],
            [1540000, 450, 10, 154000, 307900],
            [1640000, 450, 10, 164000, 327900],
            [1740000, 450, 10, 174000, 347900],
            [1840000, 450, 10, 184000, 367900],
            [1940000, 450, 10, 194000, 387900],
            [2040000, 450, 10, 204000, 407900],
            [3000000, 500, 15, 300000, 600000]
        ]
    },

    /* ---------- VORLÄUFIG (wartet auf Freigabe) ---------- */

    provisional: {
        // Eine Larve wird zu genau einer Ameise.
        hatchCost: { larvae: 5 },

        housing: {
            baseCost: { food: 0 },
            buildSeconds: 10,
            capacityBonusPerLevel: 5,                 // +5 Wohnraum je Ausbaustufe; internes Level 1 = sichtbare Stufe 0
            // Nahrungskosten je sichtbarer Ausbaustufe 0→1 ... 9→10
            upgradeFood: [500, 1000, 5000, 10000, 15000, 50000, 100000, 250000, 500000, 1000000]
        },

        mushroomFarm: { baseCost: { food: 100 }, costGrowth: 1.075, buildSeconds: 10 },

        // Gemeinsame Kostenkurve für Wohnkammern und Pilzfarmen.
        basicStructureBuild: {
            firstMushroomFarmFood: 100,
            secondFood: 150,
            thirdFood: 200,
            foodGrowth: 1.075,
            woodStartCount: 51,
            woodBaseCost: 250,
            woodGrowth: 1.075,
            builderRequirements: [
                { from: 26, builders: 1 },
                { from: 76, builders: 2 },
                { from: 151, builders: 3 }
            ]
        },

        structureBuildSecondsByCount: [
            { max: 10, seconds: 10 },
            { max: 20, seconds: 15 },
            { max: 30, seconds: 20 },
            { max: 40, seconds: 25 },
            { max: 50, seconds: 30 },
            { max: 60, seconds: 35 },
            { max: 70, seconds: 40 },
            { max: 80, seconds: 45 },
            { max: 90, seconds: 50 },
            { max: 100, seconds: 55 },
            { max: Infinity, seconds: 60 }
        ],

        constructionChamber: {
            baseCost: { food: 1000, larvae: 75, ants: 50, wood: 100 },
            costGrowth: 1.5,
            // Königinnenkosten entsprechen immer exakt der Baukammer-Nummer.
            // Bauzeit je Baukammer Nr. 1 bis 10 (Sekunden).
            buildSecondsByCount: [600, 900, 1200, 1500, 1800, 2100, 2400, 2700, 3000, 3600]
        },

        storageRoomBuildSeconds: 900,
        broodChamberBuildSeconds: 900,

        // Verbindliche gemeinsame Ausbaukosten für Vorrats-, Brut- und Holzkammer.
        // Reihenfolge: sichtbare Stufen 0→1 bis 8→9.
        capacityUpgrade: {
            upgrades: [
                { cost: { larvae: 250, ants: 100, food: 5000,  wood: 1500,  queens: 0 }, seconds: 600 },
                { cost: { larvae: 300, ants: 150, food: 10000, wood: 3000,  queens: 0 }, seconds: 900 },
                { cost: { larvae: 500, ants: 200, food: 15000, wood: 5000,  queens: 0 }, seconds: 1800 },
                { cost: { larvae: 750, ants: 250, food: 20000, wood: 7500,  queens: 0 }, seconds: 2700 },
                { cost: { larvae: 1000, ants: 300, food: 25000, wood: 10000, queens: 0 }, seconds: 3600 },
                { cost: { larvae: 2000, ants: 350, food: 33000, wood: 15000, queens: 1 }, seconds: 5400 },
                { cost: { larvae: 5000, ants: 400, food: 50000, wood: 20000, queens: 3 }, seconds: 7200 },
                { cost: { larvae: 10000, ants: 450, food: 66000, wood: 25000, queens: 5 }, seconds: 9000 },
                { cost: { larvae: 15000, ants: 500, food: 75000, wood: 50000, queens: 10 }, seconds: 10800 }
            ]
        },

        builder: {
            baseCost: { ants: 25, food: 1500, larvae: 150, queens: 1 },
            multiplier: { ants: 1.5, food: 1.5, larvae: 1.5, queens: 1.5 }
        },

        // Welche Projekte einen Baumeister benötigen (nur Wohnkammer-Upgrades sind vorgegeben)
        requiresBuilder: { housingBuild: false, housingUpgrade: true, mushroomFarm: false, woodcuttersHut: false,
                           storageRoom: true, broodChamber: true, constructionChamber: false },

        // Ausgangsfreigabe: je eine Einheit. Weitere Exemplare werden über die
        // individuellen Forschungszweige in research/js/researchTree.js freigeschaltet.
        unlockedByResearch: { storageKeeper: 1, grandNurse: 1, woodWarden: 1 },
        // Stufe der Baukammer, bis zu der ohne Forschung ausgebaut werden kann
        unlockedConstructionLevel: 1
    }
};
