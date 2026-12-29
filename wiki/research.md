# Research

## Individual research pages

- [Research foundations and core progression](research-foundations.md)
- [Construction Chamber unlock chain](research-construction-chambers.md)
- [Builder Efficiency](research-builder-efficiency.md)
- [Food storage specialization](research-food-storage.md)
- [Larva storage specialization](research-larva-storage.md)
- [Wood storage specialization](research-wood-storage.md)
- [Structure upgrade research and placeholders](research-structure-upgrades.md)


Research consumes Research Points (RP) and takes real time. The research tree defines prerequisites and unlocks. Only one research node can be active at a time.

## Research buildings and RP production

| Building | Maximum | RP/s per building |
|---|---:|---:|
| Research School | 20 | 0 |
| University | 10 | 0.1 |
| Research Laboratory | 5 | 0.3 |

The school is a progression/building unlock and does not generate RP in the current configuration. Universities and laboratories generate RP continuously while built.

## Construction Chamber research chain

The construction branch contains nine sequential chamber unlocks:
- Construction Chamber +1 through +9.
- Each unlocks one additional construction chamber, up to 10 total.
- Each node currently costs 25 RP and takes 60 seconds.
- The first node requires Trial Research; each later node requires the previous chamber node.
- The chambers still need to be constructed after they are unlocked.

## Builder Efficiency

The tenth node in the construction chain is **one repeatable research node**, not 25 separate nodes.
- Prerequisite: Construction Chamber +9.
- Maximum research level: 25.
- Cost per level: 25 RP.
- Duration per level: 60 seconds.
- Effect: +0.1 percentage points of build-time reduction per builder per level.
- Base reduction: 5% per builder.
- Maximum after 25 levels: 7.5% per builder; 75% with 10 builders.

## Capacity specialization branches

The tree contains specialization branches for:
- Food storage (Storage Keeper unlocks and upgrades).
- Larva storage (Grand Nurse unlocks and upgrades).
- Wood storage (Wood Warden unlocks and upgrades).

These branches progressively unlock additional elite-unit slots and unit improvements. The final specialization node doubles the corresponding storage capacity. Exact node-by-node values and any placeholder nodes should be checked against the live tree before treating them as fully active.

## Structure upgrade research

A structure-upgrade hub leads to upgrade branches for:
- Housing Chamber
- Storage Room
- Brood Chamber
- Wood Chamber

Some of these nodes are currently placeholders or gated progression. A placeholder is not an available gameplay effect.

## Other research

The tree also contains Trial Research, student/scientist progression and research-building unlocks. Research effects should be described only when the corresponding node has a live completion effect; a visible node or placeholder does not by itself prove a gameplay bonus.

See [accuracy notes](accuracy.md) for known documentation boundaries.
