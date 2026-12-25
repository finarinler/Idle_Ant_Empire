/* =========================
    Loader: Unit Achievements

    Lädt die Erfolge rund um Einheiten.
========================= */

const UNIT_ACHIEVEMENT_MODULES = [
    "achievements/js/build/queenColonyTen.js",
    "achievements/js/build/queenColonyTwentyFive.js",
    "achievements/js/build/queenColonyFifty.js",
    "achievements/js/build/queenColonyHundred.js",
    "achievements/js/units/purchasedAnts1000.js"
];

async function loadUnitAchievements()
{
    await loadScripts(UNIT_ACHIEVEMENT_MODULES);
}
