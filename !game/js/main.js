
/* =========================
    App Module Loader
========================= */

const APP_MODULES = [
    // Big-Number-System: muss vor GameState und allen Berechnungen geladen sein.
    // Die Übersetzungen !game/js/i18n/*.js werden direkt in game.html eingebunden.
    { script: "!game/js/bignum/bigNumber.js", statusKey: "loading.stage.bigNumber" },
    { script: "!game/js/core/!core.js", loader: "loadCoreModules", statusKey: "loading.stage.core" },
    { script: "!game/js/state/gameState.js", statusKey: "loading.stage.state" },
    { script: "!game/js/utils/!utils.js", loader: "loadUtilModules", statusKey: "loading.stage.utils" },
    { script: "!game/js/ui/!ui.js", loader: "loadUIModules", statusKey: "loading.stage.ui" },
    { script: "!game/js/persistence/!persistence.js", loader: "loadPersistenceModules", statusKey: "loading.stage.persistence" },
    { script: "achievements/js/!achievements.js", loader: "loadAchievementModules", statusKey: "loading.stage.achievements" },
    { script: "expedition/js/!expeditions.js", loader: "loadExpeditionModules", statusKey: "loading.stage.expeditions" },
    { script: "units/js/!units.js", loader: "loadUnitModules", statusKey: "loading.stage.units" },
    { script: "structures/js/!structures.js", loader: "loadStructureModules", statusKey: "loading.stage.structures" },
    { script: "!game/js/initialization/!initialization.js", loader: "loadInitializationModules", statusKey: "loading.stage.initializationModules" },
    { script: "statistics/js/statistics.js", statusKey: "loading.stage.statistics" },

    // Freischaltung der Forschungsnavigation und zentraler Spielbereiche.
    { script: "research/js/researchPanel.js", statusKey: "loading.stage.research" },
    { script: "research/js/researchTree.js", statusKey: "loading.stage.research" },
    { script: "!game/js/gameNavigation.js", statusKey: "loading.stage.navigation" }
];


/* =========================
    Loading Screen
========================= */


/* =========================
    Loading Status
========================= */

let currentLoadingMessage = "";
let currentLoadingProgress = 0;
let completedLoadingSteps = 0;
let totalLoadingSteps = APP_MODULES.length + 1;

function renderLoadingStatus() {
    const status = document.getElementById("loading-status");
    if (status) {
        status.textContent = `${currentLoadingMessage} · ${Math.round(currentLoadingProgress)}%`;
    }
}

function updateLoadingStatus(message) {
    currentLoadingMessage = message;

    // Verhindert, dass I18N.applyStatic() während initGame den dynamischen Status überschreibt.
    const status = document.getElementById("loading-status");
    if (status) {
        status.removeAttribute("data-i18n");
    }

    renderLoadingStatus();
}


/* =========================
    Loading Progress
========================= */

function updateLoadingProgress(percent) {
    currentLoadingProgress = Math.max(0, Math.min(100, percent));

    const bar = document.querySelector(".loading-bar-fill");
    if (bar) {
        bar.style.width = `${currentLoadingProgress}%`;
    }

    const progressBar = document.querySelector(".loading-bar");
    if (progressBar) {
        progressBar.setAttribute("aria-valuenow", String(Math.round(currentLoadingProgress)));
    }

    renderLoadingStatus();
}

function completeLoadingStep() {
    completedLoadingSteps = Math.min(completedLoadingSteps + 1, totalLoadingSteps);
    updateLoadingProgress((completedLoadingSteps / totalLoadingSteps) * 100);
}




/* =========================
    Hide Loading Screen
========================= */

function hideLoadingScreen() {
    const screen = document.getElementById("loading-screen");

    if (!screen) {
        return;
    }

    screen.classList.add("loading-hidden");

    window.setTimeout(() => {
        screen.remove();
    }, 500);
}


/* =========================
    Fatal Error
========================= */

function showFatalError(error) {
    console.error(error);

    updateLoadingStatus(`${I18N.t("loading.failedStatus")} (${currentLoadingMessage || I18N.t("loading.unknownError")})`);

    const title = document.querySelector(".loading-title");

    if (title) {
        title.textContent = I18N.t("loading.failedTitle");
    }

    const subtitle = document.querySelector(".loading-subtitle");

    if (subtitle) {
        subtitle.textContent =
            error.message || I18N.t("loading.unknownError");
    }

    // Den erreichten Fortschritt sichtbar lassen, damit der Fehlerabschnitt erkennbar bleibt.
}


/* =========================
    Script Loader
========================= */

function loadScript(path) {
    return new Promise((resolve, reject) => {
        const script = document.createElement("script");

        script.src = window.IAE_CACHE_URL(path);

        script.onload = resolve;

        script.onerror = () => {
            reject(
                new Error(I18N.t("loading.scriptError", { path }))
            );
        };

        document.head.appendChild(script);
    });
}


/* =========================
    Sequential Script Loader
========================= */

async function loadScripts(paths) {
    // file:// bleibt beim bisherigen Ladeweg, da Preload dort nicht zuverlässig verfügbar ist.
    const probe = document.createElement("link");
    const supportsPreload = Boolean(
        window.location.protocol !== "file:"
        && probe.relList
        && typeof probe.relList.supports === "function"
        && probe.relList.supports("preload")
    );

    if (!supportsPreload || paths.length < 2) {
        for (const path of paths) {
            await loadScript(path);
        }
        return;
    }

    // Downloads parallel starten, die Ausführung aber weiter strikt geordnet halten.
    const preloads = paths.map(path => {
        const link = document.createElement("link");
        link.rel = "preload";
        link.as = "script";
        link.href = window.IAE_CACHE_URL(path);

        const loaded = new Promise(resolve => {
            link.onload = () => resolve();
            link.onerror = () => resolve();
        });

        document.head.appendChild(link);
        return { link, loaded };
    });

    await Promise.all(preloads.map(item => item.loaded));
    preloads.forEach(item => item.link.remove());

    // Bewusst weiterhin sequenziell: Fehler stoppen den Ladevorgang wie bisher,
    // und jedes Skript findet seine zuvor geladenen Abhängigkeiten vor.
    for (const path of paths) {
        await loadScript(path);
    }
}


/* =========================
    Load Game Modules
========================= */

async function loadModules() {
    try {
        updateLoadingStatus(I18N.t("loading.gathering"));

        if (!window.GameSections || typeof window.GameSections.loadAll !== "function") {
            throw new Error("Der HTML-Ansichtsloader wurde nicht geladen.");
        }

        // Jeder vollständig geladene HTML-Bereich zählt als abgeschlossener Ladeschritt.
        await window.GameSections.loadAll((current, total) => {
            if (current === 1) {
                totalLoadingSteps = total + APP_MODULES.length + 1;
            }
            updateLoadingStatus(I18N.t("loading.sections", { current, total }));
            completeLoadingStep();
        });

        // Die Musik-Bedienelemente liegen im Optionen-Bereich und existieren erst jetzt im DOM.
        if (typeof MusicController !== "undefined" && MusicController.initControls) {
            MusicController.initControls();
        }

        for (let i = 0; i < APP_MODULES.length; i++) {
            const entry = APP_MODULES[i];
            updateLoadingStatus(I18N.t(entry.statusKey));

            await loadScript(entry.script);

            if (entry.loader) {
                await window[entry.loader]();
            }

            completeLoadingStep();
        }

        updateLoadingStatus(I18N.t("loading.awakening"));
        await initGame();
        completeLoadingStep();

        updateLoadingStatus(I18N.t("loading.ready"));

        // Den vollständig gefüllten Balken kurz anzeigen.
        await new Promise(resolve => {
            window.setTimeout(resolve, 300);
        });

        hideLoadingScreen();

    } catch (error) {
        showFatalError(error);
    }
}


/* =========================
    Start Application
========================= */

window.addEventListener(
    "DOMContentLoaded",
    loadModules
);
