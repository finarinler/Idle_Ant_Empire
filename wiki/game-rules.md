# Game Rules and Reference

## Starting colony
The colony begins with:
- 0 food, 0 larvae, 0 wood and 0 Research Points.
- 0 normal ants, 0 Queens and 0 Collectors.
- 1 free Housing Chamber with 10 housing places.
- No Mushroom Farms, Woodcutter's Huts, storage buildings, Construction Chambers or Queen Chamber.
- Manual Food Expeditions are available immediately and have no start cost; their first rewards provide the colony's initial food.

The base storage limits are 1,500 food, 150 larvae and 250 wood. Research Points have unlimited storage.

## Main game loop
- The game simulation updates every 100 milliseconds.
- The economy uses actual elapsed time for production, consumption, training and construction.
- Autosave runs every 60 seconds and when the page is left.
- Up to 2 hours of offline economy progress are simulated when the game is reopened. This covers production, upkeep, training, construction, hatching and the Queen Chamber timer.
- Research uses real-time start and end timestamps and can finish while the game is closed.
- Food and Wood Expeditions do not progress offline.

## Costs and actions
All recruitment and construction costs must be fully available before an action begins. Costs are deducted at the start. If any resource is missing, the action does not start and no partial payment is taken.

Dynamic prices are based on the next unit or building number. The cost of a batch is calculated item by item, so later items in a batch can cost more than earlier ones.

## Batch speed
Batch size changes action duration, not cost:
- 1–9 items: normal time.
- 10–24: 10% shorter.
- 25: 15% shorter.
- 26–1,000: 20% shorter.

The same speed factors are used for queued training and queued building. All normal housing, resource, maximum-count and unlock checks still apply.

## Housing reservations
A unit's housing is reserved as soon as its training begins. A running Brood Expert hatch reserves one place. A found ant can only join if a place is free. Builders use no housing.

## Construction projects
Two construction slots can operate independently: one for projects without a Builder requirement and one for Builder projects. Only one project can occupy each slot at a time. Builders assigned to a project remain occupied until completion.

Builder speed is 5% per assigned Builder, improved by Builder Efficiency research to at most 7.5% each. With 10 Builders at maximum research, construction time is reduced by 75%.

## Resource caps and overflow
Food, larvae and wood cannot exceed their calculated capacities. Overflow from production, expedition rewards or other grants is discarded. Research Points are uncapped.

## Survival and death
Units that consume survival resources become less efficient when a required resource is exhausted and its supply cannot meet demand. Reduced efficiency lowers their production and increases their survival upkeep. If the shortage remains for 10 seconds, the affected unit dies and returns its listed food refund.

Storage Keepers, Grand Nurses and Wood Wardens cannot die from starvation. Their efficiency can still reduce their storage multiplier.

## More detailed rules
- [Economy, production and efficiency](mechanics.md)
- [Resource rates and storage](resources.md)
- [Recruitment and unit details](units.md)
- [Construction and building details](buildings.md)
- [Research and unlocks](research.md)
- [Food Expeditions](expeditions-food.md)
- [Wood Expeditions](expeditions-wood.md)
