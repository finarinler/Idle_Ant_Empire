/* =========================
    Holzfällerhütte (Definition)
    Produziert dauerhaft 0,1 Holz pro Sekunde je Hütte.
    Die Grundproduktion bleibt fest und kann später durch Forschung erhöht werden.
    Baukosten, Bauzeit und Baumeisterstaffel entsprechen der Pilzfarm.
========================= */

StructureRegistry.register({
    id: "woodcutters-hut",
    nameKey: "structure.woodcuttersHut.name",
    store: { section: "structures", key: "woodcuttersHutCount" },

    production: [{ resource: "wood", rate: BALANCE.woodcuttersHut.woodPerSecond }],

    build: {
        requiresBuilder: BALANCE.provisional.requiresBuilder.woodcuttersHut,
        getInfo: () =>
        {
            const nextHut = GameState.structures.woodcuttersHutCount + 1;
            const seconds = BALANCE.getCountBasedSeconds(nextHut, BALANCE.provisional.structureBuildSecondsByCount);
            return { cost: BALANCE.getBasicStructureBuildCost("woodcutters-hut", nextHut), seconds };
        }
    }
});
