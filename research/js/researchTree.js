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

    const STORAGE_BRANCHES = [
        { id: "foodKeeper", unitI18n: "storageKeeper", unitId: "storage-keeper", resourceI18n: "food", x: 1500 },
        { id: "grandNurse", unitI18n: "grandNurse", unitId: "grand-nurse", resourceI18n: "larvae", x: 1850 },
        { id: "woodWarden", unitI18n: "woodWarden", unitId: "wood-warden", resourceI18n: "wood", x: 2200 }
    ];
    const STORAGE_NODE_IDS = [];
    STORAGE_BRANCHES.forEach(branch => {
        let previous = "trialResearch";
        for (let unit = 1; unit <= 5; unit++) {
            const id = branch.id + "Upgrade" + unit;
            NODES[id] = {
                cost: 25, duration: 60_000, requires: [previous],
                title: "storageUpgradeTitle", desc: "storageUpgradeDesc",
                branch, unit, kind: "upgrade", requiresUnitCount: unit, unitId: branch.unitId
            };
            STORAGE_NODE_IDS.push(id);
            previous = id;
            if (unit < 5) {
                const unlockId = branch.id + "Unlock" + (unit + 1);
                NODES[unlockId] = {
                    cost: 25, duration: 60_000, requires: [previous],
                    title: "storageUnlockTitle", desc: "storageUnlockDesc",
                    branch, unit: unit + 1, kind: "unlock"
                };
                STORAGE_NODE_IDS.push(unlockId);
                previous = unlockId;
            }
        }
        const finalId = branch.id + "StorageDouble";
        NODES[finalId] = {
            cost: 25, duration: 60_000, requires: [previous],
            title: "storageFinalTitle", desc: "storageFinalDesc",
            branch, kind: "final"
        };
        STORAGE_NODE_IDS.push(finalId);
    });

    // Geplante Zweige bleiben Platzhalter, bis Kosten und Effekte definiert sind.
    const PLANNED_BRANCHES = [
        { id:"housingChamber", labelKey:"housingChamber", count:10, x:300 },
        { id:"storageChamber", labelKey:"storageChamber", count:10, x:550 },
        { id:"broodChamber", labelKey:"broodChamber", count:10, x:800 },
        { id:"woodChamber", labelKey:"woodChamber", count:10, x:1050 }
    ];
    PLANNED_BRANCHES.forEach(branch => {
        let previous = "structureUpgradesUnlock";
        for (let level=1; level<=branch.count; level++) {
            const id=branch.id+"Upgrade"+level;
            NODES[id]={cost:null,duration:null,requires:[previous],placeholder:true,alwaysReveal:true,title:"plannedResearchTitle",desc:"plannedResearchDesc",branchLabelKey:branch.labelKey,level};
            previous=id;
        }
    });
    NODES.structureUpgradesUnlock={cost:null,duration:null,requires:["trialResearch"],placeholder:true,alwaysReveal:true,title:"structureUpgradesUnlockTitle",desc:"plannedResearchDesc"};
    for (let level=1; level<=8; level++) {
        const id="constructionChamberLevel"+level;
        NODES[id]={cost:null,duration:null,requires:[level===1?"trialResearch":"constructionChamberLevel"+(level-1)],placeholder:true,alwaysReveal:true,title:"plannedResearchTitle",desc:"plannedResearchDesc",branchLabelKey:"constructionChamber",level};
    }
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
    const storageContainer = $("research-storage-branches");
    const storageConnectors = $("research-storage-connectors");
    const zoomLabel = $("research-tree-zoom-level");
    const zoomIn = $("research-tree-zoom-in");
    const zoomOut = $("research-tree-zoom-out");
    const zoomReset = $("research-tree-zoom-reset");
    const MIN_ZOOM = 0.4;
    const MAX_ZOOM = 1.8;
    const BASE_WIDTH = 4200;
    const BASE_HEIGHT = 6000;
    let zoom = 0.85;
    let panState = null;
    const completed = id => getTree().completedNodes.includes(id);
    let lastRenderedPoints = null;

    function getTree() {
        const research = GameState.research;
        if (!research.skillTree || typeof research.skillTree !== "object") {
            research.skillTree = { completedNodes: [], activeNode: null, branches: {} };
        }
        const tree = research.skillTree;
        if (!Array.isArray(tree.completedNodes)) tree.completedNodes = [];
        if (!tree.nodeLevels || typeof tree.nodeLevels !== "object") tree.nodeLevels = {};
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
        const level = config.kind === "upgrade" ? Math.max(0, Math.min(10, Number(tree.nodeLevels[id]) || 0)) : 0;
        const done = config.kind === "upgrade" ? level >= 10 : completed(id);
        const researchRequirementsMet = config.requires.every(completed);
        const unitRequirementMet = !config.requiresUnitCount || Economy.getUnitNumber(config.unitId) >= config.requiresUnitCount;
        const requirementsMet = researchRequirementsMet && unitRequirementMet;
        const affordable = config.cost === null || hasEnoughRP(config.cost);
        const placeholder = config.placeholder === true;
        const meta = overlay.querySelector('[data-research-meta="' + id + '"]');
        const titleElement = button.querySelector("[data-research-title]");
        const descElement = button.querySelector("[data-research-desc]");
        if (titleElement && config.branchLabelKey) {
            titleElement.textContent = t(config.branchLabelKey) + " +" + config.level;
            if (descElement) descElement.textContent = t(config.desc);
        }
        if (titleElement && config.branch) {
            const unitName = t(config.branch.unitI18n);
            const resourceName = t(config.branch.resourceI18n);
            let title = t(config.title).replace("{unit}", unitName).replace("{number}", String(config.unit || "")).replace("{level}", String(config.level || ""));
            if (config.kind === "upgrade") title = t(config.title).replace("{unit}", unitName).replace("{number}", String(config.unit)).replace("{level}", String(level));
            if (config.kind === "final") title = t(config.title).replace("{resource}", resourceName);
            titleElement.textContent = title;
        }
        if (descElement && config.branch) descElement.textContent = t(config.desc).replace("{unit}", t(config.branch.unitI18n)).replace("{number}", String(config.unit || "")).replace("{level}", String(config.level || ""));
        const action = overlay.querySelector('[data-research-action="' + id + '"]');

        button.disabled = placeholder || done || Boolean(active) || Boolean(tree.activeNode) || !requirementsMet || !affordable;
        const revealed = config.alwaysReveal === true || done || Boolean(active) || researchRequirementsMet;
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
            else {
                const blockers = [];
                if (!researchRequirementsMet) {
                    blockers.push(t("requires") + " " + config.requires.filter(id => !completed(id)).map(id => t(NODES[id].title)).join(" + "));
                }
                if (!unitRequirementMet) {
                    blockers.push(t("storageRequiresUnit").replace("{number}", String(config.requiresUnitCount)).replace("{unit}", t(config.branch.unitI18n)));
                }
                if (!affordable) blockers.push(t("notEnough"));
                if (blockers.length) action.textContent = blockers.join(" · ");
                else if (config.kind === "upgrade") action.textContent = t("storageLevel").replace("{level}", String(level)).replace("{max}", "10");
                else action.textContent = t("startResearch");
            }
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

    function buildStorageBranches() {
        if (!storageContainer || !storageConnectors) return;
        const svgNS = "http://www.w3.org/2000/svg";
        const startY = 2430;
        const rowGap = 270;
        const trunk = document.createElementNS(svgNS, "path");
        trunk.setAttribute("d", "M 1850 2890 V 2700 H 1500 V 2540 M 1850 2700 V 2540 M 1850 2700 H 2200 V 2540");
        trunk.setAttribute("class", "tree-line tree-line-storage");
        storageConnectors.appendChild(trunk);

        STORAGE_BRANCHES.forEach(branch => {
            const ids = STORAGE_NODE_IDS.filter(id => NODES[id].branch === branch);
            ids.forEach((id, index) => {
                const nodeY = startY - index * rowGap;
                const node = document.createElement("div");
                node.className = "research-tree-node research-storage-node";
                node.style.left = branch.x + "px";
                node.style.top = nodeY + "px";

                const button = document.createElement("button");
                button.type = "button";
                button.className = "research-node-button";
                button.dataset.researchNode = id;
                const icon = document.createElement("span");
                icon.className = "research-node-icon";
                icon.textContent = branch.id === "foodKeeper" ? "♧" : branch.id === "grandNurse" ? "♡" : "⚒";
                const title = document.createElement("strong");
                title.dataset.researchTitle = "true";
                const desc = document.createElement("small");
                desc.dataset.researchDesc = "true";
                const meta = document.createElement("span");
                meta.className = "research-node-meta";
                meta.dataset.researchMeta = id;
                const action = document.createElement("span");
                action.className = "research-node-action";
                action.dataset.researchAction = id;
                button.append(icon, title, desc, meta, action);
                node.appendChild(button);
                storageContainer.appendChild(node);

                if (index > 0) {
                    const path = document.createElementNS(svgNS, "path");
                    const d = "M " + branch.x + " " + (startY - (index - 1) * rowGap - 110) + " V " + (nodeY + 110);
                    path.setAttribute("d", d);
                    path.setAttribute("class", "tree-line tree-line-storage");
                    storageConnectors.appendChild(path);
                }
            });
        });
    }

    function buildPlannedBranches() {
        const container=$("research-planned-branches");
        if(!container||!storageConnectors)return;
        const ns="http://www.w3.org/2000/svg";
        const line=d=>{const p=document.createElementNS(ns,"path");p.setAttribute("d",d);p.setAttribute("class","tree-line tree-line-planned");storageConnectors.appendChild(p);};
        const makeNode=(id,x,y,icon)=>{
            const node=document.createElement("div");node.className="research-tree-node research-planned-node";node.style.left=x+"px";node.style.top=y+"px";
            const b=document.createElement("button");b.type="button";b.className="research-node-button";b.dataset.researchNode=id;
            const i=document.createElement("span");i.className="research-node-icon";i.textContent=icon;
            const title=document.createElement("strong");title.dataset.researchTitle="true";
            const desc=document.createElement("small");desc.dataset.researchDesc="true";
            const meta=document.createElement("span");meta.className="research-node-meta";meta.dataset.researchMeta=id;
            const action=document.createElement("span");action.className="research-node-action";action.dataset.researchAction=id;
            b.append(i,title,desc,meta,action);node.appendChild(b);container.appendChild(node);
        };
        makeNode("structureUpgradesUnlock",1550,3000,"⌂");
        line("M 1755 3000 H 1645");
        PLANNED_BRANCHES.forEach(branch=>{
            for(let level=1;level<=branch.count;level++){
                const y=3000-(level-1)*270,id=branch.id+"Upgrade"+level;
                makeNode(id,branch.x,y,"⇧");
                if(level>1)line("M "+branch.x+" "+(y+110)+" V "+(y+160));
            }
            line("M 1550 3110 V 3250 H "+branch.x+" V 3110");
        });
        for(let level=1;level<=8;level++){
            const x=1300,y=3000-(level-1)*270,id="constructionChamberLevel"+level;
            makeNode(id,x,y,"⚒");
            if(level>1)line("M "+x+" "+(y+110)+" V "+(y+160));
        }
        line("M 1300 3110 V 3200 H 1550 V 3110");
    }

    function render() {
        if (overlay.hidden) return;
        const points = GameState.resources.researchPoints;
        $("research-tree-points").textContent = points.toString() + " RP";
        lastRenderedPoints = points.toString();
        Object.keys(NODES).forEach(renderNode);
    }

    function startResearch(id) {
        const config = NODES[id];
        const tree = getTree();
        if (!config || config.placeholder || config.cost === null || tree.activeNode || completed(id)) return;
        if (!config.requires.every(completed)) return;
        if (config.kind === "upgrade" && (Number(tree.nodeLevels[id]) || 0) >= 10) return;
        if (config.requiresUnitCount && Economy.getUnitNumber(config.unitId) < config.requiresUnitCount) return;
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
        let active = tree.activeNode;
        let researchCompleted = false;
        if (active && NODES[active.id] && Date.now() >= active.endsAt) {
            const activeConfig = NODES[active.id];
            if (activeConfig?.kind === "upgrade") {
                tree.nodeLevels[active.id] = Math.min(10, (Number(tree.nodeLevels[active.id]) || 0) + 1);
                if (tree.nodeLevels[active.id] >= 10 && !tree.completedNodes.includes(active.id)) tree.completedNodes.push(active.id);
            } else if (!tree.completedNodes.includes(active.id)) tree.completedNodes.push(active.id);
            tree.activeNode = null;
            tree.branches.research = completed("trialResearch");
            tree.branches.researchSpecializations = completed("students");
            tree.branches.colonyDevelopment = completed("students");
            if (typeof saveGame === "function") saveGame();
            if (typeof updateResources === "function") updateResources();
            researchCompleted = true;
            active = null;
        }
        if (!overlay.hidden) {
            const points = GameState.resources.researchPoints.toString();
            if (researchCompleted) {
                render();
            } else if (active) {
                $("research-tree-points").textContent = points + " RP";
                lastRenderedPoints = points;
                renderNode(active.id);
            } else if (points !== lastRenderedPoints) {
                render();
            }
        }
    }

    buildStorageBranches();
    buildPlannedBranches();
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
            requestAnimationFrame(() => {
                const rootX = 1850 * zoom;
                const rootY = 3000 * zoom;
                viewport.scrollLeft = Math.max(0, rootX - viewport.clientWidth / 2);
                viewport.scrollTop = Math.max(0, rootY - viewport.clientHeight / 2);
            });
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