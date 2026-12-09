/* =========================
    Expedition: Ergebnis auswürfeln
========================= */

function completeExpedition()
{
    // Nur eine tatsächlich laufende Expedition kann abgeschlossen werden.
    // Verhindert doppelte Belohnungen bei mehrfachen / direkten Aufrufen.
    if (!GameState.expedition.isActive)
    {
        return false;
    }

    const wasStartedByScout = GameState.expedition.startedByScout === true;

    GameState.expedition.isActive = false;
    GameState.expedition.progress = 0;
    GameState.expedition.startTime = 0;
    GameState.expedition.startedByScout = false;
    GameState.stats.expeditionsCount++;

    // Nur eine tatsächlich automatisch gestartete Expedition löst Erholung aus.
    if (wasStartedByScout)
    {
        GameState.expedition.scoutRestUntil = Date.now() + CORE_CONFIG.SCOUT_REST_MS;
    }

    const result = rollFoodReward();

    // Nach einem Misserfolg gibt es grundsätzlich keinen Ameisenfund.
    const antMessageKey = result.statusKey === "status.expedition.failed"
        ? null
        : rollStrayAnt(result.criticalSuccess);
    const statusKey = antMessageKey ? result.statusKey + "WithAnt" : result.statusKey;

    // Nahrung und ein möglicher Ameisenfund erscheinen als eine gemeinsame Logmeldung.
    // Verirrte und garantierte Ameisenfunde behalten ihre jeweils passende Bezeichnung.
    const antStatusKeys = {
        "status.ant.foundStray": "status.expedition.antFound",
        "status.ant.foundCritical": "status.expedition.antFoundCritical",
        "status.ant.noHousing": "status.ant.noHousing"
    };
    updateStatus(statusKey, result.tone, false, {
        ...result.params,
        ant: antMessageKey ? { key: antStatusKeys[antMessageKey] || "status.expedition.antFound" } : ""
    });

    setExpeditionIdleUI();
    updateResources();   // Prüft auch die Erfolge

    return true;
}

/**
 * Würfelt den Nahrungsfund.
 * Liefert Status, Belohnung und Kritikerfolg für die gemeinsame Expeditionsmeldung.
 */
function rollFoodReward()
{
    // Misserfolgswahrscheinlichkeit abhängig von den Achievements
    const failureChance =
        GameState.achievements.expeditionMisfortuneLegend ? 0 :
        GameState.achievements.expeditionMisfortuneMaster ? 1 :
        GameState.achievements.expeditionMisfortune ? 2.5 :
        5;

    // Misserfolg prüfen
    if (Math.random() * 100 < failureChance)
    {
        GameState.stats.failedExpeditionsCount++;
        triggerExpeditionFailureGlow();

        return {
            statusKey: "status.expedition.failed",
            tone: "warning",
            params: {},
            criticalSuccess: false
        };
    }

    // Kritische Erfolgswahrscheinlichkeit bestimmen
    const criticalChance = GameState.achievements.expeditionMisfortuneLegend
        ? 15
        : GameState.achievements.expeditionVeteran
            ? 10
            : 5;

    // Kritischen Erfolg prüfen
    if (Math.random() * 100 < criticalChance)
    {
        GameState.stats.criticalExpeditionsCount++;

        let amount = getCriticalReward();

        // Meister der Expedition: 50 % mehr Nahrung
        if (GameState.achievements.criticalMastery)
        {
            amount = Math.ceil(amount * 1.5);
        }

        Economy.grant("food", amount);   // Nur die zentrale Wirtschaft verändert Bestände (Lagergrenze gilt)

        // Goldener Glow bei kritischem Erfolg
        triggerExpeditionGlow();

        return {
            statusKey: "status.expedition.criticalSuccess",
            tone: "success",
            params: { amount },
            criticalSuccess: true
        };
    }

    // Normaler Erfolg
    const amount = getNormalReward();
    Economy.grant("food", amount);

    return {
        statusKey: "status.expedition.success",
        tone: "success",
        params: { amount },
        criticalSuccess: false
    };
}

/**
 * Würfelt den Fund einer verirrten Ameise.
 * Gibt den Meldungsschlüssel nur zurück, wenn die Ameise aufgenommen wurde.
 */
function rollStrayAnt(criticalSuccess)
{
    if (criticalSuccess && GameState.achievements.criticalMastery)
    {
        // Garantierter Fund: Auch diese Ameise ist eine verirrte Ameise.
        return addFoundAnt("status.ant.foundStray");
    }

    if (GameState.achievements.smallCollector)
    {
        const antChance = GameState.achievements.foundTenAnts ? 10 : 5;

        if (Math.random() * 100 < antChance)
        {
            return addFoundAnt("status.ant.foundStray");
        }
    }

    return null;
}

/**
 * Fügt eine gefundene Ameise hinzu.
 */
function addFoundAnt(messageKey)
{
    if (!Economy.addFoundAnt(1))
    {
        // Ohne freien Schlafplatz wird die Warnung an die Expeditionsmeldung angehängt.
        return "status.ant.noHousing";
    }

    GameState.stats.expeditionAntsFound++;
    return messageKey;
}
