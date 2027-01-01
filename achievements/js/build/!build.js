
/* =========================
    Loader: Build Achievements

    Lädt die Bau-Erfolge.
========================= */

const BUILD_ACHIEVEMENT_MODULES = [
    "achievements/js/build/smallColony.js",
    "achievements/js/build/buildColony.js",
    "achievements/js/build/mushroomFarmFive.js",
    "achievements/js/build/mushroomFarmTen.js",
    "achievements/js/build/mushroomFarmFifteen.js",
    "achievements/js/build/mushroomFarmTwentyFive.js",
    "achievements/js/build/mushroomFarmFifty.js",
    "achievements/js/build/mushroomFarmSeventyFive.js",
    "achievements/js/build/mushroomFarmHundred.js",
    "achievements/js/build/mushroomFarmTwoFifty.js",
    "achievements/js/build/woodcuttersHutOne.js",
    "achievements/js/build/woodcuttersHutTen.js"
];

async function loadBuildAchievements()
{
    await loadScripts(BUILD_ACHIEVEMENT_MODULES);
}
