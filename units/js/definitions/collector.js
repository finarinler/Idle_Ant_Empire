/* =========================
    Sammler (Definition)
    - produziert direkt 1 Nahrung/s
    - erhöht die GESAMTE Pilzfarmproduktion um 1 % (additiv, nicht multiplikativ)
    Alle Sammler besitzen dieselbe Effizienz; die Effizienz wirkt auf beide Fähigkeiten.
    Kein Maximum. Wohnraum: 1.

    Kosten: Jeder Sammler baut auf den Kosten des vorherigen auf; nach jeder
    Berechnung wird jede Ressource einzeln aufgerundet und der gerundete Wert
    ist die Grundlage der nächsten Berechnung.
========================= */

const COLLECTOR_COST_CACHE_LIMIT = 128;
const collectorCostCache = new Map();
let highestCollectorCost = null;

function getCollectorStepPercent(number)
{
    const step = BALANCE.collector.costSteps.find(entry => number >= entry.from && number <= entry.to);
    return step ? step.percent : 0;
}

function getCollectorBaseCost()
{
    return {
        ants: Big(BALANCE.collector.baseCost.ants),
        food: Big(BALANCE.collector.baseCost.food),
        larvae: Big(BALANCE.collector.baseCost.larvae)
    };
}

function getNextCollectorCost(previous, number)
{
    const factor = Big(1).add(Big(getCollectorStepPercent(number)).div(100));
    const next = resource => previous[resource].mul(factor).roundTo(9).ceil();

    return {
        ants: next("ants"),
        food: next("food"),
        larvae: next("larvae")
    };
}

function rememberCollectorCost(number, cost)
{
    collectorCostCache.delete(number);
    collectorCostCache.set(number, cost);

    if (collectorCostCache.size > COLLECTOR_COST_CACHE_LIMIT)
    {
        const oldest = collectorCostCache.keys().next().value;
        collectorCostCache.delete(oldest);
    }
}

// Kosten des Sammlers mit der laufenden Nummer (1-basiert).
// Der höchste berechnete Stand bleibt erhalten; Rückwärts-Vorschauen verwenden
// einen begrenzten Cache und können den Fortschritt nicht zurücksetzen.
function getCollectorCostForNumber(numberValue)
{
    const number = Math.max(1, Math.floor(Big(numberValue).toNumber()));

    if (!Number.isFinite(number))
    {
        return { ants: Big(Infinity), food: Big(Infinity), larvae: Big(Infinity) };
    }

    let cached = collectorCostCache.get(number);

    if (!cached)
    {
        if (!highestCollectorCost)
        {
            highestCollectorCost = { number: 1, cost: getCollectorBaseCost() };
        }

        let cost;
        if (number >= highestCollectorCost.number)
        {
            cost = highestCollectorCost.cost;
            for (let nextNumber = highestCollectorCost.number + 1; nextNumber <= number; nextNumber++)
            {
                cost = getNextCollectorCost(cost, nextNumber);
            }
            highestCollectorCost = { number, cost };
        }
        else
        {
            cost = getCollectorBaseCost();
            for (let nextNumber = 2; nextNumber <= number; nextNumber++)
            {
                cost = getNextCollectorCost(cost, nextNumber);
            }
        }

        cached = cost;
        rememberCollectorCost(number, cached);
    }

    // Die Ameisenkosten entsprechen immer der Sammlerstufe.
    // Nahrung und Larven behalten ab Sammler 3 ihre bisherige Kostenreihe.
    if (number === 1)
    {
        return { ...cached, ants: Big(1), food: Big(100), larvae: Big(0) };
    }

    if (number === 2)
    {
        return { ...cached, ants: Big(2), food: Big(100), larvae: Big(5) };
    }

    return { ...cached, ants: Big(number) };
}

UnitRegistry.register({
    id: "collector",
    nameKey: "unit.collector.name",
    store: { kind: "resource", key: "collectors" },
    housing: 1,

    // Vereinbarter Überlebensverbrauch.
    consumption: [{ resource: "food", rate: BALANCE.upkeep["collector"], kind: "survival" }],
    production: [{ resource: "food", rate: BALANCE.collector.foodPerSecond }],
    abilities: [{ type: "structureBonus", structure: "mushroom-farm", perUnit: BALANCE.collector.bonusPerCollector }],
    refund: { food: BALANCE.refunds["collector"] },

    recruit: {
        getCost: () => getCollectorCostForNumber(GameState.resources.collectors.add(1)),
        announce: false
    }
});
