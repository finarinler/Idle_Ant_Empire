# Queen

**Category:** Basic unit · **Housing:** 5 · **Maximum:** Unlimited

## Role
Queens produce larvae continuously and consume food. Larvae are used for further recruitment, construction and other colony actions.

## Training costs and duration
- **Duration:** 15 seconds.
- **Queen #1:** 250 food, 1 ant, 0 larvae.
- **Queen #2:** 500 food, 3 ants, 8 larvae.
- **From queen #3:** food = 500 × 1.025^(current queen count − 1); ants = 2 × current queen count + 1; larvae = ant cost + 5.
- The next cost uses the current queen count. If a queen is spent or lost, the next recruitment cost is recalculated from the remaining count.

## Production and upkeep
- **Base production:** 0.1 larvae/s per living queen.
- **Food upkeep:** 1.0 food/s per queen.
- **Death refund:** 10 food.

## Larva production bonuses
All percentage bonuses below are additive and apply to the base production:
- Small Ant State: +5%.
- Queen Colony milestones: +10%, +15%, +20% and +25% at 10, 25, 50 and 100 queens.
- Queen Chamber: +1 percentage point per level through level 50, then +2 percentage points per level from 51 to 100. Maximum: +150%.
- Starter bonus: the first ten manually purchased queens receive +10%, +9%, +8% … down to +1%. Purchases after the tenth receive 0%. Each bonus belongs to that queen and disappears if she is spent or lost. The active starter bonuses are averaged across the current queen population.
- Queens produced by the level-100 Queen Chamber receive no starter bonus.

**Calculation:** living queens × 0.1 larvae/s × (1 + sum of achievement bonuses + Queen Chamber bonus + average active starter bonus).

## Housing
Every queen occupies 5 housing places. A queen cannot be trained if the colony cannot reserve those places for her.
