# Game mechanics

## Production and upkeep

Production and consumption rates are expressed per second. Unit survival upkeep is generally charged continuously while the unit is present and the relevant ability is enabled. Some units have toggle-dependent upkeep.

## Queen larva production

- Base production: 0.1 larvae/s per living queen.
- Queen Chamber bonus is additive with the other queen-production bonuses.
- Queen Chamber level 1–50 adds 1 percentage point per level.
- Level 51–100 adds 2 percentage points per level.
- Level 100 therefore grants +150% (2.5× base output before other bonuses).
- Achievement and first-queen starter bonuses can add further production bonuses.
- The level-100 Queen Chamber special effect creates one queen every five minutes when free queen housing exists; the timer pauses when housing is unavailable.

## Builder time reduction

- Each builder reduces construction time by 5% by default.
- Up to 10 builders can be recruited, limited by built Construction Chambers.
- Builder Efficiency research adds 0.1 percentage points per level per builder, up to 25 levels.
- Maximum reduction: 7.5% × 10 = 75%.
- Research and construction times are reduced according to the number of builders assigned to the project. Actual assignment and project rules are handled by the economy system.

## Storage capacity effects

Storage specialist effects are multiplicative capacity effects: each Storage Keeper doubles food capacity, each Grand Nurse doubles larva capacity, and each Wood Warden doubles wood capacity. They do not directly increase production.

## Brood Expert hatching

A Brood Expert converts one larva into one ant. Only one ant hatches at a time. Hatching waits if there is no free housing. Hatching time decreases with the number of Brood Experts, down to 3 seconds at five experts.

## Construction and upgrades

Many construction costs and times are dynamic:
- Building number can affect basic building costs and build time.
- Builder count affects construction time.
- Upgrade costs may sum several intervening levels when levels are skipped.
- The Queen Chamber uses a fixed cost row for the target level; its upkeep changes only when the upgrade completes and the new level becomes active.

## Offline behaviour

Regular expeditions do not progress offline. Other offline progression rules should be documented only after checking the relevant game-loop and persistence implementation.
