/* =========================================================
   Idle Ant Empire — Forschungs-Skilltree
   Die Forschung läuft über den gespeicherten Spielzustand und
   wird im normalen Spieltick abgeschlossen.
========================================================= */
(() => {
    "use strict";

    const COSTS = { trialResearch: 50, students: 25 };
    const DURATION_MS = 60 * 1000;
    const DESKTOP_QUERY = "(min-width: 801px)";
    const $ = id => document.getElementById(id);
    const t = key => I18N.t("research.tree." + key);

    const overlay = $("research-tree-overlay");
    if (!overlay || !window.matchMedia(DESKTOP_QUERY).matches) return;

    const startButton = $("research-start-button");
    const closeButton = $("research-tree-close");
    const completed = id => getTree().completedNodes.includes(id);

    function getTree() {
        const research = GameState.research;
        if (!research.skillTree || typeof research.skillTree !== "object") {
            research.skillTree = {
                completedNodes: [],
                activeNode: null,
                branches: { research: false, researchSpecializations: false, colonyDevelopment: false }
            };
        }
        const tree = research.skillTree;
        if (!Array.isArray(tree.completedNodes)) tree.completedNodes = [];
        if (!tree.branches || typeof tree.branches !== "object") tree.branches = {};
        return tree;
    }

    function hasEnoughRP(cost) {
        return !GameState.resources.researchPoints.lt(Big(cost));
    }

    function formatTime(milliseconds) {
        const seconds = Math.max(0, Math.ceil(milliseconds / 1000));
        return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
    }

    function setText(selector, value) {
        const element = overlay.querySelector(selector);
        if (element) element.textContent = value;
    }

    function renderNode(id) {
        const button = overlay.querySelector('[data-research-node="' + id + '"]');
        if (!button) return;
        const tree = getTree();
        const active = tree.activeNode && tree.activeNode.id === id ? tree.activeNode : null;
        const done = completed(id);
        const prerequisiteMet = id === "trialResearch" || completed("trialResearch");
        const affordable = hasEnoughRP(COSTS[id]);
        const meta = overlay.querySelector('[data-research-meta="' + id + '"]');
        const action = overlay.querySelector('[data-research-action="' + id + '"]');

        button.disabled = done || Boolean(active) || Boolean(tree.activeNode) || !prerequisiteMet || !affordable;
        button.classList.toggle("is-complete", done);
        button.classList.toggle("is-running", Boolean(active));
        button.classList.toggle("is-available", !done && !active && prerequisiteMet && affordable && !tree.activeNode);

        if (meta) meta.textContent = COSTS[id] + " RP · 1 min";
        if (action) {
            if (done) action.textContent = t("completed");
            else if (active) action.textContent = t("remaining") + " " + formatTime(active.endsAt - Date.now());
            else if (tree.activeNode) action.textContent = t("anotherRunning");
            else if (!prerequisiteMet) action.textContent = t("requiresTrial");
            else if (!affordable) action.textContent = t("notEnough");
            else action.textContent = t("startResearch");
        }

        let progress = button.querySelector(".research-node-progress");
        if (active) {
            if (!progress) {
                progress = document.createElement("span");
                progress.className = "research-node-progress";
                progress.innerHTML = '<span class="research-node-progress-fill"></span>';
                button.appendChild(progress);
            }
            const fraction = Math.max(0, Math.min(1, (Date.now() - active.startedAt) / (active.endsAt - active.startedAt)));
            progress.querySelector(".research-node-progress-fill").style.width = (fraction * 100) + "%";
        } else if (progress) {
            progress.remove();
        }
    }

    function render() {
        if (!overlay || overlay.hidden) return;
        const tree = getTree();
        const points = GameState.resources.researchPoints;
        setText("#research-tree-points", points.toString() + " RP");
        renderNode("trialResearch");

        const researchUnlocked = completed("trialResearch");
        const studentsUnlocked = researchUnlocked;
        $("research-branch-label").hidden = !researchUnlocked;
        $("research-node-students").hidden = !studentsUnlocked;
        $("research-future-science").hidden = !completed("students");
        $("research-future-colony").hidden = !completed("students");
        renderNode("students");
    }

    function startResearch(id) {
        const tree = getTree();
        if (!Object.prototype.hasOwnProperty.call(COSTS, id) || tree.activeNode || completed(id)) return;
        if (id === "students" && !completed("trialResearch")) return;

        const cost = Big(COSTS[id]);
        if (GameState.resources.researchPoints.lt(cost)) return;

        GameState.resources.researchPoints = GameState.resources.researchPoints.sub(cost);
        const startedAt = Date.now();
        tree.activeNode = { id, startedAt, endsAt: startedAt + DURATION_MS };
        if (typeof updateResources === "function") updateResources();
        if (typeof saveGame === "function") saveGame();
        render();
    }

    function updateResearchTree() {
        const tree = getTree();
        const active = tree.activeNode;
        if (active && Date.now() >= active.endsAt) {
            if (!tree.completedNodes.includes(active.id)) tree.completedNodes.push(active.id);
            tree.activeNode = null;
            tree.branches.research = completed("trialResearch");
            tree.branches.researchSpecializations = completed("students");
            tree.branches.colonyDevelopment = completed("students");
            if (typeof saveGame === "function") saveGame();
            if (typeof updateResources === "function") updateResources();
        }
        if (!overlay.hidden) render();
    }

    overlay.querySelectorAll("[data-research-node]").forEach(button => {
        button.addEventListener("click", () => startResearch(button.dataset.researchNode));
    });

    // Der Forschungsbaum wird aus der Forschungsübersicht heraus geöffnet.
    // Auf Mobilgeräten bleibt der vorbereitete Button deaktiviert.
    if (startButton) {
        startButton.disabled = false;
        startButton.setAttribute("aria-disabled", "false");
        startButton.removeAttribute("title");
        startButton.addEventListener("click", () => {
            overlay.hidden = false;
            render();
        });
    }

    closeButton?.addEventListener("click", () => {
        // Das Popup liegt über der Forschungsübersicht; beim Schließen dort bleiben.
        overlay.hidden = true;
    });

    function applyText() {
        overlay.querySelectorAll("[data-research-i18n]").forEach(element => {
            element.textContent = t(element.dataset.researchI18n);
        });
        if (closeButton) closeButton.setAttribute("aria-label", t("close"));
        render();
    }

    if (typeof I18N.onChange === "function") I18N.onChange(applyText);
    applyText();

    window.updateResearchTree = updateResearchTree;
    window.addEventListener("resize", () => {
        if (!window.matchMedia(DESKTOP_QUERY).matches) overlay.hidden = true;
    }, { passive: true });

    console.info("[ResearchTree] Skilltree bereit.");
})();