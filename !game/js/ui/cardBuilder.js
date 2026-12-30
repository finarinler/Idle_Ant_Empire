/* =========================================================
    Karten-Baukasten
    Gemeinsamer Renderer für alle Kaufkarten (Einheiten, Gebäude,
    Forschungs-Einträge). Optisch verbindliche Vorlage: Forschungskarte.

    Die Daten kommen aus den Katalogen (units/js/unitCatalog.js,
    structures/js/structureCatalog.js, research/js/researchPanel.js).
    Ein Katalog-Eintrag beschreibt nur Daten und Aktionen:

    {
        id, group,                 // group = data-card-group des Ziel-Containers
        icon, symbolClass, type, name, desc,    // Textangaben: "Text" | { key, params } | Funktion dazu
        startsHidden,              // Karte beim Start ausblenden (falls erforderlich)
        count: { value, max },     // Bestandsanzeige oben rechts (optional)
        stats: [{ label, value, tone }],
        costLabel,                 // optional, Standard: card.label.cost
        cost,                      // () => ({ values, order }) | Textangabe
        progressId,                // optionaler Fortschrittsbalken (ID bleibt für eigene Logik)
        action: { label, missingLabel, keepLabel, run },
        stepper: { label, canDec, canInc, dec, inc },   // optional: Zielstufe wählen (− / +)
        status                     // () => ({ state, hint }); state: available | missing |
                                   //   locked | max | built | soon
    }

    Alle Texte werden bei Änderung neu gesetzt (Sprachwechsel inklusive).
    Platzhalter [[F]] / \n werden von I18N.renderInto aufgelöst.
========================================================= */

const CardBuilder = (function ()
{
    "use strict";

    const groups = new Map();   // Gruppen-ID -> Einträge
    const mounted = [];         // { entry, nodes }
    const PREVIEW_ENABLED_KEY = "iae_action_tooltips_enabled";
    let previewsEnabled = (() => { try { return localStorage.getItem(PREVIEW_ENABLED_KEY) !== "false"; } catch (_) { return true; } })();

    function statPriority(stat)
    {
        const key = stat && stat.label && stat.label.key || "";
        // Produktionswert -> zugehöriger Bonus -> Verbrauch -> Gesamtproduktion -> Rest.
        if (key === "card.stat.foodProduction" || key === "card.stat.larvaeProduction") { return 0; }
        if (/bonus/i.test(key)) { return 1; }
        if (key === "card.stat.foodConsumption" || key === "card.stat.upkeep") { return 2; }
        if (key === "card.stat.totalProduction") { return 3; }
        return 4;
    }

    function orderedStats(stats)
    {
        return (stats || []).map((stat, index) => ({ stat, index }))
            .sort((a, b) =>
                (Number.isFinite(a.stat.cardOrder) ? a.stat.cardOrder : statPriority(a.stat)) -
                (Number.isFinite(b.stat.cardOrder) ? b.stat.cardOrder : statPriority(b.stat)) ||
                a.index - b.index)
            .map(item => item.stat);
    }

    const STATE_LABEL_KEYS = {
        locked: "button.locked",
        soon: "button.locked",
        max: "button.maxReached",
        built: "button.built",
        training: "button.training"
    };

    /* ---------- Hilfsfunktionen ---------- */

    function resolve(value)
    {
        return typeof value === "function" ? value() : value;
    }

    function toText(spec)
    {
        const value = resolve(spec);

        if (value === null || value === undefined)
        {
            return "";
        }

        if (typeof value === "object")
        {
            return typeof value.key === "string" ? I18N.t(value.key, value.params) : String(value.text ?? "");
        }

        return String(value);
    }

    function setText(node, spec)
    {
        if (!node)
        {
            return;
        }

        const text = toText(spec);

        if (node._cardText === text)
        {
            return;
        }

        node._cardText = text;
        I18N.renderInto(node, text);
    }


    // Aktionslabels enthalten nur Klartext/Übersetzungen. Direktes textContent
    // verhindert, dass die Labels durch die allgemeine Rich-Text-Auflösung leer bleiben.
    function setActionLabel(node, spec)
    {
        if (node) { node.textContent = toText(spec); }
    }

    function create(tag, className, parent, attributes)
    {
        const node = document.createElement(tag);

        if (className)
        {
            node.className = className;
        }

        if (attributes)
        {
            Object.entries(attributes).forEach(([name, value]) => node.setAttribute(name, value));
        }

        if (parent)
        {
            parent.appendChild(node);
        }

        return node;
    }

    function positionPreview(nodes, event)
    {
        if (!nodes.preview || nodes.preview.hidden || !event) { return; }
        const offset = 18;
        const rect = nodes.preview.getBoundingClientRect();
        const left = Math.min(event.clientX + offset, window.innerWidth - rect.width - 10);
        const top = Math.min(event.clientY + offset, window.innerHeight - rect.height - 10);
        nodes.preview.style.left = Math.max(10, left) + "px";
        nodes.preview.style.top = Math.max(10, top) + "px";
    }

    function hidePreview(nodes)
    {
        if (!nodes.preview) { return; }
        if (nodes.previewHideTimer)
        {
            clearTimeout(nodes.previewHideTimer);
            nodes.previewHideTimer = null;
        }
        nodes.preview.hidden = true;
        if (nodes.previewMoveHandler)
        {
            document.removeEventListener("mousemove", nodes.previewMoveHandler);
            nodes.previewMoveHandler = null;
        }
    }

    function scheduleHidePreview(nodes)
    {
        if (!nodes.preview) { return; }
        if (nodes.previewHideTimer) { clearTimeout(nodes.previewHideTimer); }
        // Kurze Übergangszeit erlaubt den Weg vom Button in den frei positionierten Tooltip.
        nodes.previewHideTimer = setTimeout(() => {
            nodes.previewHideTimer = null;
            if (!nodes.preview.matches(":hover")) { hidePreview(nodes); }
        }, 180);
    }

    function showPreview(entry, nodes, requested, event)
    {
        if (!nodes.preview || !entry.action.preview || (entry.id === "scout" && hasScout())) { return; }
        if (!previewsEnabled) { return; }

        let quantity = 1;
        let preview;
        try
        {
            const options = typeof entry.action.batchOptions === "function"
                ? entry.action.batchOptions()
                : { max: 1 };
            // MAX muss auch dann eine Vorschau zeigen, wenn aktuell noch keine
            // Einheit bezahlbar ist: dann wird wenigstens der nächste Kauf erklärt.
            quantity = requested === "max"
                ? Math.max(1, Number(options.max) || 0)
                : Math.max(1, Number(requested) || 1);
            const targetLevel = typeof entry.action.preview.targetLevel === "function"
                ? entry.action.preview.targetLevel()
                : entry.action.preview.targetLevel;
            preview = Economy.getActionPreview(entry.action.preview.kind, entry.action.preview.id, quantity, targetLevel);
            if (!preview || !preview.quantity) { throw new Error("Keine Vorschau-Menge berechnet."); }
        }
        catch (error)
        {
            console.error('[CardBuilder] Vorschau für "' + entry.id + '" fehlgeschlagen:', error);
            // Robuster Fallback: mindestens die Kosten der nächsten Einheit anzeigen.
            nodes.preview.textContent = "";
            const heading = document.createElement("div");
            heading.className = "iae-card-preview-heading";
            heading.textContent = I18N.t("tooltip.preview.expectedCosts");
            nodes.preview.appendChild(heading);
            const descriptor = entry.action.preview;
            const targetLevel = typeof descriptor.targetLevel === "function" ? descriptor.targetLevel() : descriptor.targetLevel;
            const costs = descriptor.kind === "unit"
                ? Economy.getRecruitCost(descriptor.id) || {}
                : descriptor.kind === "upgrade"
                    ? Economy.getProjectInfo(descriptor.id, "upgrade", targetLevel).cost
                    : Economy.getProjectInfo(descriptor.id, "build").cost;
            const names = { researchPoints: "RP", larvae: I18N.t("resource.larvae"), ants: I18N.t("tooltip.preview.ants"), queens: I18N.t("tooltip.preview.queens"), food: I18N.t("resource.food"), wood: I18N.t("resource.wood") };
            Object.keys(names).forEach(key =>
            {
                const value = costs[key];
                if (!value || !Big(value).isPositive()) { return; }
                const line = document.createElement("div");
                line.textContent = formatCostNumber(value) + " " + names[key];
                nodes.preview.appendChild(line);
            });
            const unit = descriptor.kind === "unit" ? UnitRegistry.get(descriptor.id) : null;
            if (unit && unit.housing > 0)
            {
                const line = document.createElement("div");
                line.textContent = I18N.t("tooltip.preview.housingUsed") + ": " + formatGameNumber(unit.housing);
                nodes.preview.appendChild(line);
            }
            nodes.preview.hidden = false;
            if (event) { positionPreview(nodes, event); }
            return;
        }

        const productionLines = [];
        const consumptionLines = [];
        const otherLines = [];
        const timeLines = [];
        const resourceNames = { researchPoints: "RP", larvae: "L", ants: "A", queens: "Q", food: "F", wood: "W" };

        RESOURCE_IDS.forEach(resource =>
        {
            const produced = preview.produced[resource];
            const consumed = preview.consumed[resource];
            if (produced && produced.isPositive())
            {
                productionLines.push({ text: `${I18N.t("tooltip.preview.production." + resource)}: +${formatRate(produced)}`, tone: "production", abbreviation: resourceNames[resource], suffix: "/s" });
            }
            if (consumed && consumed.isPositive())
            {
                consumptionLines.push({ text: `${I18N.t("tooltip.preview.consumption." + resource)}: −${formatRate(consumed)}`, tone: "consumption", abbreviation: resourceNames[resource], suffix: "/s" });
            }
            const capacity = preview.capacity[resource];
            if (capacity && capacity.isPositive())
            {
                otherLines.push({ text: `+${formatGameNumber(capacity)}`, abbreviation: resourceNames[resource] , suffix: ` ${I18N.t("tooltip.preview.capacity")}` });
            }
        });

        if (entry.action.preview.kind === "unit")
        {
            const unitDef = UnitRegistry.get(entry.action.preview.id);
            if (unitDef.housing > 0) { otherLines.push({ text: I18N.t("tooltip.preview.housingUsed") + ": +" + formatGameNumber(unitDef.housing * preview.quantity) }); }
            if (entry.action.preview.id === "builder")
            {
                const before = Economy.getUnitNumber("builder");
                const after = Math.min(BALANCE.builder.maxBuilders, before + preview.quantity);
                const reduction = (after - before) * BALANCE.builder.reductionPerBuilder;
                if (reduction > 0) { otherLines.push({ text: I18N.t("tooltip.preview.buildSpeed") + ": −" + formatDecimal(reduction * 100, 1) + " %" }); }
            }
        }
        else if (entry.action.preview.id === "housing-chamber") { otherLines.push({ text: I18N.t("tooltip.preview.housingCapacity") + ": +" + formatGameNumber(Economy.getHousingPerChamber() * preview.quantity) }); }
        else if (entry.action.preview.id === "construction-chamber") { otherLines.push({ text: I18N.t("tooltip.preview.builderLimit") + ": +" + formatGameNumber(preview.quantity) }); }

        const costLines = [];
        Object.keys(resourceNames).forEach(resource =>
        {
            const value = preview.costs[resource];
            if (!value || !value.isPositive()) { return; }
            const label = resource === "food" ? I18N.t("resource.food")
                : resource === "larvae" ? I18N.t("resource.larvae")
                : resource === "ants" ? I18N.t("tooltip.preview.ants")
                : resource === "wood" ? I18N.t("resource.wood")
                : resource === "researchPoints" ? "RP"
                : I18N.t("tooltip.preview.queens");
            costLines.push({ cost: value, label, abbreviation: resourceNames[resource] });
        });

        const lines = [];
        if (requested === "max" || Number(requested) > 1)
        {
            lines.push({ text: I18N.t("tooltip.preview.quantity", { quantity: preview.quantity }), heading: true });
        }
        if (productionLines.length)
        {
            lines.push({ text: I18N.t("tooltip.preview.expectedProduction"), heading: true });
            lines.push(...productionLines);
        }
        if (consumptionLines.length)
        {
            lines.push({ text: I18N.t("tooltip.preview.expectedConsumption"), heading: true });
            lines.push(...consumptionLines);
        }
        if (otherLines.length || costLines.length)
        {
            lines.push({ text: I18N.t("tooltip.preview.expectedCosts"), heading: true });
            lines.push(...otherLines);
            lines.push(...costLines);
        }
        timeLines.push({ text: `${I18N.t("tooltip.preview.expectedDuration")}: ${formatDuration(preview.seconds)}` });
        if (timeLines.length)
        {
            lines.push({ text: I18N.t("tooltip.preview.expectedTime"), heading: true });
            lines.push(...timeLines);
        }

        nodes.preview.textContent = "";
        lines.forEach(line =>
        {
            const row = document.createElement("div");
            row.className = line.heading ? "iae-card-preview-heading" : line.tone ? "iae-card-preview-" + line.tone : "";
            if (line.cost !== undefined)
            {
                // Kosten aufrunden und Ressourcen-Kürzel als goldene Abbreviation rendern.
                row.append(document.createTextNode(formatCostNumber(line.cost) + " "));
                const abbr = document.createElement("span");
                abbr.className = "abbr-gold";
                abbr.textContent = line.abbreviation;
                row.append(abbr);
            }
            else
            {
                if (line.abbreviation)
                {
                    row.append(document.createTextNode(line.text + " "));
                    const abbr = document.createElement("span");
                    abbr.className = "abbr-gold";
                    abbr.textContent = line.abbreviation;
                    row.append(abbr);
                    if (line.suffix) { row.append(document.createTextNode(line.suffix)); }
                }
                else
                {
                const suffixStart = line.text.lastIndexOf(" ");
            const suffix = suffixStart >= 0 ? line.text.slice(suffixStart + 1) : "";
            const abbreviation = line.tone && suffix.length === 3 && "FLAK".includes(suffix[0]) && suffix.slice(1) === "/s"
                ? [line.text.slice(0, suffixStart + 1), suffix[0], "/s"]
                : null;
            if (abbreviation)
                {
                    row.append(document.createTextNode(abbreviation[0]));
                    const abbr = document.createElement("span");
                    abbr.className = "abbr-gold";
                    abbr.textContent = abbreviation[1];
                    row.append(abbr, document.createTextNode(abbreviation[2]));
                }
                else
                {
                    row.textContent = line.text;
                }
                }
            }
            nodes.preview.appendChild(row);
        });
        nodes.preview.hidden = false;
        if (event) { positionPreview(nodes, event); }
        if (!nodes.previewMoveHandler)
        {
            nodes.previewMoveHandler = moveEvent => positionPreview(nodes, moveEvent);
            document.addEventListener("mousemove", nodes.previewMoveHandler, { passive: true });
        }
    }

    /* ---------- Karte erzeugen ---------- */

    function buildCard(entry)
    {
        const nodes = {};

        const card = create("article", "iae-card", null, { id: `card-${entry.id}`, "data-card": entry.id });
        nodes.card = card;

        if (entry.startsHidden)
        {
            card.style.display = "none";
        }

        const top = create("div", "iae-card-top", card);
        const symbol = create("div", `iae-card-symbol${entry.symbolClass ? " " + entry.symbolClass : ""}`, top, { "aria-hidden": "true" });
        symbol.textContent = entry.icon || "♟";
        nodes.type = create("span", "iae-card-type", top);

        const titleRow = create("div", "iae-card-title-row", card);
        const titleBlock = create("div", "iae-card-title-block", titleRow);
        nodes.name = create("h3", "iae-card-name", titleBlock);
        nodes.desc = create("p", "iae-card-desc", titleBlock);

        if (entry.count)
        {
            const pill = create("span", "iae-card-count", titleRow);
            nodes.count = create("span", null, pill, { id: `${entry.id}-count` });
            nodes.countMax = create("span", "iae-card-count-max", pill);
        }

        nodes.stats = [];

        if (entry.stats && entry.stats.length)
        {
            const stats = create("div", "iae-card-stats", card);

            orderedStats(entry.stats).forEach(stat =>
            {
                const row = create("div", `iae-card-stat${stat.tone ? " tone-" + stat.tone : ""}`, stats);
                nodes.stats.push({
                    row,
                    label: create("span", null, row),
                    value: create("strong", null, row)
                });
            });
        }

        const costBlock = create("div", "iae-card-cost", card);
        nodes.costBlock = costBlock;
        nodes.costLabel = create("span", "iae-card-label", costBlock);
        nodes.cost = create("div", "iae-card-cost-line", costBlock, { id: `${entry.id}-cost-display` });

        if (entry.stepper)
        {
            const stepper = create("div", "iae-card-stepper", card);
            nodes.stepperDec = create("button", "iae-card-stepper-btn", stepper, { type: "button", "aria-label": "−" });
            nodes.stepperDec.textContent = "−";
            nodes.stepperLabel = create("span", "iae-card-stepper-label", stepper);
            nodes.stepperInc = create("button", "iae-card-stepper-btn", stepper, { type: "button", "aria-label": "+" });
            nodes.stepperInc.textContent = "+";
            nodes.stepperDec.addEventListener("click", () => entry.stepper.dec());
            nodes.stepperInc.addEventListener("click", () => entry.stepper.inc());
        }

        const mainActionParent = entry.action && entry.action.preview
            ? create("span", "iae-card-main-action-wrap", card, {
                tabindex: "0",
                role: "group",
                "aria-label": toText(entry.name)
            })
            : card;
        nodes.button = create("button", "iae-card-action", mainActionParent, { type: "button", id: `buy-${entry.id}-btn` });
        if (mainActionParent !== card) { nodes.mainActionWrap = mainActionParent; }
        nodes.buttonProgress = create("div", "iae-card-action-progress", nodes.button, { "aria-hidden": "true" });
        nodes.buttonLabel = create("span", "iae-card-action-label", nodes.button);
        create("span", "iae-card-action-glyph", nodes.button, { "aria-hidden": "true" });

        if (entry.action && typeof entry.action.run === "function")
        {
            nodes.button.addEventListener("click", () => entry.action.run());
        }

        if (entry.toggleAction)
        {
            nodes.toggleButton = create("button", "iae-card-action iae-card-toggle-action", card, { type: "button" });
            nodes.toggleButtonLabel = create("span", "iae-card-action-label", nodes.toggleButton);
            create("span", "iae-card-action-glyph", nodes.toggleButton, { "aria-hidden": "true" });
            nodes.toggleButton.addEventListener("click", () => entry.toggleAction.run());
            // Brut-Expertin: An/Aus-Schalter oberhalb des Ausbildungsbuttons platzieren.
            card.insertBefore(nodes.toggleButton, nodes.mainActionWrap || nodes.button);
        }
        if (entry.action && entry.action.preview)
        {
            nodes.button.dataset.previewQuantity = "1";
            const previewTarget = nodes.mainActionWrap || nodes.button;
            previewTarget.addEventListener("pointerenter", event => showPreview(entry, nodes, 1, event));
            previewTarget.addEventListener("pointermove", event => {
                if (nodes.preview && !nodes.preview.hidden) { positionPreview(nodes, event); }
            });
            previewTarget.addEventListener("mouseenter", event => showPreview(entry, nodes, 1, event));
            previewTarget.addEventListener("focus", () => showPreview(entry, nodes, 1));
            previewTarget.addEventListener("blur", () => hidePreview(nodes));
        }

        if (entry.action && typeof entry.action.batchOptions === "function" && typeof entry.action.batchRun === "function")
        {
            nodes.batch = create("div", "iae-card-batch-actions", card);
            nodes.batchButtons = {};
            [["10", 10], ["25", 25], ["MAX", "max"]].forEach(([label, amount]) =>
            {
                // Ein Wrapper übernimmt Hover/Fokus, da deaktivierte Buttons selbst
                // keine zuverlässigen Mouse-/Focus-Events für die Vorschau auslösen.
                const wrapper = create("span", "iae-card-batch-wrap", nodes.batch, {
                    tabindex: "0",
                    role: "group",
                    "aria-label": label
                });
                const button = create("button", "iae-card-action iae-card-batch-btn", wrapper, { type: "button" });
                const buttonLabel = create("span", "iae-card-action-label", button);
                buttonLabel.textContent = label;
                create("span", "iae-card-action-glyph", button, { "aria-hidden": "true" });
                button.addEventListener("click", () => entry.action.batchRun(amount));
                if (entry.action.preview)
                {
                    // Pointer-Events am deaktivierten Button sind abgeschaltet;
                    // deshalb liegen Hover und Tooltip ausschließlich auf dem Wrapper.
                    wrapper.addEventListener("pointerenter", event => showPreview(entry, nodes, amount, event));
                    wrapper.addEventListener("pointermove", event => {
                        if (nodes.preview && !nodes.preview.hidden) { positionPreview(nodes, event); }
                    });
                    wrapper.addEventListener("mouseenter", event => showPreview(entry, nodes, amount, event));
                    wrapper.addEventListener("focus", () => showPreview(entry, nodes, amount));
                    wrapper.addEventListener("blur", () => hidePreview(nodes));
                }
                nodes.batchButtons[label] = button;
            });
        }

        if (entry.action && entry.action.preview)
        {
            nodes.preview = create("div", "iae-card-preview", document.body, { role: "tooltip", "aria-live": "polite" });
            nodes.preview.hidden = true;
            nodes.preview.addEventListener("pointerenter", () => {
                if (nodes.previewHideTimer)
                {
                    clearTimeout(nodes.previewHideTimer);
                    nodes.previewHideTimer = null;
                }
                // Nicht mehr dem Mauszeiger folgen, damit Scrollen im Tooltip möglich ist.
                if (nodes.previewMoveHandler)
                {
                    document.removeEventListener("mousemove", nodes.previewMoveHandler);
                    nodes.previewMoveHandler = null;
                }
            });
            nodes.preview.addEventListener("pointerleave", event => {
                if (!card.contains(event.relatedTarget)) { scheduleHidePreview(nodes); }
            });
            card.addEventListener("mouseleave", event => {
                if (event.relatedTarget !== nodes.preview && !nodes.preview.contains(event.relatedTarget))
                {
                    scheduleHidePreview(nodes);
                }
            });
        }

        nodes.hint = create("p", "iae-card-hint", card);

        return nodes;
    }

    /* ---------- Karte aktualisieren ---------- */

    function updateCard(entry, nodes)
    {
        // Render labels before dynamic status calculation so a status error cannot blank the card.
        setText(nodes.type, entry.type);
        setText(nodes.name, entry.name);
        setText(nodes.desc, entry.desc);

        let status = { state: "missing", hint: { key: "status.elite.cannotAfford" } };
        try
        {
            status = entry.status ? entry.status() : { state: "available" };
        }
        catch (error)
        {
            console.error('[CardBuilder] Status of card ' + entry.id + ' could not be calculated:', error);
        }
        const state = status.state || "available";

        if (typeof entry.visible === "function")
        {
            nodes.card.style.display = entry.visible() ? "" : "none";
        }

        const action = entry.action || {};
        let label = action.label;

        if (state === "missing" && action.missingLabel)
        {
            label = action.missingLabel;
        }
        else if (state === "training")
        {
            label = { key: STATE_LABEL_KEYS.training };
        }
        else if (STATE_LABEL_KEYS[state] && !action.keepLabel)
        {
            label = state === "max" && action.maxLabel
                ? action.maxLabel
                : state === "built" && action.builtLabel
                    ? action.builtLabel
                    : { key: STATE_LABEL_KEYS[state] };
        }

        const queueProgress = action.queueProgress ? action.queueProgress() : null;
        const hasBatchProgress = !!(queueProgress && queueProgress.total > 0);
        const hasTimedProgress = !!(queueProgress && Number.isFinite(Number(queueProgress.fraction)));
        const hasActionProgress = hasBatchProgress || hasTimedProgress;
        nodes.button.classList.toggle("has-queue-progress", hasActionProgress);
        if (hasBatchProgress)
        {
            const completed = Math.max(0, Math.min(Number(queueProgress.completed) || 0, Number(queueProgress.total) || 0));
            const total = Math.max(1, Number(queueProgress.total) || 1);
            nodes.buttonProgress.style.width = `${completed / total * 100}%`;
            setActionLabel(nodes.buttonLabel, { key: queueProgress.key, params: { completed, total } });
        }
        else if (hasTimedProgress)
        {
            const fraction = Math.max(0, Math.min(1, Number(queueProgress.fraction) || 0));
            nodes.buttonProgress.style.width = `${fraction * 100}%`;
            setActionLabel(nodes.buttonLabel, queueProgress.key ? { key: queueProgress.key } : label);
        }
        else
        {
            nodes.buttonProgress.style.width = "0%";
            setActionLabel(nodes.buttonLabel, label);
        }
        nodes.button.disabled = state !== "available";
        if (nodes.mainActionWrap)
        {
            nodes.mainActionWrap.classList.toggle("is-disabled", nodes.button.disabled);
            nodes.mainActionWrap.setAttribute("aria-disabled", String(nodes.button.disabled));
        }

        if (nodes.count)
        {
            setText(nodes.count, entry.count.value);

            const max = entry.count.max === undefined ? "" : toText(entry.count.max);
            setText(nodes.countMax, max === "" ? "" : ` / ${max}`);
        }

        orderedStats(entry.stats).forEach((stat, index) =>
        {
            setText(nodes.stats[index].label, stat.label);
            setText(nodes.stats[index].value, stat.value);

            // Positive Effekte bleiben grün; negative Werte werden als Warnung markiert.
            // Explizit positive Boni (z. B. Zeitersparnis mit Minuszeichen) behalten Vorrang.
            const valueText = nodes.stats[index].value.textContent.trim();
            const isNegative = !stat.tone && /^[−-]/.test(valueText);
            nodes.stats[index].row.classList.toggle("tone-positive", stat.tone === "positive");
            nodes.stats[index].row.classList.toggle("tone-negative", isNegative);
        });

        setText(nodes.costLabel, entry.costLabel || { key: "card.label.cost" });

        const cost = resolve(entry.cost);

        if (cost && cost.values)
        {
            renderCostLine(nodes.cost, cost.values, cost.order);
        }
        else
        {
            nodes.cost.removeAttribute("data-cost-signature");
            setText(nodes.cost, cost);
        }

        // Bei dauerhaft ausgeschöpften Karten sind Kosten und Fortschritt nicht mehr relevant.
        const limitReached = state === "max" || state === "built" || (typeof entry.limitReached === "function" && entry.limitReached());
        nodes.costBlock.hidden = limitReached;

        if (nodes.toggleButton)
        {
            const toggleVisible = typeof entry.toggleAction.visible === "function"
                ? entry.toggleAction.visible()
                : true;
            nodes.toggleButton.hidden = !toggleVisible;
            if (toggleVisible)
            {
                setActionLabel(nodes.toggleButtonLabel, entry.toggleAction.label);
                nodes.toggleButton.disabled = false;
            }
        }

        // Unter Kartenbuttons bleiben ausschließlich echte Freischaltvoraussetzungen sichtbar.
        // Allgemeine Zustands-, Ressourcen-, Fortschritts- und Platzhalterhinweise werden ausgeblendet.
        const hint = status.hint || status.reason;
        const hintKey = hint && typeof hint === "object" ? hint.key : null;
        const isPrerequisiteHint = state === "locked"
            || [
                "status.build.needBuilder",
                "status.requires.structure",
                "status.requires.broodChamber",
                "status.requires.constructionChamber",
                "status.housing.full"
            ].includes(hintKey);
        const visibleHint = isPrerequisiteHint
            ? hint && (typeof hint !== "object" || hintKey || typeof hint.text === "string") ? hint : { key: "status.requires.research" }
            : "";
        setText(nodes.hint, visibleHint);
        if (nodes.batchButtons)
        {
            let options = { ten: false, twentyFive: false, max: 0 };
            let canUse = false;
            try
            {
                    options = entry.action.batchOptions();
                canUse = state === "available" || state === "training";

                if (entry.action.preview && entry.action.preview.kind === "unit")
                {
                    const unitId = entry.action.preview.id;
                    const unitDef = UnitRegistry.get(unitId);
                    const hasHousing = !unitDef.housing || Economy.getHousingFree().gte(unitDef.housing);
                    const canAffordNext = Economy.canAfford(Economy.getRecruitCost(unitId));
                    const activeTraining = GameState.economy.trainings
                        && GameState.economy.trainings[unitId]
                        && Number(GameState.economy.trainings[unitId].remaining) > 0;

                    const batchMax = Math.max(0, Math.floor(Number(options.max) || 0));
                    const canStart = state === "available" && hasHousing && canAffordNext;
                    const canQueue = state === "training" && Boolean(activeTraining) && batchMax > 0;
                    canUse = (canStart || canQueue) && batchMax > 0;
                }
            }
            catch (error)
            {
                console.error('[CardBuilder] Mehrkauf für "' + entry.id + '" konnte nicht geprüft werden:', error);
                canUse = false;
            }

            nodes.batch.hidden = limitReached;
            nodes.batchButtons["10"].hidden = limitReached;
            nodes.batchButtons["25"].hidden = limitReached;
            nodes.batchButtons.MAX.hidden = limitReached;
            const availableBatchCount = Math.max(0, Math.floor(Number(options.max) || 0));
            nodes.batchButtons["10"].disabled = !canUse || availableBatchCount < 10 || options.ten !== true;
            nodes.batchButtons["25"].disabled = !canUse || availableBatchCount < 25 || options.twentyFive !== true;
            nodes.batchButtons.MAX.disabled = !canUse || availableBatchCount < 1;
            ["10", "25", "MAX"].forEach(key =>
            {
                const button = nodes.batchButtons[key];
                const disabled = button.disabled;
                button.disabled = disabled;
                button.setAttribute("aria-disabled", String(disabled));
                button.classList.toggle("is-disabled", disabled);
                const wrapper = button.parentElement;
                if (wrapper)
                {
                    wrapper.classList.toggle("is-disabled", disabled);
                    wrapper.setAttribute("aria-disabled", String(disabled));

                }
            });
        }

        if (entry.stepper)
        {
            setText(nodes.stepperLabel, entry.stepper.label);
            nodes.stepperDec.disabled = !entry.stepper.canDec();
            nodes.stepperInc.disabled = !entry.stepper.canInc();
        }

        STATE_CLASSES.forEach(name => nodes.card.classList.toggle(`is-${name}`, name === state));
        nodes.card.dataset.state = state;
    }

    const STATE_CLASSES = ["available", "missing", "locked", "max", "built", "soon", "training"];

    /* ---------- Öffentliche Schnittstelle ---------- */

    function register(groupId, entries)
    {
        const list = groups.get(groupId) || [];
        groups.set(groupId, list.concat(entries.map(entry => Object.assign({ group: groupId }, entry))));
    }

    function mountAll()
    {
        groups.forEach((entries, groupId) =>
        {
            const container = document.querySelector(`[data-card-group="${groupId}"]`);

            if (!container || container.dataset.cardsMounted)
            {
                return;
            }

            container.dataset.cardsMounted = "true";

            entries.forEach(entry =>
            {
                const nodes = buildCard(entry);
                container.appendChild(nodes.card);
                mounted.push({ entry, nodes });
            });
        });

        updateAll();
    }

    function updateAll()
    {
        mounted.forEach(({ entry, nodes }) =>
        {
            try
            {
                updateCard(entry, nodes);
            }
            catch (error)
            {
                console.error(`[CardBuilder] Karte "${entry.id}" konnte nicht aktualisiert werden:`, error);
            }
        });
    }

    function setPreviewsEnabled(enabled)
    {
        previewsEnabled = Boolean(enabled);
        try { localStorage.setItem(PREVIEW_ENABLED_KEY, String(previewsEnabled)); }
        catch (_) { /* Die Einstellung bleibt bis zum Neuladen im Arbeitsspeicher erhalten. */ }
        if (!previewsEnabled) { mounted.forEach(({ nodes }) => hidePreview(nodes)); }
    }

    function arePreviewsEnabled() { return previewsEnabled; }

    return { register, mountAll, updateAll, setPreviewsEnabled, arePreviewsEnabled };
})();
