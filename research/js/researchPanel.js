/* =========================================================
   Idle Ant Empire — Forschungszentrum
   Forschungsgebäude sind echte Bauprojekte; die Personalkarten
   bleiben vorerst vorbereitete Platzhalter.
========================================================= */

(() =>
{
    "use strict";

    const SOON = "missing"; // Karte normal dargestellt, Button deaktiviert
    const t = key => () => I18N.t(key);

    function building(id, icon, tier, key, structureId)
    {
        const base = `research.science.${key}`;
        const config = BALANCE.researchBuildings[id === "lab" ? "laboratory" : id];
        const projectInfo = () => Economy.getProjectInfo(structureId, "build");
        const projectStatus = () =>
        {
            const state = Economy.getProjectState(structureId, "build");
            if (state.hint && state.hint.key === "status.build.inProgress")
            {
                const project = Economy.getProject(structureId, "build");
                return { state: state.state, hint: { key: state.hint.key, params: { time: formatDuration(project ? project.remaining : 0) } } };
            }
            // Bei fehlenden Ressourcen liefert die Wirtschaft den Grund unter
            // "reason", nicht unter "hint". Für die Forschungskarten wird er
            // als Tooltip angezeigt.
            return {
                state: state.state,
                hint: state.hint || (state.state === "missing" && state.reason && state.reason.key === "status.elite.cannotAfford" ? { key: "status.build.cannotAfford" } : state.state === "missing" ? state.reason : undefined)
            };
        };
        return {
            id: `science-${id}`,
            icon,
            type: () => I18N.t("research.science.type.building").replace("{tier}", tier),
            name: t(`${base}.name`),
            desc: t(`${base}.desc`),
            count: { value: () => String(Economy.getStructureNumber(structureId)), max: String(config.maxCount) },
            stats: [
                { label: t("research.science.production.building"), value: t(`${base}.production`) },
                { label: t(`${base}.capacity`), value: String(config.slotsPerBuilding), tone: "positive" },
                { label: { key: "card.stat.buildTime" }, value: () => formatDuration(projectInfo().seconds) }
            ],
            costLabel: t("research.science.cost.build"),
            cost: () => {
                const values = projectInfo().cost;
                const order = ["researchPoints", "larvae", "ants", "queens", "food", "wood"];
                return { values, order: order.filter(resource => values[resource] && Big(values[resource]).isPositive()) };
            },
            action: {
                label: t(`${base}.action`),
                missingLabel: t("button.missingResources"),
                keepLabel: true,
                preview: { kind: "structure", id: structureId },
                run: () => startStructureProject(structureId, "build"),
                queueProgress: () => {
                    const project = Economy.getProject(structureId, "build");
                    return project ? { fraction: Economy.getProjectProgress(structureId, "build"), key: "button.build" } : null;
                }
            },
            status: projectStatus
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
        building("school", "⌂", "I", "school", "research-school"),
        building("university", "⌂", "II", "university", "research-university"),
        building("lab", "⚗", "III", "lab", "research-laboratory"),

    ]);

    CardBuilder.register("research-units", [
        scientist("pupil", "♙", "I", "pupil"),
        scientist("student", "♟", "II", "student"),
        scientist("professor", "♜", "III", "professor")
    ]);
})();
