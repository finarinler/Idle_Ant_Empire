/* =========================================================
   Idle Ant Empire — Forschungszentrum
   Die sechs vorhandenen Karten sind in Strukturen und Einheiten
   getrennt. Die Kartenlogik bleibt unverändert.
========================================================= */

(() =>
{
    "use strict";

    const SOON = "missing"; // Karte normal dargestellt, Button deaktiviert
    const t = key => () => I18N.t(key);

    function building(id, icon, tier, key, max, productionLabelKey)
    {
        const base = `research.science.${key}`;
        return {
            id: `science-${id}`,
            icon,
            type: () => I18N.t("research.science.type.building").replace("{tier}", tier),
            name: t(`${base}.name`),
            desc: t(`${base}.desc`),
            count: { value: "0", max },
            stats: [
                { label: t(productionLabelKey), value: t(`${base}.production`) },
                { label: t("research.science.capacity"), value: () => `0 ${I18N.t(`${base}.capacity`)}` }
            ],
            costLabel: t("research.science.cost.build"),
            cost: t("research.science.unavailable"),
            action: { label: t(`${base}.action`), keepLabel: true },
            status: () => ({ state: SOON, hint: t("research.science.building.status") })
        };
    }

    function scientist(id, icon, tier, key)
    {
        const base = `research.science.${key}`;
        return {
            id: `science-${id}`,
            icon,
            symbolClass: "is-scientist",
            type: () => I18N.t("research.science.type.unit").replace("{tier}", tier),
            name: t(`${base}.name`),
            desc: t(`${base}.desc`),
            count: { value: "0", max: "0" },
            stats: [
                { label: t(`${base}.productionLabel`), value: t(`${base}.production`), tone: "positive" },
                { label: t("research.science.freePlaces"), value: "0", tone: "positive" }
            ],
            costLabel: t("research.science.cost.training"),
            cost: t(`${base}.cost`),
            action: { label: t(`${base}.action`), keepLabel: true },
            status: () => ({ state: SOON, hint: t(`${base}.hint`) })
        };
    }

    CardBuilder.register("research-structures", [
        building("school", "⌂", "I", "school", "20", "research.science.production.building"),
        building("university", "⌂", "II", "university", "10", "research.science.production.building"),
        building("lab", "⚗", "III", "lab", "5", "research.science.production.building"),
        {
            id: "science-structure-planning",
            icon: "⌂",
            type: t("research.structureUpgrades.type"),
            name: t("research.structureUpgrades.name"),
            desc: t("research.structureUpgrades.desc"),
            count: { value: () => GameState.research.structureUpgradesUnlocked ? "1" : "0", max: "1" },
            stats: [
                { label: t("research.structureUpgrades.effectLabel"), value: t("research.structureUpgrades.effect") }
            ],
            costLabel: t("research.science.cost.build"),
            cost: t("research.science.unavailable"),
            action: { label: t("research.structureUpgrades.action"), keepLabel: true },
            status: () => GameState.research.structureUpgradesUnlocked
                ? ({ state: "built", hint: t("research.structureUpgrades.completed") })
                : ({ state: SOON, hint: t("research.structureUpgrades.status") })
        }
    ]);

    CardBuilder.register("research-units", [
        scientist("pupil", "♙", "I", "pupil"),
        scientist("student", "♟", "II", "student"),
        scientist("professor", "♜", "III", "professor")
    ]);
})();
