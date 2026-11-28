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

const collectorCostCache = [];

function getCollectorStepPercent(number)
{
    const step = BALANCE.collector.costSteps.find(entry => number >= entry.from && number <= entry.to);
    return step ? step.percent : 0;
}

// Kosten des Sammlers mit der laufenden Nummer (1-basiert).
// Jede bereits berechnete Stufe bleibt erhalten: Vorschauen auf kleinere Mengen
// setzen den Cache nicht mehr zurück und erzwingen keine erneute Berechnung.
function getCollectorCostForNumber(numberValue)
{
    const number = Math.max(1, Math.floor(Big(numberValue).toNumber()));

    if (collectorCostCache.length === 0)
    {
        collectorCostCache.push({
            ants: Big(BALANCE.collector.baseCost.ants),
            food: Big(BALANCE.collector.baseCost.food),
            larvae: Big(BALANCE.collector.baseCost.larvae)
        });
    }

    while (collectorCostCache.length < number)
    {
        const nextNumber = collectorCostCache.length + 1;
        const factor = Big(1).add(Big(getCollectorStepPercent(nextNumber)).div(100));
        const previous = collectorCostCache[collectorCostCache.length - 1];
        const next = resource => previous[resource].mul(factor).roundTo(9).ceil();

        collectorCostCache.push({
            ants: next("ants"),
            food: next("food"),
            larvae: next("larvae")
        });
    }

    const cached = collectorCostCache[number - 1];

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
