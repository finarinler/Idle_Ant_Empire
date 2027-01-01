/* =========================
    Schüler (Definition)
    Jeder Schüler erzeugt 0,1 Forschungspunkte pro Sekunde und verbraucht
    dafür 0,1 Nahrung pro Sekunde. Jede vorhandene Schule stellt 10 Plätze bereit.
========================= */

function getStudentCostForNumber(numberValue)
{
    const number = Math.max(1, Math.floor(Big(numberValue).toNumber()));
    if (!Number.isFinite(number))
    {
        return { ants: Big(Infinity), food: Big(Infinity) };
    }

    const factor = Big(1.1).pow(number - 1);
    return {
        ants: Big(10).mul(factor).ceil(),
        food: Big(100).mul(factor).ceil()
    };
}

UnitRegistry.register({
    id: "student",
    nameKey: "unit.student.name",
    store: { kind: "resource", key: "students" },
    housing: 0,
    maxCount: () => Economy.getStructureNumber("research-school") * BALANCE.researchBuildings.school.slotsPerBuilding,
    unlockedCount: () => GameState.research.skillTree.completedNodes.includes("students") ? Infinity : 0,
    consumption: [{ resource: "food", rate: 0.1, kind: "survival" }],
    production: [{ resource: "researchPoints", rate: 0.1 }],
    recruit: {
        getCost: () => getStudentCostForNumber(GameState.resources.students.add(1)),
        announce: false
    }
});
