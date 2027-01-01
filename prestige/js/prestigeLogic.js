/* =========================
   Prestige: EP-zu-PP-Berechnung
   Noch keine Prestige-Ausführung / kein Kolonie-Reset.
========================= */

(() =>
{
    "use strict";

    const BASE_EP_COST = 300;
    const EP_COST_GROWTH_RATE = 1.75;

    function getPointCost(pointIndex)
    {
        const index = Math.max(0, Math.floor(Number(pointIndex) || 0));
        return Math.ceil(BASE_EP_COST * Math.pow(EP_COST_GROWTH_RATE, index));
    }

    function getCumulativeCost(pointCount)
    {
        const count = Math.max(0, Math.floor(Number(pointCount) || 0));
        let totalCost = 0;

        for (let index = 0; index < count; index += 1)
        {
            totalCost += getPointCost(index);
        }

        return totalCost;
    }

    function calculatePointConversion(availableEP = GameState.stats.currentAchievementPoints)
    {
        const available = Math.max(0, Math.floor(Number(availableEP) || 0));
        let points = 0;
        let spentEP = 0;
        let nextCost = getPointCost(points);

        while (available - spentEP >= nextCost)
        {
            spentEP += nextCost;
            points += 1;
            nextCost = getPointCost(points);
        }

        return Object.freeze({
            availableEP: available,
            points,
            spentEP,
            remainingEP: available - spentEP,
            nextPointCost: nextCost,
            nextPointTotalEP: getCumulativeCost(points + 1)
        });
    }

    function getState()
    {
        const stats = GameState.stats;
        return Object.freeze({
            prestigeCount: Math.max(0, Math.floor(Number(stats.prestigeCount) || 0)),
            prestigePoints: Math.max(0, Math.floor(Number(stats.prestigePoints) || 0)),
            totalPrestigePointsEarned: Math.max(0, Math.floor(Number(stats.totalPrestigePointsEarned) || 0)),
            conversion: calculatePointConversion()
        });
    }

    window.PrestigeSystem = Object.freeze({
        BASE_EP_COST,
        EP_COST_GROWTH_RATE,
        getPointCost,
        getCumulativeCost,
        calculatePointConversion,
        getState
    });
})();
