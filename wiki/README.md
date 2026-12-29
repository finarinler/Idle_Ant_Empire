# Idle Ant Empire Wiki

Welcome to the public reference for **Idle Ant Empire**. This wiki documents the implemented game systems with developer-level detail: costs, production, upkeep, capacity, timers, unlock conditions and formulas.

> **Version scope:** This documentation is based on the `work` branch at the time this wiki was created. The live game may differ until changes are released.

## Website

Open [index.html](index.html) to use the browser-based wiki. It provides responsive navigation, in-page articles and a search across the Markdown reference pages. The Markdown files remain the editable source of each article.

The website is static and requires no build step or server-side framework. When published through GitHub Pages, the wiki is available from the repository's `/wiki/` path.

## Contents

- [Units](units.md) — 10 individual unit articles
- [Buildings](buildings.md) — 11 individual building articles
- [Buildings](buildings.md)
- [Research](research.md) — 7 research-topic articles
- [Achievements](achievements.md) — 59 individual achievement articles
- [Resources](resources.md)
- [Expeditions](expeditions.md)
- [Game mechanics](mechanics.md)
- [Balance and accuracy notes](accuracy.md)

## Reading the numbers

- Rates are shown per second unless stated otherwise.
- Costs describe the next recruitment, construction or upgrade unless a fixed cost is explicitly stated.
- **Implemented** means the value or rule is present in the current game code.
- **Provisional** means the value is explicitly marked provisional in the balance configuration and may change.
- Dynamic prices depend on the current owned count or target level. The formulas and progression rules are documented instead of pretending there is one universal price.

## Documentation policy

The game code is the source of truth. When a mechanic changes, update the corresponding wiki page in the same development cycle. Avoid copying values from old screenshots or outdated balance sheets without checking the current implementation.

This is a gameplay reference, not a promise that every value is final. See [accuracy notes](accuracy.md) for known provisional systems and documentation gaps.
