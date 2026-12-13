/*
 * Idle Ant Empire — zentrale Cache-Steuerung
 *
 * Bei jeder Veröffentlichung NUR GAME_CACHE_VERSION ändern.
 * Skripte, Stylesheets, HTML-Spielbereiche und lokale Medien verwenden
 * IAE_CACHE_URL(), damit alle Assets denselben Cache-Stand erhalten.
 * Diese Datei selbst wird von den Einstiegspunkten mit Date.now() angefordert.
 */
window.GAME_CACHE_VERSION = "2026-12-10-79";;;

window.IAE_CACHE_URL = function (path) {
    const url = new URL(path, document.baseURI);
    url.searchParams.set("v", window.GAME_CACHE_VERSION);
    return url.href;
};

/* Statische und nachträglich eingefügte lokale Bilder/Medien ebenfalls versionieren. */
(() => {
    "use strict";

    const selectors = 'img[src], link[rel~="icon"][href], source[src], video[src], track[src]';

    function cacheAsset(element) {
        if (!element || element.nodeType !== 1) return;

        let attribute = null;
        if (element.matches('link[rel~="icon"][href]')) attribute = "href";
        else if (element.matches('img[src], source[src], video[src], track[src]')) attribute = "src";
        if (!attribute) return;

        const value = element.getAttribute(attribute);
        if (!value || /^(?:data:|blob:|javascript:|mailto:)/i.test(value)) return;

        try {
            const url = new URL(value, document.baseURI);
            if (url.origin !== window.location.origin) return;
            element.setAttribute(attribute, window.IAE_CACHE_URL(url.href));
        } catch (_) {
            // Ungültige oder nicht unterstützte Medien-URLs unverändert lassen.
        }
    }

    function scan(root) {
        if (!root) return;
        if (root.nodeType === 1) cacheAsset(root);
        if (typeof root.querySelectorAll === "function") {
            root.querySelectorAll(selectors).forEach(cacheAsset);
        }
    }

    document.addEventListener("DOMContentLoaded", () => {
        scan(document);

        if (typeof MutationObserver === "function" && document.documentElement) {
            const observer = new MutationObserver(records => {
                records.forEach(record => {
                    record.addedNodes.forEach(node => {
                        if (node.nodeType === 1) scan(node);
                    });
                });
            });
            observer.observe(document.documentElement, { childList: true, subtree: true });
        }
    }, { once: true });
})();
