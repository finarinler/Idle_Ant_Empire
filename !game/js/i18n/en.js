/* =========================
    Translations: English
    Missing keys fall back to German (see i18n.js). Keep the key set identical to de.js.
    Placeholders: {name}   Resource abbreviations: [[F]]   Line break: \n
========================= */

I18N.register("en", {

    /* ---------- Seitenbereiche (alpha-v0.00.006c) ---------- */
    "nav.aria": "Game sections",
    "nav.menu": "Navigation",
    "nav.expeditions": "Expeditions",
    "nav.units": "Units",
    "nav.structures": "Buildings",
    "nav.research": "Research",
    "nav.military": "Military",
    "nav.logbook": "Logbook",
    "nav.achievements": "Achievements",
    "nav.prestige": "Prestige",
    "nav.statistics": "Statistics",
    "nav.options": "Options",
    "units.eyebrow": "LIFE IN YOUR COLONY",
    "units.intro": "Train new ants, grow your colony and prepare the right workers for every task.",
    "structures.eyebrow": "BUILD & EXPAND",
    "structures.intro": "Construct essential buildings, make room for your ants and improve the resources available to your colony.",
    "expedition.eyebrow": "EXPLORATION & LOOT",
    "expedition.intro": "Send your ants out, gather resources and discover new opportunities for your colony.",
    "expedition.cardTitle": "Food Expedition",
    "expedition.researchTitle": "Research Expedition",
    "expedition.cardText": "Your ants explore the surroundings and, with a little luck, bring back valuable food.",
    "expedition.researchText": "Your ants explore the surroundings and, with a little luck, bring back valuable research points.",
    "military.eyebrow": "DEFENCE OF THE COLONY",
    "military.intro": "Assemble your defences and prepare your colony for the dangers ahead.",
    "military.eliteSoldiers": "Elite soldiers",
    "military.unitsInColony": "Units in your colony",
    "military.defenseStatus": "Defence status",
    "military.inProgress": "Under construction",
    "military.moreSoon": "More military features to come",
    "military.nextEyebrow": "NEXT EXPANSION STEP",
    "military.nextTitle": "An army for your empire",
    "military.nextText": "Troops, defence values and military upgrades will be brought together here in the future. Your existing units and game mechanics are preserved during the rebuild.",
    "military.viewUnits": "View units",
    "research.eyebrow": "KNOWLEDGE & EVOLUTION",
    "research.intro": "Develop your ant empire further and unlock new possibilities.",
    "logbook.eyebrow": "CHRONICLE OF THE COLONY",
    "logbook.intro": "All the important events of your colony – clear, chronological and recognisable by event type.",
    "logbook.kicker": "COLONY RECORDS",
    "logbook.legend": "Legend",
    "logbook.empty": "No events recorded yet.",
    "logbook.newestFirst": "Newest events appear at the top",
    "achievements.eyebrow": "MILESTONES",
    "achievements.intro": "Follow your colony’s milestones and discover new rewards.",
    "achievements.cat.basic": "Basics",
    "achievements.cat.collect": "Collecting",
    "achievements.cat.build": "Building",
    "achievements.cat.units": "Units",
    "achievements.cat.expedition": "Expeditions",
    "achievements.cat.research": "Research",
    "achievements.cat.military": "Military",
    "achievements.cat.other": "More achievements",
    "statistics.eyebrow": "YOUR COLONY’S BALANCE SHEET",
    "statistics.intro": "Keep track of how your ant empire develops. These values stay with your save permanently.",
    "statistics.playtime": "Total play time",
    "statistics.playtimeNote": "Active play time in this save",
    "statistics.antsCurrent": "Current ants",
    "statistics.antsCurrentNote": "Current colony size",
    "statistics.colonyTitle": "Colony & offspring",
    "statistics.colonyNote": "How your colony grows",
    "statistics.antsFound": "Total ants found",
    "statistics.antsBred": "Total ants trained",
    "statistics.queens": "Queens",
    "statistics.buildings": "Buildings constructed",
    "statistics.expeditionsTitle": "Expeditions",
    "statistics.expeditionsNote": "Explorations and their results",
    "statistics.expeditionsStarted": "Expeditions started",
    "statistics.expeditionAnts": "Ants found on expeditions",
    "statistics.critical": "Very successful expeditions",
    "statistics.failed": "Failed expeditions",
    "statistics.note": "Note: Some values are only counted from this version onwards. Existing resources and saves are preserved.",
    "options.eyebrow": "GAME SETTINGS",
    "options.intro": "Language, music and volume for your colony.",
    "options.saveSection": "Save game",
    "options.saveText": "Save your current progress or restart the colony after confirmation.",
    "options.save": "Save game",
    "options.saved": "Game saved",
    "options.delete": "Delete save",
    "statistics.unit.minute": "min",
    "statistics.unit.second": "s",
    "music.disabled": "Music disabled",


    /* ---------- Loading screen ---------- */
    "loading.subtitle": "Preparing your colony ...",
    "loading.initial": "Gathering the ants ...",
    "loading.progressLabel": "Loading game",
    "loading.gathering": "Gathering your ants ...",
    "loading.sections": "Loading game sections ... ({current}/{total})",
    "loading.stage.bigNumber": "Loading number system ...",
    "loading.stage.core": "Loading core systems ...",
    "loading.stage.state": "Preparing game state ...",
    "loading.stage.utils": "Loading utilities ...",
    "loading.stage.ui": "Loading user interface ...",
    "loading.stage.persistence": "Loading save system ...",
    "loading.stage.achievements": "Loading achievements ...",
    "loading.stage.expeditions": "Loading expeditions ...",
    "loading.stage.units": "Loading ant units ...",
    "loading.stage.structures": "Loading buildings ...",
    "loading.stage.initializationModules": "Loading initialization modules ...",
    "loading.stage.statistics": "Loading statistics ...",
    "loading.stage.research": "Loading research panel ...",
    "loading.stage.navigation": "Loading game navigation ...",
    "loading.awakening": "Your colony is awakening ...",
    "loading.ready": "Your colony is ready!",
    "loading.failedStatus": "Loading failed. Please check the error message.",
    "loading.failedTitle": "Oops! Something went wrong.",
    "loading.unknownError": "Unknown loading error.",
    "loading.scriptError": "Failed to load: {path}",

    /* ---------- Resources ---------- */
    "resource.food": "Food ([[F]])",
    "resource.maxRate": "Max.",
    "resource.larvae": "Larvae ([[L]])",
    "resource.wood": "Wood ([[W]])",
    "resource.researchPoints": "Research Points ([[RP]])",

    /* ---------- General UI ---------- */
    "card.type.unitBasic": "Unit · Basic",
    "card.type.unitElite": "Unit · Elite",
    "card.type.structureBasic": "Building · Basic",
    "card.type.structureElite": "Building · Elite",
    "card.label.cost": "Cost",
    "card.stat.foodProduction": "Production",
    "card.stat.foodProductionPerAnt": "Production per manually trained ant",
    "card.stat.totalProduction": "Total production",
    "card.stat.foodConsumption": "Consumption",
    "card.stat.larvaeProduction": "Production",
    "card.stat.upkeep": "Upkeep",
    "card.stat.recovery": "Recovery break",
    "card.stat.foodLimit": "Food limit",
    "card.stat.larvaeLimit": "Larvae limit",
    "card.stat.woodLimit": "Wood limit",
    "card.hint.soon": "Not available yet",
    "status.label": "Status:",
    "status.init": "Initializing...",
    "status.default": "Your colony is ready and waiting",

    "button.build": "Build",
    "button.built": "Built",
    "button.locked": "Locked",
    "button.maxReached": "Maximum reached",
    "button.missingResources": "Not enough resources",
    "button.train": "Train",

    /* ---------- Categories ---------- */
    "category.basisUnits": "Basic Units",
    "category.eliteUnits": "Elite Units",
    "category.basisStructures": "Basic Structures",

    /* ---------- Expedition ---------- */
    "expedition.start": "GO ON EXPEDITION ({seconds}s)",
    "expedition.running": "On expedition",
    "expedition.scoutLockedTitle": "The scout runs expeditions automatically.",

    /* ---------- Units ---------- */
    "unit.ant.name": "Ant ([[A]])",
    "unit.queen.name": "Queen ([[Q]])",
    "unit.queen.desc": "Lays the larvae from which new ants emerge.",
    "unit.scout.name": "Scout",
    "unit.scout.desc": "Automates expeditions.\nBut needs rest breaks",
    "unit.storageGuardian.name": "Storage Guardian",
    "unit.storageGuardian.desc": "Doubles the food storage.",
    "unit.grandNurse.name": "Grand Nurse",
    "unit.grandNurse.desc": "Doubles the larvae storage.",
    "unit.woodWarden.name": "Wood Warden",
    "unit.woodWarden.desc": "Doubles the wood storage.",
    "unit.broodExpert.name": "Brood Expert",
    "unit.broodExpert.on": "On",
    "unit.broodExpert.off": "Off",
    "unit.broodExpert.switchOn": "Turn Brood Experts on",
    "unit.broodExpert.switchOff": "Turn Brood Experts off",
    "status.broodExpert.on": "Brood Experts are enabled.",
    "status.broodExpert.off": "Brood Experts are disabled.",

    /* ---------- Structures ---------- */
    "structure.storage.name": "Storage Chamber",
    "structure.storage.desc": "Perfects storage\nRaises the food limit",
    "structure.nursery.name": "Nursery",
    "structure.royalChamber.name": "Royal Chamber",
    "structure.royalChamber.desc": "Increases the queens' larva production.",

    /* ---------- Panels ---------- */
    "panel.achievements.title": "Achievements",
    "panel.achievements.empty": "No achievements unlocked yet.",
    "panel.log.title": "Log",
    "log.clear": "Clear log",
    "log.type.status": "Status",
    "log.type.success": "Expedition find",
    "log.type.achievement": "Achievement earned",
    "log.type.warning": "Warning",
    "log.type.system": "System",

    /* ---------- Achievements: general ---------- */
    "achievement.reached": "Reached",
    "achievement.hiddenReward": "Reward: ???",
    "status.achievementUnlocked": "Achievement: {title}",

    /* ---------- Messages ---------- */
    "status.production.starving": "Critical food shortage: The colony is starving!",
    "status.expeditionStarted": "Your colony is on an expedition",
    "status.expeditionLockedByScout": "Manual expeditions are locked: The scout runs them automatically.",
    "status.expedition.failed": "Food expedition failed: Nothing found.",
    "status.expedition.criticalSuccess": "Food expedition very successful: {amount} food found.",
    "status.expedition.success": "Food expedition successful: {amount} food found.",
    "status.expedition.successWithAnt": "Food expedition successful: {amount} food found. {ant}",
    "status.expedition.criticalSuccessWithAnt": "Food expedition very successful: {amount} food found. {ant}",
    "status.expedition.antFound": "A stray ant has joined your colony.",
    "status.expedition.antFoundCritical": "An ant has joined your colony.",
    "status.ant.foundCritical": "An ant has joined your colony!",
    "status.ant.foundStray": "A stray ant has joined your colony!",
    "status.ant.noHousing": "There is no space to sleep – the stray ant moves on.",
    "status.scout.needAchievement": "Unlock the achievement {achievement} first.",
    "status.scout.trained": "Scout trained!",
    "status.elite.maxReached": "You have already trained the maximum number of this elite unit.",
    "status.elite.cannotAfford": "Not enough resources for this elite unit.",
    "status.broodExpert.trained": "Brood Expert trained!",
    "status.grandNurse.trained": "Grand Nurse trained! Your larvae storage capacity is increased.",
    "status.woodWarden.trained": "Wood Warden trained! Your wood storage capacity is increased.",
    "status.storageGuardian.trained": "Storage Guardian trained! Your food storage capacity is increased.",
    "status.structuresUnlocked": "Basic structures unlocked!",
    "status.eliteUnlocked": "Special units unlocked!",
    "status.logCleared": "Log cleared.",
    "status.loadSuccess": "Save loaded successfully.",
    "status.loadFailed": "The save could not be loaded.",
    "error.invalidSaveFormat": "Invalid save format.",
    "confirm.resetGame": "Do you really want to delete the entire save? This cannot be undone!",

    /* ---------- Achievements: texts ---------- */
    "achievement.firstSteps.title": "First Steps",
    "achievement.firstSteps.locked": "{goal} expeditions completed",
    "achievement.firstSteps.unlocked": "{goal} expeditions completed",
    "achievement.firstSteps.reward": "Reward: Achievements menu unlocked",

    "achievement.smallCollector.title": "Small Collector",
    "achievement.smallCollector.locked": "Have {goal} food in storage",
    "achievement.smallCollector.unlocked": "Have {goal} food in storage",
    "achievement.smallCollector.reward": "Reward: Chance to find a stray ant on expeditions",

    "achievement.smallColony.title": "Small Ant State",
    "achievement.smallColony.locked": "Keep 5 queens in your colony",
    "achievement.smallColony.unlocked": "Keep 5 queens in your colony",
    "achievement.smallColony.reward": "Reward: +5% larvae production",
    "achievement.queenColonyTen.title": "Queen Colony",
    "achievement.queenColonyTen.locked": "Keep 10 queens in your colony",
    "achievement.queenColonyTen.unlocked": "You have reached 10 queens in your colony.",
    "achievement.queenColonyTen.reward": "Reward: +10% larvae production",
    "achievement.queenColonyFifty.title": "Queen Dominion",
    "achievement.queenColonyFifty.locked": "Keep 50 queens in your colony",
    "achievement.queenColonyFifty.unlocked": "You have reached 50 queens in your colony.",
    "achievement.queenColonyFifty.reward": "Reward: +20% larvae production",
    "achievement.queenColonyTwentyFive.title": "Growing Queen Colony",
    "achievement.queenColonyTwentyFive.locked": "Keep {goal} queens in your colony",
    "achievement.queenColonyTwentyFive.unlocked": "Keep {goal} queens in your colony",
    "achievement.queenColonyTwentyFive.reward": "Reward: +15% larvae production",

    "achievement.queenColonyHundred.title": "Queen Dynasty",
    "achievement.queenColonyHundred.locked": "Keep {goal} queens in your colony",
    "achievement.queenColonyHundred.unlocked": "Keep {goal} queens in your colony",
    "achievement.queenColonyHundred.reward": "Reward: +25% larvae production",


    "achievement.buildColony.title": "Building the Colony",
    "achievement.buildColony.locked": "Storage Chamber, Nursery and Wood Chamber built",
    "achievement.buildColony.unlocked": "Storage Chamber, Nursery and Wood Chamber built",
    "achievement.buildColony.reward": "Reward: Special units unlocked",

    "achievement.mushroomFarmFive.title": "Mushroom Farm Novice",
    "achievement.mushroomFarmFive.locked": "Build 5 mushroom farms",
    "achievement.mushroomFarmFive.unlocked": "Build 5 mushroom farms",
    "achievement.mushroomFarmFive.reward": "Permanently adds +2.5% to Mushroom Farm production; stacks with other Mushroom Farm achievements.",

    "achievement.mushroomFarmTen.title": "Mushroom Farm Pioneer",
    "achievement.mushroomFarmTen.locked": "Build 10 mushroom farms",
    "achievement.mushroomFarmTen.unlocked": "Build 10 mushroom farms",
    "achievement.mushroomFarmTen.reward": "Permanently adds +5% to Mushroom Farm production; stacks with other Mushroom Farm achievements.",

    "achievement.mushroomFarmFifteen.title": "Mushroom Farm Expansion",
    "achievement.mushroomFarmFifteen.locked": "Build 15 mushroom farms",
    "achievement.mushroomFarmFifteen.unlocked": "Build 15 mushroom farms",
    "achievement.mushroomFarmFifteen.reward": "Permanently adds +7.5% to Mushroom Farm production; stacks with other Mushroom Farm achievements.",

    "achievement.mushroomFarmTwentyFive.title": "Mushroom Farm Empire",
    "achievement.mushroomFarmTwentyFive.locked": "Build 25 mushroom farms",
    "achievement.mushroomFarmTwentyFive.unlocked": "Build 25 mushroom farms",
    "achievement.mushroomFarmTwentyFive.reward": "Permanently adds +10% to Mushroom Farm production; stacks with other Mushroom Farm achievements.",

    "achievement.mushroomFarmFifty.title": "Mushroom Farm Master",
    "achievement.mushroomFarmFifty.locked": "Build 50 mushroom farms",
    "achievement.mushroomFarmFifty.unlocked": "Build 50 mushroom farms",
    "achievement.mushroomFarmFifty.reward": "Permanently adds +12.5% to Mushroom Farm production; stacks with other Mushroom Farm achievements.",

    "achievement.mushroomFarmSeventyFive.title": "Mushroom Farm Enterprise",
    "achievement.mushroomFarmSeventyFive.locked": "Build 75 mushroom farms",
    "achievement.mushroomFarmSeventyFive.unlocked": "Build 75 mushroom farms",
    "achievement.mushroomFarmSeventyFive.reward": "Permanently adds +15% to Mushroom Farm production; stacks with other Mushroom Farm achievements.",

    "achievement.mushroomFarmHundred.title": "Mushroom Farm Tycoon",
    "achievement.mushroomFarmHundred.locked": "Build 100 mushroom farms",
    "achievement.mushroomFarmHundred.unlocked": "Build 100 mushroom farms",
    "achievement.mushroomFarmHundred.reward": "Permanently adds +20% to Mushroom Farm production; stacks with other Mushroom Farm achievements.",

    "achievement.mushroomFarmTwoFifty.title": "Mushroom Farm Legend",
    "achievement.mushroomFarmTwoFifty.locked": "Build 250 mushroom farms",
    "achievement.mushroomFarmTwoFifty.unlocked": "Build 250 mushroom farms",
    "achievement.mushroomFarmTwoFifty.reward": "Permanently adds +25% to Mushroom Farm production; stacks with other Mushroom Farm achievements.",

    "achievement.knowledgeIsPower.title": "Knowledge Is Power",
    "achievement.knowledgeIsPower.locked": "Train a Storage Guardian, a Grand Nurse and a Wood Warden",
    "achievement.knowledgeIsPower.unlocked": "A Storage Guardian, a Grand Nurse and a Wood Warden trained",
    "achievement.knowledgeIsPower.reward": "Reward: Research unlocked",
    "achievement.knowledgeIsPower.progress": "{guardians}/1 Guardian · {nurses}/1 Nurse · {woodWardens}/1 Wood Warden",

    "achievement.foundTenAnts.title": "Ant Rescuer",
    "achievement.foundTenAnts.locked": "Find {goal} stray ants on expeditions",
    "achievement.foundTenAnts.unlocked": "Found {goal} stray ants on expeditions",
    "achievement.foundTenAnts.reward": "Reward: Stray ant find chance doubled",

    "achievement.expeditionVeteran.title": "Expedition Veteran",
    "achievement.expeditionVeteran.locked": "Complete {goal} expeditions",
    "achievement.expeditionVeteran.unlocked": "Completed {goal} expeditions",
    "achievement.expeditionVeteran.reward": "Reward: Chance of very successful expeditions doubled",

    "achievement.speedExpeditions.title": "Swift Paws",
    "achievement.speedExpeditions.locked": "Complete {goal} expeditions",
    "achievement.speedExpeditions.unlocked": "Completed {goal} expeditions",
    "achievement.speedExpeditions.reward": "Reward: Expedition duration permanently reduced to 5 seconds",

    "achievement.expeditionCommander.title": "Expedition Command",
    "achievement.expeditionCommander.locked": "Complete {goal} expeditions",
    "achievement.expeditionCommander.unlocked": "Completed {goal} expeditions",
    "achievement.expeditionCommander.reward": "Reward: Scout unlocked",

    "achievement.criticalMastery.title": "Expedition Master",
    "achievement.criticalMastery.locked": "Complete {goal} very successful expeditions",
    "achievement.criticalMastery.unlocked": "Completed {goal} very successful expeditions",
    "achievement.criticalMastery.reward": "Reward: Very successful expeditions are guaranteed to find an ant and bring 50 % more food",

    "achievement.goldenAge.title": "The Golden Age",
    "achievement.goldenAge.locked": "250 very successful expeditions, 300 found ants and 25 queens",
    "achievement.goldenAge.unlocked": "250 very successful expeditions, 300 found ants and 25 queens",
    "achievement.goldenAge.reward": "Reward: Regular ants no longer consume food",
    "achievement.goldenAge.progress": "{critical}/250 very successful expeditions · {ants}/300 found ants · {queens}/25 queens",

    "achievement.expeditionMisfortune.title": "Unlucky Bird",
    "achievement.expeditionMisfortune.locked": "Experience {goal} failed expeditions",
    "achievement.expeditionMisfortune.unlocked": "Experienced {goal} failed expeditions",
    "achievement.expeditionMisfortune.reward": "Reward: Failure chance reduced by 50 %",

    "achievement.expeditionMisfortuneMaster.title": "Master of Misfortune",
    "achievement.expeditionMisfortuneMaster.locked": "Experience {goal} failed expeditions",
    "achievement.expeditionMisfortuneMaster.unlocked": "Experienced {goal} failed expeditions",
    "achievement.expeditionMisfortuneMaster.reward": "Reward: Failure chance reduced further",

    "achievement.expeditionMisfortuneLegend.title": "Unlucky Legend",
    "achievement.expeditionMisfortuneLegend.locked": "Experience {goal} failed expeditions",
    "achievement.expeditionMisfortuneLegend.unlocked": "Experienced {goal} failed expeditions",
    "achievement.expeditionMisfortuneLegend.reward": "Reward: Expeditions no longer fail and the chance of very successful expeditions increases by 50%",

    /* ---------- Landing page (index.html) ---------- */
    "landing.pageTitle": "Idle Ant Empire",
    "landing.metaDescription": "Build your ant kingdom, gather resources and create a mighty ant empire in Idle Ant Empire.",
    "landing.brandLabel": "Idle Ant Empire – Home",
    "landing.navLabel": "Main navigation",
    "landing.languageMenuLabel": "Select language",
    "landing.languageActive": "Active",
    "landing.play": "Play",
    "landing.eyebrow": "Your colony. Your empire.",
    "landing.heroDescription": "Start with a small colony, gather resources and create a mighty ant empire.",
    "landing.cta": "Build your colony",
    "landing.note": "Your ant kingdom is waiting for you.",
    "landing.pillarsLabel": "Game principle",
    "landing.pillar.build": "Build",
    "landing.pillar.improve": "Improve",
    "landing.pillar.discover": "Discover",
    /* ---------- Options menu and music player ---------- */
    "options.title": "Options",
    "options.close": "Close",
    "options.language": "Language",
    "options.music": "Music",
    "options.volume": "Volume",
    "music.enabled": "Music enabled",
    "music.play": "Play",
    "music.pause": "Pause",
    "music.volumeValue": "{value}%",
    "music.status.off": "Music is turned off.",
    "music.status.ready": "Ready.",
    "music.status.loading": "Loading music ...",
    "music.status.playing": "Music is playing",
    "music.status.gap": "Short pause between tracks",
    "music.status.paused": "Paused.",
    "music.status.blocked": "Your browser blocked automatic playback. Click Play to start the music.",
    "music.status.error": "The music file could not be loaded." ,
    /* ---------- Wartungsseite ---------- */
    "maintenance.pageTitle": "Maintenance | Idle Ant Empire",
    "maintenance.eyebrow": "A little empire under construction",
    "maintenance.subtitle": "Our colony keeps growing.",
    "maintenance.heading": "Maintenance",
    "maintenance.description": "Our hardworking ants are busy at work! We are improving the colony, polishing the game, and preparing the next step in development. In the meantime, the empire is temporarily closed.",
    "maintenance.featuresLabel": "What is happening",
    "maintenance.optimization": "Optimization",
    "maintenance.optimizationText": "We are getting the technology up to speed.",
    "maintenance.development": "Development",
    "maintenance.developmentText": "The empire is growing step by step.",
    "maintenance.rebuild": "Rebuilding",
    "maintenance.rebuildText": "Our ants are hard at work building.",
    "maintenance.thanks": "Thank you for your patience and for being part of our ant empire.",
    "maintenance.footer": "Idle Ant Empire · In development",

    /* Wartungs-Countdown */
    "maintenance.countdown5": "MAINTENANCE IN 5 MINUTES!",
    "maintenance.countdown4": "MAINTENANCE IN 4 MINUTES!",
    "maintenance.countdown3": "MAINTENANCE IN 3 MINUTES!",
    "maintenance.countdown2": "MAINTENANCE IN 2 MINUTES!",
    "maintenance.countdown1": "MAINTENANCE IN 1 MINUTE!",
    "maintenance.countdown30": "MAINTENANCE IN 30 SECONDS!",
    "maintenance.countdown10": "MAINTENANCE IN 10 SECONDS!",
    "maintenance.countdownNow": "MAINTENANCE!",
    "maintenance.countdownSecond": "MAINTENANCE IN {seconds} SECONDS!",
    "maintenance.countdownStarted": "WARNING! MAINTENANCE IS APPROACHING!",
    "maintenance.countdownOneSecond": "MAINTENANCE IN 1 SECOND!",
    "maintenance.countdownCustom": "{message}",

});

/* ---------- alpha-v0.00.007a: neue Wirtschaft (überschreibt gleichnamige ältere Einträge) ---------- */
I18N.register("en", {
    "status.versionReset": "New version: your save was reset once. A new game begins!",
    "status.units.starved": "{count} units starved: {units}",
    "status.build.completed": "{structure} completed!",
    "status.build.started": "Construction started: {structure} ({time})",
    "status.build.inProgress": "Under construction … {time} left",
    "status.build.slotBusy": "The build slot is occupied.",
    "status.build.cannotAfford": "There are not enough resources to build this structure.",
    "status.housing.full": "Not enough housing.",
    "status.scout.automationOn": "Scout automation switched on.",
    "status.scout.automationOff": "Scout automation switched off. Expeditions are manual again.",
    "status.builder.trained": "Builder trained!",
    "unit.collector.name": "Mushroom Collector",
    "unit.student.name": "Student",
    "unit.student.desc": "Produces 0.1 research points per second and consumes 0.1 food per second.",
    "unit.collector.desc": "Gathers food and boosts mushroom farm output.",
    "unit.builder.name": "Builder",
    "unit.builder.desc": "Shortens construction times.\nRequires the construction chamber.",
    "unit.ant.desc": "Consumes food for your colony.",
    "unit.broodExpert.desc": "Turns 1 larva into 1 ant. Continuously consumes 5 food/s.",
    "unit.scout.on": "ON",
    "unit.scout.off": "OFF",
    "unit.scout.switchOn": "Switch automation on",
    "unit.scout.switchOff": "Switch automation off",
    "structure.nursery.desc": "Raises the larvae limit\nUnlocks brood experts",
    "structure.woodChamber.name": "Wood Chamber",
    "structure.woodChamber.desc": "Raises the wood limit\nEnables further storage upgrades",
    "structure.woodChamberUpgrade.name": "Wood Chamber Upgrade",
    "structure.woodChamberUpgrade.desc": "Increases wood storage by 7,500 per level. Each level must be researched.",
    "structure.housing.name": "Housing Chamber",
    "structure.housing.desc": "Provides living space for your ants.",
    "structure.housingUpgrade.name": "Housing Upgrade",
    "structure.housingUpgrade.desc": "Improves all housing chambers.\nEach level must be researched.",
    "structure.mushroomFarm.name": "Mushroom Farm",
    "structure.woodcuttersHut.name": "Lumberjack's Hut",
    "structure.woodcuttersHut.desc": "Produces wood.\nResearch can increase its production.",
    "card.stat.woodProduction": "Wood production",
    "structure.mushroomFarm.desc": "Produces food.\nCollectors boost total output.",
    "structure.construction.name": "Construction Chamber",
    "structure.construction.desc": "Enables builders.\nEach level allows one more.",
    "card.stat.housing": "Housing",
    "card.stat.mushroomFarmTotalBonus": "Total mushroom farm bonus",
    "card.stat.woodcuttersHutTotalBonus": "Total woodcutters' hut bonus",
    "card.stat.hatchTime": "Hatch time",
    "card.stat.hatchCost": "Hatch cost",
    "card.stat.buildSpeed": "Build time per builder",
    "card.stat.buildTimeNow": "Current time saved",
    "card.stat.automation": "Automation",
    "card.stat.perChamber": "Per chamber",
    "card.stat.buildTime": "Build time",
    "card.stat.needsBuilder": "Builder required",
    "card.stat.builderLimit": "Max builders",
    "card.value.yes": "Yes",
    "button.upgrade": "Upgrade"
});

/* ---------- Changelog: alpha-v0.00.007a ---------- */
I18N.register("en", {
});


/* ---------- Discord community ---------- */
I18N.register("en", {
    "options.community": "Community",
    "options.communityText": "Meet other players, share your colony and give feedback.",
    "options.communityButton": "Visit the Discord community"
});

/* ---------- Unit training ---------- */
I18N.register("en", {
    "button.training": "Training …",
    "status.unit.trainingInProgress": "Training …",
    "status.unit.trainingStarted": "Training started: {unit}.",
    "status.unit.trainingCompleted": "{unit} has finished training!"
});

I18N.register("en", {
    "card.stat.trainingTime": "Training time"
});


/* ---------- Navigation tooltips & changelog (all releases) ---------- */
I18N.register("en", {
    "nav.hint.comingSoon": "Coming soon!",    "nav.hint.knowledgeIsPower": "Achievement: Knowledge Is Power",
    "nav.hint.underRevision": "Under revision",
    "nav.hint.firstSteps": "Achievement: First Steps — complete 5 expeditions.",
    "changelog.eyebrow": "CHANGELOG",
    "changelog.title": "Changes",
    "changelog.intro": "Here you can find the most important additions and adjustments in this game version.",
    "changelog.group.unitsTraining": "Units & Training",
    "changelog.group.achievements": "Achievements & Rewards",
    "changelog.group.new": "NEW",
    "changelog.group.balance": "Game balance & economy",
    "changelog.group.navigation": "Navigation",
    "changelog.group.community": "Community",
    "changelog.entry.trainingTimes": "Individual training times introduced for all recruitable unit types.",
    "changelog.entry.trainingProgress": "Training progress is displayed directly on unit cards.",
    "changelog.entry.parallelTraining": "Different unit types can be trained in parallel; only one training at a time for each type.",
    "changelog.entry.offlineTraining": "Ongoing training is saved and continues during offline time.",
    "changelog.entry.smallCollectorReward": "The “Little Collector” achievement immediately grants one stray ant when unlocked.",
    "changelog.entry.newAchievements": "New achievements added.",
    "changelog.entry.achievementOverview": "Achievement overview revised.",
    "changelog.entry.collectorCosts": "Collector costs revised: ant costs now match the collector level; previous food and larvae cost increases remain unchanged.",
    "changelog.entry.navigation": "All game areas are visible from the start; locked areas show hints about upcoming content or unlock conditions on hover.",
    "changelog.entry.statisticsRevision": "Statistics temporarily disabled for revision.",
    "changelog.entry.scrollToTop": "The page automatically scrolls to the top when switching game sections.",
    "changelog.entry.resourceAbbreviations": "Resource and unit abbreviations added.",
    "changelog.entry.totalProduction": "The “Total production” display now shows the contribution of the respective unit type.",
    "changelog.entry.productionLabels": "Production and consumption labels standardized.",
    "changelog.group.design": "Visual design",
    "changelog.group.performance": "Performance",
    "changelog.entry.performance": "Performance improvements.",
    "changelog.entry.discord": "The Discord community can now also be accessed directly from the game options.",
    "changelog.entry.foodUpkeep": "Collector food consumption adjusted.",
    "changelog.entry.foodProduction": "Core food production settings revised.",
    "changelog.entry.economy": "Colony costs and economic settings rebalanced.",
    "achievement.collector10.title": "Mushroom Collector Apprentice",
    "achievement.collector10.locked": "Keep 10 mushroom collectors in your colony",
    "achievement.collector10.unlocked": "Keep 10 mushroom collectors in your colony",
    "achievement.collector10.reward": "Total bonus: +5% mushroom farm production",
    "achievement.collector25.title": "Mushroom Collector Specialist",
    "achievement.collector25.locked": "Keep 25 mushroom collectors in your colony",
    "achievement.collector25.unlocked": "Keep 25 mushroom collectors in your colony",
    "achievement.collector25.reward": "Total bonus: +2.5% mushroom farm production",
    "achievement.collector50.title": "Mushroom Collector Master",
    "achievement.collector50.locked": "Keep 50 mushroom collectors in your colony",
    "achievement.collector50.unlocked": "Keep 50 mushroom collectors in your colony",
    "achievement.collector50.reward": "Total bonus: +5% mushroom farm production",
    "achievement.collector100.title": "Mushroom Collector Expert",
    "achievement.collector100.locked": "Keep 100 mushroom collectors in your colony",
    "achievement.collector100.unlocked": "Keep 100 mushroom collectors in your colony",
    "achievement.collector100.reward": "Total bonus: +7.5% mushroom farm production",
    "achievement.collector250.title": "Mushroom Collector Legend",
    "achievement.collector250.locked": "Keep 250 mushroom collectors in your colony",
    "achievement.collector250.unlocked": "Keep 250 mushroom collectors in your colony",
    "achievement.collector250.reward": "Total bonus: +10% mushroom farm production",
});


/* ---------- Purchased ant food production achievement ---------- */
I18N.register("en", {
    "achievement.purchasedAnts1000.title": "A Thousand Trained Ants",
    "achievement.purchasedAnts1000.locked": "{goal} normal ants trained in total",
    "achievement.purchasedAnts1000.unlocked": "{goal} normal ants trained in total",
    "achievement.purchasedAnts1000.reward": "Reward: Each currently owned manually trained ant produces +0.1 F/s"
});


/* ---------- Purchased ant training cost achievements ---------- */
I18N.register("en", {
    "achievement.purchasedAnts1.title": "First Ant Trained",
    "achievement.purchasedAnts1.locked": "{goal} normal ant trained",
    "achievement.purchasedAnts1.unlocked": "{goal} normal ant trained",
    "achievement.purchasedAnts1.reward": "Total discount: 2% off normal ant training costs",
    "achievement.purchasedAnts10.title": "Ten Trained Ants",
    "achievement.purchasedAnts10.locked": "{goal} normal ants trained",
    "achievement.purchasedAnts10.unlocked": "{goal} normal ants trained",
    "achievement.purchasedAnts10.reward": "Total discount: 5% off normal ant training costs",
    "achievement.purchasedAnts50.title": "Fifty Trained Ants",
    "achievement.purchasedAnts50.locked": "{goal} normal ants trained",
    "achievement.purchasedAnts50.unlocked": "{goal} normal ants trained",
    "achievement.purchasedAnts50.reward": "Total discount: 7.5% off normal ant training costs",
    "achievement.purchasedAnts100.title": "One Hundred Trained Ants",
    "achievement.purchasedAnts100.locked": "{goal} normal ants trained",
    "achievement.purchasedAnts100.unlocked": "{goal} normal ants trained",
    "achievement.purchasedAnts100.reward": "Total discount: 10% off normal ant training costs",
    "achievement.purchasedAnts250.title": "Two Hundred Fifty Trained Ants",
    "achievement.purchasedAnts250.locked": "{goal} normal ants trained",
    "achievement.purchasedAnts250.unlocked": "{goal} normal ants trained",
    "achievement.purchasedAnts250.reward": "Total discount: 15% off normal ant training costs",
    "achievement.purchasedAnts500.title": "Five Hundred Trained Ants",
    "achievement.purchasedAnts500.locked": "{goal} normal ants trained",
    "achievement.purchasedAnts500.unlocked": "{goal} normal ants trained",
    "achievement.purchasedAnts500.reward": "Total discount: 25% off normal ant training costs"
});


/* ---------- Achievement series ---------- */
I18N.register("en", {
    "achievements.series.ants": "Ants",
    "achievements.series.queens": "Queens",
    "achievements.series.collectors": "Mushroom Collectors",
    "achievements.series.farms": "Mushroom Farms",
    "achievements.series.colonyMilestones": "Colony Milestones",
    "achievements.series.gatheringAchievements": "Gathering Achievements",
    "achievements.series.colonyConstruction": "Colony Construction",
    "achievements.series.verySuccessfulExpeditions": "Highly Successful Expeditions",
    "achievements.series.expeditionAchievements": "Expedition Achievements",
    "achievements.series.progress": "{unlocked} / {total} tiers"
});


/* ---------- More achievement series ---------- */
I18N.register("en", {
    "achievements.series.completedExpeditions": "Completed Expeditions",
    "achievements.series.expeditionFailures": "Expedition Setbacks"
});


/* ---------- Changelog terminology clarification ---------- */
I18N.register("en", {
    "changelog.entry.unitTrainingTerminology": "Units are consistently described as trained in achievements and game text.",
    "changelog.entry.buildingTerminology": "Buildings are consistently described as constructed in achievements and game text."
});

I18N.register("en", {
    "status.unit.trainingQueued": "{count}× {unit} added to the training queue.",
});


/* ---------- 007c: batch queues and structure layout ---------- */
I18N.register("en", {
    "status.basic.maxReached": "You have already trained the maximum number of this basic unit.",
    "status.build.queued": "{count}× {structure} added to the construction queue.",
    "category.eliteStructures": "Elite Structures",
    "category.structureUpgrades": "Structure Upgrades",
    "category.researchStructures": "Research Structures",
    "category.researchUnits": "Research Units",
    "card.type.structureUpgrade": "Structure Upgrade",
    "changelog.entry.batchTraining": "Added batch training queues for all unit types.",
    "changelog.entry.batchConstruction": "Added batch construction queues for buildings.",
    "changelog.entry.structureCategories": "Reorganized structure categories and cards.",
    "changelog.entry.storageBroodBuildTime": "The Storage Chamber and Brood Chamber each take exactly 15 minutes to build with one Builder.",
    "changelog.entry.broodExpertRebalance": "Brood Expert adjusted.",
    "changelog.entry.hideCappedCostProgress": "The cost display and progress bar are hidden for units and buildings that have reached their maximum.",
    "tooltip.preview.expectedProduction": "Production",
    "tooltip.preview.expectedConsumption": "Consumption",
    "tooltip.preview.expectedTime": "Time",
    "tooltip.preview.expectedCosts": "Expected costs",
    "tooltip.preview.expectedDuration": "Expected duration",
    "tooltip.preview.capacity": "capacity",
    "changelog.entry.housingCostScaling": "Housing Chamber costs adjusted.",
    "changelog.entry.strayAntHousing": "Stray ants only join when enough housing space is available.",
    "changelog.entry.builderUpkeepDisplay": "Food consumption is now displayed on the Builder card.",
    "changelog.entry.collapsibleNavigation": "The navigation can now be expanded and collapsed using the mandible control.",
    "changelog.entry.maxBuildSlot": "The MAX button is disabled when the required construction slot is occupied.",
    "changelog.entry.goldResourceAbbreviations": "Resource and unit abbreviations are now highlighted in gold in displays and labels.",
    "tooltip.preview.ants": "ants",
    "tooltip.preview.queens": "queens",
    "tooltip.preview.production.food": "Food production",
    "tooltip.preview.production.larvae": "Larvae production",
    "tooltip.preview.consumption.food": "Food consumption",
    "tooltip.preview.consumption.larvae": "Larvae consumption",
    "tooltip.preview.housingUsed": "Housing required",
    "tooltip.preview.buildSpeed": "Build time reduction",
    "tooltip.preview.housingCapacity": "Additional housing",
    "tooltip.preview.builderLimit": "Builder limit",
});


/* ---------- 007c: action tooltip controls ---------- */
I18N.register("en", {
    "status.versionUpdateAvailable": "New version available! Enjoy the latest improvements!"
});

I18N.register("en", {
    "options.tooltips": "Action tooltips",
    "options.tooltipsDescription": "Show action tooltips with effects, production changes and costs",
    "changelog.entry.tooltipsUpdated": "Tooltips updated.",
    "changelog.entry.layoutUpdated": "Layout updated.",
    "changelog.entry.actionPreview": "Action tooltips now show expected production changes and can be enabled or disabled in Options.",
});


/* ---------- alpha-v0.00.007d ---------- */
I18N.register("en", {
});

/* ---------- Queue completion counters ---------- */
I18N.register("en", {
    "queue.progress.training": "{completed}/{total} trained",
    "queue.progress.build": "{completed}/{total} built"
});

I18N.register("en", {
    "changelog.entry.queueProgress": "Training and construction queues now show completed progress."
});


/* ---------- Neue Erfolge und Erfolgspunkte ---------- */
I18N.register("en", {
    "achievements.cat.ep": "EP Milestones",
    "achievementPoints.current": "Current achievement points",
    "statistics.totalAchievementPoints": "Achievement points earned in total",
    "achievements.series.foodReserves": "Food Reserves",
    "achievements.series.larvaeReserves": "Larval Reserves",
    "achievementPoints.reward": "+{points} EP",
    "changelog.entry.achievementPointsAdded": "Added new achievements and achievement points.",
    "achievement.foodReserve1000.title": "A Well-Stocked Pantry",
    "achievement.foodReserve1000.locked": "Hold at least {goal} food at the same time.",
    "achievement.foodReserve1000.unlocked": "You are holding at least {goal} food.",
    "achievement.foodReserve1000.reward": "—",
    "achievement.foodReserve10000.title": "The Food Store Overflows",
    "achievement.foodReserve10000.locked": "Hold at least {goal} food at the same time.",
    "achievement.foodReserve10000.unlocked": "You are holding at least {goal} food.",
    "achievement.foodReserve10000.reward": "—",
    "achievement.larvaeReserve100.title": "A Small Larval Reserve",
    "achievement.larvaeReserve100.locked": "Hold at least {goal} larvae at the same time.",
    "achievement.larvaeReserve100.unlocked": "You are holding at least {goal} larvae.",
    "achievement.larvaeReserve100.reward": "—",
    "achievement.larvaeReserve500.title": "A Sea of Larvae",
    "achievement.larvaeReserve500.locked": "Hold at least {goal} larvae at the same time.",
    "achievement.larvaeReserve500.unlocked": "You are holding at least {goal} larvae.",
    "achievement.larvaeReserve500.reward": "—",
    "achievement.queenCourt250.title": "Royal Court",
    "achievement.queenCourt250.locked": "Hold at least {goal} queens at the same time.",
    "achievement.queenCourt250.unlocked": "You are holding at least {goal} queens.",
    "achievement.queenCourt250.reward": "—",
    "achievement.queenEmpire500.title": "A Realm of Queens",
    "achievement.queenEmpire500.locked": "Hold at least {goal} queens at the same time.",
    "achievement.queenEmpire500.unlocked": "You are holding at least {goal} queens.",
    "achievement.queenEmpire500.reward": "—",
    "achievement.collectorHarvest500.title": "Diligent Harvesters",
    "achievement.collectorHarvest500.locked": "Hold at least {goal} mushroom collectors at the same time.",
    "achievement.collectorHarvest500.unlocked": "You are holding at least {goal} mushroom collectors.",
    "achievement.collectorHarvest500.reward": "—",
    "achievement.collectorHarvest1000.title": "The Great Harvest",
    "achievement.collectorHarvest1000.locked": "Hold at least {goal} mushroom collectors at the same time.",
    "achievement.collectorHarvest1000.unlocked": "You are holding at least {goal} mushroom collectors.",
    "achievement.collectorHarvest1000.reward": "—",
    "achievement.mushroomFarmSettlement500.title": "Mushroom Farm Settlement",
    "achievement.mushroomFarmSettlement500.locked": "Build a total of {goal} mushroom farms.",
    "achievement.mushroomFarmSettlement500.unlocked": "You have built a total of {goal} mushroom farms.",
    "achievement.mushroomFarmSettlement500.reward": "—",
    "achievement.mushroomFarmMetropolis1000.title": "Mushroom Farm Metropolis",
    "achievement.mushroomFarmMetropolis1000.locked": "Build a total of {goal} mushroom farms.",
    "achievement.mushroomFarmMetropolis1000.unlocked": "You have built a total of {goal} mushroom farms.",
    "achievement.mushroomFarmMetropolis1000.reward": "—",
    "achievement.purchasedAnts2000.title": "A Whole Swarm",
    "achievement.purchasedAnts2000.locked": "Train a total of {goal} normal ants.",
    "achievement.purchasedAnts2000.unlocked": "You have trained a total of {goal} normal ants.",
    "achievement.purchasedAnts2000.reward": "—",
    "achievement.purchasedAnts5000.title": "An Unstoppable Colony",
    "achievement.purchasedAnts5000.locked": "Train a total of {goal} normal ants.",
    "achievement.purchasedAnts5000.unlocked": "You have trained a total of {goal} normal ants.",
    "achievement.purchasedAnts5000.reward": "—",
    "achievement.expeditionColony2500.title": "A Well-Travelled Colony",
    "achievement.expeditionColony2500.locked": "Complete a total of {goal} expeditions.",
    "achievement.expeditionColony2500.unlocked": "You have completed a total of {goal} expeditions.",
    "achievement.expeditionColony2500.reward": "—",
    "achievement.expeditionWorld5000.title": "World-Spanning Exploration",
    "achievement.expeditionWorld5000.locked": "Complete a total of {goal} expeditions.",
    "achievement.expeditionWorld5000.unlocked": "You have completed a total of {goal} expeditions.",
    "achievement.expeditionWorld5000.reward": "—",
    "achievement.criticalFortune500.title": "Master of Good Fortune",
    "achievement.criticalFortune500.locked": "Complete {goal} very successful expeditions.",
    "achievement.criticalFortune500.unlocked": "You have completed {goal} very successful expeditions.",
    "achievement.criticalFortune500.reward": "—",
    "achievement.criticalFortune1000.title": "Unbelievable Luck",
    "achievement.criticalFortune1000.locked": "Complete {goal} very successful expeditions.",
    "achievement.criticalFortune1000.unlocked": "You have completed {goal} very successful expeditions.",
    "achievement.criticalFortune1000.reward": "—",
    "achievement.colonyRescuer25.title": "Colony Rescuer",
    "achievement.colonyRescuer25.locked": "Find a total of {goal} stray ants on expeditions.",
    "achievement.colonyRescuer25.unlocked": "You have found a total of {goal} stray ants on expeditions.",
    "achievement.colonyRescuer25.reward": "—",
    "achievement.epFirstSpark5.title": "The First Spark",
    "achievement.epFirstSpark5.locked": "Earn a total of {goal} achievement points.",
    "achievement.epFirstSpark5.unlocked": "You have earned a total of {goal} achievement points.",
    "achievement.epFirstSpark5.reward": "Progress milestone only – no EP reward.",
    "achievement.epMore10.title": "More to Come",
    "achievement.epMore10.locked": "Earn a total of {goal} achievement points.",
    "achievement.epMore10.unlocked": "You have earned a total of {goal} achievement points.",
    "achievement.epMore10.reward": "Progress milestone only – no EP reward.",
    "achievement.epOnTrack25.title": "On Track",
    "achievement.epOnTrack25.locked": "Earn a total of {goal} achievement points.",
    "achievement.epOnTrack25.unlocked": "You have earned a total of {goal} achievement points.",
    "achievement.epOnTrack25.reward": "Progress milestone only – no EP reward.",
    "achievement.epSmallTreasure50.title": "A Small Treasure",
    "achievement.epSmallTreasure50.locked": "Earn a total of {goal} achievement points.",
    "achievement.epSmallTreasure50.unlocked": "You have earned a total of {goal} achievement points.",
    "achievement.epSmallTreasure50.reward": "Progress milestone only – no EP reward.",
    "achievement.epSuccessful100.title": "Successful",
    "achievement.epSuccessful100.locked": "Earn a total of {goal} achievement points.",
    "achievement.epSuccessful100.unlocked": "You have earned a total of {goal} achievement points.",
    "achievement.epSuccessful100.reward": "Progress milestone only – no EP reward.",
    "achievement.epBigStep250.title": "A Big Step",
    "achievement.epBigStep250.locked": "Earn a total of {goal} achievement points.",
    "achievement.epBigStep250.unlocked": "You have earned a total of {goal} achievement points.",
    "achievement.epBigStep250.reward": "Progress milestone only – no EP reward.",
    "achievement.epCollector500.title": "Achievement Collector",
    "achievement.epCollector500.locked": "Earn a total of {goal} achievement points.",
    "achievement.epCollector500.unlocked": "You have earned a total of {goal} achievement points.",
    "achievement.epCollector500.reward": "Progress milestone only – no EP reward.",
    "achievement.epLegend1000.title": "Legendary Status",
    "achievement.epLegend1000.locked": "Earn a total of {goal} achievement points.",
    "achievement.epLegend1000.unlocked": "You have earned a total of {goal} achievement points.",
    "achievement.epLegend1000.reward": "Progress milestone only – no EP reward."
});


I18N.register("en", {
    "button.alreadyTrained": "Already Trained",
    "button.alreadyBuilt": "Already Built"
});


/* ---------- Research-gated storage and brood chamber upgrades ---------- */
I18N.register("en", {
    "structure.storageUpgrade.name": "Storage Chamber Upgrade",
    "structure.storageUpgrade.desc": "Increases food storage by 10,000 per level. Each level must be researched.",
    "structure.broodUpgrade.name": "Brood Chamber Upgrade",
    "structure.broodUpgrade.desc": "Increases larva storage by 2,500 per level. Each level must be researched.",
    "structure.capacityUpgrade.target": "Target: level {level}",
    "status.structureUpgrade.balancePending": "Upgrade costs and construction times will be defined later.",
    "changelog.entry.storageBroodUpgrades": "Prepared nine research-gated upgrade levels for the Storage Chamber and Brood Chamber."
});


I18N.register("en", {
});


I18N.register("en", {
    "changelog.entry.unitBalanceUpdated": "Unit balance adjusted.",

    /* ---------- Forschungszentrum: Wissenschaftskette ---------- */
    "research.science.type.building": "Building · Tier {tier}",
    "research.science.type.unit": "Unit · Tier {tier}",
    "research.science.capacity": "Capacity",
    "research.science.cost.build": "Build cost",
    "research.science.cost.training": "Training cost",
    "research.science.production.building": "Building production",
    "research.science.freePlaces": "Free slots",
    "research.science.consumptionLabel": "Consumption",
    "research.science.requiredSchoolPlace": "Required school slot",
    "research.science.school.name": "School",
    "research.science.school.desc": "Trains new pupils and provides training slots.",
    "research.science.school.capacity": "Pupil slots per building",
    "research.science.school.production": "0 RP/s",
    "research.science.school.action": "Build school",
    "research.science.university.name": "University",
    "research.science.university.desc": "Produces research points and trains students.",
    "research.science.university.capacity": "Student slots per building",
    "research.science.university.production": "+0.1 RP/s",
    "research.science.university.action": "Build university",
    "research.science.lab.name": "Laboratory",
    "research.science.lab.desc": "A specialized building for the highest training tier.",
    "research.science.lab.capacity": "Professor slots per building",
    "research.science.lab.production": "+0.3 RP/s",
    "research.science.lab.action": "Build laboratory",
    "research.science.pupil.name": "Pupil",
    "research.science.pupil.desc": "Your first direct source of research points.",
    "research.science.pupil.productionLabel": "Production per pupil",
    "research.science.pupil.production": "+0.1 RP/s",
    "research.science.pupil.cost": "Ants · Food",
    "research.science.pupil.action": "Train pupil",
    "research.science.pupil.hint": "Requires a free slot in a school.",
    "research.science.student.name": "Students",
    "research.science.student.desc": "Deepen knowledge and increase research point production.",
    "research.science.student.productionLabel": "Production per student",
    "research.science.student.production": "+0.2 RP/s",
    "research.science.student.cost": "RP · Food · Pupils",
    "research.science.student.action": "Train students",
    "research.science.student.hint": "Requires free slots at a university.",
    "research.science.professor.name": "Professors",
    "research.science.professor.desc": "The most experienced minds in your ant empire.",
    "research.science.professor.productionLabel": "Production per professor",
    "research.science.professor.production": "+0.5 RP/s",
    "research.science.professor.cost": "RP · Food · Students",
    "research.science.professor.action": "Train professors",
    "research.science.professor.hint": "Requires free slots in a laboratory.",
});


/* ---------- Research page: complete localization ---------- */
I18N.register("en", {
});

/* ---------- Batch completion summaries ---------- */
I18N.register("en", {
    "status.unit.batchCompleted": "{count}× {unit} have finished training.",
    "status.build.batchCompleted": "{count}× {structure} have been constructed."
});

/* ---------- alpha-v0.00.007e ---------- */
I18N.register("en", {
    "tooltip.preview.quantity": "Quantity: {quantity}×",
    "changelog.entry.maxPreviewQuantity": "Various display errors fixed.",
    "changelog.entry.achievementLogGold": "Achievement notifications in the logbook now use the gold achievement color.",
    "changelog.entry.achievementLogDetails": "Clicking an achievement in the logbook opens its description and reward in a centered popup.",
    "changelog.entry.queenCostHousingRebalance": "Queen costs rebalanced: the first queen costs 1 ant and 250 food; the second costs 3 ants and 500 food. From the third queen onward, costs increase by 2 ants and 2.5% food per queen. Queens now use 5 housing spaces and collectors use 3.",
    "changelog.entry.queenBatchDisabled": "Balance changes to units and buildings.",
    "changelog.entry.achievementCardsGold": "Unlocked achievements now appear as full-size dark cards with gold borders.",
    "changelog.entry.cardHintIcons": "Card hints now feature a small gold exclamation mark.",
    "changelog.entry.newResources": "NEW RESOURCES! Wood (W) and Research Points (RP) implemented as preliminary features.",
    "changelog.entry.researchPreparation": "NEW FEATURE! Research preparations implemented.",
    "changelog.entry.woodChamber": "Wood Chamber added: raises wood capacity to 7,500 W and can be upgraded further.",
    "changelog.entry.expeditionNoHousingLog": "Expedition log improved.",
    "changelog.entry.expeditionPreparation": "NEW EXPEDITIONS! Wood Expedition and Research Expedition implemented as preliminary features.",
});


/* ---------- Research action button ---------- */
I18N.register("en", {
    "research.startButton": "Start research",
    "research.startTooltip": "Coming soon!",
    "research.startAriaLabel": "Start research – Coming soon!"
});


/* ---------- Shared structure-upgrade category research ---------- */
I18N.register("en", {
    "status.structureUpgrades.unlocked": "Structure upgrades unlocked!",
    "changelog.entry.structureUpgradeResearch": "Prepared new research to unlock the entire Structure Upgrades category."
});


/* ---------- alpha-v0.00.007f ---------- */
I18N.register("en", {
    "changelog.entry.woodWarden": "Wood Warden added. Storage Guardian, Grand Nurse and Wood Warden now require all three storage chambers."
});


/* ---------- Waldläufer und Holzfäller-Erfolge ---------- */
I18N.register("en", {
    "unit.woodRanger.name": "Wood Ranger",
    "unit.woodRanger.desc": "A unique elite unit required for manually started wood expeditions.",
    "status.woodRanger.trained": "The Wood Ranger is being trained.",
    "achievement.woodcuttersHutOne.title": "First Lumberjack",
    "achievement.woodcuttersHutOne.locked": "Build your first woodcutter's hut.",
    "achievement.woodcuttersHutOne.unlocked": "Your first woodcutter's hut has been built.",
    "achievement.woodcuttersHutOne.reward": "Reward: +5% wood production.",
    "achievement.woodcuttersHutTen.title": "Woodcutter Settlement",
    "achievement.woodcuttersHutTen.locked": "Build 10 woodcutter's huts.",
    "achievement.woodcuttersHutTen.unlocked": "10 woodcutter's huts have been built.",
    "achievement.woodcuttersHutTen.reward": "Reward: +10% wood production.",
    "achievement.woodcuttersHutTenBonus.title": "Woodcutter Settlement",
    "achievement.woodcuttersHutTenBonus.locked": "Build 10 woodcutter's huts.",
    "achievement.woodcuttersHutTenBonus.unlocked": "10 woodcutter's huts have been built.",
    "achievement.woodcuttersHutTenBonus.reward": "Reward: +10% wood production.",
    "achievement.woodcuttersHutFive.title": "Woodcutter Crew",
    "achievement.woodcuttersHutFive.locked": "Build 5 woodcutter's huts.",
    "achievement.woodcuttersHutFive.unlocked": "5 woodcutter's huts have been built.",
    "achievement.woodcuttersHutFive.reward": "Reward: +5% wood production.",
    "achievement.woodcuttersHutFifteen.title": "Woodcutter Village",
    "achievement.woodcuttersHutFifteen.locked": "Build 15 woodcutter's huts.",
    "achievement.woodcuttersHutFifteen.unlocked": "15 woodcutter's huts have been built.",
    "achievement.woodcuttersHutFifteen.reward": "Reward: +10% wood production.",
    "achievement.woodcuttersHutTwentyFive.title": "Wood Ranger's Call",
    "achievement.woodcuttersHutTwentyFive.locked": "Build 25 woodcutter's huts.",
    "achievement.woodcuttersHutTwentyFive.unlocked": "25 woodcutter's huts have been built.",
    "achievement.woodcuttersHutTwentyFive.reward": "Reward: Wood Ranger unlocked.",
    "achievement.woodcuttersHutFifty.title": "Woodcutter Community",
    "achievement.woodcuttersHutFifty.locked": "Build 50 woodcutter's huts.",
    "achievement.woodcuttersHutFifty.unlocked": "50 woodcutter's huts have been built.",
    "achievement.woodcuttersHutFifty.reward": "Reward: +20% wood production.",
    "achievement.woodcuttersHutSeventyFive.title": "Woodland Network",
    "achievement.woodcuttersHutSeventyFive.locked": "Build 75 woodcutter's huts.",
    "achievement.woodcuttersHutSeventyFive.unlocked": "75 woodcutter's huts have been built.",
    "achievement.woodcuttersHutSeventyFive.reward": "Reward: +25% wood production.",
    "achievement.woodcuttersHutHundred.title": "Woodcutter Empire",
    "achievement.woodcuttersHutHundred.locked": "Build 100 woodcutter's huts.",
    "achievement.woodcuttersHutHundred.unlocked": "100 woodcutter's huts have been built.",
    "achievement.woodcuttersHutHundred.reward": "Reward: +25% wood production.",
    "achievements.series.woodcuttersHuts": "Woodcutter Huts"
});


/* ---------- Wood expedition ---------- */
I18N.register("en", {
    "expedition.woodTitle": "Wood Expedition",
    "expedition.woodText": "The Wood Ranger explores the forest for five minutes and returns with wood.",
    "expedition.woodStart": "Start Wood Expedition (5 min)",
    "expedition.woodLocked": "Not yet unlocked",
    "status.woodExpedition.running": "Wood Ranger is away",
    "status.woodExpedition.started": "The Wood Ranger is on a wood expedition.",
    "status.woodExpedition.needAchievement": "The Wood Expedition unlocks after the 25 Woodcutter Huts achievement.",
    "status.woodExpedition.needRanger": "You need a Wood Ranger to start a Wood Expedition.",
    "status.woodExpedition.success": "Wood expedition successful: You receive {amount} wood.{finds}",
    "status.woodExpedition.verySuccess": "Wood expedition extremely successful: You receive {amount} wood.{finds}",
    "status.woodExpedition.misfortune": "Misfortune on the wood expedition: You managed to save only {amount} wood.{finds}",
    "status.woodExpedition.hiddenWood": "Hidden wood stash discovered: {amount} additional wood!",
    "status.woodExpedition.rareMushroom": "Rare mushroom found! {count} mushrooms in total: +{bonus}% to mushroom farm food production.",
    "status.woodExpedition.woodcuttersHutUpgrade": "A woodcraft keepsake discovered! {count} found in total: +{bonus}% to woodcutter hut production."
});


/* ---------- Dynamic prerequisite labels and research-point tooltip ---------- */
I18N.register("en", {
    "status.build.needBuilder": "{count} builder(s) required!",
    "status.requires.research": "Research required!",
    "status.requires.broodChamber": "Brood chamber required!",
    "status.requires.constructionChamber": "Construction chamber required!",
    "status.requires.structure": "{structure} required!",
    "tooltip.preview.production.researchPoints": "Research points"
});


I18N.register("en", {
    "achievement.initialEducation.title": "Initial Education",
    "achievement.initialEducation.locked": "Build your first school.",
    "achievement.initialEducation.unlocked": "Build the first school.",
    "achievement.initialEducation.reward": "Reward: +100 RP",
    "achievements.series.researchBuildings": "Buildings"
});


/* ---------- Research skill tree ---------- */
I18N.register("en", {
    "research.tree.eyebrow": "TECHNOLOGY TREE",
    "research.tree.title": "Research Tree",
    "research.tree.subtitle": "Discover new paths for the development of your colony.",
    "research.tree.points": "Available research points",
    "research.tree.trialTitle": "Trial Research",
    "research.tree.trialDesc": "The first step into the world of research.",
    "research.tree.betterEducationTitle": "Better Education",
    "research.tree.betterEducationDesc": "Unlocks one additional school per completion.",
    "research.tree.studentsTitle": "Pupils",
    "research.tree.studentsDesc": "The beginning of a scientific community.",
    "research.tree.footer": "More technologies will be added to the research tree over time.",
    "research.tree.completed": "Researched",
    "research.tree.remaining": "Remaining:",
    "research.tree.anotherRunning": "Another research is already running",
    "research.tree.requiresTrial": "Requires Trial Research",
    "research.tree.notEnough": "Not enough resources",
    "research.tree.startResearch": "Start research",
    "research.tree.close": "Close research tree",
    "research.tree.universityTitle": "University",
    "research.tree.universityDesc": "A place for advanced education.",
    "research.tree.universityStudentsTitle": "Students",
    "research.tree.universityStudentsDesc": "Pupils become students.",
    "research.tree.continuingEducationTitle": "Further Education",
    "research.tree.continuingEducationDesc": "Unlocks one additional university per completion.",
    "research.tree.laboratoryTitle": "Laboratory",
    "research.tree.laboratoryDesc": "A place for practical research.",
    "research.tree.professorsTitle": "Professors",
    "research.tree.professorsDesc": "Experienced researchers lead the science.",
    "research.tree.educationExpertTitle": "Education Expert",
    "research.tree.educationExpertDesc": "Unlocks one additional laboratory per completion.",
    "research.tree.postgraduateSupportTitle": "Postgraduate Support",
    "research.tree.postgraduateSupportDesc": "Increases pupil capacity at each school by 5 places.",
    "research.tree.academicSupportTitle": "Academic Support",
    "research.tree.academicSupportDesc": "Increases student capacity at each university by 5 places.",
    "research.tree.scientificSupportTitle": "Scientific Support",
    "research.tree.scientificSupportDesc": "Increases professor capacity at each laboratory by 5 places.",
    "research.tree.libraryTitle": "Library",
    "research.tree.libraryDesc": "Knowledge is collected and preserved.",
    "research.tree.librarianTitle": "Librarian",
    "research.tree.librarianDesc": "Takes care of the library's knowledge.",
    "research.tree.unknownTitle": "???",
    "research.tree.unknownDesc": "A new research branch will be defined later.",
    "research.tree.requires": "Requires:",
    "research.tree.costPending": "Cost pending",
    "research.tree.placeholderPending": "To be defined later",
});

/* ---------- Storage keeper research branches ---------- */
I18N.register("en", {
    "research.tree.storageKeeper": "Storage Keeper",
    "research.tree.grandNurse": "Grand Nurse",
    "research.tree.woodWarden": "Wood Warden",
    "research.tree.food": "Food",
    "research.tree.larvae": "Larvae",
    "research.tree.wood": "Wood",
    "research.tree.storageBranchstorageKeeper": "Food",
    "research.tree.storageBranchgrandNurse": "Larvae",
    "research.tree.storageBranchwoodWarden": "Wood",
    "research.tree.storageUpgradeTitle": "{unit} {number} – Upgrade {level}/10",
    "research.tree.storageUpgradeDesc": "+10% storage capacity for this unit.",
    "research.tree.storageUnlockTitle": "Unlock {unit} {number}",
    "research.tree.storageUnlockDesc": "Unlocks training one additional unit.",
    "research.tree.storageFinalTitle": "Double total {resource} storage",
    "research.tree.storageFinalDesc": "Doubles the total storage capacity of this resource.",
    "research.tree.storageRequiresUnit": "Requires trained {unit} #{number}"
});


I18N.register("en", {
    "research.tree.storageLevel": "Level {level}/{max}"
});


/* Planned research tree branches */
I18N.register("en", {
    "research.tree.housingChamber": "Housing Chamber Upgrade",
    "research.tree.storageChamber": "Storage Chamber Upgrade",
    "research.tree.broodChamber": "Brood Chamber Upgrade",
    "research.tree.woodChamber": "Wood Chamber Upgrade",
    "research.tree.constructionChamber": "Construction Chamber",
    "research.tree.plannedResearchDesc": "This research will be defined later, including its cost and effect.",
    "research.tree.constructionChamberResearchDesc": "Unlocks one additional construction chamber and therefore one additional builder slot.",
    "research.tree.builderEfficiency": "Builder Efficiency",
    "research.tree.builderEfficiencyResearchDesc": "Increases the build-time reduction per builder by 0.1 percentage points per level (up to 7.5%).",
    "research.tree.structureUpgradesUnlockTitle": "Unlock Structure Upgrades"
});


/* Missing tooltip and statistics translations */
I18N.register("en", {
    "tooltip.preview.production.wood": "Wood production",
    "tooltip.preview.consumption.wood": "Wood consumption",
    "statistics.unit.hour": "hour",
    "statistics.unit.day": "day"
});


/* Plural forms for statistics duration */
I18N.register("en", {
    "statistics.unit.hourPlural": "hours",
    "statistics.unit.dayPlural": "days"
});


I18N.register("en", {
    "structure.royalChamber.special": "Produces 1 queen every 5 minutes while housing is available.",
    "card.stat.queenProductionBonus": "Queen larva production bonus",
    "card.stat.woodUpkeep": "Wood upkeep",
    "card.stat.specialBonus": "Special bonus",
    "button.develop": "Develop"
});


I18N.register("en", {
    "status.queenChamber.queenProduced": "The Royal Chamber has produced a queen!"
});

/* Collector achievement milestones: rewards apply to Mushroom Farm production. */
I18N.register("en", {
    "achievement.collector5.title": "Mushroom Collector Novice",
    "achievement.collector5.locked": "Keep 5 Collectors",
    "achievement.collector5.unlocked": "Keep 5 Collectors",
    "achievement.collector5.reward": "Permanently adds +2.5% to Mushroom Farm production; stacks with other Collector achievements.",
    "achievement.collector10.title": "Mushroom Collector Pioneer",
    "achievement.collector10.locked": "Keep 10 Collectors",
    "achievement.collector10.unlocked": "Keep 10 Collectors",
    "achievement.collector10.reward": "Permanently adds +2.5% to Mushroom Farm production; stacks with other Collector achievements.",
    "achievement.collector15.title": "Mushroom Collector Expansion",
    "achievement.collector15.locked": "Keep 15 Collectors",
    "achievement.collector15.unlocked": "Keep 15 Collectors",
    "achievement.collector15.reward": "Permanently adds +5% to Mushroom Farm production; stacks with other Collector achievements.",
    "achievement.collector25.title": "Mushroom Collector Specialist",
    "achievement.collector25.locked": "Keep 25 Collectors",
    "achievement.collector25.unlocked": "Keep 25 Collectors",
    "achievement.collector25.reward": "Permanently adds +5% to Mushroom Farm production; stacks with other Collector achievements.",
    "achievement.collector50.title": "Mushroom Collector Master",
    "achievement.collector50.locked": "Keep 50 Collectors",
    "achievement.collector50.unlocked": "Keep 50 Collectors",
    "achievement.collector50.reward": "Permanently adds +7.5% to Mushroom Farm production; stacks with other Collector achievements.",
    "achievement.collector75.title": "Mushroom Collector Grandmaster",
    "achievement.collector75.locked": "Keep 75 Collectors",
    "achievement.collector75.unlocked": "Keep 75 Collectors",
    "achievement.collector75.reward": "Permanently adds +7.5% to Mushroom Farm production; stacks with other Collector achievements.",
    "achievement.collector100.title": "Mushroom Collector Expert",
    "achievement.collector100.locked": "Keep 100 Collectors",
    "achievement.collector100.unlocked": "Keep 100 Collectors",
    "achievement.collector100.reward": "Permanently adds +10% to Mushroom Farm production; stacks with other Collector achievements.",
    "achievement.collector250.title": "Mushroom Collector Legend",
    "achievement.collector250.locked": "Keep 250 Collectors",
    "achievement.collector250.unlocked": "Keep 250 Collectors",
    "achievement.collector250.reward": "Permanently adds +10% to Mushroom Farm production; stacks with other Collector achievements."
});


/* Queen Chamber achievement milestones */
I18N.register("en", {
    "achievements.series.queenChamber": "Queen Chamber",
    "achievement.queenChamberFive.title": "First Expansion",
    "achievement.queenChamberFive.locked": "Upgrade the Queen Chamber to level {goal}",
    "achievement.queenChamberFive.unlocked": "Queen Chamber upgraded to level {goal}",
    "achievement.queenChamberFive.reward": "Reward: +5% larvae production (additive).",
    "achievement.queenChamberTen.title": "Royal Upgrade",
    "achievement.queenChamberTen.locked": "Upgrade the Queen Chamber to level {goal}",
    "achievement.queenChamberTen.unlocked": "Queen Chamber upgraded to level {goal}",
    "achievement.queenChamberTen.reward": "Reward: +5% larvae production (additive).",
    "achievement.queenChamberTwenty.title": "Growing Queen Chamber",
    "achievement.queenChamberTwenty.locked": "Upgrade the Queen Chamber to level {goal}",
    "achievement.queenChamberTwenty.unlocked": "Queen Chamber upgraded to level {goal}",
    "achievement.queenChamberTwenty.reward": "Reward: +10% larvae production (additive).",
    "achievement.queenChamberThirty.title": "Royal Quarters",
    "achievement.queenChamberThirty.locked": "Upgrade the Queen Chamber to level {goal}",
    "achievement.queenChamberThirty.unlocked": "Queen Chamber upgraded to level {goal}",
    "achievement.queenChamberThirty.reward": "Reward: +10% larvae production (additive).",
    "achievement.queenChamberFifty.title": "Royal Residence",
    "achievement.queenChamberFifty.locked": "Upgrade the Queen Chamber to level {goal}",
    "achievement.queenChamberFifty.unlocked": "Queen Chamber upgraded to level {goal}",
    "achievement.queenChamberFifty.reward": "Reward: +15% larvae production (additive).",
    "achievement.queenChamberSeventyFive.title": "Royal Palace",
    "achievement.queenChamberSeventyFive.locked": "Upgrade the Queen Chamber to level {goal}",
    "achievement.queenChamberSeventyFive.unlocked": "Queen Chamber upgraded to level {goal}",
    "achievement.queenChamberSeventyFive.reward": "Reward: +15% larvae production (additive).",
    "achievement.queenChamberHundred.title": "Queen's Sanctum",
    "achievement.queenChamberHundred.locked": "Upgrade the Queen Chamber to level {goal}",
    "achievement.queenChamberHundred.unlocked": "Queen Chamber upgraded to level {goal}",
    "achievement.queenChamberHundred.reward": "Reward: +15% larvae production (additive).",
});
