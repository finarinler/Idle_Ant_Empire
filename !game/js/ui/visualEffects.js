/* ==================================================
    Visuelle Effekte
================================================== */


/* =========================
    Effekt: Bildschirm-Flash
========================= */

function triggerFlash()
{
    if (!DOM.flashOverlay)
    {
        return;
    }

    DOM.flashOverlay.classList.remove("animate-flash");
    void DOM.flashOverlay.offsetWidth;
    DOM.flashOverlay.classList.add("animate-flash");
}


/* =========================
    Effekt: Kritischer Expeditionserfolg
========================= */

let expeditionGlowTimeout = null;

function triggerExpeditionGlow()
{
    if (!DOM.expeditionBtn)
    {
        return;
    }

    clearTimeout(expeditionGlowTimeout);

    DOM.expeditionBtn.classList.remove("expedition-glow");

    // Animation zuverlässig neu starten
    void DOM.expeditionBtn.offsetWidth;

    DOM.expeditionBtn.classList.add("expedition-glow");

    expeditionGlowTimeout = setTimeout(() =>
    {
        DOM.expeditionBtn.classList.remove("expedition-glow");
        expeditionGlowTimeout = null;
    }, 1500);
}

/* =========================
    Effekt: Expeditionsmisserfolg
========================= */

let expeditionFailureGlowTimeout = null;

function triggerExpeditionFailureGlow()
{
    if (!DOM.expeditionBtn)
    {
        return;
    }

    clearTimeout(expeditionFailureGlowTimeout);

    DOM.expeditionBtn.classList.remove("expedition-failure-glow");

    // Animation zuverlässig neu starten
    void DOM.expeditionBtn.offsetWidth;

    DOM.expeditionBtn.classList.add("expedition-failure-glow");

    expeditionFailureGlowTimeout = setTimeout(() =>
    {
        DOM.expeditionBtn.classList.remove("expedition-failure-glow");
        expeditionFailureGlowTimeout = null;
    }, 1500);
}

/* =========================
    Effekt: Achievement-Trophäe
========================= */

function triggerTrophy()
{
    if (!DOM.trophyOverlay)
    {
        return;
    }

    DOM.trophyOverlay.classList.remove("animate-trophy");
    void DOM.trophyOverlay.offsetWidth;
    DOM.trophyOverlay.classList.add("animate-trophy");
}


/* =========================
    Effekt: Einzelnes Konfetti
========================= */

let activeConfettiCount = 0;
const MAX_ACTIVE_CONFETTI = 60;

function createSingleConfetti()
{
    if (activeConfettiCount >= MAX_ACTIVE_CONFETTI) return;

    const colors = ["#c6a700", "#ffffff", "#b08d57"];

    const confetti = document.createElement("div");
    confetti.classList.add("confetti");
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.top = "-10px";
    confetti.style.transform = `rotate(${Math.random() * 360}deg)`;

    document.body.appendChild(confetti);
    activeConfettiCount++;

    if (typeof confetti.animate !== "function")
    {
        confetti.remove();
        activeConfettiCount--;
        return;
    }

    const animation = confetti.animate(
        [
            {
                transform: "translate3d(0, 0, 0) rotate(0deg)",
                opacity: 1
            },
            {
                transform: `translate3d(${(Math.random() - 0.5) * 150}px, 100vh, 0) rotate(${Math.random() * 720}deg)`,
                opacity: 0
            }
        ],
        {
            duration: Math.random() * 4000 + 3000,
            easing: "linear"
        }
    );

    let released = false;
    const release = () =>
    {
        if (released) return;
        released = true;
        confetti.remove();
        activeConfettiCount = Math.max(0, activeConfettiCount - 1);
    };
    animation.onfinish = release;
    animation.oncancel = release;
}


/* =========================
    Effekt: Konfetti-Regen
========================= */

let confettiInterval = null;
let confettiEndAt = 0;

function triggerConfetti(durationMs = 2500)
{
    confettiEndAt = Math.max(confettiEndAt, Date.now() + Math.max(0, durationMs));
    if (confettiInterval !== null) return;

    // Ein gemeinsamer, begrenzter Konfetti-Regen statt eines Intervalls pro Erfolg.
    confettiInterval = setInterval(() =>
    {
        if (Date.now() >= confettiEndAt)
        {
            clearInterval(confettiInterval);
            confettiInterval = null;
            return;
        }

        createSingleConfetti();
    }, 25);
}