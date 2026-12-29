# Units

## Individual unit pages

- [Normal Ant](unit-normal-ant.md)
- [Queen](unit-queen.md)
- [Collector](unit-collector.md)
- [Builder](unit-builder.md)
- [Brood Expert](unit-brood-expert.md)
- [Storage Keeper](unit-storage-keeper.md)
- [Grand Nurse](unit-grand-nurse.md)
- [Scout](unit-scout.md)
- [Wood Ranger](unit-wood-ranger.md)
- [Wood Warden](unit-wood-warden.md)


All rates below are per second. Housing is the number of housing places occupied by one unit.

## Normal ant

- **Housing:** 1
- **Production:** none
- **Upkeep:** 0.5 food/s while alive, except after unlocking the *Golden Age* achievement, which disables normal-ant food upkeep.
- **Recruitment cost:** dynamic. Base food cost is 5 and rises through segmented multipliers based on the total number of purchased ants. Larva cost is 1 larva per 10 ants for ants 1–100; after ant 100 it scales progressively.
- **Refund on death:** 1 food.
- **Training time:** 5 seconds.

Normal ants are purchased with food and larvae. Their food and larva prices are calculated from the purchased-ant count, not simply the current living population.

## Queen

- **Housing:** 5 (as defined by the current unit registry)
- **Larva production:** 0.1 larvae/s before bonuses.
- **Upkeep:** 1 food/s.
- **Recruitment cost:** dynamic:
  - First queen: 250 food, 1 ant, 0 larvae.
  - Second queen: 500 food, 3 ants, 8 larvae.
  - From the third queen onward, food cost grows by 2.5% per additional queen; ant cost is 2 × current queen count + 1; larva cost is ant cost + 5.
- **Refund on death:** 10 food.
- **Training time:** 15 seconds.

Queen larva output is modified by queen-production bonuses. See [game mechanics](mechanics.md#queen-larva-production).

## Collector

- **Housing:** 3
- **Production:** 1 food/s.
- **Upkeep:** 0.1 larvae/s.
- **Farm ability:** adds the configured collector bonus to total mushroom-farm output. The current base per-collector bonus is **0%**; the configuration also defines +0.1 percentage points per collector per collector-research level, up to 10 research levels.
- **First recruitment:** 1 ant and 100 food, no larvae.
- **Further recruitment:** dynamic; ant cost and larva cost track the collector number, while food/ant/larva costs grow by segmented percentage steps and round upward after each step.
- **Training time:** count-based: 20s for collector 1–25, 30s for 26–50, 40s for 51–75, 50s for 76–100, then 60s.
- **Refund on death:** 2 food.

## Builder

- **Housing:** 0
- **Maximum:** 10, additionally limited by the number of construction chambers built.
- **Build-time reduction:** 5% per builder by default; up to 50% with 10 builders. The repeatable Builder Efficiency research raises this to at most 7.5% per builder (75% total with 10 builders).
- **Upkeep:** 5 food/s and 1 larva/s.
- **First recruitment:** 750 food, 100 larvae, 25 ants and 1 queen.
- **Training time:** builder number 1–10: 300, 450, 600, 750, 900, 1050, 1200, 1350, 1500 and 1800 seconds.
- **Refund on death:** 5 food.
- **Unlock:** at least one construction chamber. Chamber count limits recruitable builder count.

## Elite units

### Brood Expert
- **Maximum:** 5; **housing:** 3 each.
- **Upkeep:** 5 food/s each while enabled; 2.5 food/s when disabled.
- **Requirement:** brood chamber.
- **Recruitment base cost:** 100 ants, 1,000 food, 250 larvae and 1 queen, multiplied by the configured factor for the expert number (1st–5th: ×1, ×5, ×10, ×17.5, ×35).
- **Hatching:** one ant at a time; 1 larva per ant. Hatching time depends on expert count: 10s, 9s, 7s, 5s or 3s for 1–5 experts. Hatching waits when housing is full.
- **Training time:** 300s. **Death refund:** 15 food.

### Storage Keeper
- **Maximum:** 5; **housing:** 10 each.
- **Effect:** doubles the current food storage capacity per keeper.
- **Upkeep:** 5 food/s and 0.1 larvae/s each.
- **Requirement:** storage room, brood chamber and wood chamber.
- **Base recruitment cost:** 150 ants, 7,500 food, 2,000 larvae and 1 queen. Each subsequent keeper uses multipliers: ants ×2, food ×1.75, larvae ×1.5, queens ×2.
- **Training time:** 150s for the first, with count-based elite training values thereafter. **Death refund:** 8 food.
- Additional slots unlock through research.

### Grand Nurse
- **Maximum:** 5; **housing:** 10 each.
- **Effect:** doubles the current larva storage capacity per nurse.
- **Upkeep:** 5 food/s and 0.1 larvae/s each.
- **Requirement:** storage room, brood chamber and wood chamber.
- **Base recruitment cost:** 150 ants, 7,500 food, 2,000 larvae and 1 queen; same multipliers as Storage Keeper.
- **Training time:** 150s for the first. **Death refund:** 8 food.
- Additional slots unlock through research.

### Wood Warden
- **Maximum:** 5; **housing:** 10 each.
- **Effect:** doubles the current wood storage capacity per warden.
- **Upkeep:** 5 food/s and 0.1 larvae/s each.
- **Requirement:** storage room, brood chamber and wood chamber.
- **Base recruitment cost:** 150 ants, 7,500 food, 2,000 larvae and 1 queen; same multipliers as Storage Keeper.
- **Training time:** 150s for the first. **Death refund:** 8 food.
- Additional slots unlock through research.

### Scout
- **Maximum:** 1; **housing:** 5.
- **Upkeep:** 0.3 food/s while expedition automation is enabled; 0.1 food/s while disabled.
- **Requirement:** Expedition Commander achievement.
- **Recruitment cost:** 50 ants, 5,000 food, 1,000 larvae and 1 queen.
- **Training time:** 600s. **Death refund:** 3 food.
- Automates the existing expedition system when enabled. Expeditions do not progress offline.

### Wood Ranger
- **Maximum:** 1; **housing:** 5.
- **Upkeep:** 5 food/s and 0.5 larvae/s.
- **Requirement:** Woodcutters Hut Ten achievement.
- **Recruitment cost and training time:** same as Scout (50 ants, 5,000 food, 1,000 larvae, 1 queen; 600s).
- **Death refund:** 3 food.
- Enables manually started wood expeditions.
