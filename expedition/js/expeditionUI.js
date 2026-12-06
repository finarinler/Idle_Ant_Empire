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
    const renderExpeditionStartLabel = (element, seconds = durationSeconds) =>
    {
        if (!element) return;
        element.style.textTransform = "none";
        const label = I18N.tPlain("expedition.start", { seconds });
        const match = label.match(/^(.*?)\s*\((.*?)\)$/);
        if (!match)
        {
            element.textContent = label;
            return;
        }

        const actionLine = document.createElement("span");
        actionLine.className = "expedition-action-line";
        actionLine.textContent = match[1].trim();

        const timeLine = document.createElement("span");
        timeLine.className = "expedition-time-line";
        const timeMatch = match[2].match(/^(.*?)(s|sn)$/i);
        if (timeMatch)
        {
            timeLine.append(document.createTextNode("(" + timeMatch[1]));
            const unit = document.createElement("small");
            unit.className = "expedition-time-unit";
            unit.textContent = timeMatch[2];
            timeLine.append(unit, document.createTextNode(")"));
        }
        else
        {
            timeLine.textContent = "(" + match[2] + ")";
        }

        element.replaceChildren(actionLine, timeLine);
    };

    renderExpeditionStartLabel(document.getElementById("wood-expedition-text"), "???");
    renderExpeditionStartLabel(document.getElementById("research-expedition-text"), "???");

    if (DOM.expeditionText)
    {
        if (running)
        {
            const actionLine = document.createElement("span");
            actionLine.className = "expedition-action-line dot-animation";
            actionLine.textContent = I18N.tPlain("expedition.running");
            actionLine.style.textTransform = "none";
            for (let i = 1; i <= 3; i++)
            {
                const dot = document.createElement("span");
                dot.className = "expedition-animated-dot";
                dot.setAttribute("aria-hidden", "true");
                dot.textContent = ".";
                actionLine.appendChild(dot);
            }
            DOM.expeditionText.replaceChildren(actionLine);
        }
        else
        {
            renderExpeditionStartLabel(DOM.expeditionText);
        }

        DOM.expeditionText.classList.remove("dot-animation");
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
