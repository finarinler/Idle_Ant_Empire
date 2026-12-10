/* =========================================================
   Idle Ant Empire — HTML-Ansichtsloader
   Lädt alle Spielbereiche online parallel per fetch() und
   setzt sie anschließend in der festgelegten Reihenfolge ein.
========================================================= */
(() => {
    "use strict";

    const SECTION_FILES = [
        { name: "expeditions", path: "expedition/expedition.html" },
        { name: "units", path: "units/units.html" },
        { name: "structures", path: "structures/structures.html" },
        { name: "military", path: "military/military.html" },
        { name: "research", path: "research/research.html" },
        { name: "logbook", path: "log/log.html" },
        { name: "achievements", path: "achievements/achievements.html" },
        { name: "statistics", path: "statistics/statistics.html" },
        { name: "options", path: "options/options.html" },
        { name: "changelog", path: "changelog/changelog.html" }
    ];

    let loadPromise = null;

    function resolveMarkupUrls(markup, sectionPath) {
        const template = document.createElement("template");
        template.innerHTML = markup;
        const sectionDocumentUrl = new URL(sectionPath, document.baseURI);

        template.content.querySelectorAll("[src], [href]").forEach(element => {
            for (const attribute of ["src", "href"]) {
                const value = element.getAttribute(attribute);
                if (!value || value.startsWith("#") || /^(?:[a-z]+:|\/\/)/i.test(value)) continue;
                element.setAttribute(attribute, new URL(value, sectionDocumentUrl).href);
            }
        });
        return template.content;
    }

    async function loadViaFetch(onProgress) {
        const mount = document.getElementById("game-main");
        if (!mount) {
            throw new Error("Der Zielcontainer #game-main fehlt.");
        }

        const controller = new AbortController();
        let timedOut = false;
        let completed = 0;
        const timeout = window.setTimeout(() => {
            timedOut = true;
            controller.abort();
        }, 20000);

        try {
            const sections = await Promise.all(SECTION_FILES.map(async item => {
                const url = window.IAE_CACHE_URL(item.path);
                const response = await window.fetch(url, { signal: controller.signal });
                if (!response.ok) {
                    throw new Error(`Datei konnte nicht geladen werden: ${item.path} (HTTP ${response.status})`);
                }

                const html = await response.text();
                const parsed = new DOMParser().parseFromString(html, "text/html");
                if (parsed.querySelector("parsererror")) {
                    throw new Error(`Ungültiges HTML in ${item.path}.`);
                }

                const panel = parsed.querySelector(`[data-game-view-panel="${item.name}"]`);
                if (!panel) {
                    throw new Error(`Der Ansichtsbereich „${item.name}“ fehlt in ${item.path}.`);
                }

                completed += 1;
                if (typeof onProgress === "function") {
                    onProgress(completed, SECTION_FILES.length, item.name);
                }
                return { item, markup: panel.outerHTML };
            }));

            const fragment = document.createDocumentFragment();
            sections.forEach(({ item, markup }) => {
                fragment.appendChild(resolveMarkupUrls(markup, item.path));
            });
            mount.appendChild(fragment);
            return true;
        } catch (error) {
            controller.abort();
            if (timedOut) {
                throw new Error("Zeitüberschreitung beim Laden der Spielbereiche (20 s).");
            }
            throw error;
        } finally {
            window.clearTimeout(timeout);
        }
    }

    function loadAll(onProgress) {
        if (loadPromise) return loadPromise;
        loadPromise = loadViaFetch(onProgress);
        return loadPromise;
    }

    window.GameSections = Object.freeze({ loadAll });
})();
