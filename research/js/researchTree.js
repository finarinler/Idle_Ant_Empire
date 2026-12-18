/* =========================================================
   Idle Ant Empire — Forschungs-Skilltree
   Jeder Forschungsschritt ist ein eigener, speicherbarer Knoten.
========================================================= */
(() => {
    "use strict";

    const NODES = {
        trialResearch: { cost: 50, duration: 60_000, requires: [], title: "trialTitle", desc: "trialDesc" },
        students: { cost: 25, duration: 60_000, requires: ["trialResearch"], title: "studentsTitle", desc: "studentsDesc" },
        university: { cost: 25, duration: 60_000, requires: ["students"], title: "universityTitle", desc: "universityDesc" },
        universityStudents: { cost: 25, duration: 60_000, requires: ["university"], title: "universityStudentsTitle", desc: "universityStudentsDesc" },
        laboratory: { cost: 25, duration: 60_000, requires: ["universityStudents"], title: "laboratoryTitle", desc: "laboratoryDesc" },
        professors: { cost: 25, duration: 60_000, requires: ["laboratory"], title: "professorsTitle", desc: "professorsDesc" },
        library: { cost: 25, duration: 60_000, requires: ["professors"], title: "libraryTitle", desc: "libraryDesc" },
        librarian: { cost: 25, duration: 60_000, requires: ["professors", "library"], title: "librarianTitle", desc: "librarianDesc" },
        unknown: { cost: null, duration: null, requires: ["students", "professors"], title: "unknownTitle", desc: "unknownDesc", placeholder: true }
    };

    const DESKTOP_QUERY = "(min-width: 801px)";
    const $ = id => document.getElementById(id);
    const t = key => I18N.t("research.tree." + key);
    const overlay = $("research-tree-overlay");
    if (!overlay || !window.matchMedia(DESKTOP_QUERY).matches) return;

    const startButton = $("research-start-button");
    const closeButton = $("research-tree-close");
    const viewport = $("research-tree-scroll");
    const stage = $("research-tree-stage");
    const canvas = $("research-tree-canvas");
    const zoomLabel = $("research-tree-zoom-level");
    const zoomIn = $("research-tree-zoom-in");
    const zoomOut = $("research-tree-zoom-out");
    const zoomReset = $("research-tree-zoom-reset");
    const MIN_ZOOM = 0.4;
    const MAX_ZOOM = 1.8;
    const BASE_WIDTH = 1900;
    const BASE_HEIGHT = 700;
    let zoom = 0.85;
    let panState = null;
    const completed = id => getTree().completedNodes.includes(id);

    function getTree() {
        const research = GameState.research;
        if (!research.skillTree || typeof research.skillTree !== "object") {
            research.skillTree = { completedNodes: [], activeNode: null, branches: {} };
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

    function renderNode(id) {
        const config = NODES[id];
        const button = overlay.querySelector('[data-research-node="' + id + '"]');
        if (!config || !button) return;

        const tree = getTree();
        const active = tree.activeNode && tree.activeNode.id === id ? tree.activeNode : null;
        const done = completed(id);
        const requirementsMet = config.requires.every(completed);
        const affordable = config.cost === null || hasEnoughRP(config.cost);
        const placeholder = config.placeholder === true;
        const meta = overlay.querySelector('[data-research-meta="' + id + '"]');
        const action = overlay.querySelector('[data-research-action="' + id + '"]');

        button.disabled = placeholder || done || Boolean(active) || Boolean(tree.activeNode) || !requirementsMet || !affordable;
        const revealed = done || Boolean(active) || requirementsMet;
        button.classList.toggle("is-undiscovered", !revealed);
        button.classList.toggle("is-complete", done);
        button.classList.toggle("is-running", Boolean(active));
        button.classList.toggle("is-available", !placeholder && !done && !active && requirementsMet && affordable && !tree.activeNode);

        if (meta) meta.textContent = config.cost === null ? t("costPending") : config.cost + " RP · " + Math.round(config.duration / 60_000) + " min";
        if (action) {
            if (placeholder) action.textContent = t("placeholderPending");
            else if (done) action.textContent = t("completed");
            else if (active) action.textContent = t("remaining") + " " + formatTime(active.endsAt - Date.now());
            else if (tree.activeNode) action.textContent = t("anotherRunning");
            else if (!requirementsMet) action.textContent = t("requires") + " " + config.requires.filter(id => !completed(id)).map(id => t(NODES[id].title)).join(" + ");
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

    function applyZoom(nextZoom, anchorX, anchorY) {
        if (!viewport || !stage || !canvas) return;
        const previous = zoom;
        zoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, nextZoom));
        const rect = viewport.getBoundingClientRect();
        const pointX = Number.isFinite(anchorX) ? anchorX : rect.width / 2;
        const pointY = Number.isFinite(anchorY) ? anchorY : rect.height / 2;
        const contentX = (viewport.scrollLeft + pointX) / previous;
        const contentY = (viewport.scrollTop + pointY) / previous;
        canvas.style.transform = "scale(" + zoom + ")";
        stage.style.width = (BASE_WIDTH * zoom) + "px";
        stage.style.height = (BASE_HEIGHT * zoom) + "px";
        viewport.scrollLeft = contentX * zoom - pointX;
        viewport.scrollTop = contentY * zoom - pointY;
        if (zoomLabel) zoomLabel.textContent = Math.round(zoom * 100) + "%";
    }

    function setupCanvasNavigation() {
        if (!viewport || !stage || !canvas) return;
        applyZoom(zoom);
        zoomIn?.addEventListener("click", () => applyZoom(zoom + 0.1));
        zoomOut?.addEventListener("click", () => applyZoom(zoom - 0.1));
        zoomReset?.addEventListener("click", () => {
            applyZoom(0.85);
            viewport.scrollLeft = 0;
            viewport.scrollTop = 0;
        });
        viewport.addEventListener("wheel", event => {
            if (!event.ctrlKey && !event.metaKey) return;
            event.preventDefault();
            const rect = viewport.getBoundingClientRect();
            applyZoom(zoom + (event.deltaY < 0 ? 0.08 : -0.08), event.clientX - rect.left, event.clientY - rect.top);
        }, { passive: false });
        viewport.addEventListener("pointerdown", event => {
            if (event.button !== 0 || event.target.closest("button, a, input, select, textarea")) return;
            panState = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, left: viewport.scrollLeft, top: viewport.scrollTop };
            viewport.classList.add("is-panning");
            viewport.setPointerCapture(event.pointerId);
        });
        viewport.addEventListener("pointermove", event => {
            if (!panState || event.pointerId !== panState.pointerId) return;
            viewport.scrollLeft = panState.left - (event.clientX - panState.x);
            viewport.scrollTop = panState.top - (event.clientY - panState.y);
        });
        const stopPan = event => {
            if (!panState || (event && event.pointerId !== panState.pointerId)) return;
            panState = null;
            viewport.classList.remove("is-panning");
        };
        viewport.addEventListener("pointerup", stopPan);
        viewport.addEventListener("pointercancel", stopPan);
        viewport.addEventListener("lostpointercapture", stopPan);
    }

    function render() {
        if (overlay.hidden) return;
        const points = GameState.resources.researchPoints;
        $("research-tree-points").textContent = points.toString() + " RP";
        Object.keys(NODES).forEach(renderNode);
    }

    function startResearch(id) {
        const config = NODES[id];
        const tree = getTree();
        if (!config || config.placeholder || config.cost === null || tree.activeNode || completed(id)) return;
        if (!config.requires.every(completed)) return;
        const cost = Big(config.cost);
        if (GameState.resources.researchPoints.lt(cost)) return;

        GameState.resources.researchPoints = GameState.resources.researchPoints.sub(cost);
        const startedAt = Date.now();
        tree.activeNode = { id, startedAt, endsAt: startedAt + config.duration };
        if (typeof updateResources === "function") updateResources();
        if (typeof saveGame === "function") saveGame();
        render();
    }

    function updateResearchTree() {
        const tree = getTree();
        const active = tree.activeNode;
        if (active && NODES[active.id] && Date.now() >= active.endsAt) {
            if (!tree.completedNodes.includes(active.id)) tree.completedNodes.push(active.id);
            tree.activeNode = null;
            tree.branches.research = completed("trialResearch");
            tree.branches.researchSpecializations = completed("students");
            tree.branches.colonyDevelopment = false;
            if (typeof saveGame === "function") saveGame();
            if (typeof updateResources === "function") updateResources();
        }
        if (!overlay.hidden) render();
    }

    overlay.querySelectorAll("[data-research-node]").forEach(button => {
        button.addEventListener("click", () => startResearch(button.dataset.researchNode));
    });

    if (startButton) {
        startButton.disabled = false;
        startButton.setAttribute("aria-disabled", "false");
        startButton.removeAttribute("title");
        startButton.addEventListener("click", () => {
            overlay.hidden = false;
            render();
        });
    }

    closeButton?.addEventListener("click", () => { overlay.hidden = true; });

    function applyText() {
        overlay.querySelectorAll("[data-research-i18n]").forEach(element => {
            element.textContent = t(element.dataset.researchI18n);
        });
        if (closeButton) closeButton.setAttribute("aria-label", t("close"));
        render();
    }

    if (typeof I18N.onChange === "function") I18N.onChange(applyText);
    applyText();
    setupCanvasNavigation();
    window.updateResearchTree = updateResearchTree;
    window.addEventListener("resize", () => {
        if (!window.matchMedia(DESKTOP_QUERY).matches) overlay.hidden = true;
    }, { passive: true });

    console.info("[ResearchTree] Skilltree bereit.");
})();