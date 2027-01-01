/* =========================================================
    Zentrale Wirtschaft – Zustandszugriff
    Lesender Zugriff auf Bestände, Wohnraum und Kapazitäten.
    Die Wirtschaft (Economy) ist die EINZIGE Stelle, die Ressourcenbestände
    verändert. Die UI und alle Definitionsdateien lesen nur.

    Diese Datei enthält KEINEN DOM-Zugriff (sie ist in Node testbar).
========================================================= */

const Economy = {
    EPS: 1e-9,

    //  - Effizienzfaktor wirkt multiplikativ zur Effizienz (50 % × 1,20 = 60 %)
    //  - Produktionsboni gleicher Art werden ADDIERT (+20 % und +10 % = +30 %)
    modifiers: {
        getEfficiencyFactor(unitId) { return 1; },
        // Alle erreichten Sammler-Meilensteine addieren sich dauerhaft für die Pilzfarm.
        getCollectorAchievementBonus() {
            const achievements = GameState.achievements || {};
            return (achievements.collector5 ? 0.025 : 0)
                + (achievements.collector10 ? 0.025 : 0)
                + (achievements.collector15 ? 0.05 : 0)
                + (achievements.collector25 ? 0.05 : 0)
                + (achievements.collector50 ? 0.075 : 0)
                + (achievements.collector75 ? 0.075 : 0)
                + (achievements.collector100 ? 0.10 : 0)
                + (achievements.collector250 ? 0.10 : 0);
        },
        // Alle erreichten Pilzfarm-Meilensteine addieren sich dauerhaft.
        getMushroomFarmAchievementBonus() {
            const achievements = GameState.achievements || {};
            return (achievements.mushroomFarmFive ? 0.025 : 0)
                + (achievements.mushroomFarmTen ? 0.05 : 0)
                + (achievements.mushroomFarmFifteen ? 0.075 : 0)
                + (achievements.mushroomFarmTwentyFive ? 0.10 : 0)
                + (achievements.mushroomFarmFifty ? 0.125 : 0)
                + (achievements.mushroomFarmSeventyFive ? 0.15 : 0)
                + (achievements.mushroomFarmHundred ? 0.20 : 0)
                + (achievements.mushroomFarmTwoFifty ? 0.25 : 0);
        },
        getPurchasedAntTrainingDiscount() {
            const achievements = GameState.achievements || {};
            return achievements.purchasedAnts500 ? 0.25
                : achievements.purchasedAnts250 ? 0.15
                : achievements.purchasedAnts100 ? 0.10
                : achievements.purchasedAnts50 ? 0.075
                : achievements.purchasedAnts10 ? 0.05
                : achievements.purchasedAnts1 ? 0.02
                : 0;
        },
        getPurchasedAntFoodProduction() {
            return GameState.achievements.purchasedAnts1000
                ? GameState.resources.ants.mul(0.1)
                : BigNum.ZERO;
        },
        getProductionBonus(targetId, resource) {
            const achievements = GameState.achievements || {};

            if (resource === "larvae") {
                const queenCount = Math.max(0, GameState.resources.queens.toNumber() || 0);
                const roster = GameState.economy.queenRoster || [];
                const starterBonus = targetId === "queen" && queenCount > 0
                    ? roster.reduce((sum, queen) => sum + (Number(queen.starterBonus) || 0), 0) / queenCount
                    : 0;
                const chamberLevel = targetId === "queen" && GameState.structures.queenChamberCount > 0
                    ? Number(GameState.structures.queenChamberLevel) || 0
                    : 0;
                const chamberBonus = chamberLevel > 0 ? BALANCE.getQueenChamberInfo(chamberLevel).larvaeBonus : 0;
                const chamberAchievementBonus = (achievements.queenChamberFive ? 0.05 : 0)
                    + (achievements.queenChamberTen ? 0.05 : 0)
                    + (achievements.queenChamberTwenty ? 0.10 : 0)
                    + (achievements.queenChamberThirty ? 0.10 : 0)
                    + (achievements.queenChamberFifty ? 0.15 : 0)
                    + (achievements.queenChamberSeventyFive ? 0.15 : 0)
                    + (achievements.queenChamberHundred ? 0.15 : 0);
                return (achievements.smallColony ? 0.05 : 0)
                    + (achievements.queenColonyTen ? 0.10 : 0)
                    + (achievements.queenColonyTwentyFive ? 0.15 : 0)
                    + (achievements.queenColonyFifty ? 0.20 : 0)
                    + (achievements.queenColonyHundred ? 0.25 : 0)
                    + starterBonus
                    + chamberBonus
                    + chamberAchievementBonus;
            }

            if (targetId === "woodcutters-hut" && resource === "wood") {
                const woodcuttersHutAchievementBonus = (achievements.woodcuttersHutOne ? 0.05 : 0)
                    + (achievements.woodcuttersHutFive ? 0.05 : 0)
                    + (achievements.woodcuttersHutTenBonus ? 0.10 : 0)
                    + (achievements.woodcuttersHutFifteen ? 0.10 : 0)
                    + (achievements.woodcuttersHutFifty ? 0.20 : 0)
                    + (achievements.woodcuttersHutSeventyFive ? 0.25 : 0)
                    + (achievements.woodcuttersHutHundred ? 0.25 : 0);
                const expeditionFindBonus = Math.max(0, Number(GameState.woodExpedition?.woodcuttersHutFinds) || 0) * 0.001;
                return woodcuttersHutAchievementBonus + expeditionFindBonus;
            }

            if (targetId !== "mushroom-farm" || resource !== "food") { return 0; }

            // Seltene Pilze aus Holzexpeditionen verbessern ausschließlich die F-Produktion der Pilzfarmen:
            // 1 Pilz = +0,01 % (0,0001 als Faktor), dauerhaft und additiv.
            const rareMushroomBonus = Math.max(0, Number(GameState.woodExpedition?.rareMushroomsFound) || 0) * 0.0001;

            // Jeder aktuell vorhandene Sammler erhöht zusätzlich die Pilzfarmproduktion um 0,01 %.
            const collectorCountBonus = Math.max(0, GameState.resources.collectors.toNumber() || 0) * 0.0001;

            // Beide Erfolgsketten, der Sammler-Anzahlbonus und der Expeditionsbonus wirken additiv.
            return this.getCollectorAchievementBonus()
                + this.getMushroomFarmAchievementBonus()
                + collectorCountBonus
                + rareMushroomBonus;
        },
        getCapacityBonus(resource) { return { absolute: 0, percent: 0 }; }
    }
};

(function ()
{
    "use strict";

    /* ---------- Einheiten ---------- */

    function readStore(store)
    {
        switch (store.kind)
        {
            case "ants":     return getTotalAnts();
            case "resource": return GameState.resources[store.key];
            default:         return Big(GameState[store.section][store.key] || 0);
        }
    }

    Economy.getUnitCount = function (id)
    {
        return readStore(UnitRegistry.get(id).store);
    };

    Economy.getUnitNumber = function (id)
    {
        return Economy.getUnitCount(id).toNumber();
    };

    // Intern: Einheiten hinzufügen. pool nur für Ameisen: "ants" | "antsFound" | "bredAnts"
    Economy.registerQueenPurchase = function (training)
    {
        const eco = GameState.economy;
        eco.queenPurchases = Math.max(0, Math.floor(Number(eco.queenPurchases) || 0)) + 1;
        training.starterBonus = eco.queenPurchases <= 10
            ? (11 - eco.queenPurchases) / 100
            : 0;
    };

    Economy._addUnits = function (id, amount, pool)
    {
        const store = UnitRegistry.get(id).store;
        const add = Big(amount);

        if (store.kind === "ants")
        {
            const key = pool || store.boughtKey || "ants";
            GameState.resources[key] = GameState.resources[key].add(add);
        }
        else if (store.kind === "resource")
        {
            GameState.resources[store.key] = GameState.resources[store.key].add(add);
        }
        else
        {
            GameState[store.section][store.key] = (GameState[store.section][store.key] || 0) + add.toNumber();
        }
    };

    // Intern: Ameisen abziehen. Reihenfolge verbindlich: gekaufte, gefundene, gezüchtete.
    Economy._removeAnts = function (amount)
    {
        const needed = Big(amount);

        if (needed.isNegative() || getTotalAnts().lt(needed))
        {
            return false;
        }

        const resources = GameState.resources;
        let remaining = needed;

        const fromBought = BigNum.min(resources.ants, remaining);
        resources.ants = resources.ants.sub(fromBought);
        remaining = remaining.sub(fromBought);

        const fromFound = BigNum.min(resources.antsFound, remaining);
        resources.antsFound = resources.antsFound.sub(fromFound);
        remaining = remaining.sub(fromFound);

        resources.bredAnts = resources.bredAnts.sub(remaining);

        return true;
    };

    Economy._removeQueenIdentity = function (amount)
    {
        let remaining = Math.max(0, Math.floor(Big(amount).toNumber()));
        const eco = GameState.economy;
        if (!Array.isArray(eco.queenRoster)) { eco.queenRoster = []; }
        const legacyCount = Math.max(0, Math.floor(Number(eco.legacyQueenCount) || 0));
        const legacyLoss = Math.min(legacyCount, remaining);
        eco.legacyQueenCount = legacyCount - legacyLoss;
        remaining -= legacyLoss;
        if (remaining > 0) { eco.queenRoster.splice(0, remaining); }
    };

    Economy._removeUnits = function (id, amount)
    {
        const store = UnitRegistry.get(id).store;
        const remove = Big(amount);

        if (store.kind === "ants")
        {
            return Economy._removeAnts(remove);
        }

        if (store.kind === "resource")
        {
            if (GameState.resources[store.key].lt(remove)) { return false; }
            GameState.resources[store.key] = GameState.resources[store.key].sub(remove);
            return true;
        }

        const current = GameState[store.section][store.key] || 0;

        if (current < remove.toNumber()) { return false; }
        GameState[store.section][store.key] = current - remove.toNumber();
        return true;
    };

    /* ---------- Gebäude ---------- */

    Economy.getStructureNumber = function (id)
    {
        const store = StructureRegistry.get(id).store;
        return Number(GameState[store.section][store.key]) || 0;
    };

    /* ---------- Wohnraum ---------- */

    Economy.getHousingPerChamber = function ()
    {
        return StructureRegistry.get("housing-chamber").housingCapacity(GameState.structures.housingLevel);
    };

    Economy.getHousingCapacity = function ()
    {
        return Big(GameState.structures.housingCount).mul(Economy.getHousingPerChamber());
    };

    // Belegter Wohnraum inklusive des für einen laufenden Schlupf reservierten Platzes
    Economy.getHousingUsed = function ()
    {
        let used = BigNum.ZERO;

        UnitRegistry.all().forEach(def =>
        {
            if (def.housing > 0)
            {
                used = used.add(Economy.getUnitCount(def.id).mul(def.housing));
            }
        });

        if (GameState.economy.hatch.active)
        {
            used = used.add(1);
        }

        Object.keys(GameState.economy.trainings || {}).forEach(id =>
        {
            if (!UnitRegistry.has(id)) { return; }
            const housing = UnitRegistry.get(id).housing || 0;
            if (housing > 0) { used = used.add(housing); }
        });

        return used;
    };

    Economy.getHousingFree = function ()
    {
        return Economy.getHousingCapacity().sub(Economy.getHousingUsed());
    };

    /* ---------- Kapazität ----------
       Reihenfolge (zentral an EINER Stelle):
         Basis = Grundkapazität der Ressource, ersetzt durch den Gesamtwert eines gebauten
                 Lagergebäudes (z. B. Vorratskammer = 10.000 INSGESAMT, nicht zusätzlich)
         + absolute Boni (addiert)
         × Verdopplungen durch Einheiten, je Einheit (1 + Effizienz)^Anzahl
         × (1 + Summe der prozentualen Boni)
    */
    Economy.computeCapacity = function (resource, effOf)
    {
        let base = Big(RESOURCE_DEFINITIONS[resource].baseCapacity);
        let absolute = BigNum.ZERO;
        let percent = 0;
        let multiplier = BigNum.ONE;

        StructureRegistry.all().forEach(def =>
        {
            const effect = def.capacity;

            if (!effect || effect.resource !== resource || Economy.getStructureNumber(def.id) <= 0)
            {
                return;
            }

            if (effect.total !== undefined)
            {
                const total = typeof effect.total === "function" ? effect.total() : effect.total;
                base = BigNum.max(base, total);
            }

            if (effect.absolute)
            {
                absolute = absolute.add(effect.absolute);
            }
        });

        UnitRegistry.all().forEach(def =>
        {
            (def.capacityEffects || []).forEach(effect =>
            {
                if (effect.resource !== resource) { return; }

                const count = Economy.getUnitCount(def.id);
                const isStorageSpecialist = ["storage-keeper", "grand-nurse", "wood-warden"].includes(def.id);

                if (isStorageSpecialist) {
                    const completedNodes = new Set(GameState.research?.skillTree?.completedNodes || []);
                    const prefix = def.id === "storage-keeper" ? "foodKeeper" : def.id === "grand-nurse" ? "grandNurse" : "woodWarden";
                    const efficiency = effOf ? effOf(def.id) : 1;
                    const countNumber = Math.max(0, Math.floor(count.toNumber()));
                    for (let unit = 1; unit <= countNumber; unit++) {
                        let level = 0;
                        for (let step = 1; step <= 10; step++) {
                            if (step <= (Number(GameState.research?.skillTree?.nodeLevels?.[prefix + "Upgrade" + unit]) || 0)) level++;
                        }
                        multiplier = multiplier.mul(Big(1 + efficiency + level * 0.1));
                    }
                    if (completedNodes.has(prefix + "StorageDouble")) multiplier = multiplier.mul(2);
                    return;
                }

                if (count.isZero()) { return; }
                const efficiency = effOf ? effOf(def.id) : 1;
                if (effect.type === "doubling") {
                    multiplier = multiplier.mul(Big(1 + efficiency).pow(count));
                }
                else if (effect.type === "absolute")
                {
                    absolute = absolute.add(count.mul(effect.amount).mul(efficiency));
                }
                else if (effect.type === "percent")
                {
                    percent += count.toNumber() * effect.amount * efficiency;
                }
            });
        });

        const modifier = Economy.modifiers.getCapacityBonus(resource);
        absolute = absolute.add(modifier.absolute || 0);
        percent += modifier.percent || 0;

        return base.add(absolute).mul(multiplier).mul(1 + percent);
    };
})();
