/* =========================
    Logbuch
    Einträge werden als Daten ({ Zeit, Typ, Schlüssel, Parameter }) gehalten und beim
    Sprachwechsel neu gezeichnet, damit auch ältere Einträge die gewählte Sprache zeigen.
========================= */

const LOG_STYLES = {
    status:      { dot: "dot-status",      text: "log-status" },
    success:     { dot: "dot-success",     text: "log-success" },
    achievement: { dot: "dot-achievement", text: "log-critical" },
    warning:     { dot: "dot-warning",     text: "log-warning" },
    system:      { dot: "dot-system",      text: "log-system" }
};

// Neueste Einträge zuerst
const logEntries = [];
const HUNGER_LOG_MERGE_WINDOW_MS = 60 * 1000;

function showAchievementLogPopup(achievementId)
{
    const definition = typeof getAchievementDefinition === "function"
        ? getAchievementDefinition(achievementId)
        : ACHIEVEMENTS.find(item => item.id === achievementId);
    if (!definition) return;

    let dialog = document.getElementById("achievement-log-dialog");
    if (!dialog)
    {
        dialog = document.createElement("dialog");
        dialog.id = "achievement-log-dialog";
        dialog.className = "achievement-log-dialog";
        dialog.innerHTML = '<div class="achievement-log-dialog-content"><button type="button" class="achievement-log-dialog-close" aria-label="Schließen">×</button><h2 class="achievement-log-dialog-title"></h2><p class="achievement-log-dialog-description"></p><p class="achievement-log-dialog-reward"></p></div>';
        dialog.querySelector(".achievement-log-dialog-close").addEventListener("click", () => dialog.close());
        dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
        document.body.appendChild(dialog);
    }

    dialog.querySelector(".achievement-log-dialog-title").textContent = I18N.t(getAchievementTitleKey(achievementId));
    dialog.querySelector(".achievement-log-dialog-description").textContent = I18N.t("achievement." + achievementId + ".unlocked", { goal: Big(definition.getProgress().goal) });
    const reward = I18N.t("achievement." + achievementId + ".reward");
    const points = definition.epReward > 0 ? " · " + I18N.t("achievementPoints.reward", { points: definition.epReward }) : "";
    dialog.querySelector(".achievement-log-dialog-reward").textContent = reward + points;

    if (typeof dialog.showModal === "function") dialog.showModal();
}

function buildLogEntryElement(entry)
{
    const style = LOG_STYLES[entry.type] || LOG_STYLES.status;

    const time = entry.timestamp.toLocaleTimeString(I18N.getLanguageInfo().localeTag, {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

    const element = document.createElement("div");
    element.classList.add("log-entry");

    const timeSpan = document.createElement("span");
    timeSpan.className = "log-time";
    timeSpan.textContent = `[${time}]`;

    const dot = document.createElement("span");
    dot.className = `dot ${style.dot}`;

    const text = document.createElement("span");
    text.className = `log-text ${style.text}`;
    if (entry.type === "achievement" && entry.params?.achievementId)
    {
        text.classList.add("log-achievement-link");
        text.tabIndex = 0;
        text.setAttribute("role", "button");
        text.setAttribute("aria-haspopup", "dialog");
        const openAchievement = () => showAchievementLogPopup(entry.params.achievementId);
        text.addEventListener("click", openAchievement);
        text.addEventListener("keydown", event =>
        {
            if (event.key === "Enter" || event.key === " ")
            {
                event.preventDefault();
                openAchievement();
            }
        });
    }
    if (entry.maintenanceRaw) text.style.fontWeight = "800";

    let messageParams = entry.params;
    if (entry.key === "status.units.starved" && entry.params?.unitCounts)
    {
        const breakdown = Object.entries(entry.params.unitCounts).map(([unitId, count]) =>
        {
            if (!UnitRegistry.has(unitId)) return "";
            const unit = UnitRegistry.get(unitId);
            return `${count}× ${I18N.t(unit.nameKey)}`;
        }).filter(Boolean).join(" · ");
        messageParams = { ...entry.params, units: breakdown };
    }
    // Eine abgewiesene verirrte Ameise bleibt Teil der grünen Expeditionsmeldung,
    // wird innerhalb dieser Meldung aber gelb hervorgehoben.
    if (entry.key.endsWith("WithAnt") && entry.params?.ant?.key === "status.ant.noHousing")
    {
        const fullMessage = I18N.t(entry.key, { ...messageParams, ant: "" });
        const mainMessage = fullMessage.replace(/\\s*[–—-]\\s*$/, "");
        I18N.renderInto(text, mainMessage);

        const separator = document.createTextNode(" – ");
        const warning = document.createElement("span");
        warning.className = "log-warning";
        I18N.renderInto(warning, I18N.t("status.ant.noHousing"));
        text.append(separator, warning);
    }
    else
    {
        I18N.renderInto(text, I18N.t(entry.key, messageParams));
    }

    element.append(timeSpan, dot, text);

    return element;
}

/**
 * @param {string} key     Übersetzungsschlüssel der Meldung
 * @param {string} type    status | success | achievement | warning | system
 * @param {Object} params  Platzhalter für die Übersetzung
 */
function addLogEntry(key, type = "status", params = null)
{
    if (!DOM.logContent)
    {
        return;
    }

    // Direkt aufeinanderfolgende Hungertod-Meldungen werden kurz zusammengefasst.
    // Nach einer längeren Pause oder einem anderen Ereignis beginnt ein neuer Eintrag.
    if (key === "status.units.starved")
    {
        const latest = logEntries[0];
        const latestAt = latest && latest.timestamp instanceof Date ? latest.timestamp.getTime() : 0;
        const existing = latest?.key === key && Date.now() - latestAt <= HUNGER_LOG_MERGE_WINDOW_MS ? latest : null;
        if (existing)
        {
            existing.timestamp = new Date();
            existing.params.count += params.count;
            Object.entries(params.unitCounts || {}).forEach(([unitId, count]) =>
            {
                existing.params.unitCounts[unitId] = (existing.params.unitCounts[unitId] || 0) + count;
            });

            renderLog();
            return;
        }
    }

    const entry = { timestamp: new Date(), type, key, params };

    logEntries.unshift(entry);
    const emptyState = DOM.logContent.querySelector(".logbook-empty-state");
    if (emptyState) emptyState.remove();
    DOM.logContent.prepend(buildLogEntryElement(entry));
    renderStatusPreview();

    while (logEntries.length > CORE_CONFIG.MAX_LOG_ENTRIES)
    {
        logEntries.pop();

        if (DOM.logContent.lastChild)
        {
            DOM.logContent.removeChild(DOM.logContent.lastChild);
        }
    }
}

// Zeigt die letzten zwei Logbucheinträge (mobil drei) in der Statusleiste.
function renderStatusPreview()
{
    const preview = DOM.statusText;
    if (!preview) return;

    preview.replaceChildren();

    // Neutrale bzw. laufende Zustände gehören in die Statusanzeige,
    // aber ausdrücklich nicht in die dauerhafte Ereignischronik.
    const currentStatus = GameState?.ui?.status;
    const transientStatusKeys = [
        "status.default",
        "status.expeditionStarted",
        "status.build.started",
        "status.unit.trainingStarted"
    ];
    if (currentStatus && transientStatusKeys.includes(currentStatus.key))
    {
        const statusLine = document.createElement("div");
        statusLine.className = "status-preview-current";

        const timeSpan = document.createElement("span");
        timeSpan.className = "log-time";
        const statusTimestamp = currentStatus.timestamp instanceof Date
            ? currentStatus.timestamp
            : new Date();
        const time = statusTimestamp.toLocaleTimeString(I18N.getLanguageInfo().localeTag, {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        });
        timeSpan.textContent = `[${time}]`;

        const messageSpan = document.createElement("span");
        messageSpan.className = "status-preview-message";
        I18N.renderInto(messageSpan, I18N.t(currentStatus.key, currentStatus.params));

        statusLine.append(timeSpan, messageSpan);
        preview.appendChild(statusLine);
    }

    // Die Statuszeile zeigt zusätzlich die letzten echten Logbucheinträge.
    logEntries.slice(0, 2).forEach(entry => {
        preview.appendChild(buildLogEntryElement(entry));
    });
}

// Zeichnet das gesamte Logbuch neu (z. B. nach einem Sprachwechsel)
function renderLog()
{
    if (!DOM.logContent)
    {
        return;
    }

    DOM.logContent.replaceChildren(...logEntries.map(buildLogEntryElement));
    renderStatusPreview();
    if (logEntries.length === 0) {
        const empty = document.createElement("div");
        empty.className = "logbook-empty-state";
        empty.dataset.i18n = "logbook.empty";
        empty.textContent = I18N.tPlain("logbook.empty");
        DOM.logContent.appendChild(empty);
    }
}

function clearLog()
{
    if (DOM.logContent)
    {
        logEntries.length = 0;
        DOM.logContent.replaceChildren();
        updateStatus("status.logCleared", "system");
    }
}


// Ist das Logbuch schon im DOM verdrahtet? (Wartungswarnungen warten sonst, statt verloren zu gehen.)
function isLogReady()
{
    return typeof DOM !== "undefined" && !!DOM && !!DOM.logContent;
}

// Wartungswarnungen: fett, als Schlüssel + Parameter gespeichert, damit sie beim Sprachwechsel
// (renderLog) in der neuen Sprache neu gezeichnet werden.
function addMaintenanceLogEntry(key, params = null)
{
    if (!DOM.logContent) return;
    const entry = { timestamp: new Date(), type: "system", key, params, maintenanceRaw: true };
    logEntries.unshift(entry);
    const emptyState = DOM.logContent.querySelector(".logbook-empty-state");
    if (emptyState) emptyState.remove();
    DOM.logContent.prepend(buildLogEntryElement(entry));
    renderStatusPreview();
    while (logEntries.length > CORE_CONFIG.MAX_LOG_ENTRIES) { logEntries.pop(); if (DOM.logContent.lastChild) DOM.logContent.removeChild(DOM.logContent.lastChild); }
}
