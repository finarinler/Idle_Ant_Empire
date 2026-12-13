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
        // Attribute und Klassen nur ändern, wenn sich der Zustand tatsächlich ändert.
        if (DOM.expeditionBtn.disabled !== locked) DOM.expeditionBtn.disabled = locked;
        if (DOM.expeditionBtn.getAttribute("aria-disabled") !== String(locked))
            DOM.expeditionBtn.setAttribute("aria-disabled", String(locked));

        const scoutOn = isScoutAutomationOn();
        if (DOM.expeditionBtn.classList.contains("scout-locked") !== scoutOn)
            DOM.expeditionBtn.classList.toggle("scout-locked", scoutOn);

        const actionBar = DOM.expeditionBtn.closest(".action-bar");
        if (actionBar)
        {
            if (scoutOn)
            {
                const tooltip = I18N.tPlain("expedition.scoutLockedTitle");
                if (actionBar.dataset.tooltip !== tooltip) actionBar.dataset.tooltip = tooltip;
                if (!actionBar.classList.contains("scout-tooltip-active"))
                    actionBar.classList.add("scout-tooltip-active");
            }
            else
            {
                if (actionBar.hasAttribute("data-tooltip")) delete actionBar.dataset.tooltip;
                if (actionBar.classList.contains("scout-tooltip-active"))
                    actionBar.classList.remove("scout-tooltip-active");
            }
        }
        if (DOM.expeditionBtn.hasAttribute("title")) DOM.expeditionBtn.removeAttribute("title");
    }

    const durationSeconds = getExpeditionDurationMs() / 1000;
    const renderExpeditionStartLabel = (element, seconds = durationSeconds) =>
    {
        if (!element) return;

        const label = I18N.tPlain("expedition.start", { seconds });

        // Nur bei geänderter Beschriftung neu rendern. Der Aufruf erfolgt
        // regelmäßig über die Ressourcenaktualisierung.
        if (element.dataset.expeditionLabelMode === "idle"
            && element.dataset.expeditionLabel === label)
        {
            return;
        }

        delete element.dataset.i18nSignature;
        element.style.textTransform = "none";
        const match = label.match(/^(.*?)\s*\((.*?)\)$/);
        if (!match)
        {
            element.textContent = label;
        }
        else
        {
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
        }

        element.dataset.expeditionLabelMode = "idle";
        element.dataset.expeditionLabel = label;
    };


    if (DOM.expeditionText)
    {
        if (running)
        {
            I18N.setText(DOM.expeditionText, "expedition.running");
            if (DOM.expeditionText.dataset.expeditionLabelMode !== "running")
                DOM.expeditionText.dataset.expeditionLabelMode = "running";
        }
        else
        {
            renderExpeditionStartLabel(DOM.expeditionText);
        }

        if (DOM.expeditionText.classList.contains("dot-animation") !== running)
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
