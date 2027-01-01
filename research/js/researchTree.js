/* =========================================================
   Idle Ant Empire — Forschungs-Skilltree
   Jeder Forschungsschritt ist ein eigener, speicherbarer Knoten.
========================================================= */
(() => {
    "use strict";

    const NODES = {
        trialResearch: { cost: 25, duration: 60_000, requires: [], title: "trialTitle", desc: "trialDesc" },
        betterEducation: { cost: 100, resourceCosts: { food: 50, wood: 1500 }, duration: 3 * 60_000, requires: ["students"], title: "betterEducationTitle", desc: "betterEducationDesc", repeatable: true, costGrowth: 0.10, researchSchoolUnlock: true },
        students: { cost: 25, resourceCosts: { food: 5000 }, duration: 60_000, requires: ["trialResearch"], title: "studentsTitle", desc: "studentsDesc" },
        university: { cost: 50, resourceCosts: { wood: 10000 }, duration: 5 * 60_000, requires: ["students"], title: "universityTitle", desc: "universityDesc", researchUniversityUnlock: true },
        universityStudents: { cost: 100, resourceCosts: { food: 10000 }, duration: 5 * 60_000, requires: ["university"], title: "universityStudentsTitle", desc: "universityStudentsDesc" },
        continuingEducation: { cost: 200, resourceCosts: { food: 100, wood: 3000 }, duration: 5 * 60_000, requires: ["universityStudents"], title: "continuingEducationTitle", desc: "continuingEducationDesc", repeatable: true, costGrowth: 0.20, researchUniversityUnlock: true },
        laboratory: { cost: 250, resourceCosts: { wood: 20000 }, duration: 10 * 60_000, requires: ["universityStudents"], title: "laboratoryTitle", desc: "laboratoryDesc", researchLaboratoryUnlock: true },
        professors: { cost: 500, resourceCosts: { food: 20000 }, duration: 10 * 60_000, requires: ["laboratory"], title: "professorsTitle", desc: "professorsDesc" },
        educationExpert: { cost: 500, resourceCosts: { food: 500, wood: 8000 }, duration: 10 * 60_000, requires: ["professors"], title: "educationExpertTitle", desc: "educationExpertDesc", repeatable: true, costGrowth: 0.30, researchLaboratoryUnlock: true },
        postgraduateSupport: { cost: 150, resourceCosts: { food: 2500, wood: 5000 }, duration: 30 * 60_000, requires: ["betterEducation"], title: "postgraduateSupportTitle", desc: "postgraduateSupportDesc", capacityResearchBuilding: "school" },
        academicSupport: { cost: 300, resourceCosts: { food: 2500, wood: 7500 }, duration: 45 * 60_000, requires: ["continuingEducation"], title: "academicSupportTitle", desc: "academicSupportDesc", capacityResearchBuilding: "university" },
        scientificSupport: { cost: 750, resourceCosts: { food: 2500, wood: 10000 }, duration: 60 * 60_000, requires: ["educationExpert"], title: "scientificSupportTitle", desc: "scientificSupportDesc", capacityResearchBuilding: "laboratory" },
        library: { cost: 1500, resourceCosts: { wood: 15000 }, duration: 30 * 60_000, requires: ["professors"], title: "libraryTitle", desc: "libraryDesc" },
        librarian: { cost: 2000, resourceCosts: { food: 50000 }, duration: 60 * 60_000, requires: ["professors", "library"], title: "librarianTitle", desc: "librarianDesc" },
        unknown: { cost: null, duration: null, requires: ["students", "professors"], title: "unknownTitle", desc: "unknownDesc", placeholder: true }
    };

    const STORAGE_BRANCHES = [
        { id: "foodKeeper", unitI18n: "storageKeeper", unitId: "storage-keeper", resourceI18n: "food", x: 1780 },
        { id: "grandNurse", unitI18n: "grandNurse", unitId: "grand-nurse", resourceI18n: "larvae", x: 2200 },
        { id: "woodWarden", unitI18n: "woodWarden", unitId: "wood-warden", resourceI18n: "wood", x: 2620 }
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

    // Strukturupgrades: vier einzelne Forschungsknoten mit je zehn Forschungsstufen.
    const PLANNED_UPGRADES = [
        { id:"housingChamberUpgrade", labelKey:"housingChamber", x:1000, y:3400, icon:"⌂" },
        { id:"storageChamberUpgrade", labelKey:"storageChamber", x:650, y:3650, icon:"▤" },
        { id:"broodChamberUpgrade", labelKey:"broodChamber", x:500, y:3930, icon:"♡" },
        { id:"woodChamberUpgrade", labelKey:"woodChamber", x:650, y:4210, icon:"⚒" }
    ];
    PLANNED_UPGRADES.forEach(upgrade => {
        NODES[upgrade.id] = {
            cost:null, duration:null, requires:["structureUpgradesUnlock"],
            placeholder:true, kind:"upgrade",
            title:upgrade.labelKey, desc:"plannedResearchDesc"
        };
    });

    // Die erste Baukammer ist bereits verfügbar. Diese neun Forschungen
    // schalten nacheinander die Baukammern 2 bis 10 und damit weitere
    // Baumeisterplätze frei.
    for (let level=1; level<=9; level++) {
        const id="constructionChamberLevel"+level;
        NODES[id]={
            cost:25, duration:60_000,
            requires:[level===1 ? "trialResearch" : "constructionChamberLevel"+(level-1)],
            title:"plannedResearchTitle", desc:"constructionChamberResearchDesc",
            branchLabelKey:"constructionChamber", level,
            constructionChamberUnlock:true
        };
    }

    // Die zehnte Forschung in dieser Reihe verbessert die Bauzeitreduktion.
    // Ein einzelner Knoten mit 25 wiederholbaren Stufen: +0,1 Prozentpunkte je Baumeister.
    NODES.builderEfficiencyUpgrade={
        cost:25, duration:60_000, requires:["constructionChamberLevel9"], kind:"upgrade", maxLevel:25,
        title:"builderEfficiency", desc:"builderEfficiencyResearchDesc",
        branchLabelKey:"builderEfficiency"
    };

    // Die Freischaltung benötigt sowohl die Probierforschung als auch Baukammer +1.
    NODES.structureUpgradesUnlock={
        cost:null, duration:null,
        requires:["constructionChamberLevel1"],
        placeholder:true,
        title:"structureUpgradesUnlockTitle", desc:"plannedResearchDesc"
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
    const storageContainer = $("research-storage-branches");
    const storageConnectors = $("research-storage-connectors");
    const zoomLabel = $("research-tree-zoom-level");
    const zoomIn = $("research-tree-zoom-in");
    const zoomOut = $("research-tree-zoom-out");
    const zoomReset = $("research-tree-zoom-reset");
    const MIN_ZOOM = 0.35;
    const MAX_ZOOM = 1.8;
    const BASE_WIDTH = 10000;
    const BASE_HEIGHT = 10000;
    let zoom = 0.7;
    let panState = null;
    const completed = id => getTree().completedNodes.includes(id);
    let lastRenderedResources = null;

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

    function getRepeatMaxLevel(id) {
        if (id === "betterEducation") return Math.max(0, BALANCE.researchBuildings.school.maxCount - 1);
        if (id === "continuingEducation") return Math.max(0, BALANCE.researchBuildings.university.maxCount - 1);
        if (id === "educationExpert") return Math.max(0, BALANCE.researchBuildings.laboratory.maxCount - 1);
        return 0;
    }

    function getRepeatLevel(id, tree = getTree()) {
        // Der Skilltree-Level ist die maßgebliche Forschungsprogression.
        // Gebäudestufen dürfen eine Forschung nicht vorzeitig auf MAX setzen.
        const savedLevel = Math.max(0, Number(tree.nodeLevels[id]) || 0);
        return Math.min(getRepeatMaxLevel(id), savedLevel);
    }

    function isResearchRequirementMet(id) {
        const config = NODES[id];
        if (!config) return false;
        if (config.repeatable) return getRepeatLevel(id) >= getRepeatMaxLevel(id);
        return completed(id);
    }

    function hasEnoughRP(cost) {
        return !GameState.resources.researchPoints.lt(Big(cost));
    }

    function hasEnoughResources(config) {
        return Object.entries(config.resourceCosts || {}).every(([resource, amount]) =>
            GameState.resources[resource] && !GameState.resources[resource].lt(Big(amount))
        );
    }

    function getResourceSnapshot() {
        const usedResources = new Set(["researchPoints"]);
        Object.values(NODES).forEach(config => {
            Object.keys(config.resourceCosts || {}).forEach(resource => usedResources.add(resource));
        });
        return [...usedResources].sort().map(resource => resource + ":" + GameState.resources[resource].toString()).join("|");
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
        const maxLevel = config.repeatable ? getRepeatMaxLevel(id) : (config.maxLevel || 10);
        const level = config.repeatable
            ? getRepeatLevel(id, tree)
            : config.kind === "upgrade"
                ? Math.max(0, Math.min(maxLevel, Number(tree.nodeLevels[id]) || 0))
                : 0;
        const done = (config.kind === "upgrade" || config.repeatable) ? level >= maxLevel : completed(id);
        const repeatCost = config.repeatable ? Big(config.cost).mul(Big(1 + config.costGrowth).pow(level)).ceil() : Big(config.cost || 0);
        const repeatDuration = config.repeatable ? config.duration + level * 30_000 : config.duration;
        const repeatablePrerequisite = ({
            postgraduateSupport: "betterEducation",
            academicSupport: "continuingEducation",
            scientificSupport: "educationExpert"
        })[id];
        const repeatablePrerequisiteMet = !repeatablePrerequisite
            || getRepeatLevel(repeatablePrerequisite, tree) >= getRepeatMaxLevel(repeatablePrerequisite);
        const researchRequirementsMet = config.requires.every(isResearchRequirementMet)
            && repeatablePrerequisiteMet;
        const unitRequirementMet = !config.requiresUnitCount || Economy.getUnitNumber(config.unitId) >= config.requiresUnitCount;
        const requirementsMet = researchRequirementsMet && unitRequirementMet;
        const effectiveConfig = config.repeatable
            ? { ...config, resourceCosts: Object.fromEntries(Object.entries(config.resourceCosts || {}).map(([resource, amount]) => [resource, Big(amount).mul(Big(1 + config.costGrowth).pow(level)).ceil()])) }
            : config;
        const affordable = config.cost === null || (GameState.resources.researchPoints.gte(repeatCost) && hasEnoughResources(effectiveConfig));
        const placeholder = config.placeholder === true;
        let meta = overlay.querySelector('[data-research-meta="' + id + '"]');
        const titleElement = button.querySelector("[data-research-title]");
        const descElement = button.querySelector("[data-research-desc]");
        if (titleElement && config.branchLabelKey) {
            titleElement.textContent = t(config.branchLabelKey) + (config.kind === "upgrade" ? "" : " +" + config.level);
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
        if (!meta) {
            meta = document.createElement("span");
            meta.className = "research-node-meta";
            meta.dataset.researchMeta = id;
            button.insertBefore(meta, action || null);
        }

        button.disabled = placeholder || done || Boolean(active) || Boolean(tree.activeNode) || !requirementsMet || !affordable;
        const revealed = config.alwaysReveal === true || done || Boolean(active) || researchRequirementsMet;
        button.classList.toggle("is-undiscovered", !revealed);
        button.classList.toggle("is-complete", done);
        button.classList.toggle("is-running", Boolean(active));
        button.classList.toggle("is-available", !placeholder && !done && !active && requirementsMet && affordable && !tree.activeNode);

        if (meta) {
            if (done) {
                meta.textContent = "";
            } else if (config.cost === null) {
                meta.textContent = t("costPending");
            } else {
                const resourceAbbreviations = {
                    larvae: "L",
                    ants: "A",
                    queens: "Q",
                    food: "F",
                    wood: "W"
                };
                const costParts = [formatCostNumber(repeatCost) + " RP"];
                Object.entries(effectiveConfig.resourceCosts || {}).forEach(([resource, amount]) => {
                    if (amount && Big(amount).isPositive()) {
                        costParts.push(formatCostNumber(amount) + " " + (resourceAbbreviations[resource] || resource));
                    }
                });
                const durationText = "Dauer: " + formatTime(repeatDuration) + " Minuten";
                const levelText = config.repeatable ? "Stufe: " + level + "/" + maxLevel : "";
                meta.textContent = "Kosten: " + costParts.join(" · ") + "\n" + durationText
                    + (levelText ? "\n" + levelText : "");
            }
        }
        if (action) {
            if (placeholder) action.textContent = t("placeholderPending");
            else if (done) action.textContent = t("completed");
            else if (active) action.textContent = t("remaining") + " " + formatTime(active.endsAt - Date.now());
            else if (tree.activeNode) action.textContent = t("anotherRunning");
            else {
                const blockers = [];
                if (!researchRequirementsMet) {
                    blockers.push(t("requires") + " " + config.requires.filter(id => !isResearchRequirementMet(id)).map(id => NODES[id].branchLabelKey ? t(NODES[id].branchLabelKey) + " +" + NODES[id].level : t(NODES[id].title) + (NODES[id].repeatable ? " (MAX)" : "")).join(" + "));
                }
                if (!unitRequirementMet) {
                    blockers.push(t("storageRequiresUnit").replace("{number}", String(config.requiresUnitCount)).replace("{unit}", t(config.branch.unitI18n)));
                }
                if (!affordable) blockers.push(t("notEnough"));
                if (blockers.length) action.textContent = blockers.join(" · ");
                else if (config.kind === "upgrade") action.textContent = t("storageLevel").replace("{level}", String(level)).replace("{max}", String(maxLevel));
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
            applyZoom(0.7);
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
        const startY = 3930;
        const rowGap = 330;
        const trunk = document.createElementNS(svgNS, "path");
        trunk.setAttribute("d", "M 2200 4890 V 4200 H 1780 V 4040 M 2200 4200 V 4040 M 2200 4200 H 2620 V 4040");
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
        const container = $("research-planned-branches");
        if (!container || !storageConnectors) return;
        const ns = "http://www.w3.org/2000/svg";
        const line = d => {
            const path = document.createElementNS(ns, "path");
            path.setAttribute("d", d);
            path.setAttribute("class", "tree-line tree-line-planned");
            storageConnectors.appendChild(path);
        };
        const makeNode = (id, x, y, icon) => {
            const node = document.createElement("div");
            node.className = "research-tree-node research-planned-node";
            node.style.left = x + "px";
            node.style.top = y + "px";
            const button = document.createElement("button");
            button.type = "button";
            button.className = "research-node-button";
            button.dataset.researchNode = id;
            const glyph = document.createElement("span");
            glyph.className = "research-node-icon";
            glyph.textContent = icon;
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
            button.append(glyph, title, desc, meta, action);
            node.appendChild(button);
            container.appendChild(node);
        };

        // Baukammer-Forschungen.
        const constructionX = 1360;
        const constructionBaseY = 3930;
        const constructionGap = 330;
        for (let level = 1; level <= 9; level++) {
            const y = constructionBaseY - (level - 1) * constructionGap;
            makeNode("constructionChamberLevel" + level, constructionX, y, "⚒");
            if (level > 1) {
                const lowerNodeTop = constructionBaseY - (level - 2) * constructionGap - 110;
                line("M " + constructionX + " " + lowerNodeTop + " V " + (y + 110));
            }
        }
        const efficiencyY = constructionBaseY - 9 * constructionGap;
        makeNode("builderEfficiencyUpgrade", constructionX, efficiencyY, "⏱");
        line("M " + constructionX + " " + (efficiencyY + constructionGap - 110) + " V " + (efficiencyY + 110));

        // Der Struktur-Hub ist direkt mit Baukammer +1 verbunden.
        const unlockX = 1000;
        const unlockY = 3930;
        makeNode("structureUpgradesUnlock", unlockX, unlockY, "⌂");
        line("M " + (constructionX - 95) + " " + constructionBaseY + " H " + (unlockX + 95));

        // Verbindungen zu den vier Strukturupgrade-Zweigen.
        PLANNED_UPGRADES.forEach(upgrade => makeNode(upgrade.id, upgrade.x, upgrade.y, upgrade.icon));
        line("M " + unlockX + " " + (unlockY - 110) + " V 3510");
        line("M " + (unlockX - 95) + " " + (unlockY - 40) + " L 745 3650");
        line("M " + (unlockX - 95) + " " + unlockY + " H 595");
        line("M " + (unlockX - 95) + " " + (unlockY + 40) + " L 745 4210");

        // Verbindung von Baukammer +1 zur Probierforschung.
        line("M " + constructionX + " " + (constructionBaseY + 110) + " L 2200 4890");
    }

    function render() {
        if (overlay.hidden) return;
        lastRenderedResources = getResourceSnapshot();
        Object.keys(NODES).forEach(renderNode);
    }

    function startResearch(id) {
        const config = NODES[id];
        const tree = getTree();
        if (!config || config.placeholder || config.cost === null || tree.activeNode || (completed(id) && !config.repeatable)) return;
        if (!config.requires.every(isResearchRequirementMet)) return;
        const repeatLevel = config.repeatable ? getRepeatLevel(id, tree) : 0;
        const maxRepeatLevel = config.repeatable ? getRepeatMaxLevel(id) : (config.maxLevel || 10);
        if ((config.kind === "upgrade" && repeatLevel >= (config.maxLevel || 10)) || (config.repeatable && repeatLevel >= maxRepeatLevel)) return;
        if (config.requiresUnitCount && Economy.getUnitNumber(config.unitId) < config.requiresUnitCount) return;
        const growthFactor = config.repeatable ? Big(1 + config.costGrowth).pow(repeatLevel) : Big(1);
        const cost = Big(config.cost).mul(growthFactor).ceil();
        const resourceCosts = Object.fromEntries(Object.entries(config.resourceCosts || {}).map(([resource, amount]) => [resource, Big(amount).mul(growthFactor).ceil()]));
        if (GameState.resources.researchPoints.lt(cost) || !Object.entries(resourceCosts).every(([resource, amount]) => GameState.resources[resource] && GameState.resources[resource].gte(amount))) return;

        GameState.resources.researchPoints = GameState.resources.researchPoints.sub(cost);
        Object.entries(resourceCosts).forEach(([resource, amount]) => {
            GameState.resources[resource] = GameState.resources[resource].sub(amount);
        });
        const duration = config.repeatable ? config.duration + repeatLevel * 30_000 : config.duration;
        const startedAt = Date.now();
        tree.activeNode = { id, startedAt, endsAt: startedAt + duration };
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
            if (activeConfig?.kind === "upgrade" || activeConfig?.repeatable) {
                const maxLevel = activeConfig.repeatable ? getRepeatMaxLevel(active.id) : (activeConfig.maxLevel || 10);
                tree.nodeLevels[active.id] = Math.min(maxLevel, getRepeatLevel(active.id, tree) + 1);
                if (!tree.completedNodes.includes(active.id)) tree.completedNodes.push(active.id);
            } else if (!tree.completedNodes.includes(active.id)) tree.completedNodes.push(active.id);
            if (activeConfig.researchSchoolUnlock) {
                GameState.research.researchSchoolLevel = Math.min(
                    BALANCE.researchBuildings.school.maxCount,
                    Math.max(1, Number(GameState.research.researchSchoolLevel) || 1) + 1
                );
            }
            if (activeConfig.researchUniversityUnlock) {
                GameState.research.researchUniversityLevel = Math.min(
                    BALANCE.researchBuildings.university.maxCount,
                    Math.max(0, Number(GameState.research.researchUniversityLevel) || 0) + 1
                );
            }
            if (activeConfig.researchLaboratoryUnlock) {
                GameState.research.researchLaboratoryLevel = Math.min(
                    BALANCE.researchBuildings.laboratory.maxCount,
                    Math.max(0, Number(GameState.research.researchLaboratoryLevel) || 0) + 1
                );
            }
            if (activeConfig.constructionChamberUnlock) {
                GameState.research.constructionChamberLevel = Math.max(
                    Number(GameState.research.constructionChamberLevel) || 1,
                    activeConfig.level + 1
                );
            }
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
            if (researchCompleted || getResourceSnapshot() !== lastRenderedResources) {
                render();
            } else if (active) {
                renderNode(active.id);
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
                const rootX = 2200 * zoom;
                const rootY = 5000 * zoom;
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