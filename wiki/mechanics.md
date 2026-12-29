# Game Mechanics

This page explains the shared rules used by recruitment, production, construction, survival, storage and time progression.

## Time and simulation
- The game loop updates every 100 milliseconds.
- The economy calculates using actual elapsed time, not a fixed amount per visual tick.
- Production, consumption, training, construction and starvation timers continue while the game is open.
- Offline economy progress is limited to the last 2 hours. Research completion uses real-time timestamps and can finish while the game is closed.
- Food expeditions and Wood Expeditions do not progress while the game is closed.

## Resource storage
- Food, larvae and wood have independent storage limits.
- Research Points have no storage cap.
- The starting capacities are 1,500 food, 150 larvae and 250 wood.
- A Storage Room sets total food capacity to 10,000; a Brood Chamber sets total larva capacity to 2,500; a Wood Chamber sets total wood capacity to 7,500.
- Capacity upgrades add fixed amounts to the relevant chamber.
- Storage Keepers, Grand Nurses and Wood Wardens multiply the corresponding total capacity.
- Any production or reward that would exceed a full storage is lost. Resources never become negative.

## Production and bonuses
Production rates are per second. The general unit production formula is:

**Unit count × base rate × unit efficiency × (1 + additive production bonuses).**

Production bonuses of the same kind are added together before being applied. Unit efficiency and production bonuses are separate modifiers.
- Mushroom Farms produce 1 food/s each.
- Collectors produce 1 food/s each.
- Woodcutter's Huts produce 0.1 wood/s each.
- Queens produce 0.1 larvae/s each before bonuses.
- Universities produce 0.1 RP/s each.
- Research Laboratories produce 0.3 RP/s each.

Buildings retain their full base production during unit shortages. Unit production and unit abilities scale with the unit's efficiency.

## Survival, efficiency and starvation
A unit's efficiency is determined by the worst supply ratio among the survival resources it consumes.
- If a required survival resource has a positive stock, its supply ratio is 100% until that stock is exhausted.
- If the stock is empty, the supply ratio is available nominal production divided by total survival demand, capped at 100%.
- A unit that consumes more than one survival resource uses the lowest of its resource ratios.

When a unit's efficiency falls below 100%:
- Its production and efficiency-based abilities are reduced.
- Its survival consumption rises according to **base upkeep × (2 − efficiency)**.
- At 100% efficiency it consumes normal upkeep; at 0% efficiency it consumes twice normal upkeep.

If a survival resource is empty and its supply ratio is below 100%, the affected unit starts a 10-second starvation timer. If the shortage remains when the timer expires, the unit dies and its configured food refund is returned. Storage Keepers, Grand Nurses and Wood Wardens are immune to starvation death, but their efficiency can still affect their storage multiplier.

## Housing
- The colony starts with 10 housing places.
- A normal ant uses 1 place; a queen uses 5; a Collector uses 3; a Brood Expert uses 3; a Scout uses 5; a Wood Ranger uses 5; each storage specialist uses 10.
- Builders use no housing.
- An active training reserves the unit's housing before completion.
- An active Brood Expert hatch reserves one housing place.
- Found ants are only added if enough housing is free.
- The Queen Chamber's automatic Queen production pauses when no housing is free.

## Training and construction payments
- Recruitment and construction costs are paid in full when the action starts.
- An action cannot start unless every required resource is available.
- Training and construction are not partially paid.
- Unit death returns the food amount listed on that unit's page.
- A queen spent on recruitment or construction loses her identity and any attached starter bonus.

## Batch queues
Batch training and building can reduce duration:
| Batch quantity | Time factor | Time saved |
|---:|---:|---:|
| 1–9 | ×1.00 | 0% |
| 10–24 | ×0.90 | 10% |
| 25 | ×0.85 | 15% |
| 26–1,000 | ×0.80 | 20% |

The discount applies to time, not resource costs. Dynamic prices are calculated separately for every queued unit or building. Batch queues can contain up to 1,000 items and respect resource, housing, maximum-count and research-unlock limits.

## Construction slots and Builders
There are two independent project slots:
- **Free slot:** for projects that do not require a Builder.
- **Builder slot:** for projects that require one or more Builders.

One project can run in each slot at the same time. Assigned Builders remain occupied until the project completes. The required Builder count and resulting duration are fixed when the project starts.

Each Builder reduces time by 5% by default. Builder Efficiency research adds 0.1 percentage points per level, up to 7.5% per Builder. The maximum reduction with 10 Builders is 75%.

Research buildings always require at least one Builder and assign all available Builders. Their listed base time already includes one Builder, so only additional Builders reduce that base time.

## Autosave and offline progression
- The game saves automatically every 60 seconds and when the page is left.
- Offline production and upkeep are simulated for up to 2 hours.
- Offline economy uses the same production, consumption, training, construction and starvation rules as active play.
- Expeditions are paused while offline. Their saved progress resumes when the game is opened again.
