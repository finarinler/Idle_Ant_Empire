/* =========================
    Offline-Fortschritt
    Verwendet exakt dieselbe zentrale Wirtschaft wie der Onlinebetrieb
    (Economy.advance). Maximal 2 Stunden werden berücksichtigt; ältere Zeit verfällt.
    Bei vielen Ereignissen wird die berücksichtigte Zeit in mehreren Portionen nachgeholt.
    Expeditionen laufen offline nicht weiter.
========================= */

function applyOfflineProgress()
{
    const now = Date.now();
    const lastSaveTimestamp = GameState.time.lastSaveTimestamp;

    GameState.economy.lastUpdateMs = now;

    if (!Number.isFinite(lastSaveTimestamp) || lastSaveTimestamp <= 0)
    {
        return null;
    }

    const elapsedMs = now - lastSaveTimestamp;

    if (elapsedMs <= 0)
    {
        return null;
    }

    const cappedMs = Math.min(elapsedMs, CORE_CONFIG.MAX_OFFLINE_TIME_MS);
    const simulationStartMs = now - cappedMs;
    const result = Economy.advance(cappedMs / 1000);
    const processedMs = Math.min(cappedMs, Math.max(0, result.elapsed * 1000));

    // Wenn Economy.advance sein Iterationslimit erreicht, wird die restliche
    // Offline-Zeit im laufenden Spiel über Economy.update weiter nachgeholt.
    GameState.economy.lastUpdateMs = simulationStartMs + processedMs;
    GameState.economy.pendingCatchUpUntilMs = processedMs < cappedMs - 0.5 ? now : 0;

    return result;
}
