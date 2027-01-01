/* =========================
    Holzexpedition: manueller Start und Fortschritt
    Dauer: 5 Minuten. Die Nahrungsexpedition bleibt vollständig unabhängig.
========================= */

function canBeginWoodExpedition()
{
    return !GameState.ui.isResetting
        && !GameState.woodExpedition.isActive
        && isWoodExpeditionUnlocked();
}

function startWoodExpedition()
{
    if (!GameState.achievements.woodcuttersHutTwentyFive)
    {
        updateStatus("status.woodExpedition.needAchievement", "warning");
        return false;
    }

    if (!hasWoodRanger())
    {
        updateStatus("status.woodExpedition.needRanger", "warning");
        return false;
    }

    if (!canBeginWoodExpedition()) return false;

    GameState.woodExpedition.isActive = true;
    GameState.woodExpedition.progress = 0;
    GameState.woodExpedition.startTime = Date.now();

    setWoodExpeditionRunningUI();
    updateStatus("status.woodExpedition.started", "status", true);
    saveGame();
    return true;
}

function handleWoodExpeditionButtonClick()
{
    startWoodExpedition();
}

function updateWoodExpedition()
{
    const expedition = GameState.woodExpedition;
    if (!expedition.isActive)
    {
        updateWoodExpeditionButtonState();
        return;
    }

    const duration = CORE_CONFIG.WOOD_EXPEDITION_DURATION_MS;
    const elapsed = Math.max(0, Date.now() - expedition.startTime);
    const progress = Math.max(0, Math.min((elapsed / duration) * 100, 100));

    expedition.progress = progress;
    updateWoodExpeditionProgressUI(progress);

    if (elapsed >= duration) completeWoodExpedition();
}

// Wie bei der Nahrungsexpedition wird Offline-Zeit nicht auf den Expeditionsfortschritt angerechnet.
function resumeWoodExpedition()
{
    const expedition = GameState.woodExpedition;
    if (expedition.isActive)
    {
        expedition.progress = Math.max(0, Math.min(Number(expedition.progress) || 0, 100));
        expedition.startTime = Date.now() - (expedition.progress / 100) * CORE_CONFIG.WOOD_EXPEDITION_DURATION_MS;
    }
    restoreWoodExpeditionUI();
}
