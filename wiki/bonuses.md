# Production and Capacity Bonuses

Bonuses are calculated separately for each system. Some milestones replace lower milestones; others add together. The distinction matters when calculating final output.

## Queen larva production

All Queen larva-production bonuses are additive percentage points applied to the base rate of 0.1 larvae/s per Queen.

| Bonus category | Bonus |
|---|---:|
| Small Ant State (5 Queens) | +5% |
| Queen Colony (10 Queens) | +10% |
| Growing Queen Colony (25 Queens) | +15% |
| Queen Dominion (50 Queens) | +20% |
| Queen Dynasty (100 Queens) | +25% |
| Queen Chamber stage 1–50 | +1 percentage point per stage |
| Queen Chamber stage 51–100 | +2 percentage points per stage |

The five Queen achievement bonuses add together, for **+75%** when all are unlocked. Queen Chamber adds up to another **+150%** at stage 100.

### Queen starter bonus
The first ten manually purchased Queens receive individual bonuses:
| Purchase number | Bonus |
|---:|---:|
| 1 | +10% |
| 2 | +9% |
| 3 | +8% |
| 4 | +7% |
| 5 | +6% |
| 6 | +5% |
| 7 | +4% |
| 8 | +3% |
| 9 | +2% |
| 10 | +1% |
| 11+ | 0% |

The active starter bonuses are summed and divided by the current Queen count. The resulting average is added to the Queen production bonus. A Queen created by the level-100 Queen Chamber has no starter bonus. Spending or losing a Queen removes a starter-bonus entry from the active Queen roster.

**Final formula:**

`Queens × 0.1 larvae/s × (1 + achievement bonuses + Queen Chamber bonus + average active starter bonus)`

## Mushroom Farm food production

Mushroom Farm bonuses are additive:
- **Mushroom Farm achievements:** all eight milestones add together: +2.5% at 5 farms, +5% at 10, +7.5% at 15, +10% at 25, +12.5% at 50, +15% at 75, +20% at 100 and +25% at 250. Total: **+97.5%**.
- **Collectors:** each currently owned Collector adds +0.01% to total Mushroom Farm production. The bonus scales with Collector efficiency and is additive; 100 fully efficient Collectors provide +1%.
- **Collector achievements:** all five milestones add together: +5%, +2.5%, +5%, +7.5% and +10%, for +30% total.
- **Rare mushrooms:** each rare mushroom found on a Wood Expedition adds +0.01% permanently.

The Mushroom Farm and Collector achievement series together provide **+127.5%** production when all thirteen milestones are unlocked. This is separate from the efficiency-scaled bonus from currently owned Collectors and the rare-mushroom bonus.

The Collector itself also produces 1 food/s; this direct production is separate from Mushroom Farm production.

**Final formula:**

`Mushroom Farms × 1 food/s × (1 + all farm milestones + all Collector milestones + current Collector bonus + rare mushroom bonus)`

## Purchased normal-ant cost discount

The highest unlocked purchased-ant milestone applies to both food and larvae training costs. The values do not add together.

| Lifetime purchased ants | Discount |
|---:|---:|
| 1 | 2% |
| 10 | 5% |
| 50 | 7.5% |
| 100 | 10% |
| 250 | 15% |
| 500 | 25% |

**A Thousand Trained Ants (1,000 purchases):** each currently owned manually purchased normal ant produces +0.1 food/s. Found and bred ants do not receive this production.

## Builder construction speed

- Base reduction: 5% per assigned Builder.
- Builder Efficiency research adds 0.1 percentage points per Builder for each completed level.
- Maximum per Builder: 7.5%.
- Maximum with 10 Builders: 75% shorter construction time.

The total reduction is the sum of the assigned Builders' reductions. Project time is calculated when the project starts.

## Storage specialist multipliers

Each Storage Keeper, Grand Nurse or Wood Warden multiplies its matching resource capacity by:

`1 + unit efficiency + (0.1 × that unit's research level)`

At 100% efficiency:
- Research level 0: ×2 per specialist.
- Research level 10: ×3 per specialist.

Each specialist has its own research node with 10 levels. The final node in each branch doubles the total capacity after all individual multipliers.

With five specialists at full efficiency, all five at research level 10 and the final doubling node completed, the total multiplier is **3⁵ × 2 = 486×** the base capacity.

## Other modifiers
- **The Golden Age:** removes the 0.5 food/s upkeep of each normal ant.
- **Rare mushrooms:** affect Mushroom Farm food production only; they do not increase Collector production.
- **Queen Chamber wood upkeep:** is a fixed rate based on the currently completed stage, not a cumulative cost.
- **Storage overflow:** no bonus can store resources above the final calculated capacity.
