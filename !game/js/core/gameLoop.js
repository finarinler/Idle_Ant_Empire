/* =========================
    Game Loop
    Der Tick treibt nur noch die Anzeige und die Expeditionen an. Die Wirtschaft
    rechnet mit der tatsächlich verstrichenen Zeit (Economy.update) und ist damit
    unabhängig von Tick-Rate, Bildwiederholrate und Tab-Drosselung.
========================= */

let gameTickTimer = null;
let autoSaveTimer = null;

// Autosave: 60 s nach dem letzten Speichern (jedes Speichern setzt den Zähler zurück)
function restartAutosaveTimer()
{
    if (typeof saveWritesEnabled !== "undefined" && !saveWritesEnabled) return;
    if (typeof saveTabIsOwner !== "undefined" && !saveTabIsOwner) return;

    if (autoSaveTimer !== null)
    {
        clearTimeout(autoSaveTimer);
    }

    autoSaveTimer = setTimeout(saveGame, CORE_CONFIG.SAVE_INTERVAL_MS);
}

// Meldungen und Sonder-Save zu Ereignissen der zentralen Wirtschaft
function handleEconomyResult(result)
{
    if (!result)
    {
        return;
    }

    const deaths = {};

    result.deaths.forEach(death => { deaths[death.unit] = (deaths[death.unit] || 0) + 1; });

    const deathCount = Object.values(deaths).reduce((sum, count) => sum + count, 0);

    if (deathCount > 0)
    {
        updateStatus("status.units.starved", "warning", false, {
            count: deathCount,
            unitCounts: deaths
        });
    }

    let needsSpecialSave = false;

    result.completed.forEach(event =>
    {
        if (event.type === "training")
        {
            const def = UnitRegistry.get(event.unit);
            if (event.queueBatch)
            {
                if (event.batchCompleted)
                {
                    updateStatus("status.unit.batchCompleted", "success", false, {
                        count: event.batchCount,
                        unit: { key: def.nameKey }
                    });
                }
            }
            else
            {
                updateStatus(
                    def.recruit.announce && def.recruit.messageKey ? def.recruit.messageKey : "status.unit.trainingCompleted",
                    "success",
                    false,
                    { unit: { key: def.nameKey } }
                );
            }

            if (event.durationSeconds >= CORE_CONFIG.SPECIAL_SAVE_MIN_SECONDS)
            {
                needsSpecialSave = true;
            }
            return;
        }

        if (event.type === "queenChamberQueen")
        {
            updateStatus("status.queenChamber.queenProduced", "success");
            needsSpecialSave = true;
            return;
        }

        if (event.type !== "build") { return; }

        if (event.queueBatch)
        {
            if (event.batchCompleted)
            {
                updateStatus("status.build.batchCompleted", "success", false, {
                    count: event.batchCount,
                    structure: { key: StructureRegistry.get(event.structure).nameKey }
                });
            }
        }
        else
        {
            updateStatus("status.build.completed", "success", false, {
                structure: { key: StructureRegistry.get(event.structure).nameKey }
            });
        }

        // Automatische Abschlüsse ab 60 s lösen (gemeinsam) einen Sonder-Save aus
        if (event.durationSeconds >= CORE_CONFIG.SPECIAL_SAVE_MIN_SECONDS)
        {
            needsSpecialSave = true;
        }
    });

    if (needsSpecialSave)
    {
        saveGame();
    }
}

function updateEconomyWithEvents()
{
    const result = Economy.update();
    handleEconomyResult(result);
    return result;
}

function warnAboutShortages()
{
    const flows = Economy.computeFlows();

    if (flows.stock.food.isZero() && flows.ratio.food < 1)
    {
        updateStatus("status.production.starving", "warning");
    }
}

function tryGrantSmallCollectorReward()
{
    const achievements = GameState.achievements;
    if (!achievements.smallCollector || achievements.smallCollectorAntRewardClaimed) return false;
    if (Economy.getHousingFree().lt(1)) return false;
    if (!Economy.addFoundAnt(1)) return false;

    achievements.smallCollectorAntRewardClaimed = true;
    GameState.stats.expeditionAntsFound = (Number(GameState.stats.expeditionAntsFound) || 0) + 1;
    updateStatus("status.ant.foundStray", "success");
    return true;
}

function gameTick()
{
    GameState.time.ticks++;

    updateEconomyWithEvents();

    updateExpedition();
    updateScoutAutomation();
    updateWoodExpedition();
    if (typeof window.updateResearchTree === "function") window.updateResearchTree();

    // Die Wirtschaft läuft mit 100 ms, Ressourcenanzeigen mit 300 ms und Karten mit 1 s.
    if (GameState.time.ticks % 3 === 0)
    {
        updateResources({ skipCardUpdate: true });
    }

    // Karten und Erfolge seltener aktualisieren als die laufenden Ressourcenwerte.
    if (GameState.time.ticks % 10 === 0)
    {
        updateCardUI();
        warnAboutShortages();
    }
}

function startGameLoop()
{
    // Nie zwei Timer parallel laufen lassen (sonst doppelte Berechnung / Expeditionen)
    if (gameTickTimer !== null)
    {
        return;
    }

    gameTickTimer = setInterval(gameTick, CORE_CONFIG.TICK_INTERVAL_MS);
    restartAutosaveTimer();
}
