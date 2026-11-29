/*
 * Idle Ant Empire — zentrale Cache-Steuerung
 *
 * Bei jeder Veröffentlichung NUR GAME_CACHE_VERSION ändern.
 * Alle dynamisch geladenen Skripte, Stylesheets und HTML-Spielbereiche
 * verwenden IAE_CACHE_URL(), damit sie gemeinsam denselben Cache-Stand erhalten.
 * Diese Datei selbst wird von den Einstiegspunkten mit Date.now() angefordert.
 */
window.GAME_CACHE_VERSION = "2026-11-29-03";

window.IAE_CACHE_URL = function (path) {
    const url = new URL(path, document.baseURI);
    url.searchParams.set("v", window.GAME_CACHE_VERSION);
    return url.href;
};
