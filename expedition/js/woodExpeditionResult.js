/* =========================
    Holzexpedition: eigenes Ergebnis- und Fundsystem
========================= */

function completeWoodExpedition()
{
    const expedition = GameState.woodExpedition;
    if (!expedition.isActive) return false;

    expedition.isActive = false;
    expedition.progress = 0;
    expedition.startTime = 0;

    // 70 % Erfolg, 20 % sehr großer Erfolg, 10 % Unglück.
    const outcomeRoll = Math.random() * 100;
    let statusKey;
    let tone;
    let amount;

    if (outcomeRoll < 70)
    {
        statusKey = "status.woodExpedition.success";
        tone = "success";
        amount = 10 + Math.floor(Math.random() * 11);
    }
    else if (outcomeRoll < 90)
    {
        statusKey = "status.woodExpedition.verySuccess";
        tone = "success";
        amount = 30 + Math.floor(Math.random() * 11);
    }
    else
    {
        statusKey = "status.woodExpedition.misfortune";
        tone = "warning";
        const normalDraw = 10 + Math.floor(Math.random() * 11);
        amount = Math.floor(normalDraw / 2);
    }

    // Die Grundbelohnung wird immer über die zentrale Wirtschaft gutgeschrieben.
    Economy.grant("wood", amount);

    const finds = [];
    // Zufallsfunde werden nur nach Erfolg oder sehr großem Erfolg geprüft.
    if (outcomeRoll < 90)
    {
        if (Math.random() * 100 < 2)
        {
            const extraWood = 5 + Math.floor(Math.random() * 6);
            Economy.grant("wood", extraWood);
            finds.push(I18N.tPlain("status.woodExpedition.hiddenWood", { amount: extraWood }));
        }

        if (Math.random() * 100 < 0.1)
        {
            expedition.rareMushroomsFound++;
            const totalBonus = formatDecimal(expedition.rareMushroomsFound * 0.01, 2);
            finds.push(I18N.tPlain("status.woodExpedition.rareMushroom", {
                count: expedition.rareMushroomsFound,
                bonus: totalBonus
            }));
        }

    }

    // Dieser Fund wird unabhängig vom Expeditionsergebnis mit 2,5 % geprüft.
    if (Math.random() * 100 < 2.5)
    {
        expedition.woodcuttersHutFinds++;
        const totalBonus = formatDecimal(expedition.woodcuttersHutFinds * 0.1, 1);
        finds.push(I18N.tPlain("status.woodExpedition.woodcuttersHutUpgrade", {
            count: expedition.woodcuttersHutFinds,
            bonus: totalBonus
        }));
    }

    updateStatus(statusKey, tone, false, {
        amount,
        finds: finds.length ? " " + finds.join(" ") : ""
    });

    setWoodExpeditionIdleUI();
    updateResources();
    saveGame();
    return true;
}
