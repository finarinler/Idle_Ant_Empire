
/* =========================
    Loader: Research Achievements

    Lädt die Forschungs-Erfolge.
========================= */

const RESEARCH_ACHIEVEMENT_MODULES = [
    "achievements/js/research/knowledgeIsPower.js",
    "achievements/js/research/initialEducation.js"
];

async function loadResearchAchievements()
{
    await loadScripts(RESEARCH_ACHIEVEMENT_MODULES);
}
