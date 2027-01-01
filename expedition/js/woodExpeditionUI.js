/* =========================
    Holzexpedition: eigenständige UI
    Keine Abhängigkeit von der Nahrungsexpedition oder der Späher-Automatik.
========================= */

function hasWoodRanger()
{
    return (GameState.eliteUnits.woodRangerCount || 0) >= 1;
}

function isWoodExpeditionUnlocked()
{
    return GameState.achievements.woodcuttersHutTwentyFive === true && hasWoodRanger();
}

function updateWoodExpeditionButtonState()
{
    const button = document.getElementById("wood-expedition-btn");
    const text = document.getElementById("wood-expedition-text");
    const running = GameState.woodExpedition.isActive;
    const unlocked = isWoodExpeditionUnlocked();

    if (button)
    {
        const disabled = running || !unlocked;
        if (button.disabled !== disabled) button.disabled = disabled;
        if (button.getAttribute("aria-disabled") !== String(disabled))
            button.setAttribute("aria-disabled", String(disabled));
    }

    if (text)
    {
        const key = running
            ? "status.woodExpedition.running"
            : unlocked
                ? "expedition.woodStart"
                : "expedition.woodLocked";
        const label = I18N.tPlain(key, { seconds: CORE_CONFIG.WOOD_EXPEDITION_DURATION_MS / 1000 });

        const signature = key + "|" + label;

        // Kein erneutes Erzeugen der Textknoten bei jedem 100-ms-Spieltick.
        if (text.dataset.woodExpeditionLabelSignature !== signature)
        {
            if (running)
            {
                text.textContent = label;
            }
            else
            {
                const match = label.match(/^(.*?)\s*\((.*?)\)$/);
                if (match)
                {
                    const actionLine = document.createElement("span");
                    actionLine.className = "expedition-action-line";
                    actionLine.textContent = match[1].trim();

                    const timeLine = document.createElement("span");
                    timeLine.className = "expedition-time-line";
                    timeLine.textContent = "(" + match[2] + ")";

                    text.replaceChildren(actionLine, timeLine);
                    text.style.textTransform = "none";
                }
                else
                {
                    text.textContent = label;
                }
            }

            text.dataset.woodExpeditionLabelSignature = signature;
        }

        if (text.classList.contains("dot-animation") !== running)
            text.classList.toggle("dot-animation", running);
    }

}

function updateWoodExpeditionProgressUI(progress)
{
    const bar = document.getElementById("wood-expedition-progress");
    if (bar) bar.style.width = `${Math.max(0, Math.min(100, progress))}%`;
}

function setWoodExpeditionRunningUI()
{
    updateWoodExpeditionButtonState();
}

function setWoodExpeditionIdleUI()
{
    updateWoodExpeditionProgressUI(0);
    updateWoodExpeditionButtonState();
}

function restoreWoodExpeditionUI()
{
    if (GameState.woodExpedition.isActive)
    {
        setWoodExpeditionRunningUI();
        updateWoodExpeditionProgressUI(GameState.woodExpedition.progress);
    }
    else
    {
        setWoodExpeditionIdleUI();
    }
}
