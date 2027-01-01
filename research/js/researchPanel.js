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

    function pupilUnit()
    {
        // Die erforschbare Schüler-Einheit verwendet intern weiterhin die
        // bestehende Economy-ID "student"; fachlich ist sie die Stufe I (Schüler).
        const id = "student";
        const base = "research.science.pupil";
        const trainingSeconds = () => Economy.getTrainingSeconds(id);
        const trainingTime = () =>
        {
            const seconds = trainingSeconds();
            return seconds < 60
                ? `${seconds} ${I18N.t("statistics.unit.second")}`
                : `${Math.floor(seconds / 60)} ${I18N.t("statistics.unit.minute")}`;
        };
        const status = () =>
        {
            const state = Economy.getRecruitState(id);
            return { state: state.state, hint: state.hint || state.reason, reason: state.reason };
        };
        return {
            id: "science-pupil",
            trainingProgressId: "training-student-progress",
            icon: "♙",
            symbolClass: "is-scientist",
            type: () => I18N.t("research.science.type.unit").replace("{tier}", "I"),
            name: t(`${base}.name`),
            desc: t(`${base}.desc`),
            count: {
                value: () => formatGameNumber(Economy.getUnitCount(id)),
                max: () => formatGameNumber(Economy.getUnitMaxCount(UnitRegistry.get(id)))
            },
            stats: [
                { label: t(`${base}.productionLabel`), value: () => `+${formatDecimal(0.1, 1)} [[RP]]/s`, tone: "positive" },
                {
                    label: { key: "card.stat.totalProduction" },
                    value: () => {
                        const flows = Economy.computeFlows();
                        const produced = (flows.unitProduced[id] || {}).researchPoints || BigNum.ZERO;
                        return `${produced.isPositive() ? "+" : ""}${formatRate(produced.roundTo(1))} [[RP]]/s`;
                    },
                    tone: "positive"
                },
                { label: { key: "card.stat.upkeep" }, value: () => `−${formatDecimal(0.1, 1)} [[F]]/s` },
                { label: { key: "card.stat.trainingTime" }, value: trainingTime },
                {
                    label: t("research.science.freePlaces"),
                    value: () => formatGameNumber(Math.max(0, Economy.getUnitMaxCount(UnitRegistry.get(id)) - Economy.getUnitNumber(id))),
                    tone: "positive"
                }
            ],
            costLabel: t("research.science.cost.training"),
            cost: () => ({ values: Economy.getRecruitCost(id), order: ["ants", "food"] }),
            action: {
                label: t(`${base}.action`),
                missingLabel: { key: "button.missingResources" },
                maxLabel: { key: "button.alreadyTrained" },
                keepLabel: true,
                preview: { kind: "unit", id },
                batchOptions: () => Economy.getTrainingBatchOptions(id),
                queueProgress: () => {
                    const batch = Economy.getTrainingQueueProgress(id);
                    if (batch) { return { ...batch, key: "queue.progress.training" }; }
                    const training = GameState.economy.trainings && GameState.economy.trainings[id];
                    return training && training.duration > 0
                        ? { fraction: 1 - training.remaining / training.duration, key: "button.train" }
                        : null;
                },
                batchRun: amount => recruitUnitBatch(id, amount),
                run: buyStudent
            },
            status
        };
    }

    CardBuilder.register("research-structures", [
        building("school", "⌂", "I", "school", "research-school"),
        building("university", "⌂", "II", "university", "research-university"),
        building("lab", "⚗", "III", "lab", "research-laboratory"),

    ]);

    CardBuilder.register("research-units", [
        pupilUnit(),
        scientist("student", "♟", "II", "student"),
        scientist("professor", "♜", "III", "professor")
    ]);
})();
