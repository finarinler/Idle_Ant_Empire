/* =========================
    Übersetzungen: Deutsch (Standardsprache und Fallback)
    Schlüssel sind stabil und sprachunabhängig. Neue Texte hier UND in en.js ergänzen.
    Platzhalter: {name}   Ressourcen-Kürzel: [[F]]   Zeilenumbruch: \n
========================= */

I18N.register("de", {

    /* ---------- Seitenbereiche (alpha-v0.00.006c) ---------- */
    "nav.aria": "Spielbereiche",
    "nav.menu": "Navigation",
    "nav.expeditions": "Expeditionen",
    "nav.units": "Einheiten",
    "nav.structures": "Gebäude",
    "nav.research": "Forschung",
    "nav.military": "Militär",
    "nav.logbook": "Logbuch",
    "nav.achievements": "Erfolge",
    "nav.prestige": "Prestige",
    "nav.statistics": "Statistik",
    "nav.options": "Optionen",
    "units.eyebrow": "DAS LEBEN DEINER KOLONIE",
    "units.intro": "Bilde neue Ameisen aus, erweitere deine Kolonie und stelle die passenden Helfer für jede Aufgabe bereit.",
    "structures.eyebrow": "BAU & AUSBAU",
    "structures.intro": "Errichte wichtige Gebäude, schaffe Platz für deine Ameisen und verbessere die Versorgung deiner Kolonie.",
    "expedition.eyebrow": "ERKUNDUNG & BEUTE",
    "expedition.intro": "Schicke deine Ameisen hinaus, sammle Ressourcen und entdecke neue Möglichkeiten für deine Kolonie.",
    "expedition.cardTitle": "Nahrungsexpedition",
    "expedition.researchTitle": "Forschungsexpedition",
    "expedition.cardText": "Deine Ameisen erkunden die Umgebung und bringen mit etwas Glück wertvolle Nahrung zurück.",
    "expedition.researchText": "Deine Ameisen erkunden die Umgebung und bringen mit etwas Glück wertvolle Forschungspunkte zurück.",
    "military.eyebrow": "VERTEIDIGUNG DER KOLONIE",
    "military.intro": "Stelle deine Verteidigung zusammen und bereite deine Kolonie auf kommende Gefahren vor.",
    "military.eliteSoldiers": "Elite-Soldaten",
    "military.unitsInColony": "Einheiten in deiner Kolonie",
    "military.defenseStatus": "Verteidigungsstatus",
    "military.inProgress": "Im Aufbau",
    "military.moreSoon": "Weitere Militärfunktionen folgen",
    "military.nextEyebrow": "NÄCHSTER AUSBAUSCHRITT",
    "military.nextTitle": "Eine Armee für dein Reich",
    "military.nextText": "Hier werden künftig Truppen, Verteidigungswerte und militärische Verbesserungen zusammengeführt. Deine bestehenden Einheiten und Spielmechaniken bleiben während des Umbaus erhalten.",
    "military.viewUnits": "Einheiten ansehen",
    "research.eyebrow": "WISSEN & EVOLUTION",
    "research.intro": "Entwickle dein Ameisenreich weiter und erschließe neue Möglichkeiten.",
    "logbook.eyebrow": "CHRONIK DER KOLONIE",
    "logbook.intro": "Alle wichtigen Ereignisse deiner Kolonie – übersichtlich, chronologisch und nach Ereignistyp erkennbar.",
    "logbook.kicker": "KOLONIE-AUFZEICHNUNGEN",
    "logbook.legend": "Legende",
    "logbook.empty": "Noch keine Ereignisse aufgezeichnet.",
    "logbook.newestFirst": "Neueste Ereignisse stehen oben",
    "achievements.eyebrow": "MEILENSTEINE",
    "achievements.intro": "Verfolge die Meilensteine deiner Kolonie und entdecke neue Belohnungen.",
    "achievements.cat.basic": "Basis",
    "achievements.cat.collect": "Sammeln",
    "achievements.cat.build": "Bauen",
    "achievements.cat.units": "Einheiten",
    "achievements.cat.expedition": "Expeditionen",
    "achievements.cat.research": "Forschung",
    "achievements.cat.military": "Militär",
    "achievements.cat.other": "Weitere Erfolge",
    "statistics.eyebrow": "DIE BILANZ DEINER KOLONIE",
    "statistics.intro": "Behalte im Blick, wie sich dein Ameisenreich entwickelt. Diese Werte begleiten deinen Spielstand dauerhaft.",
    "statistics.playtime": "Gesamte Spielzeit",
    "statistics.playtimeNote": "Aktive Spielzeit in diesem Spielstand",
    "statistics.antsCurrent": "Ameisen aktuell",
    "statistics.antsCurrentNote": "Derzeitige Koloniegröße",
    "statistics.colonyTitle": "Kolonie & Nachwuchs",
    "statistics.colonyNote": "Wie deine Kolonie wächst",
    "statistics.antsFound": "Gefundene Ameisen insgesamt",
    "statistics.antsBred": "Ausgebildete Ameisen insgesamt",
    "statistics.queens": "Königinnen",
    "statistics.buildings": "Gebäude errichtet",
    "statistics.expeditionsTitle": "Expeditionen",
    "statistics.expeditionsNote": "Erkundungen und ihre Ergebnisse",
    "statistics.expeditionsStarted": "Expeditionen gestartet",
    "statistics.expeditionAnts": "Ameisen auf Expeditionen gefunden",
    "statistics.critical": "Sehr erfolgreiche Expeditionen",
    "statistics.failed": "Fehlgeschlagene Expeditionen",
    "statistics.note": "Hinweis: Einige Werte werden erst ab dieser Version mitgezählt. Bereits vorhandene Ressourcen und Spielstände bleiben erhalten.",
    "options.eyebrow": "SPIELEINSTELLUNGEN",
    "options.intro": "Sprache, Musik und Lautstärke für deine Kolonie.",
    "options.saveSection": "Spielstand",
    "options.saveText": "Speichere deinen aktuellen Fortschritt oder starte die Kolonie nach einer Bestätigung neu.",
    "options.save": "Spielstand speichern",
    "options.saved": "Spielstand gespeichert",
    "options.delete": "Spielstand löschen",
    "statistics.unit.minute": "Min.",
    "statistics.unit.second": "Sek.",
    "music.disabled": "Musik deaktiviert",


    /* ---------- Ladebildschirm ---------- */
    "loading.subtitle": "Deine Kolonie wird vorbereitet ...",
    "loading.initial": "Ameisen werden versammelt ...",
    "loading.progressLabel": "Spiel wird geladen",
    "loading.gathering": "Deine Ameisen werden versammelt ...",
    "loading.sections": "Lade Spielbereiche ... ({current}/{total})",
    "loading.stage.bigNumber": "Zahlensystem wird geladen ...",
    "loading.stage.core": "Grundsystem wird geladen ...",
    "loading.stage.state": "Spielzustand wird vorbereitet ...",
    "loading.stage.utils": "Hilfsfunktionen werden geladen ...",
    "loading.stage.ui": "Benutzeroberfläche wird geladen ...",
    "loading.stage.persistence": "Spielstandsystem wird geladen ...",
    "loading.stage.achievements": "Erfolge werden geladen ...",
    "loading.stage.expeditions": "Expeditionen werden geladen ...",
    "loading.stage.units": "Ameiseneinheiten werden geladen ...",
    "loading.stage.structures": "Gebäude werden geladen ...",
    "loading.stage.initializationModules": "Initialisierungsmodule werden geladen ...",
    "loading.stage.statistics": "Statistiken werden geladen ...",
    "loading.stage.research": "Forschungsbereich wird geladen ...",
    "loading.stage.navigation": "Spielnavigation wird geladen ...",
    "loading.awakening": "Deine Kolonie erwacht ...",
    "loading.ready": "Deine Kolonie ist bereit!",
    "loading.failedStatus": "Das Laden ist fehlgeschlagen. Bitte überprüfe die Fehlermeldung.",
    "loading.failedTitle": "Ups! Da ist etwas schiefgelaufen.",
    "loading.unknownError": "Unbekannter Ladefehler.",
    "loading.scriptError": "Fehler beim Laden von: {path}",

    /* ---------- Ressourcen ---------- */
    "resource.food": "Nahrung ([[F]])",
    "resource.maxRate": "Max.",
    "resource.larvae": "Larven ([[L]])",
    "resource.wood": "Holz ([[W]])",
    "resource.researchPoints": "Forschungspunkte ([[RP]])",

    /* ---------- Allgemeine UI ---------- */
    "card.type.unitBasic": "Einheit · Basis",
    "card.type.unitElite": "Einheit · Elite",
    "card.type.structureBasic": "Gebäude · Basis",
    "card.type.structureElite": "Gebäude · Elite",
    "card.label.cost": "Kosten",
    "card.stat.foodProduction": "Produktion",
    "card.stat.foodProductionPerAnt": "Produktion je manuell ausgebildeter Ameise",
    "card.stat.totalProduction": "Gesamte Produktion",
    "card.stat.foodConsumption": "Verbrauch",
    "card.stat.larvaeProduction": "Produktion",
    "card.stat.upkeep": "Unterhalt",
    "card.stat.recovery": "Erholungspause",
    "card.stat.foodLimit": "Nahrungslimit",
    "card.stat.larvaeLimit": "Larvenlimit",
    "card.stat.woodLimit": "Holzlimit",
    "card.hint.soon": "Noch nicht verfügbar",
    "status.label": "Status:",
    "status.init": "Initialisierung...",
    "status.default": "Deine Kolonie ist bereit und wartet",

    "button.build": "Bauen",
    "button.built": "Errichtet",
    "button.locked": "Gesperrt",
    "button.maxReached": "Maximum erreicht",
    "button.missingResources": "Ressourcen fehlen",
    "button.train": "Ausbilden",

    /* ---------- Kategorien ---------- */
    "category.basisUnits": "Basis-Einheiten",
    "category.eliteUnits": "Elite-Einheiten",
    "category.basisStructures": "Basis-Strukturen",

    /* ---------- Expedition ---------- */
    "expedition.start": "Auf Expedition Gehen ({seconds}s)",
    "expedition.running": "Auf Expedition",
    "expedition.scoutLockedTitle": "Die Kundschafterin führt Expeditionen automatisch durch.",

    /* ---------- Einheiten ---------- */
    "unit.ant.name": "Ameise ([[A]])",
    "unit.queen.name": "Königin ([[Q]])",
    "unit.queen.desc": "Legt die Larven, aus denen neue Ameisen entstehen.",
    "unit.scout.name": "Kundschafterin",
    "unit.scout.desc": "Automatisiert Expeditionen.\nBenötigt aber Erholungspausen",
    "unit.storageGuardian.name": "Vorrats-Hüterin",
    "unit.storageGuardian.desc": "Verdoppelt das Nahrungslager.",
    "unit.grandNurse.name": "Groß-Amme",
    "unit.grandNurse.desc": "Verdoppelt das Larvenlager.",
    "unit.woodWarden.name": "Holzwart",
    "unit.woodWarden.desc": "Verdoppelt das Holzlager.",
    "unit.broodExpert.name": "Brut-Expertin",
    "unit.broodExpert.on": "An",
    "unit.broodExpert.off": "Aus",
    "unit.broodExpert.switchOn": "Brut-Expertin einschalten",
    "unit.broodExpert.switchOff": "Brut-Expertin ausschalten",
    "status.broodExpert.on": "Die Brut-Expertinnen sind eingeschaltet.",
    "status.broodExpert.off": "Die Brut-Expertinnen sind ausgeschaltet.",

    /* ---------- Strukturen ---------- */
    "structure.storage.name": "Vorratskammer",
    "structure.storage.desc": "Perfektioniert die Lagerung\nErhöht das Nahrungslimit",
    "structure.nursery.name": "Brutkammer",
    "structure.royalChamber.name": "Königinnenkammer",
    "structure.royalChamber.desc": "Steigert die Larvenproduktion der Königinnen.",

    /* ---------- Panels ---------- */
    "panel.achievements.title": "Erfolge",
    "panel.achievements.empty": "Noch keine Erfolge freigeschaltet.",
    "panel.log.title": "Logbuch",
    "log.clear": "Logbuch leeren",
    "log.type.status": "Status",
    "log.type.success": "Expeditionsfund",
    "log.type.achievement": "Erfolg errungen",
    "log.type.warning": "Warnung",
    "log.type.system": "System",

    /* ---------- Erfolge: allgemein ---------- */
    "achievement.reached": "Erreicht",
    "achievement.hiddenReward": "Belohnung: ???",
    "status.achievementUnlocked": "Erfolg: {title}",

    /* ---------- Meldungen ---------- */
    "status.production.starving": "Kritischer Nahrungsmangel: Die Kolonie hungert!",
    "status.expeditionStarted": "Deine Kolonie ist auf Expedition",
    "status.expeditionLockedByScout": "Manuelle Expeditionen sind gesperrt: Die Kundschafterin führt sie automatisch durch.",
    "status.expedition.failed": "Nahrungsexpedition erfolglos: Nichts gefunden.",
    "status.expedition.criticalSuccess": "Nahrungsexpedition sehr erfolgreich: {amount} Nahrung gefunden.",
    "status.expedition.success": "Nahrungsexpedition erfolgreich: {amount} Nahrung gefunden.",
    "status.expedition.successWithAnt": "Nahrungsexpedition erfolgreich: {amount} Nahrung gefunden. {ant}",
    "status.expedition.criticalSuccessWithAnt": "Nahrungsexpedition sehr erfolgreich: {amount} Nahrung gefunden. {ant}",
    "status.expedition.antFound": "Eine verirrte Ameise hat sich deiner Kolonie angeschlossen.",
    "status.expedition.antFoundCritical": "Eine Ameise hat sich deiner Kolonie angeschlossen.",
    "status.ant.foundCritical": "Eine Ameise hat sich deiner Kolonie angeschlossen!",
    "status.ant.foundStray": "Eine verirrte Ameise hat sich deiner Kolonie angeschlossen!",
    "status.ant.noHousing": "Kein Schlafplatz frei – die verirrte Ameise zieht weiter.",
    "status.scout.needAchievement": "Schalte zuerst den Erfolg {achievement} frei.",
    "status.scout.trained": "Kundschafterin ausgebildet!",
    "status.elite.maxReached": "Du hast bereits die maximale Anzahl dieser Elite-Einheit ausgebildet.",
    "status.elite.cannotAfford": "Ressourcen für diese Elite-Einheit reichen nicht aus.",
    "status.broodExpert.trained": "Brut-Expertin ausgebildet!",
    "status.grandNurse.trained": "Groß-Amme ausgebildet! Deine Larvenlagerkapazität wird erhöht.",
    "status.woodWarden.trained": "Holzwart ausgebildet! Deine Holzlagerkapazität wird erhöht.",
    "status.storageGuardian.trained": "Vorrats-Hüterin ausgebildet! Deine Nahrungslagerkapazität wird erhöht.",
    "status.structuresUnlocked": "Basis-Strukturen freigeschaltet!",
    "status.eliteUnlocked": "Spezial-Einheiten freigeschaltet!",
    "status.logCleared": "Logbuch geleert.",
    "status.loadSuccess": "Spielstand erfolgreich geladen.",
    "status.loadFailed": "Spielstand konnte nicht geladen werden.",
    "error.invalidSaveFormat": "Ungültiges Speicherformat.",
    "confirm.resetGame": "Möchtest du wirklich den gesamten Spielstand löschen? Dies kann nicht rückgängig gemacht werden!",

    /* ---------- Erfolge: Texte ---------- */
    "achievement.firstSteps.title": "Erste Schritte",
    "achievement.firstSteps.locked": "{goal} Expeditionen abgeschlossen",
    "achievement.firstSteps.unlocked": "{goal} Expeditionen abgeschlossen",
    "achievement.firstSteps.reward": "Belohnung: Erfolgsmenü freigeschaltet",

    "achievement.smallCollector.title": "Kleiner Sammler",
    "achievement.smallCollector.locked": "{goal} Nahrung besitzen",
    "achievement.smallCollector.unlocked": "{goal} Nahrung besitzen",
    "achievement.smallCollector.reward": "Belohnung: Chance eine verirrte Ameise auf Expeditionen zu finden",

    "achievement.smallColony.title": "Kleiner Ameisenstaat",
    "achievement.smallColony.locked": "5 Königinnen in deiner Kolonie halten",
    "achievement.smallColony.unlocked": "5 Königinnen in deiner Kolonie halten",
    "achievement.smallColony.reward": "Belohnung: +5 % Larvenproduktion",
    "achievement.queenColonyTen.title": "Königinnen im Aufbruch",
    "achievement.queenColonyTen.locked": "10 Königinnen in deiner Kolonie halten",
    "achievement.queenColonyTen.unlocked": "10 Königinnen in deiner Kolonie halten",
    "achievement.queenColonyTen.reward": "Belohnung: +10 % Larvenproduktion",
    "achievement.queenColonyFifty.title": "Königinnenherrschaft",
    "achievement.queenColonyFifty.locked": "50 Königinnen in deiner Kolonie halten",
    "achievement.queenColonyFifty.unlocked": "50 Königinnen in deiner Kolonie halten",
    "achievement.queenColonyFifty.reward": "Belohnung: +20 % Larvenproduktion",
    "achievement.queenColonyTwentyFive.title": "Wachsende Königinnenkolonie",
    "achievement.queenColonyTwentyFive.locked": "{goal} Königinnen in deiner Kolonie halten",
    "achievement.queenColonyTwentyFive.unlocked": "{goal} Königinnen in deiner Kolonie halten",
    "achievement.queenColonyTwentyFive.reward": "Belohnung: +15 % Larvenproduktion",

    "achievement.queenColonyHundred.title": "Königinnen-Dynastie",
    "achievement.queenColonyHundred.locked": "{goal} Königinnen in deiner Kolonie halten",
    "achievement.queenColonyHundred.unlocked": "{goal} Königinnen in deiner Kolonie halten",
    "achievement.queenColonyHundred.reward": "Belohnung: +25 % Larvenproduktion",


    "achievement.buildColony.title": "Bau der Kolonie",
    "achievement.buildColony.locked": "Vorratskammer, Brutkammer und Holzkammer errichtet",
    "achievement.buildColony.unlocked": "Vorratskammer, Brutkammer und Holzkammer errichtet",
    "achievement.buildColony.reward": "Belohnung: Spezialeinheiten freigeschaltet",

    "achievement.mushroomFarmFive.title": "Pilzfarm-Neuling",
    "achievement.mushroomFarmFive.locked": "5 Pilzfarmen errichtet",
    "achievement.mushroomFarmFive.unlocked": "5 Pilzfarmen errichtet",
    "achievement.mushroomFarmFive.reward": "Erhöht die Pilzfarm-Produktion dauerhaft um +2,5 %; addiert sich mit weiteren Pilzfarm-Erfolgen.",

    "achievement.mushroomFarmTen.title": "Pilzfarm-Pionier",
    "achievement.mushroomFarmTen.locked": "10 Pilzfarmen errichtet",
    "achievement.mushroomFarmTen.unlocked": "10 Pilzfarmen errichtet",
    "achievement.mushroomFarmTen.reward": "Erhöht die Pilzfarm-Produktion dauerhaft um +5 %; addiert sich mit weiteren Pilzfarm-Erfolgen.",

    "achievement.mushroomFarmFifteen.title": "Pilzfarm-Ausbau",
    "achievement.mushroomFarmFifteen.locked": "15 Pilzfarmen errichtet",
    "achievement.mushroomFarmFifteen.unlocked": "15 Pilzfarmen errichtet",
    "achievement.mushroomFarmFifteen.reward": "Erhöht die Pilzfarm-Produktion dauerhaft um +7,5 %; addiert sich mit weiteren Pilzfarm-Erfolgen.",

    "achievement.mushroomFarmTwentyFive.title": "Pilzfarm-Imperium",
    "achievement.mushroomFarmTwentyFive.locked": "25 Pilzfarmen errichtet",
    "achievement.mushroomFarmTwentyFive.unlocked": "25 Pilzfarmen errichtet",
    "achievement.mushroomFarmTwentyFive.reward": "Erhöht die Pilzfarm-Produktion dauerhaft um +10 %; addiert sich mit weiteren Pilzfarm-Erfolgen.",

    "achievement.mushroomFarmFifty.title": "Pilzfarm-Meister",
    "achievement.mushroomFarmFifty.locked": "50 Pilzfarmen errichtet",
    "achievement.mushroomFarmFifty.unlocked": "50 Pilzfarmen errichtet",
    "achievement.mushroomFarmFifty.reward": "Erhöht die Pilzfarm-Produktion dauerhaft um +12,5 %; addiert sich mit weiteren Pilzfarm-Erfolgen.",

    "achievement.mushroomFarmSeventyFive.title": "Pilzfarm-Großbetrieb",
    "achievement.mushroomFarmSeventyFive.locked": "75 Pilzfarmen errichtet",
    "achievement.mushroomFarmSeventyFive.unlocked": "75 Pilzfarmen errichtet",
    "achievement.mushroomFarmSeventyFive.reward": "Erhöht die Pilzfarm-Produktion dauerhaft um +15 %; addiert sich mit weiteren Pilzfarm-Erfolgen.",

    "achievement.mushroomFarmHundred.title": "Pilzfarm-Magnat",
    "achievement.mushroomFarmHundred.locked": "100 Pilzfarmen errichtet",
    "achievement.mushroomFarmHundred.unlocked": "100 Pilzfarmen errichtet",
    "achievement.mushroomFarmHundred.reward": "Erhöht die Pilzfarm-Produktion dauerhaft um +20 %; addiert sich mit weiteren Pilzfarm-Erfolgen.",

    "achievement.mushroomFarmTwoFifty.title": "Pilzfarm-Legende",
    "achievement.mushroomFarmTwoFifty.locked": "250 Pilzfarmen errichtet",
    "achievement.mushroomFarmTwoFifty.unlocked": "250 Pilzfarmen errichtet",
    "achievement.mushroomFarmTwoFifty.reward": "Erhöht die Pilzfarm-Produktion dauerhaft um +25 %; addiert sich mit weiteren Pilzfarm-Erfolgen.",

    "achievement.knowledgeIsPower.title": "Wissen ist Macht",
    "achievement.knowledgeIsPower.locked": "Eine Vorrats-Hüterin, eine Groß-Amme und einen Holzwart ausbilden",
    "achievement.knowledgeIsPower.unlocked": "Eine Vorrats-Hüterin, eine Groß-Amme und einen Holzwart ausgebildet",
    "achievement.knowledgeIsPower.reward": "Belohnung: Forschung freigeschaltet",
    "achievement.knowledgeIsPower.progress": "{guardians}/1 Hüterin · {nurses}/1 Amme · {woodWardens}/1 Holzwart",

    "achievement.foundTenAnts.title": "Ameisenretter",
    "achievement.foundTenAnts.locked": "{goal} verirrte Ameisen auf Expeditionen finden",
    "achievement.foundTenAnts.unlocked": "{goal} verirrte Ameisen auf Expeditionen gefunden",
    "achievement.foundTenAnts.reward": "Belohnung: Fundchance für verirrte Ameisen verdoppelt",

    "achievement.expeditionVeteran.title": "Expeditionsveteran",
    "achievement.expeditionVeteran.locked": "{goal} Expeditionen abschließen",
    "achievement.expeditionVeteran.unlocked": "{goal} Expeditionen abgeschlossen",
    "achievement.expeditionVeteran.reward": "Belohnung: Chance auf sehr erfolgreiche Expeditionen verdoppelt",

    "achievement.speedExpeditions.title": "Schnelle Pfoten",
    "achievement.speedExpeditions.locked": "{goal} Expeditionen abschließen",
    "achievement.speedExpeditions.unlocked": "{goal} Expeditionen abgeschlossen",
    "achievement.speedExpeditions.reward": "Belohnung: Expeditionsdauer dauerhaft auf 5 Sekunden reduziert",

    "achievement.expeditionCommander.title": "Expeditionskommando",
    "achievement.expeditionCommander.locked": "{goal} Expeditionen abschließen",
    "achievement.expeditionCommander.unlocked": "{goal} Expeditionen abgeschlossen",
    "achievement.expeditionCommander.reward": "Belohnung: Kundschafterin freigeschaltet",

    "achievement.criticalMastery.title": "Meister der Expedition",
    "achievement.criticalMastery.locked": "{goal} sehr erfolgreiche Expeditionen abschließen",
    "achievement.criticalMastery.unlocked": "{goal} sehr erfolgreiche Expeditionen abgeschlossen",
    "achievement.criticalMastery.reward": "Belohnung: Sehr erfolgreiche Expeditionen finden garantiert eine Ameise und bringen 50 % mehr Nahrung",

    "achievement.goldenAge.title": "Das goldene Zeitalter",
    "achievement.goldenAge.locked": "250 sehr erfolgreiche Expeditionen, 300 gefundene Ameisen und 25 Königinnen",
    "achievement.goldenAge.unlocked": "250 sehr erfolgreiche Expeditionen, 300 gefundene Ameisen und 25 Königinnen",
    "achievement.goldenAge.reward": "Belohnung: Normale Ameisen verbrauchen keine Nahrung mehr",
    "achievement.goldenAge.progress": "{critical}/250 sehr erfolgreiche Expeditionen · {ants}/300 gefundene Ameisen · {queens}/25 Königinnen",

    "achievement.expeditionMisfortune.title": "Pechvogel",
    "achievement.expeditionMisfortune.locked": "{goal} erfolglose Expeditionen erleben",
    "achievement.expeditionMisfortune.unlocked": "{goal} erfolglose Expeditionen erlebt",
    "achievement.expeditionMisfortune.reward": "Belohnung: Die Misserfolgswahrscheinlichkeit sinkt um 50 %",

    "achievement.expeditionMisfortuneMaster.title": "Meister des Unglücks",
    "achievement.expeditionMisfortuneMaster.locked": "{goal} erfolglose Expeditionen erleben",
    "achievement.expeditionMisfortuneMaster.unlocked": "{goal} erfolglose Expeditionen erlebt",
    "achievement.expeditionMisfortuneMaster.reward": "Belohnung: Die Misserfolgswahrscheinlichkeit sinkt weiter",

    "achievement.expeditionMisfortuneLegend.title": "Unglückliche Legende",
    "achievement.expeditionMisfortuneLegend.locked": "{goal} erfolglose Expeditionen erleben",
    "achievement.expeditionMisfortuneLegend.unlocked": "{goal} erfolglose Expeditionen erlebt",
    "achievement.expeditionMisfortuneLegend.reward": "Belohnung: Expeditionen scheitern nicht mehr und die Chance auf sehr erfolgreiche Expeditionen steigt um 50%",

    /* ---------- Startseite (index.html) ---------- */
    "landing.pageTitle": "Idle Ant Empire",
    "landing.metaDescription": "Baue dein Ameisenreich auf, sammle Ressourcen und erschaffe ein mächtiges Ameisenimperium in Idle Ant Empire.",
    "landing.brandLabel": "Idle Ant Empire – Startseite",
    "landing.navLabel": "Hauptnavigation",
    "landing.languageMenuLabel": "Sprache auswählen",
    "landing.languageActive": "Aktiv",
    "landing.play": "Spielen",
    "landing.eyebrow": "Deine Kolonie. Dein Imperium.",
    "landing.heroDescription": "Beginne mit einer kleinen Kolonie, sammle Ressourcen und erschaffe ein mächtiges Ameisenimperium.",
    "landing.cta": "Kolonie aufbauen",
    "landing.note": "Dein Ameisenreich wartet auf dich.",
    "landing.pillarsLabel": "Spielprinzip",
    "landing.pillar.build": "Aufbauen",
    "landing.pillar.improve": "Verbessern",
    "landing.pillar.discover": "Entdecken",
    /* ---------- Options-Menü und Musikplayer ---------- */
    "options.title": "Optionen",
    "options.close": "Schließen",
    "options.language": "Sprache",
    "options.music": "Musik",
    "options.volume": "Lautstärke",
    "music.enabled": "Musik aktiviert",
    "music.play": "Play",
    "music.pause": "Pause",
    "music.volumeValue": "{value} %",
    "music.status.off": "Die Musik ist ausgeschaltet.",
    "music.status.ready": "Bereit.",
    "music.status.loading": "Musik wird geladen ...",
    "music.status.playing": "Musik läuft",
    "music.status.gap": "Kurze Pause zwischen den Titeln",
    "music.status.paused": "Pausiert.",
    "music.status.blocked": "Der Browser hat den automatischen Start blockiert. Klicke auf Play, um die Musik zu starten.",
    "music.status.error": "Die Musikdatei konnte nicht geladen werden." ,
    /* ---------- Wartungsseite ---------- */
    "maintenance.pageTitle": "Wartungsarbeiten | Idle Ant Empire",
    "maintenance.eyebrow": "Ein kleines Reich im Umbau",
    "maintenance.subtitle": "Unsere Kolonie wächst weiter.",
    "maintenance.heading": "Wartungsarbeiten",
    "maintenance.description": "Unsere fleißigen Ameisen sind gerade schwer beschäftigt! Wir bringen die Kolonie auf Vordermann, verbessern das Spiel und bereiten den nächsten Entwicklungsschritt vor. Währenddessen bleibt das Reich vorübergehend geschlossen.",
    "maintenance.featuresLabel": "Was gerade passiert",
    "maintenance.optimization": "Optimierung",
    "maintenance.optimizationText": "Wir bringen die Technik auf Trab.",
    "maintenance.development": "Weiterentwicklung",
    "maintenance.developmentText": "Das Reich wird Stück für Stück größer.",
    "maintenance.rebuild": "Umbau",
    "maintenance.rebuildText": "Unsere Ameisen bauen fleißig weiter.",
    "maintenance.thanks": "Danke für deine Geduld und dafür, dass du Teil unseres Ameisenreichs bist.",
    "maintenance.footer": "Idle Ant Empire · In Entwicklung",

    /* Wartungs-Countdown */
    "maintenance.countdown5": "WARTUNG IN 5 MINUTEN!",
    "maintenance.countdown4": "WARTUNG IN 4 MINUTEN!",
    "maintenance.countdown3": "WARTUNG IN 3 MINUTEN!",
    "maintenance.countdown2": "WARTUNG IN 2 MINUTEN!",
    "maintenance.countdown1": "WARTUNG IN 1 MINUTE!",
    "maintenance.countdown30": "WARTUNG IN 30 SEKUNDEN!",
    "maintenance.countdown10": "WARTUNG IN 10 SEKUNDEN!",
    "maintenance.countdownNow": "WARTUNG!",
    "maintenance.countdownSecond": "WARTUNG IN {seconds} SEKUNDEN!",
    "maintenance.countdownStarted": "ACHTUNG! WARTUNG STEHT BEVOR!",
    "maintenance.countdownOneSecond": "WARTUNG IN 1 SEKUNDE!",
    "maintenance.countdownCustom": "{message}",

});

/* ---------- alpha-v0.00.007a: neue Wirtschaft (überschreibt gleichnamige ältere Einträge) ---------- */
I18N.register("de", {
    "status.versionReset": "Neue Version: Der Spielstand wurde einmalig zurückgesetzt. Ein neues Spiel beginnt!",
    "status.units.starved": "{count} Einheiten verhungert: {units}",
    "status.build.completed": "{structure} fertiggestellt!",
    "status.build.started": "Bau gestartet: {structure} ({time})",
    "status.build.inProgress": "Wird gebaut … noch {time}",
    "status.build.slotBusy": "Der Bauplatz ist belegt.",
    "status.build.cannotAfford": "Die Ressourcen für dieses Gebäude reichen nicht aus.",
    "status.housing.full": "Nicht genug Wohnraum.",
    "status.scout.automationOn": "Automatik der Kundschafterin eingeschaltet.",
    "status.scout.automationOff": "Automatik der Kundschafterin ausgeschaltet. Expeditionen starten wieder manuell.",
    "status.builder.trained": "Baumeister ausgebildet!",
    "unit.collector.name": "Pilzsammler",
    "unit.student.name": "Schüler",
    "unit.student.desc": "Erzeugt 0,1 Forschungspunkte pro Sekunde und verbraucht 0,1 Nahrung pro Sekunde.",
    "unit.collector.desc": "Sammelt Nahrung und steigert die Produktion der Pilzfarmen.",
    "unit.builder.name": "Baumeister",
    "unit.builder.desc": "Verkürzt Bauzeiten.\nBenötigt die Baukammer.",
    "unit.ant.desc": "Verbraucht Nahrung für deine Kolonie.",
    "unit.broodExpert.desc": "Verwandelt 1 Larve in 1 Ameise. Verbraucht dauerhaft 5 Nahrung/s.",
    "unit.scout.on": "AN",
    "unit.scout.off": "AUS",
    "unit.scout.switchOn": "Automatik einschalten",
    "unit.scout.switchOff": "Automatik ausschalten",
    "structure.nursery.desc": "Erhöht das Larvenlimit\nSchaltet Brutexpertinnen frei",
    "structure.woodChamber.name": "Holzkammer",
    "structure.woodChamber.desc": "Erhöht das Holzlimit\nErmöglicht weitere Lagerausbauten",
    "structure.woodChamberUpgrade.name": "Holzkammer-Ausbau",
    "structure.woodChamberUpgrade.desc": "Erhöht das Holzlager um 7.500 je Stufe. Jede Stufe muss erforscht werden.",
    "structure.housing.name": "Wohnkammer",
    "structure.housing.desc": "Bietet Wohnraum für deine Ameisen.",
    "structure.housingUpgrade.name": "Wohnkammer-Ausbau",
    "structure.housingUpgrade.desc": "Verbessert alle Wohnkammern.\nJede Stufe muss erforscht werden.",
    "structure.mushroomFarm.name": "Pilzfarm",
    "structure.woodcuttersHut.name": "Holzfällerhütte",
    "structure.woodcuttersHut.desc": "Produziert Holz.\nDie Produktion kann durch Forschung gesteigert werden.",
    "card.stat.woodProduction": "Holzproduktion",
    "structure.mushroomFarm.desc": "Produziert Nahrung.\nSammler steigern die Gesamtproduktion.",
    "structure.construction.name": "Baukammer",
    "structure.construction.desc": "Ermöglicht Baumeister.\nJede Stufe erlaubt einen weiteren.",
    "card.stat.housing": "Wohnraum",
    "card.stat.mushroomFarmTotalBonus": "Pilzfarm-Produktionsbonus",
    "card.stat.woodcuttersHutTotalBonus": "Holzfällerhütten-Produktionsbonus",
    "card.stat.hatchTime": "Schlupfzeit",
    "card.stat.hatchCost": "Schlupfkosten",
    "card.stat.buildSpeed": "Bauzeit je Baumeister",
    "card.stat.buildTimeNow": "Aktuelle Zeitersparnis",
    "card.stat.automation": "Automatik",
    "card.stat.perChamber": "Pro Kammer",
    "card.stat.buildTime": "Bauzeit",
    "card.stat.needsBuilder": "Baumeister nötig",
    "card.stat.builderLimit": "Max. Baumeister",
    "card.value.yes": "Ja",
    "button.upgrade": "Verbessern"
});

/* ---------- Changelog: alpha-v0.00.007a ---------- */
I18N.register("de", {
});


/* ---------- Discord community ---------- */
I18N.register("de", {
    "options.community": "Community",
    "options.communityText": "Triff andere Spieler, teile deine Kolonie und gib Feedback.",
    "options.communityButton": "Discord-Community besuchen"
});

/* ---------- Unit training ---------- */
I18N.register("de", {
    "button.training": "Ausbildung läuft …",
    "status.unit.trainingInProgress": "Ausbildung läuft …",
    "status.unit.trainingStarted": "Ausbildung gestartet: {unit}.",
    "status.unit.trainingCompleted": "{unit} ist jetzt ausgebildet!"
});

I18N.register("de", {
    "card.stat.trainingTime": "Ausbildungszeit"
});


/* ---------- Navigation tooltips & changelog (all releases) ---------- */
I18N.register("de", {
    "nav.hint.comingSoon": "Kommt bald!",    "nav.hint.knowledgeIsPower": "Erfolg: Wissen ist Macht",
    "nav.hint.underRevision": "Wird überarbeitet",
    "nav.hint.firstSteps": "Erfolg: Erste Schritte — 5 Expeditionen abgeschlossen.",
    "changelog.eyebrow": "ÄNDERUNGSVERLAUF",
    "changelog.title": "Änderungen",
    "changelog.intro": "Hier findest du die wichtigsten Neuerungen und Anpassungen dieser Spielversion.",
    "changelog.group.unitsTraining": "Einheiten & Ausbildung",
    "changelog.group.achievements": "Erfolge & Belohnungen",
    "changelog.group.new": "NEU",
    "changelog.group.balance": "Spielbalance & Wirtschaft",
    "changelog.group.navigation": "Navigation",
    "changelog.group.community": "Community",
    "changelog.entry.trainingTimes": "Einführung individueller Ausbildungszeiten für alle rekrutierbaren Einheitentypen.",
    "changelog.entry.trainingProgress": "Ausbildungsfortschritt wird direkt auf den Einheitenkarten angezeigt.",
    "changelog.entry.parallelTraining": "Verschiedene Einheitentypen können parallel ausgebildet werden; derselbe Typ jeweils nur einmal gleichzeitig.",
    "changelog.entry.offlineTraining": "Laufende Ausbildungen werden gespeichert und während der Offline-Zeit weitergeführt.",
    "changelog.entry.smallCollectorReward": "Der Erfolg „Kleiner Sammler“ gewährt beim Freischalten sofort eine Streuner-Ameise.",
    "changelog.entry.newAchievements": "Neue Erfolge hinzugefügt.",
    "changelog.entry.achievementOverview": "Erfolgsübersicht überarbeitet.",
    "changelog.entry.collectorCosts": "Sammlerkosten überarbeitet: Die Ameisenkosten entsprechen der Sammlerstufe; die bisherigen Kostensteigerungen für Nahrung und Larven bleiben erhalten.",
    "changelog.entry.navigation": "Alle Spielbereiche sind von Beginn an sichtbar; gesperrte Bereiche zeigen beim Darüberfahren passende Hinweise zu kommenden Inhalten oder zu Freischaltbedingungen.",
    "changelog.entry.statisticsRevision": "Statistik deaktiviert zur Überarbeitung.",
    "changelog.entry.scrollToTop": "Beim Wechsel des Spielbereichs scrollt die Seite automatisch nach oben.",
    "changelog.entry.resourceAbbreviations": "Ressourcen- und Einheiten-Kürzel ergänzt.",
    "changelog.entry.totalProduction": "Die Anzeige „Gesamte Produktion“ zeigt jetzt den Beitrag des jeweiligen Einheitentyps an.",
    "changelog.entry.productionLabels": "Produktions- und Verbrauchsbezeichnungen vereinheitlicht.",
    "changelog.group.design": "Darstellung",
    "changelog.group.performance": "Performance",
    "changelog.entry.performance": "Performance verbessert.",
    "changelog.entry.discord": "Die Discord-Community ist jetzt auch direkt in den Spieloptionen erreichbar.",
    "changelog.entry.foodUpkeep": "Nahrungsverbrauch der Sammler angepasst.",
    "changelog.entry.foodProduction": "Grundlagen der Nahrungsproduktion überarbeitet.",
    "changelog.entry.economy": "Kosten und wirtschaftliche Rahmenbedingungen der Kolonie neu abgestimmt.",
    "achievement.collector10.title": "Pilzsammler-Lehrling",
    "achievement.collector10.locked": "10 Pilzsammler in deiner Kolonie halten",
    "achievement.collector10.unlocked": "10 Pilzsammler in deiner Kolonie halten",
    "achievement.collector10.reward": "Belohnung: +5 % Pilzfarm-Produktion",
    "achievement.collector25.title": "Pilzsammler-Spezialist",
    "achievement.collector25.locked": "25 Pilzsammler in deiner Kolonie halten",
    "achievement.collector25.unlocked": "25 Pilzsammler in deiner Kolonie halten",
    "achievement.collector25.reward": "Belohnung: +2,5 % Pilzfarm-Produktion",
    "achievement.collector50.title": "Pilzsammler-Meister",
    "achievement.collector50.locked": "50 Pilzsammler in deiner Kolonie halten",
    "achievement.collector50.unlocked": "50 Pilzsammler in deiner Kolonie halten",
    "achievement.collector50.reward": "Belohnung: +5 % Pilzfarm-Produktion",
    "achievement.collector100.title": "Pilzsammler-Experte",
    "achievement.collector100.locked": "100 Pilzsammler in deiner Kolonie halten",
    "achievement.collector100.unlocked": "100 Pilzsammler in deiner Kolonie halten",
    "achievement.collector100.reward": "Belohnung: +7,5 % Pilzfarm-Produktion",
    "achievement.collector250.title": "Pilzsammler-Legende",
    "achievement.collector250.locked": "250 Pilzsammler in deiner Kolonie halten",
    "achievement.collector250.unlocked": "250 Pilzsammler in deiner Kolonie halten",
    "achievement.collector250.reward": "Belohnung: +10 % Pilzfarm-Produktion",
});


/* ---------- Purchased ant food production achievement ---------- */
I18N.register("de", {
    "achievement.purchasedAnts1000.title": "Tausend ausgebildete Ameisen",
    "achievement.purchasedAnts1000.locked": "{goal} normale Ameisen insgesamt ausgebildet",
    "achievement.purchasedAnts1000.unlocked": "{goal} normale Ameisen insgesamt ausgebildet",
    "achievement.purchasedAnts1000.reward": "Belohnung: Jede aktuell vorhandene manuell ausgebildete Ameise produziert +0,1 F/s"
});


/* ---------- Purchased ant training cost achievements ---------- */
I18N.register("de", {
    "achievement.purchasedAnts1.title": "Erste ausgebildete Ameise",
    "achievement.purchasedAnts1.locked": "{goal} normale Ameise ausgebildet",
    "achievement.purchasedAnts1.unlocked": "{goal} normale Ameise ausgebildet",
    "achievement.purchasedAnts1.reward": "Belohnung: −2 % auf die Ausbildungskosten normaler Ameisen",
    "achievement.purchasedAnts10.title": "Zehn ausgebildete Ameisen",
    "achievement.purchasedAnts10.locked": "{goal} normale Ameisen ausgebildet",
    "achievement.purchasedAnts10.unlocked": "{goal} normale Ameisen ausgebildet",
    "achievement.purchasedAnts10.reward": "Belohnung: −5 % auf die Ausbildungskosten normaler Ameisen",
    "achievement.purchasedAnts50.title": "Fünfzig ausgebildete Ameisen",
    "achievement.purchasedAnts50.locked": "{goal} normale Ameisen ausgebildet",
    "achievement.purchasedAnts50.unlocked": "{goal} normale Ameisen ausgebildet",
    "achievement.purchasedAnts50.reward": "Belohnung: −7,5 % auf die Ausbildungskosten normaler Ameisen",
    "achievement.purchasedAnts100.title": "Hundert ausgebildete Ameisen",
    "achievement.purchasedAnts100.locked": "{goal} normale Ameisen ausgebildet",
    "achievement.purchasedAnts100.unlocked": "{goal} normale Ameisen ausgebildet",
    "achievement.purchasedAnts100.reward": "Belohnung: −10 % auf die Ausbildungskosten normaler Ameisen",
    "achievement.purchasedAnts250.title": "Zweihundertfünfzig ausgebildete Ameisen",
    "achievement.purchasedAnts250.locked": "{goal} normale Ameisen ausgebildet",
    "achievement.purchasedAnts250.unlocked": "{goal} normale Ameisen ausgebildet",
    "achievement.purchasedAnts250.reward": "Belohnung: −15 % auf die Ausbildungskosten normaler Ameisen",
    "achievement.purchasedAnts500.title": "Fünfhundert ausgebildete Ameisen",
    "achievement.purchasedAnts500.locked": "{goal} normale Ameisen ausgebildet",
    "achievement.purchasedAnts500.unlocked": "{goal} normale Ameisen ausgebildet",
    "achievement.purchasedAnts500.reward": "Belohnung: −25 % auf die Ausbildungskosten normaler Ameisen"
});


/* ---------- Achievement series ---------- */
I18N.register("de", {
    "achievements.series.ants": "Ameisen",
    "achievements.series.queens": "Königinnen",
    "achievements.series.collectors": "Pilzsammler",
    "achievements.series.farms": "Pilzfarmen",
    "achievements.series.colonyMilestones": "Kolonie-Meilensteine",
    "achievements.series.gatheringAchievements": "Sammel-Erfolge",
    "achievements.series.colonyConstruction": "Kolonieaufbau",
    "achievements.series.verySuccessfulExpeditions": "Sehr erfolgreiche Expeditionen",
    "achievements.series.expeditionAchievements": "Expeditions-Erfolge",
    "achievements.series.progress": "{unlocked} / {total} Stufen"
});


/* ---------- More achievement series ---------- */
I18N.register("de", {
    "achievements.series.completedExpeditions": "Abgeschlossene Expeditionen",
    "achievements.series.expeditionFailures": "Expeditions-Rückschläge"
});


/* ---------- Changelog terminology clarification ---------- */
I18N.register("de", {
    "changelog.entry.unitTrainingTerminology": "Einheiten werden in Erfolgen und Texten einheitlich als ausgebildet bezeichnet.",
    "changelog.entry.buildingTerminology": "Gebäude werden in Erfolgen und Texten einheitlich als errichtet bezeichnet."
});

I18N.register("de", {
    "status.unit.trainingQueued": "{count}× {unit} zur Ausbildungswarteschlange hinzugefügt.",
});


/* ---------- 007c: batch queues and structure layout ---------- */
I18N.register("de", {
    "status.basic.maxReached": "Du hast bereits die maximale Anzahl dieser Basis-Einheit ausgebildet.",
    "status.build.queued": "{count}× {structure} zur Bauwarteschlange hinzugefügt.",
    "category.eliteStructures": "Elite-Strukturen",
    "category.structureUpgrades": "Struktur Upgrades",
    "category.researchStructures": "Forschungs-Strukturen",
    "category.researchUnits": "Forschungs-Einheiten",
    "card.type.structureUpgrade": "Struktur-Upgrade",
    "changelog.entry.batchTraining": "Mehrfachausbildung mit Warteschlange für alle Einheitentypen ergänzt.",
    "changelog.entry.batchConstruction": "Mehrfachbau mit Warteschlange für Gebäude ergänzt.",
    "changelog.entry.structureCategories": "Gebäudekategorien und Karten neu sortiert.",
    "changelog.entry.storageBroodBuildTime": "Vorratskammer und Brutkammer benötigen mit einem Baumeister jeweils exakt 15 Minuten Bauzeit.",
    "changelog.entry.broodExpertRebalance": "Brut-Expertin angepasst.",
    "changelog.entry.hideCappedCostProgress": "Bei Einheiten und Gebäuden, die ihr Maximum erreicht haben, werden Kostenanzeige und Fortschrittsbalken ausgeblendet.",
    "tooltip.preview.expectedProduction": "Produktion",
    "tooltip.preview.expectedConsumption": "Verbrauch",
    "tooltip.preview.expectedTime": "Zeit",
    "tooltip.preview.expectedCosts": "Erwartete Kosten",
    "tooltip.preview.expectedDuration": "Erwartete Dauer",
    "tooltip.preview.capacity": "Kapazität",
    "changelog.entry.housingCostScaling": "Wohnkammerkosten angepasst.",
    "changelog.entry.strayAntHousing": "Verirrte Ameisen schließen sich nur an, wenn ausreichend Wohnraum frei ist.",
    "changelog.entry.builderUpkeepDisplay": "Der Nahrungsverbrauch wird jetzt auf der Baumeister-Karte angezeigt.",
    "changelog.entry.collapsibleNavigation": "Die Navigation lässt sich jetzt über die Mandibel-Schaltfläche ein- und ausklappen.",
    "changelog.entry.maxBuildSlot": "Die MAX-Schaltfläche ist deaktiviert, wenn der benötigte Bauplatz belegt ist.",
    "changelog.entry.goldResourceAbbreviations": "Ressourcen- und Einheiten-Kürzel werden in Anzeigen und Bezeichnungen jetzt golden hervorgehoben.",
    "tooltip.preview.ants": "Ameisen",
    "tooltip.preview.queens": "Königinnen",
    "tooltip.preview.production.food": "Nahrungsproduktion",
    "tooltip.preview.production.larvae": "Larvenproduktion",
    "tooltip.preview.consumption.food": "Nahrungsverbrauch",
    "tooltip.preview.consumption.larvae": "Larvenverbrauch",
    "tooltip.preview.housingUsed": "Wohnraum benötigt",
    "tooltip.preview.buildSpeed": "Bauzeitersparnis",
    "tooltip.preview.housingCapacity": "Zusätzlicher Wohnraum",
    "tooltip.preview.builderLimit": "Baumeisterlimit",
});


/* ---------- 007c: action tooltip controls ---------- */
I18N.register("de", {
    "status.versionUpdateAvailable": "Neue Version verfügbar! Viel Spaß mit den Neuerungen!"
});

I18N.register("de", {
    "options.tooltips": "Aktions-Tooltips",
    "options.tooltipsDescription": "Aktions-Tooltips mit Effekten, Produktionsänderungen und Kosten anzeigen",
    "changelog.entry.tooltipsUpdated": "Tooltips überarbeitet.",
    "changelog.entry.layoutUpdated": "Layout überarbeitet.",
    "changelog.entry.actionPreview": "Aktions-Tooltips zeigen jetzt die erwarteten Produktionsänderungen; die Anzeige lässt sich in den Optionen ein- und ausschalten.",
});


/* ---------- alpha-v0.00.007d ---------- */
I18N.register("de", {
});

/* ---------- Queue completion counters ---------- */
I18N.register("de", {
    "queue.progress.training": "{completed}/{total} Ausgebildet",
    "queue.progress.build": "{completed}/{total} Errichtet"
});

I18N.register("de", {
    "changelog.entry.queueProgress": "Ausbildungs- und Bauwarteschlangen zeigen jetzt den bereits abgeschlossenen Fortschritt."
});


/* ---------- Neue Erfolge und Erfolgspunkte ---------- */
I18N.register("de", {
    "achievements.cat.ep": "EP-Meilensteine",
    "achievementPoints.current": "Aktuelle Erfolgspunkte",
    "statistics.totalAchievementPoints": "Erfolgspunkte insgesamt gesammelt",
    "achievements.series.foodReserves": "Nahrungsvorräte",
    "achievements.series.larvaeReserves": "Larvenvorräte",
    "achievementPoints.reward": "+{points} EP",
    "changelog.entry.achievementPointsAdded": "Neue Erfolge und Erfolgspunkte hinzugefügt.",
    "achievement.foodReserve1000.title": "Ein gut gefüllter Vorrat",
    "achievement.foodReserve1000.locked": "Halte gleichzeitig mindestens {goal} Nahrung.",
    "achievement.foodReserve1000.unlocked": "Du hältst mindestens {goal} Nahrung.",
    "achievement.foodReserve1000.reward": "—",
    "achievement.foodReserve10000.title": "Der Nahrungsspeicher platzt",
    "achievement.foodReserve10000.locked": "Halte gleichzeitig mindestens {goal} Nahrung.",
    "achievement.foodReserve10000.unlocked": "Du hältst mindestens {goal} Nahrung.",
    "achievement.foodReserve10000.reward": "—",
    "achievement.larvaeReserve100.title": "Kleine Larvenreserve",
    "achievement.larvaeReserve100.locked": "Halte gleichzeitig mindestens {goal} Larven.",
    "achievement.larvaeReserve100.unlocked": "Du hältst mindestens {goal} Larven.",
    "achievement.larvaeReserve100.reward": "—",
    "achievement.larvaeReserve500.title": "Ein Meer aus Larven",
    "achievement.larvaeReserve500.locked": "Halte gleichzeitig mindestens {goal} Larven.",
    "achievement.larvaeReserve500.unlocked": "Du hältst mindestens {goal} Larven.",
    "achievement.larvaeReserve500.reward": "—",
    "achievement.queenCourt250.title": "Königlicher Hofstaat",
    "achievement.queenCourt250.locked": "Halte gleichzeitig mindestens {goal} Königinnen.",
    "achievement.queenCourt250.unlocked": "Du hältst mindestens {goal} Königinnen.",
    "achievement.queenCourt250.reward": "—",
    "achievement.queenEmpire500.title": "Ein Reich voller Königinnen",
    "achievement.queenEmpire500.locked": "Halte gleichzeitig mindestens {goal} Königinnen.",
    "achievement.queenEmpire500.unlocked": "Du hältst mindestens {goal} Königinnen.",
    "achievement.queenEmpire500.reward": "—",
    "achievement.collectorHarvest500.title": "Fleißige Erntehelfer",
    "achievement.collectorHarvest500.locked": "Halte gleichzeitig mindestens {goal} Pilzsammler.",
    "achievement.collectorHarvest500.unlocked": "Du hältst mindestens {goal} Pilzsammler.",
    "achievement.collectorHarvest500.reward": "—",
    "achievement.collectorHarvest1000.title": "Die große Ernte",
    "achievement.collectorHarvest1000.locked": "Halte gleichzeitig mindestens {goal} Pilzsammler.",
    "achievement.collectorHarvest1000.unlocked": "Du hältst mindestens {goal} Pilzsammler.",
    "achievement.collectorHarvest1000.reward": "—",
    "achievement.mushroomFarmSettlement500.title": "Pilzfarm-Siedlung",
    "achievement.mushroomFarmSettlement500.locked": "Errichte insgesamt {goal} Pilzfarmen.",
    "achievement.mushroomFarmSettlement500.unlocked": "Du hast insgesamt {goal} Pilzfarmen errichtet.",
    "achievement.mushroomFarmSettlement500.reward": "—",
    "achievement.mushroomFarmMetropolis1000.title": "Pilzfarm-Metropole",
    "achievement.mushroomFarmMetropolis1000.locked": "Errichte insgesamt {goal} Pilzfarmen.",
    "achievement.mushroomFarmMetropolis1000.unlocked": "Du hast insgesamt {goal} Pilzfarmen errichtet.",
    "achievement.mushroomFarmMetropolis1000.reward": "—",
    "achievement.purchasedAnts2000.title": "Ein ganzer Schwarm",
    "achievement.purchasedAnts2000.locked": "Bilde insgesamt {goal} normale Ameisen aus.",
    "achievement.purchasedAnts2000.unlocked": "Du hast insgesamt {goal} normale Ameisen ausgebildet.",
    "achievement.purchasedAnts2000.reward": "—",
    "achievement.purchasedAnts5000.title": "Eine unaufhaltsame Kolonie",
    "achievement.purchasedAnts5000.locked": "Bilde insgesamt {goal} normale Ameisen aus.",
    "achievement.purchasedAnts5000.unlocked": "Du hast insgesamt {goal} normale Ameisen ausgebildet.",
    "achievement.purchasedAnts5000.reward": "—",
    "achievement.expeditionColony2500.title": "Weitgereiste Kolonie",
    "achievement.expeditionColony2500.locked": "Schließe insgesamt {goal} Expeditionen ab.",
    "achievement.expeditionColony2500.unlocked": "Du hast insgesamt {goal} Expeditionen abgeschlossen.",
    "achievement.expeditionColony2500.reward": "—",
    "achievement.expeditionWorld5000.title": "Weltumspannende Erkundung",
    "achievement.expeditionWorld5000.locked": "Schließe insgesamt {goal} Expeditionen ab.",
    "achievement.expeditionWorld5000.unlocked": "Du hast insgesamt {goal} Expeditionen abgeschlossen.",
    "achievement.expeditionWorld5000.reward": "—",
    "achievement.criticalFortune500.title": "Meister der Glücksfälle",
    "achievement.criticalFortune500.locked": "Schließe {goal} sehr erfolgreiche Expeditionen ab.",
    "achievement.criticalFortune500.unlocked": "Du hast {goal} sehr erfolgreiche Expeditionen abgeschlossen.",
    "achievement.criticalFortune500.reward": "—",
    "achievement.criticalFortune1000.title": "Unfassbares Glück",
    "achievement.criticalFortune1000.locked": "Schließe {goal} sehr erfolgreiche Expeditionen ab.",
    "achievement.criticalFortune1000.unlocked": "Du hast {goal} sehr erfolgreiche Expeditionen abgeschlossen.",
    "achievement.criticalFortune1000.reward": "—",
    "achievement.colonyRescuer25.title": "Retter der Kolonie",
    "achievement.colonyRescuer25.locked": "Finde insgesamt {goal} verirrte Ameisen auf Expeditionen.",
    "achievement.colonyRescuer25.unlocked": "Du hast insgesamt {goal} verirrte Ameisen auf Expeditionen gefunden.",
    "achievement.colonyRescuer25.reward": "—",
    "achievement.epFirstSpark5.title": "Der erste Funke",
    "achievement.epFirstSpark5.locked": "Erreiche insgesamt {goal} Erfolgspunkte.",
    "achievement.epFirstSpark5.unlocked": "Du hast insgesamt {goal} Erfolgspunkte gesammelt.",
    "achievement.epFirstSpark5.reward": "Reiner Fortschrittsmeilenstein – keine EP-Belohnung.",
    "achievement.epMore10.title": "Es wird mehr",
    "achievement.epMore10.locked": "Erreiche insgesamt {goal} Erfolgspunkte.",
    "achievement.epMore10.unlocked": "Du hast insgesamt {goal} Erfolgspunkte gesammelt.",
    "achievement.epMore10.reward": "Reiner Fortschrittsmeilenstein – keine EP-Belohnung.",
    "achievement.epOnTrack25.title": "Auf Kurs",
    "achievement.epOnTrack25.locked": "Erreiche insgesamt {goal} Erfolgspunkte.",
    "achievement.epOnTrack25.unlocked": "Du hast insgesamt {goal} Erfolgspunkte gesammelt.",
    "achievement.epOnTrack25.reward": "Reiner Fortschrittsmeilenstein – keine EP-Belohnung.",
    "achievement.epSmallTreasure50.title": "Kleiner Schatz",
    "achievement.epSmallTreasure50.locked": "Erreiche insgesamt {goal} Erfolgspunkte.",
    "achievement.epSmallTreasure50.unlocked": "Du hast insgesamt {goal} Erfolgspunkte gesammelt.",
    "achievement.epSmallTreasure50.reward": "Reiner Fortschrittsmeilenstein – keine EP-Belohnung.",
    "achievement.epSuccessful100.title": "Erfolgsreich",
    "achievement.epSuccessful100.locked": "Erreiche insgesamt {goal} Erfolgspunkte.",
    "achievement.epSuccessful100.unlocked": "Du hast insgesamt {goal} Erfolgspunkte gesammelt.",
    "achievement.epSuccessful100.reward": "Reiner Fortschrittsmeilenstein – keine EP-Belohnung.",
    "achievement.epBigStep250.title": "Ein großer Schritt",
    "achievement.epBigStep250.locked": "Erreiche insgesamt {goal} Erfolgspunkte.",
    "achievement.epBigStep250.unlocked": "Du hast insgesamt {goal} Erfolgspunkte gesammelt.",
    "achievement.epBigStep250.reward": "Reiner Fortschrittsmeilenstein – keine EP-Belohnung.",
    "achievement.epCollector500.title": "Erfolgssammler",
    "achievement.epCollector500.locked": "Erreiche insgesamt {goal} Erfolgspunkte.",
    "achievement.epCollector500.unlocked": "Du hast insgesamt {goal} Erfolgspunkte gesammelt.",
    "achievement.epCollector500.reward": "Reiner Fortschrittsmeilenstein – keine EP-Belohnung.",
    "achievement.epLegend1000.title": "Legendenstatus",
    "achievement.epLegend1000.locked": "Erreiche insgesamt {goal} Erfolgspunkte.",
    "achievement.epLegend1000.unlocked": "Du hast insgesamt {goal} Erfolgspunkte gesammelt.",
    "achievement.epLegend1000.reward": "Reiner Fortschrittsmeilenstein – keine EP-Belohnung."
});


I18N.register("de", {
    "button.alreadyTrained": "Bereits Ausgebildet",
    "button.alreadyBuilt": "Bereits Errichtet"
});


/* ---------- Research-gated storage and brood chamber upgrades ---------- */
I18N.register("de", {
    "structure.storageUpgrade.name": "Vorratskammer-Ausbau",
    "structure.storageUpgrade.desc": "Erhöht das Nahrungslager um 10.000 je Stufe. Jede Stufe muss erforscht werden.",
    "structure.broodUpgrade.name": "Brutkammer-\nAusbau",
    "structure.broodUpgrade.desc": "Erhöht das Larvenlager um 2.500 je Stufe. Jede Stufe muss erforscht werden.",
    "structure.capacityUpgrade.target": "Ziel: Stufe {level}",
    "status.structureUpgrade.balancePending": "Kosten und Bauzeiten für dieses Upgrade werden später festgelegt.",
    "changelog.entry.storageBroodUpgrades": "Neun erforschungspflichtige Ausbaustufen für Vorratskammer und Brutkammer vorbereitet."
});


I18N.register("de", {
});


I18N.register("de", {
    "changelog.entry.unitBalanceUpdated": "Einheiten-Balance angepasst.",

    /* ---------- Forschungszentrum: Wissenschaftskette ---------- */
    "research.science.type.building": "Gebäude · Stufe {tier}",
    "research.science.type.unit": "Einheit · Stufe {tier}",
    "research.science.capacity": "Kapazität",
    "research.science.cost.build": "Baukosten",
    "research.science.cost.training": "Ausbildungskosten",
    "research.science.production.building": "Gebäudeproduktion",
    "research.science.freePlaces": "Freie Plätze",
    "research.science.consumptionLabel": "Verbrauch",
    "research.science.requiredSchoolPlace": "Benötigter Schulplatz",
    "research.science.school.name": "Schule",
    "research.science.school.desc": "Bildet neue Schüler aus und schafft Ausbildungsplätze.",
    "research.science.school.capacity": "Schülerplätze pro Gebäude",
    "research.science.school.production": "0 RP/s",
    "research.science.school.action": "Schule bauen",
    "research.science.university.name": "Universität",
    "research.science.university.desc": "Produziert Forschungspunkte und bildet Studenten aus.",
    "research.science.university.capacity": "Studentenplätze pro Gebäude",
    "research.science.university.production": "+0,1 RP/s",
    "research.science.university.action": "Universität bauen",
    "research.science.lab.name": "Labor",
    "research.science.lab.desc": "Ein spezialisiertes Gebäude für die höchste Ausbildungsstufe.",
    "research.science.lab.capacity": "Professorenplätze pro Gebäude",
    "research.science.lab.production": "+0,3 RP/s",
    "research.science.lab.action": "Labor bauen",
    "research.science.pupil.name": "Schüler",
    "research.science.pupil.desc": "Deine erste direkte Quelle für Forschungspunkte.",
    "research.science.pupil.productionLabel": "Produktion pro Schüler",
    "research.science.pupil.production": "+0,1 RP/s",
    "research.science.pupil.cost": "Ameisen · Nahrung",
    "research.science.pupil.action": "Schüler ausbilden",
    "research.science.pupil.hint": "Benötigt einen freien Platz in einer Schule.",
    "research.science.student.name": "Studenten",
    "research.science.student.desc": "Vertiefen das Wissen und steigern die RP-Produktion.",
    "research.science.student.productionLabel": "Produktion pro Student",
    "research.science.student.production": "+0,2 RP/s",
    "research.science.student.cost": "RP · Nahrung · Schüler",
    "research.science.student.action": "Studenten ausbilden",
    "research.science.student.hint": "Benötigt freie Plätze an einer Universität.",
    "research.science.professor.name": "Professoren",
    "research.science.professor.desc": "Die erfahrensten Köpfe deines Ameisenreichs.",
    "research.science.professor.productionLabel": "Produktion pro Professor",
    "research.science.professor.production": "+0,5 RP/s",
    "research.science.professor.cost": "RP · Nahrung · Studenten",
    "research.science.professor.action": "Professoren ausbilden",
    "research.science.professor.hint": "Benötigt freie Plätze in einem Labor.",
});


/* ---------- Research page: complete localization ---------- */
I18N.register("de", {
});

/* ---------- Batch completion summaries ---------- */
I18N.register("de", {
    "status.unit.batchCompleted": "{count}× {unit} wurden ausgebildet.",
    "status.build.batchCompleted": "{count}× {structure} wurden errichtet."
});

/* ---------- alpha-v0.00.007e ---------- */
I18N.register("de", {
    "tooltip.preview.quantity": "Menge: {quantity}×",
    "changelog.entry.maxPreviewQuantity": "Verschiedene Anzeigefehler behoben.",
    "changelog.entry.achievementLogGold": "Erfolgsmeldungen im Logbuch werden jetzt in der goldenen Erfolgsfarbe angezeigt.",
    "changelog.entry.achievementLogDetails": "Ein Klick auf einen Erfolg im Logbuch öffnet seine Beschreibung und Belohnung in einem zentrierten Popup.",
    "changelog.entry.queenCostHousingRebalance": "Königinnenkosten überarbeitet: Die erste Königin kostet 1 Ameise und 250 Nahrung, die zweite 3 Ameisen und 500 Nahrung. Ab der dritten Königin steigen die Kosten jeweils um 2 Ameisen und 2,5 % Nahrung. Königinnen benötigen jetzt 5 Wohnplätze, Pilzsammler 3.",
    "changelog.entry.queenBatchDisabled": "Balanceänderungen an Einheiten und Gebäuden.",
    "changelog.entry.achievementCardsGold": "Freigeschaltete Erfolge erscheinen als vollständige dunkle Karten mit goldenem Rahmen.",
    "changelog.entry.cardHintIcons": "Hinweise unter Karten erhalten ein goldenes Ausrufezeichen.",
    "changelog.entry.newResources": "NEUE RESSOURCEN! Holz (W) und Forschungspunkte (RP) vorbereitend implementiert.",
    "changelog.entry.researchPreparation": "NEUE FUNKTION! Forschungsvorbereitungen implementiert.",
    "changelog.entry.woodChamber": "Holzkammer hinzugefügt: erhöht die Holzkapazität auf 7.500 W und kann weiter ausgebaut werden.",
    "changelog.entry.expeditionNoHousingLog": "Expeditionslog verbessert.",
    "changelog.entry.expeditionPreparation": "NEUE EXPEDITIONEN! Holzexpedition und Forschungsexpedition vorbereitend implementiert.",
});


/* ---------- Research action button ---------- */
I18N.register("de", {
    "research.startButton": "Forschung starten",
    "research.startTooltip": "Kommt bald!",
    "research.startAriaLabel": "Forschung starten – Kommt bald!"
});


/* ---------- Shared structure-upgrade category research ---------- */
I18N.register("de", {
    "status.structureUpgrades.unlocked": "Strukturupgrades freigeschaltet!",
    "changelog.entry.structureUpgradeResearch": "Neue Forschung zur Freischaltung der gesamten Kategorie „Strukturupgrades“ vorbereitet."
});


/* ---------- alpha-v0.00.007f ---------- */
I18N.register("de", {
    "changelog.entry.woodWarden": "Holzwart hinzugefügt. Vorratshüterin, Groß-Amme und Holzwart benötigen jetzt alle drei Lagerkammern."
});


/* ---------- Waldläufer und Holzfäller-Erfolge ---------- */
I18N.register("de", {
    "unit.woodRanger.name": "Waldläufer",
    "unit.woodRanger.desc": "Einmalige Eliteeinheit. Erforderlich für manuell gestartete Holzexpeditionen.",
    "status.woodRanger.trained": "Der Waldläufer wird ausgebildet.",
    "achievement.woodcuttersHutOne.title": "Der erste Holzfäller",
    "achievement.woodcuttersHutOne.locked": "Baue deine erste Holzfällerhütte.",
    "achievement.woodcuttersHutOne.unlocked": "Die erste Holzfällerhütte wurde errichtet.",
    "achievement.woodcuttersHutOne.reward": "Belohnung: +5 % Holzproduktion.",
    "achievement.woodcuttersHutTen.title": "Holzfäller-Siedlung",
    "achievement.woodcuttersHutTen.locked": "Baue 10 Holzfällerhütten.",
    "achievement.woodcuttersHutTen.unlocked": "10 Holzfällerhütten wurden errichtet.",
    "achievement.woodcuttersHutTen.reward": "Belohnung: +10 % Holzproduktion.",
    "achievement.woodcuttersHutTenBonus.title": "Holzfäller-Siedlung",
    "achievement.woodcuttersHutTenBonus.locked": "Baue 10 Holzfällerhütten.",
    "achievement.woodcuttersHutTenBonus.unlocked": "10 Holzfällerhütten wurden errichtet.",
    "achievement.woodcuttersHutTenBonus.reward": "Belohnung: +10 % Holzproduktion.",
    "achievement.woodcuttersHutFive.title": "Holzfäller-Trupp",
    "achievement.woodcuttersHutFive.locked": "Baue 5 Holzfällerhütten.",
    "achievement.woodcuttersHutFive.unlocked": "5 Holzfällerhütten wurden errichtet.",
    "achievement.woodcuttersHutFive.reward": "Belohnung: +5 % Holzproduktion.",
    "achievement.woodcuttersHutFifteen.title": "Holzfäller-Dorf",
    "achievement.woodcuttersHutFifteen.locked": "Baue 15 Holzfällerhütten.",
    "achievement.woodcuttersHutFifteen.unlocked": "15 Holzfällerhütten wurden errichtet.",
    "achievement.woodcuttersHutFifteen.reward": "Belohnung: +10 % Holzproduktion.",
    "achievement.woodcuttersHutTwentyFive.title": "Waldläufer-Freigabe",
    "achievement.woodcuttersHutTwentyFive.locked": "Baue 25 Holzfällerhütten.",
    "achievement.woodcuttersHutTwentyFive.unlocked": "25 Holzfällerhütten wurden errichtet.",
    "achievement.woodcuttersHutTwentyFive.reward": "Belohnung: Waldläufer freigeschaltet.",
    "achievement.woodcuttersHutFifty.title": "Holzfäller-Gemeinschaft",
    "achievement.woodcuttersHutFifty.locked": "Baue 50 Holzfällerhütten.",
    "achievement.woodcuttersHutFifty.unlocked": "50 Holzfällerhütten wurden errichtet.",
    "achievement.woodcuttersHutFifty.reward": "Belohnung: +20 % Holzproduktion.",
    "achievement.woodcuttersHutSeventyFive.title": "Holzfäller-Forst",
    "achievement.woodcuttersHutSeventyFive.locked": "Baue 75 Holzfällerhütten.",
    "achievement.woodcuttersHutSeventyFive.unlocked": "75 Holzfällerhütten wurden errichtet.",
    "achievement.woodcuttersHutSeventyFive.reward": "Belohnung: +25 % Holzproduktion.",
    "achievement.woodcuttersHutHundred.title": "Holzfäller-Imperium",
    "achievement.woodcuttersHutHundred.locked": "Baue 100 Holzfällerhütten.",
    "achievement.woodcuttersHutHundred.unlocked": "100 Holzfällerhütten wurden errichtet.",
    "achievement.woodcuttersHutHundred.reward": "Belohnung: +25 % Holzproduktion.",
    "achievements.series.woodcuttersHuts": "Holzfällerhütten"
});


/* ---------- Wood expedition ---------- */
I18N.register("de", {
    "expedition.woodTitle": "Holzexpedition",
    "expedition.woodText": "Deine Ameisen erkunden die Umgebung und bringen mit etwas Glück\nwertvolles Holz zurück.",
    "expedition.woodStart": "Auf Expedition Gehen (5 min)",
    "expedition.woodLocked": "Waldläufer benötigt",
    "status.woodExpedition.running": "Auf Expedition",
    "status.woodExpedition.started": "Der Waldläufer ist auf Holzexpedition.",
    "status.woodExpedition.needAchievement": "Die Holzexpedition wird erst nach dem Erfolg für 25 Holzfällerhütten freigeschaltet.",
    "status.woodExpedition.needRanger": "Für eine Holzexpedition benötigst du einen Waldläufer.",
    "status.woodExpedition.success": "Holzexpedition erfolgreich: Du erhältst {amount} Holz.{finds}",
    "status.woodExpedition.verySuccess": "Holzexpedition sehr erfolgreich: Du erhältst {amount} Holz.{finds}",
    "status.woodExpedition.misfortune": "Unglück auf der Holzexpedition: Du konntest nur {amount} Holz retten.{finds}",
    "status.woodExpedition.hiddenWood": "Versteckter Holzvorrat entdeckt: zusätzlich {amount} Holz!",
    "status.woodExpedition.rareMushroom": "Seltener Pilz gefunden! Insgesamt {count} Pilze: +{bonus} % auf die F-Produktion der Pilzfarmen.",
    "status.woodExpedition.woodcuttersHutUpgrade": "Holzveredeltes Fundstück entdeckt! Insgesamt {count} Fundstücke: +{bonus} % auf die Holzproduktion der Holzfällerhütten."
});


/* ---------- Dynamic prerequisite labels and research-point tooltip ---------- */
I18N.register("de", {
    "status.build.needBuilder": "{count} Baumeister benötigt!",
    "status.requires.research": "Forschung benötigt!",
    "status.requires.broodChamber": "Brutkammer benötigt!",
    "status.requires.constructionChamber": "Baukammer benötigt!",
    "status.requires.structure": "{structure} benötigt!",
    "tooltip.preview.production.researchPoints": "Forschungspunkte"
});


I18N.register("de", {
    "achievement.initialEducation.title": "Anfängliche Bildung",
    "achievement.initialEducation.locked": "Errichte deine erste Schule.",
    "achievement.initialEducation.unlocked": "Errichte die erste Schule.",
    "achievement.initialEducation.reward": "Belohnung: +100 RP",
    "achievements.series.researchBuildings": "Gebäude"
});


/* ---------- Research skill tree ---------- */
I18N.register("de", {
    "research.tree.eyebrow": "TECHNOLOGIEBAUM",
    "research.tree.title": "Forschungsbaum",
    "research.tree.subtitle": "Entdecke neue Wege für die Entwicklung deiner Kolonie.",
    "research.tree.points": "Verfügbare Forschungspunkte",
    "research.tree.trialTitle": "Probierforschung",
    "research.tree.trialDesc": "Der erste Schritt in die Welt der Forschung.",
    "research.tree.betterEducationTitle": "Bessere Bildung",
    "research.tree.betterEducationDesc": "Schaltet pro Abschluss eine weitere Schule frei.",
    "research.tree.studentsTitle": "Schüler",
    "research.tree.studentsDesc": "Der Anfang einer wissenschaftlichen Gemeinschaft.",
    "research.tree.footer": "Weitere Technologien werden nach und nach im Forschungsbaum ergänzt.",
    "research.tree.completed": "Erforscht",
    "research.tree.remaining": "Verbleibend:",
    "research.tree.anotherRunning": "Andere Forschung läuft bereits",
    "research.tree.requiresTrial": "Benötigt Probierforschung",
    "research.tree.notEnough": "Nicht genügend Ressourcen",
    "research.tree.startResearch": "Forschung starten",
    "research.tree.close": "Forschungsbaum schließen",
    "research.tree.universityTitle": "Universität",
    "research.tree.universityDesc": "Ein Ort für die vertiefte Ausbildung.",
    "research.tree.universityStudentsTitle": "Studenten",
    "research.tree.universityStudentsDesc": "Die Schüler werden zu Studenten.",
    "research.tree.continuingEducationTitle": "Fortführende Bildung",
    "research.tree.continuingEducationDesc": "Schaltet pro Abschluss eine weitere Universität frei.",
    "research.tree.laboratoryTitle": "Labor",
    "research.tree.laboratoryDesc": "Einrichtung für praktische Forschung.",
    "research.tree.professorsTitle": "Professoren",
    "research.tree.professorsDesc": "Erfahrene Forscher leiten die Wissenschaft.",
    "research.tree.educationExpertTitle": "Bildungsexperte",
    "research.tree.educationExpertDesc": "Schaltet pro Abschluss ein weiteres Labor frei.",
    "research.tree.postgraduateSupportTitle": "Nachschulische Förderung",
    "research.tree.postgraduateSupportDesc": "Erhöht die Schülerkapazität jeder Schule um 5 Plätze.",
    "research.tree.academicSupportTitle": "Akademische Förderung",
    "research.tree.academicSupportDesc": "Erhöht die Studentenkapazität jeder Universität um 5 Plätze.",
    "research.tree.scientificSupportTitle": "Wissenschaftliche Förderung",
    "research.tree.scientificSupportDesc": "Erhöht die Professorkapazität jedes Labors um 5 Plätze.",
    "research.tree.libraryTitle": "Bibliothek",
    "research.tree.libraryDesc": "Wissen wird gesammelt und bewahrt.",
    "research.tree.librarianTitle": "Bibliothekar",
    "research.tree.librarianDesc": "Verwaltet das Wissen der Bibliothek.",
    "research.tree.unknownTitle": "???",
    "research.tree.unknownDesc": "Ein neuer Forschungszweig wird später festgelegt.",
    "research.tree.requires": "Benötigt:",
    "research.tree.costPending": "Kosten noch offen",
    "research.tree.placeholderPending": "Wird später festgelegt",
});

/* ---------- Storage keeper research branches ---------- */
I18N.register("de", {
    "research.tree.storageKeeper": "Vorratshüterin",
    "research.tree.grandNurse": "Groß-Amme",
    "research.tree.woodWarden": "Holzwart",
    "research.tree.food": "Nahrung",
    "research.tree.larvae": "Larven",
    "research.tree.wood": "Holz",
    "research.tree.storageBranchstorageKeeper": "Nahrung",
    "research.tree.storageBranchgrandNurse": "Larven",
    "research.tree.storageBranchwoodWarden": "Holz",
    "research.tree.storageUpgradeTitle": "{unit} {number} – Verbesserung {level}/10",
    "research.tree.storageUpgradeDesc": "+10 % Lagerkapazität für diese Einheit.",
    "research.tree.storageUnlockTitle": "{unit} {number} freischalten",
    "research.tree.storageUnlockDesc": "Schaltet die Ausbildung einer weiteren Einheit frei.",
    "research.tree.storageFinalTitle": "{resource}lager verdoppeln",
    "research.tree.storageFinalDesc": "Verdoppelt die gesamte Lagerkapazität dieses Bereichs.",
    "research.tree.storageRequiresUnit": "Benötigt: {number}. {unit} ausgebildet"
});


I18N.register("de", {
    "research.tree.storageLevel": "Stufe {level}/{max}"
});


/* Planned research tree branches */
I18N.register("de", {
    "research.tree.housingChamber": "Wohnkammer-Ausbau",
    "research.tree.storageChamber": "Vorratskammer-Ausbau",
    "research.tree.broodChamber": "Brutkammer-Ausbau",
    "research.tree.woodChamber": "Holzkammer-Ausbau",
    "research.tree.constructionChamber": "Baukammer",
    "research.tree.plannedResearchDesc": "Dieser Forschungsplatz wird später mit Kosten und Wirkung festgelegt.",
    "research.tree.constructionChamberResearchDesc": "Schaltet eine weitere Baukammer und damit einen weiteren Baumeisterplatz frei.",
    "research.tree.builderEfficiency": "Baumeister-Effizienz",
    "research.tree.builderEfficiencyResearchDesc": "Erhöht die Bauzeitreduktion je Baumeister um 0,1 Prozentpunkte pro Stufe (maximal 7,5 %).",
    "research.tree.structureUpgradesUnlockTitle": "Strukturupgrades freischalten"
});


/* Missing tooltip and statistics translations */
I18N.register("de", {
    "tooltip.preview.production.wood": "Holzproduktion",
    "tooltip.preview.consumption.wood": "Holzverbrauch",
    "statistics.unit.hour": "Stunde",
    "statistics.unit.day": "Tag"
});


/* Plural forms for statistics duration */
I18N.register("de", {
    "statistics.unit.hourPlural": "Stunden",
    "statistics.unit.dayPlural": "Tage"
});


I18N.register("de", {
    "structure.royalChamber.special": "Erzeugt alle 5 Minuten 1 Königin, sofern Wohnraum frei ist.",
    "card.stat.queenProductionBonus": "Larvenproduktionsbonus",
    "card.stat.woodUpkeep": "Holzverbrauch",
    "card.stat.specialBonus": "Besonderer Bonus",
    "button.develop": "Ausbauen"
});


I18N.register("de", {
    "status.queenChamber.queenProduced": "Die Königinnenkammer hat eine Königin hervorgebracht!"
});

/* Collector achievement milestones: rewards apply to Mushroom Farm production. */
I18N.register("de", {
    "achievement.collector5.title": "Pilzsammler-Neuling",
    "achievement.collector5.locked": "5 Pilzsammler besitzen",
    "achievement.collector5.unlocked": "5 Pilzsammler besitzen",
    "achievement.collector5.reward": "Erhöht die Pilzfarm-Produktion dauerhaft um +2,5 %; addiert sich mit weiteren Sammler-Erfolgen.",
    "achievement.collector10.title": "Pilzsammler-Pionier",
    "achievement.collector10.locked": "10 Pilzsammler besitzen",
    "achievement.collector10.unlocked": "10 Pilzsammler besitzen",
    "achievement.collector10.reward": "Erhöht die Pilzfarm-Produktion dauerhaft um +2,5 %; addiert sich mit weiteren Sammler-Erfolgen.",
    "achievement.collector15.title": "Pilzsammler-Ausbau",
    "achievement.collector15.locked": "15 Pilzsammler besitzen",
    "achievement.collector15.unlocked": "15 Pilzsammler besitzen",
    "achievement.collector15.reward": "Erhöht die Pilzfarm-Produktion dauerhaft um +5 %; addiert sich mit weiteren Sammler-Erfolgen.",
    "achievement.collector25.title": "Pilzsammler-Spezialist",
    "achievement.collector25.locked": "25 Pilzsammler besitzen",
    "achievement.collector25.unlocked": "25 Pilzsammler besitzen",
    "achievement.collector25.reward": "Erhöht die Pilzfarm-Produktion dauerhaft um +5 %; addiert sich mit weiteren Sammler-Erfolgen.",
    "achievement.collector50.title": "Pilzsammler-Meister",
    "achievement.collector50.locked": "50 Pilzsammler besitzen",
    "achievement.collector50.unlocked": "50 Pilzsammler besitzen",
    "achievement.collector50.reward": "Erhöht die Pilzfarm-Produktion dauerhaft um +7,5 %; addiert sich mit weiteren Sammler-Erfolgen.",
    "achievement.collector75.title": "Pilzsammler-Großmeister",
    "achievement.collector75.locked": "75 Pilzsammler besitzen",
    "achievement.collector75.unlocked": "75 Pilzsammler besitzen",
    "achievement.collector75.reward": "Erhöht die Pilzfarm-Produktion dauerhaft um +7,5 %; addiert sich mit weiteren Sammler-Erfolgen.",
    "achievement.collector100.title": "Pilzsammler-Experte",
    "achievement.collector100.locked": "100 Pilzsammler besitzen",
    "achievement.collector100.unlocked": "100 Pilzsammler besitzen",
    "achievement.collector100.reward": "Erhöht die Pilzfarm-Produktion dauerhaft um +10 %; addiert sich mit weiteren Sammler-Erfolgen.",
    "achievement.collector250.title": "Pilzsammler-Legende",
    "achievement.collector250.locked": "250 Pilzsammler besitzen",
    "achievement.collector250.unlocked": "250 Pilzsammler besitzen",
    "achievement.collector250.reward": "Erhöht die Pilzfarm-Produktion dauerhaft um +10 %; addiert sich mit weiteren Sammler-Erfolgen."
});


/* Queen Chamber achievement milestones */
I18N.register("de", {
    "achievements.series.queenChamber": "Königinnenkammer",
    "achievement.queenChamberFive.title": "Erste Erweiterung",
    "achievement.queenChamberFive.locked": "Königinnenkammer auf Stufe {goal} ausbauen",
    "achievement.queenChamberFive.unlocked": "Königinnenkammer auf Stufe {goal} ausgebaut",
    "achievement.queenChamberFive.reward": "Belohnung: +5 % Larvenproduktion (additiv).",
    "achievement.queenChamberTen.title": "Königlicher Ausbau",
    "achievement.queenChamberTen.locked": "Königinnenkammer auf Stufe {goal} ausbauen",
    "achievement.queenChamberTen.unlocked": "Königinnenkammer auf Stufe {goal} ausgebaut",
    "achievement.queenChamberTen.reward": "Belohnung: +5 % Larvenproduktion (additiv).",
    "achievement.queenChamberTwenty.title": "Wachsende Königinnenkammer",
    "achievement.queenChamberTwenty.locked": "Königinnenkammer auf Stufe {goal} ausbauen",
    "achievement.queenChamberTwenty.unlocked": "Königinnenkammer auf Stufe {goal} ausgebaut",
    "achievement.queenChamberTwenty.reward": "Belohnung: +10 % Larvenproduktion (additiv).",
    "achievement.queenChamberThirty.title": "Königliche Gemächer",
    "achievement.queenChamberThirty.locked": "Königinnenkammer auf Stufe {goal} ausbauen",
    "achievement.queenChamberThirty.unlocked": "Königinnenkammer auf Stufe {goal} ausgebaut",
    "achievement.queenChamberThirty.reward": "Belohnung: +10 % Larvenproduktion (additiv).",
    "achievement.queenChamberFifty.title": "Königliche Residenz",
    "achievement.queenChamberFifty.locked": "Königinnenkammer auf Stufe {goal} ausbauen",
    "achievement.queenChamberFifty.unlocked": "Königinnenkammer auf Stufe {goal} ausgebaut",
    "achievement.queenChamberFifty.reward": "Belohnung: +15 % Larvenproduktion (additiv).",
    "achievement.queenChamberSeventyFive.title": "Königlicher Palast",
    "achievement.queenChamberSeventyFive.locked": "Königinnenkammer auf Stufe {goal} ausbauen",
    "achievement.queenChamberSeventyFive.unlocked": "Königinnenkammer auf Stufe {goal} ausgebaut",
    "achievement.queenChamberSeventyFive.reward": "Belohnung: +15 % Larvenproduktion (additiv).",
    "achievement.queenChamberHundred.title": "Königinnen-Sanktum",
    "achievement.queenChamberHundred.locked": "Königinnenkammer auf Stufe {goal} ausbauen",
    "achievement.queenChamberHundred.unlocked": "Königinnenkammer auf Stufe {goal} ausgebaut",
    "achievement.queenChamberHundred.reward": "Belohnung: +15 % Larvenproduktion (additiv).",
});
