/* =========================
    Speichern
    Speichert bewusst still: keine Statusmeldung, kein Logbuch-Eintrag.

    Speicherformat (version 3): Ressourcen sind BigNum und werden als Text gespeichert.
    Der Spielstand enthält den Reset-Marker (RESET_EPOCH) und die Spielversion.
    Die Sprache wird NICHT im Spielstand, sondern separat gespeichert (i18n).

    Zeitpunkte: Autosave alle 60 s (setzt sich bei JEDEM Speichern zurück, auch beim
    manuellen), pagehide als zentrales Sicherheitsnetz, Sonder-Save beim Abschluss
    automatischer Vorgänge von mindestens 60 s (siehe gameLoop.js).
========================= */

const SAVE_VERSION = 3;

function serializeResources()
{
    const serialized = {};

    BIG_RESOURCE_KEYS.forEach(key =>
    {
        serialized[key] = GameState.resources[key].toString();
    });

    return serialized;
}

function serializeEconomy()
{
    const eco = GameState.economy;
    const unmet = {};

    Object.keys(eco.unmet).forEach(key => { unmet[key] = eco.unmet[key].toString(); });

    return {
        broodExpertEnabled: eco.broodExpertEnabled !== false,
        deathTimers: Object.assign({}, eco.deathTimers),
        hatch: Object.assign({}, eco.hatch),
        trainings: Object.assign({}, eco.trainings || {}),
        trainingQueues: JSON.parse(JSON.stringify(eco.trainingQueues || {})),
        trainingQueueProgress: JSON.parse(JSON.stringify(eco.trainingQueueProgress || {})),
        queenPurchases: eco.queenPurchases || 0,
        legacyQueenCount: eco.legacyQueenCount || 0,
        queenRoster: JSON.parse(JSON.stringify(eco.queenRoster || [])),
        queenChamberQueenTimer: Number(eco.queenChamberQueenTimer) || 0,
        unmet
    };
}

let saveInProgress = false;

// Ein einziger, vom Statistikmodul unabhängiger Sicherungspunkt beim Verlassen der Seite.
window.addEventListener("pagehide", () =>
{
    window.__IDLE_ANT_GAME_UNLOADING__ = true;
    // Vor Abschluss des Ladens darf ein pagehide den alten Offline-Zeitanker
    // nicht überschreiben.
    if (window.__IDLE_ANT_GAME_READY__ && typeof saveGame === "function") saveGame();
});

// Wird eine Seite aus dem Back/Forward-Cache wiederhergestellt, muss Autosave
// weiterlaufen und der nächste pagehide erneut gespeichert werden.
window.addEventListener("pageshow", event =>
{
    if (!event.persisted) return;
    window.__IDLE_ANT_GAME_UNLOADING__ = false;
    if (typeof restartAutosaveTimer === "function") restartAutosaveTimer();
});

function saveGame()
{
    if (typeof GameState === "undefined" || !GameState.ui || GameState.ui.isResetting || saveInProgress)
    {
        return;
    }

    saveInProgress = true;

    try
    {
        // Wirtschaft fortschreiben und alle dabei ausgelösten Ereignisse verarbeiten.
        // Während des frühen Ladens kann der Ereignis-Dispatcher noch fehlen.
        try
        {
            if (typeof updateEconomyWithEvents === "function")
            {
                updateEconomyWithEvents();
            }
            else if (typeof Economy !== "undefined" && typeof Economy.update === "function")
            {
                Economy.update();
            }
        }
        catch (economyError)
        {
            console.error("Wirtschaft konnte vor dem Speichern nicht vollständig aktualisiert werden:", economyError);
        }

        const now = Date.now();
        const economyTimestamp = Number(GameState.economy && GameState.economy.lastUpdateMs);
        // Bei noch laufendem Catch-up muss der offene Zeitrest auch einen Reload
        // überleben. Deshalb den zuletzt wirklich simulierten Zeitpunkt speichern.
        GameState.time.lastSaveTimestamp = Number.isFinite(economyTimestamp) && economyTimestamp > 0
            ? Math.min(now, economyTimestamp)
            : now;

        const saveData = {
            version: SAVE_VERSION,
            resetEpoch: RESET_EPOCH,
            gameVersion: GAME_VERSION,
            time: {
                ticks: GameState.time.ticks,
                lastSaveTimestamp: GameState.time.lastSaveTimestamp
            },
            resources: serializeResources(),
            structures: GameState.structures,
            eliteUnits: GameState.eliteUnits,
            stats: GameState.stats,
            achievements: GameState.achievements,
            research: GameState.research,
            expedition: GameState.expedition,
            woodExpedition: GameState.woodExpedition,
            economy: serializeEconomy(),
            construction: GameState.construction
        };

        localStorage.setItem(CORE_CONFIG.SAVE_KEY, JSON.stringify(saveData));
    }
    catch (e)
    {
        console.error("Fehler beim Speichern:", e);
    }
    finally
    {
        saveInProgress = false;
        // Auch nach einem fehlgeschlagenen Speicherversuch bleibt Autosave aktiv.
        if (!window.__IDLE_ANT_GAME_UNLOADING__ && typeof restartAutosaveTimer === "function")
        {
            restartAutosaveTimer();
        }
    }
}