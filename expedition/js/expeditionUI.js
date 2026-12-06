/* =========================
    Expedition: Button & Fortschrittsbalken
    Zustand und Beschriftung des Buttons werden immer aus dem Spielzustand
    abgeleitet (updateExpeditionButtonState), nie aus einem eigenen UI-Flag.
========================= */

function updateExpeditionButtonState()
{
    const locked = isExpeditionButtonLocked();
    const running = GameState.expedition.isActive;

    if (DOM.expeditionBtn)
    {
        // Echte Sperre: ein deaktivierter Button löst keine Klicks aus
        DOM.expeditionBtn.disabled = locked;
        DOM.expeditionBtn.setAttribute("aria-disabled", String(locked));
        DOM.expeditionBtn.classList.toggle("scout-locked", isScoutAutomationOn());

        const actionBar = DOM.expeditionBtn.closest(".action-bar");
        if (isScoutAutomationOn())
        {
            // Gestalteter Tooltip statt des nativen weißen Browser-Titels.
            if (actionBar)
            {
                actionBar.dataset.tooltip = I18N.tPlain("expedition.scoutLockedTitle");
                actionBar.classList.add("scout-tooltip-active");
            }
        }
        else if (actionBar)
        {
            delete actionBar.dataset.tooltip;
            actionBar.classList.remove("scout-tooltip-active");
        }
        DOM.expeditionBtn.removeAttribute("title");
    }

    const durationSeconds = getExpeditionDurationMs() / 1000;
    const renderExpeditionStartLabel = element =>
    {
        if (!element) return;
        const label = I18N.tPlain("expedition.start", { seconds: durationSeconds });
        const match = label.match(/^(.*?)(\d+(?:[.,]\d+)?)(\s*(?:s|sn))(\s*\))$/i);
        if (!match)
        {
            element.textContent = label;
            return;
        }
        element.replaceChildren(document.createTextNode(match[1] + match[2]));
        const unit = document.createElement("small");
        unit.className = "expedition-time-unit";
        unit.textContent = match[3].trim();
        element.append(unit, document.createTextNode(match[4]));
    };

    renderExpeditionStartLabel(document.getElementById("wood-expedition-text"));
    renderExpeditionStartLabel(document.getElementById("research-expedition-text"));

    if (DOM.expeditionText)
    {
        if (running)
        {
            I18N.setText(DOM.expeditionText, "expedition.running");
        }
        else
        {
            renderExpeditionStartLabel(DOM.expeditionText);
        }

        DOM.expeditionText.classList.toggle("dot-animation", running);
    }
}

function setExpeditionRunningUI()
{
    updateExpeditionButtonState();
}

function setExpeditionIdleUI()
{
    if (DOM.expeditionProgress)
    {
        DOM.expeditionProgress.style.width = "0%";
    }

    updateExpeditionButtonState();
}

function updateExpeditionProgressUI(progress)
{
    if (DOM.expeditionProgress)
    {
        DOM.expeditionProgress.style.width = `${progress}%`;
    }
}

/**
 * Beim Spielstart: laufende Expedition fortsetzen oder Button im Ruhezustand zeigen.
 */
function restoreExpeditionUI()
{
    if (GameState.expedition.isActive)
    {
        setExpeditionRunningUI();
        updateExpeditionProgressUI(GameState.expedition.progress);
    }
    else
    {
        setExpeditionIdleUI();
    }
}
