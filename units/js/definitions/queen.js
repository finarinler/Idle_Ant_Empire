/* =========================
    Königin (Definition)
    Produziert 0,1 Larven/s und verbraucht 0,5 Nahrung/s (Überlebensressource).
    Die Larvenproduktion skaliert mit der Effizienz (keine Alles-oder-nichts-Produktion mehr).
    Wohnraum: 5.
========================= */

function getCurrentQueenFoodCost()
{
    const queens = Math.max(0, GameState.resources.queens.toNumber() || 0);

    if (queens === 0) { return Big(250); }
    if (queens === 1) { return Big(500); }

    // Ab der dritten Königin steigen die Nahrungskosten je weiterer Königin um 2,5 %.
    return Big(500).mul(Big(1.025).pow(queens - 1));
}

function getCurrentQueenAntCost()
{
    const queens = Math.max(0, GameState.resources.queens.toNumber() || 0);

    if (queens === 0) { return Big(1); }
    if (queens === 1) { return Big(3); }

    // Ab der dritten Königin steigen die Ameisenkosten jeweils um 2.
    return Big(2 * queens + 1);
}

UnitRegistry.register({
    id: "queen",
    nameKey: "unit.queen.name",
    store: { kind: "resource", key: "queens" },
    housing: 5,

    consumption: [{ resource: "food", rate: BALANCE.upkeep["queen"], kind: "survival" }],
    production: [{ resource: "larvae", rate: BALANCE.larvaeProductionPerQueen }],
    refund: { food: BALANCE.refunds["queen"] },

    recruit: {
        getCost: () => {
            const queens = Math.max(0, GameState.resources.queens.toNumber() || 0);
            const ants = getCurrentQueenAntCost();
            return {
                ants,
                larvae: queens === 0 ? 0 : ants.add(5),
                food: getCurrentQueenFoodCost()
            };
        },
        announce: false
    }
});
