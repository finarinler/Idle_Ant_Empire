/* =========================
    Ressourcen-Anzeige
    Aktualisiert Ressourcenwerte häufig; Karten werden bei Bedarf separat aktualisiert.
========================= */

function setRateDisplay(element, rate, text)
{
    I18N.renderInto(element, text);

    if (rate.isPositive())
    {
        element.style.color = "#66bb6a";
    }
    else if (rate.isNegative())
    {
        element.style.color = "#ff4444";
    }
    else
    {
        element.style.color = "#888888";
    }
}

function updateResources(options = {})
{
    const resources = GameState.resources;
    const flows = Economy.computeFlows();
    const currentFoodMax = flows.capacity.food;
    const currentLarvaeMax = flows.capacity.larvae;

    /* 1. Ressourcen */
    if (DOM.foodCount)
    {
        DOM.foodCount.textContent = formatGameNumber(resources.food);
    }

    if (DOM.foodMax)
    {
        DOM.foodMax.textContent = `/ ${formatGameNumber(currentFoodMax)}`;
    }

    if (DOM.larvaeCount)
    {
        DOM.larvaeCount.textContent = formatGameNumber(resources.larvae);
    }

    if (DOM.larvaeMax)
    {
        DOM.larvaeMax.textContent = `/ ${formatGameNumber(currentLarvaeMax)}`;
    }

    if (DOM.woodCount) DOM.woodCount.textContent = formatGameNumber(resources.wood);
    if (DOM.woodMax) DOM.woodMax.textContent = `/ ${formatGameNumber(flows.capacity.wood)}`;
    if (DOM.researchPointsCount) DOM.researchPointsCount.textContent = formatGameNumber(resources.researchPoints);
    if (DOM.researchPointsMax) DOM.researchPointsMax.textContent = `/ ${formatGameNumber(flows.capacity.researchPoints)}`;
    [
        { element: DOM.woodRate, resource: "wood", abbreviation: "W", currentClass: "wood-rate-current", maxClass: "wood-rate-max" },
        { element: DOM.researchPointsRate, resource: "researchPoints", abbreviation: "RP", currentClass: "research-points-rate-current", maxClass: "research-points-rate-max" }
    ].forEach(item => {
        if (!item.element) return;
        let currentRate = flows.net[item.resource];

        if (
            (item.resource === "wood" && resources.wood.gte(flows.capacity.wood)
                || item.resource === "researchPoints" && resources.researchPoints.gte(flows.capacity.researchPoints))
            && currentRate.isPositive()
        )
        {
            currentRate = BigNum.ZERO;
        }

        const current = currentRate.roundTo(1);
        const currentNode = item.element.querySelector("." + item.currentClass);
        const maxNode = item.element.querySelector("." + item.maxClass);
        if (currentNode) setRateDisplay(currentNode, current, (current.isPositive() ? "+" : "") + formatRate(current) + " [[" + item.abbreviation + "]]/s");
        if (maxNode) {
            const maximum = flows.maxNet[item.resource].roundTo(1);
            I18N.renderInto(maxNode, I18N.t("resource.maxRate") + ": " + (maximum.isPositive() ? "+" : "") + formatRate(maximum) + " [[" + item.abbreviation + "]]/s");
        }
    });

    /* 2. Nahrungsrate (eine Nachkommastelle) plus theoretisches Maximum */
    if (DOM.foodRate)
    {
        let netRate = flows.net.food;

        if (resources.food.gte(currentFoodMax) && netRate.isPositive())
        {
            netRate = BigNum.ZERO;
        }

        const displayRate = netRate.roundTo(1);
        const currentDisplay = DOM.foodRate.querySelector(".food-rate-current");
        const maxDisplay = DOM.foodRate.querySelector(".resource-rate-max");

        if (currentDisplay)
        {
            setRateDisplay(
                currentDisplay,
                displayRate,
                `${displayRate.isPositive() ? "+" : ""}${formatRate(displayRate)} [[F]]/s`
            );
        }

        if (maxDisplay)
        {
            const maxRate = flows.maxNet.food.roundTo(1);
            I18N.renderInto(maxDisplay, `${I18N.t("resource.maxRate")}: ${maxRate.isPositive() ? "+" : ""}${formatRate(maxRate)} [[F]]/s`);
        }
    }

    /* 3. Larvenrate (eine Nachkommastelle) plus theoretisches Maximum */
    if (DOM.larvaeRate)
    {
        let netRate = flows.net.larvae;

        if (resources.larvae.gte(currentLarvaeMax) && netRate.isPositive())
        {
            netRate = BigNum.ZERO;
        }

        const displayRate = netRate.roundTo(1);
        const currentDisplay = DOM.larvaeRate.querySelector(".larvae-rate-current");
        const maxDisplay = DOM.larvaeRate.querySelector(".larvae-rate-max");

        if (currentDisplay)
        {
            setRateDisplay(
                currentDisplay,
                displayRate,
                `${displayRate.isPositive() ? "+" : ""}${formatRate(displayRate)} [[L]]/s`
            );
        }

        if (maxDisplay)
        {
            const maxRate = flows.maxNet.larvae.roundTo(1);
            I18N.renderInto(maxDisplay, `${I18N.t("resource.maxRate")}: ${maxRate.isPositive() ? "+" : ""}${formatRate(maxRate)} [[L]]/s`);
        }
    }

    /* 4. Karten werden separat und seltener aktualisiert; der Rest bleibt flüssig. */
    if (!options.skipCardUpdate) updateCardUI(flows);
    updateBroodExpertProgressUI();
    updateTrainingProgressUI();
    updateConstructionProgressUI();

    /* 6. Expeditionsbutton (Zustand wird aus dem Spielzustand abgeleitet) */
    updateExpeditionButtonState();
}

function updateCardUI(flows = null)
{
    const cardFlows = flows || Economy.computeFlows();
    Economy._uiFlowsCache = cardFlows;
    try
    {
        CardBuilder.updateAll();
    }
    finally
    {
        Economy._uiFlowsCache = null;
    }

    // Achievement-Rewards können die Wirtschaft verändern; erst nach Cache-Freigabe prüfen.
    if (typeof tryGrantSmallCollectorReward === "function") tryGrantSmallCollectorReward();
    checkAchievements();
}
