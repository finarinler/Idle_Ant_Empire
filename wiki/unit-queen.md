# Queen

**Category:** Basic unit · **Housing:** 5 · **Maximum:** no configured cap

## Role
Queens are the colony's primary larva producers and consume food continuously.

## Recruitment
- **Training time:** 15 seconds.
- Queen 1: 250 food, 1 ant, 0 larvae.
- Queen 2: 500 food, 3 ants, 8 larvae.
- From queen 3 onward: food cost = 500 × 1.025^(current queens − 1); ant cost = 2 × current queens + 1; larva cost = ant cost + 5.
- The current queen count is used for the next price. If a queen is spent or otherwise removed, the next price is recalculated from the remaining count.

## Production and upkeep
- Base production: **0.1 larvae/s per living queen**.
- Food upkeep: **1.0 food/s per queen**.
- Death refund: 10 food.

## Production bonuses
Queen production bonuses are additive percentage points applied to the base production:
- Queen Chamber: +1 percentage point per level through level 50, then +2 points per level from 51 to 100; +150% at level 100.
- Queen-colony achievements: their registered production bonuses.
- First-ten-queen starter bonuses: attached to the identity of the purchased queen; they do not transfer when that queen is spent or lost.
- Final production = queens × 0.1 larvae/s × (1 + sum of active additive bonuses).

The Queen Chamber's level-100 special effect is separate: it creates one additional queen every five minutes when free queen housing exists. Its timer pauses while no queen housing is available.
