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
const SAVE_BACKUP_KEY_PREVIOUS = "ant_empire_save_previous";
const SAVE_TAB_LOCK_KEY = "ant_empire_save_tab_lock";
const SAVE_TAB_LOCK_TTL_MS = 60000;
const SAVE_TAB_LOCK_HEARTBEAT_MS = 10000;
const INITIAL_SAVE_DELAY_MS = 30000;

const SAVE_TAB_ID = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
let saveTabIsOwner = false;
let saveWritesEnabled = false;
let saveOwnershipHeartbeat = null;
let initialSaveTimer = null;

function readSaveTabLock()
{
    try
    {
        const raw = localStorage.getItem(SAVE_TAB_LOCK_KEY);
        return raw ? JSON.parse(raw) : null;
    }
    catch (_) { return null; }
}

function acquireSaveOwnership()
{
    try
    {
        const current = readSaveTabLock();
        if (current && current.owner !== SAVE_TAB_ID && Number(current.expiresAt) > Date.now())
        {
            saveTabIsOwner = false;
            console.warn("[Speicherung] Ein anderer Spieltab besitzt bereits die Schreibrechte. Dieser Tab bleibt schreibgeschützt.");
            return false;
        }

        localStorage.setItem(SAVE_TAB_LOCK_KEY, JSON.stringify({ owner: SAVE_TAB_ID, expiresAt: Date.now() + SAVE_TAB_LOCK_TTL_MS }));
        saveTabIsOwner = readSaveTabLock()?.owner === SAVE_TAB_ID;
        if (!saveTabIsOwner) return false;

        saveOwnershipHeartbeat = window.setInterval(() =>
        {
            const lock = readSaveTabLock();
            if (!lock || lock.owner !== SAVE_TAB_ID)
            {
                saveTabIsOwner = false;
                if (saveOwnershipHeartbeat !== null) window.clearInterval(saveOwnershipHeartbeat);
                saveOwnershipHeartbeat = null;
                console.warn("[Speicherung] Schreibrechte gingen an einen anderen Tab über. Dieser Tab speichert nicht mehr.");
                return;
            }
            try
            {
                localStorage.setItem(SAVE_TAB_LOCK_KEY, JSON.stringify({ owner: SAVE_TAB_ID, expiresAt: Date.now() + SAVE_TAB_LOCK_TTL_MS }));
            }
            catch (_) { saveTabIsOwner = false; }
        }, SAVE_TAB_LOCK_HEARTBEAT_MS);

        return true;
    }
    catch (error)
    {
        console.error("[Speicherung] Tab-Schutz konnte nicht initialisiert werden:", error);
        saveTabIsOwner = false;
        return false;
    }
}

function scheduleInitialSave()
{
    if (!saveTabIsOwner) return;
    if (initialSaveTimer !== null) window.clearTimeout(initialSaveTimer);
    initialSaveTimer = window.setTimeout(() =>
    {
        initialSaveTimer = null;
        if (!saveTabIsOwner || window.__IDLE_ANT_GAME_UNLOADING__) return;
        saveWritesEnabled = true;
        saveGame();
    }, INITIAL_SAVE_DELAY_MS);
}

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
let saveStatusTimer = null;

function updateSaveStatus(state)
{
    const indicator = document.getElementById("save-status");
    if (!indicator) return;

    if (saveStatusTimer !== null)
    {
        window.clearTimeout(saveStatusTimer);
        saveStatusTimer = null;
    }

    const states = {
        saving: { icon: "◌", label: "Speichert …", className: "is-saving" },
        saved: { icon: "✓", label: "Gespeichert", className: "is-saved" },
        error: { icon: "!", label: "Speichern fehlgeschlagen", className: "is-error" }
    };
    const status = states[state];
    if (!status) return;

    indicator.hidden = false;
    indicator.className = "save-status " + status.className;
    indicator.textContent = status.icon + " " + status.label;
    indicator.setAttribute("aria-label", status.label);

    if (state !== "saving")
    {
        saveStatusTimer = window.setTimeout(() =>
        {
            indicator.hidden = true;
            indicator.textContent = "";
            indicator.className = "save-status";
            saveStatusTimer = null;
        }, state === "error" ? 3500 : 1600);
    }
}

// Vor der nativen Browser-Nachfrage synchron speichern. Der Browser zeigt danach
// seinen eigenen Dialog; sowohl Abbrechen als auch Verlassen haben damit bereits
// einen abgeschlossenen Speicherversuch ausgelöst.
window.addEventListener("beforeunload", event =>
{
    if (!window.__IDLE_ANT_GAME_READY__ || !saveTabIsOwner || (typeof GameState !== "undefined" && GameState.ui && GameState.ui.isResetting))
    {
        return;
    }

    // Auch während der 30-s-Startphase den aktuellen, fertig geladenen Stand sichern.
    saveWritesEnabled = true;
    saveGame();

    // Moderne Browser zeigen nur einen eigenen, nicht frei formulierbaren Dialog.
    event.preventDefault();
    event.returnValue = "";
});

// Ein einziger, vom Statistikmodul unabhängiger Sicherungspunkt beim Verlassen der Seite.
window.addEventListener("pagehide", () =>
{
    window.__IDLE_ANT_GAME_UNLOADING__ = true;
    // Vor Abschluss des Ladens darf ein pagehide den alten Offline-Zeitanker
    // nicht überschreiben.
    if (window.__IDLE_ANT_GAME_READY__ && saveTabIsOwner && typeof saveGame === "function")
    {
        // Auch beim Schließen innerhalb der 30-s-Startphase den fertig geladenen Stand sichern.
        saveWritesEnabled = true;
        saveGame();
    }
    const lock = readSaveTabLock();
    if (lock && lock.owner === SAVE_TAB_ID)
    {
        try { localStorage.removeItem(SAVE_TAB_LOCK_KEY); } catch (_) { /* ignorieren */ }
    }
    if (saveOwnershipHeartbeat !== null) window.clearInterval(saveOwnershipHeartbeat);
});

// Wird eine Seite aus dem Back/Forward-Cache wiederhergestellt, muss Autosave
// weiterlaufen und der nächste pagehide erneut gespeichert werden.
window.addEventListener("pageshow", event =>
{
    if (!event.persisted) return;
    window.__IDLE_ANT_GAME_UNLOADING__ = false;
    const ownsSave = acquireSaveOwnership();
    if (!ownsSave)
    {
        saveWritesEnabled = false;
        return;
    }
    if (saveWritesEnabled && typeof restartAutosaveTimer === "function") restartAutosaveTimer();
});

function saveGame()
{
    if (!saveWritesEnabled || !saveTabIsOwner || typeof GameState === "undefined" || !GameState.ui || GameState.ui.isResetting || saveInProgress)
    {
        return;
    }

    saveInProgress = true;
    updateSaveStatus("saving");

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

        const serialized = JSON.stringify(saveData);
        const verified = JSON.parse(serialized);
        if (!verified || verified.resetEpoch !== RESET_EPOCH || !verified.resources || !verified.structures || !verified.eliteUnits)
        {
            throw new Error("Der neue Spielstand hat die interne Vollständigkeitsprüfung nicht bestanden.");
        }

        const previous = localStorage.getItem(CORE_CONFIG.SAVE_KEY);
        if (previous)
        {
            try
            {
                const previousData = JSON.parse(previous);
                if (previousData && previousData.resetEpoch === RESET_EPOCH && previousData.resources && previousData.structures && previousData.eliteUnits)
                {
                    localStorage.setItem(SAVE_BACKUP_KEY_PREVIOUS, previous);
                }
            }
            catch (_) { /* Einen bereits beschädigten alten Stand nicht als Backup übernehmen. */ }
        }
        localStorage.setItem(CORE_CONFIG.SAVE_KEY, serialized);
        updateSaveStatus("saved");
        return true;
    }
    catch (e)
    {
        console.error("Fehler beim Speichern:", e);
        updateSaveStatus("error");
        return false;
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