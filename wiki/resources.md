# Resources

Idle Ant Empire uses six primary resources: Food, Larvae, Wood, Ants, Queens and Research Points. Achievement Points are a separate progression currency.

## Starting storage limits

| Resource | Starting capacity | Storage building |
|---|---:|---|
| Food | 1,500 | Storage Room: 10,000 |
| Larvae | 150 | Brood Chamber: 2,500 |
| Wood | 250 | Wood Chamber: 7,500 |
| Research Points | Unlimited | No storage building |

Storage buildings set the total base capacity for their resource. Their upgrades add fixed amounts. Specialist units multiply the resulting capacity. Excess production and rewards above the cap are lost. Ants, Queens and Collectors have no separate storage cap; their population is limited by available housing.

## Food (F)
Food is the primary survival and construction resource.

**Production**
- Mushroom Farm: 1 food/s each.
- Collector: 1 food/s each.
- After A Thousand Trained Ants: +0.1 food/s for each currently owned manually trained normal ant.

**Continuous upkeep**
| Unit | Food/s per unit |
|---|---:|
| Normal Ant | 0.5 (0 after The Golden Age) |
| Queen | 1 |
| Builder | 5 |
| Brood Expert | 5 enabled; 2.5 disabled |
| Storage Keeper | 5 |
| Grand Nurse | 5 |
| Wood Warden | 5 |
| Wood Ranger | 5 |
| Scout | 0.3 enabled; 0.1 disabled |

The Storage Room sets base food capacity to 10,000. Each chamber upgrade adds 10,000. Each Storage Keeper multiplies the current capacity by its own efficiency-based factor; its research branch can improve that factor, and the final branch node doubles total food capacity.

## Larvae (L)
Larvae are produced by Queens and spent on recruitment, construction and Brood Expert hatching.

**Production**
- Queen: 0.1 larvae/s each before bonuses.
- Queen production bonuses are additive: Queen achievements, Queen Chamber and active queen starter bonuses.

**Continuous upkeep**
| Unit | Larvae/s per unit |
|---|---:|
| Collector | 0.1 |
| Builder | 1 |
| Storage Keeper | 0.1 |
| Grand Nurse | 0.1 |
| Wood Warden | 0.1 |
| Wood Ranger | 0.5 |

A Brood Expert spends 5 larvae for each ant hatched. The Brood Chamber sets base larva capacity to 2,500; each chamber upgrade adds 2,500. Each Grand Nurse multiplies current larva capacity by its efficiency-based factor; the final branch node doubles total larva capacity.

## Wood (W)
Wood is used by advanced buildings and upgrades.
- Each Woodcutter's Hut produces 0.1 wood/s.
- The Queen Chamber consumes wood continuously according to its current completed stage.
- The Wood Chamber sets base capacity to 7,500; each chamber upgrade adds 7,500.
- Each Wood Warden multiplies current wood capacity by its efficiency-based factor; the final branch node doubles total wood capacity.

## Ants (A)
Ants are used as recruitment and construction costs and also occupy housing.
The colony tracks three groups separately:
- **Purchased ants:** trained by paying the normal-ant recruitment cost.
- **Found ants:** rescued on expeditions or granted by the Small Collector achievement.
- **Bred ants:** hatched by Brood Experts.

All three groups count toward the current ant population and housing. Only paid normal-ant purchases count toward purchased-ant milestones and only currently owned purchased ants receive the +0.1 food/s effect from A Thousand Trained Ants.

Normal ants consume 0.5 food/s each unless The Golden Age is unlocked.

## Queens (Q)
Queens are used in advanced recruitment and construction.
- Each queen occupies 5 housing places.
- Each queen consumes 1 food/s.
- Each queen produces 0.1 larvae/s before bonuses.
- Spending or losing a queen removes her from the active queen roster and removes her starter bonus.

## Collectors
Collectors are tracked as a separate unit resource.
- Each Collector occupies 3 housing places.
- Each produces 1 food/s.
- Each consumes 0.1 larvae/s.
- Collector achievement milestones add to total Mushroom Farm production.

## Research Points (RP)
Research Points are used to start research.
- Research School: 0 RP/s.
- University: 0.1 RP/s per building.
- Research Laboratory: 0.3 RP/s per building.
- The Initial Education achievement grants 100 RP when the first Research School is built.
- Research Points have unlimited storage.

## Achievement Points (EP)
EP are awarded when achievements are unlocked. The game tracks current EP and lifetime EP earned. EP milestones use lifetime EP earned and do not award extra EP themselves. EP are used by the Prestige conversion preview.

## Bonus calculations

See [Production and Capacity Bonuses](bonuses.md) for all additive production bonuses, cost discounts, Builder reductions and storage multipliers.
