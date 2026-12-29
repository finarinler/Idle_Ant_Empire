# Units

The colony has ten recruitable unit types. Costs that depend on the current unit count are calculated for the next unit. Training reserves housing when it starts.

| Unit | Housing | Main effect | Upkeep | Maximum |
|---|---:|---|---|---:|
| [Normal Ant](unit-normal-ant.md) | 1 | Workforce; +0.1 food/s per currently owned purchased ant after A Thousand Trained Ants | 0.5 food/s (0 after The Golden Age) | Unlimited |
| [Queen](unit-queen.md) | 5 | 0.1 larvae/s before bonuses | 1 food/s | Unlimited |
| [Collector](unit-collector.md) | 3 | 1 food/s | 0.1 larvae/s | Unlimited |
| [Builder](unit-builder.md) | 0 | Reduces construction time | 5 food/s + 1 larva/s | 10 and chamber-limited |
| [Brood Expert](unit-brood-expert.md) | 3 | Converts larvae into ants | 5 food/s enabled; 2.5 disabled | 5 |
| [Storage Keeper](unit-storage-keeper.md) | 10 | Multiplies food capacity | 5 food/s + 0.1 larvae/s | 5 |
| [Grand Nurse](unit-grand-nurse.md) | 10 | Multiplies larva capacity | 5 food/s + 0.1 larvae/s | 5 |
| [Wood Warden](unit-wood-warden.md) | 10 | Multiplies wood capacity | 5 food/s + 0.1 larvae/s | 5 |
| [Scout](unit-scout.md) | 5 | Automates Food Expeditions | 0.3 food/s enabled; 0.1 disabled | 1 |
| [Wood Ranger](unit-wood-ranger.md) | 5 | Unlocks manual Wood Expeditions | 5 food/s + 0.5 larvae/s | 1 |

## Elite-unit visibility and unlocks
The Elite Units category is visible from the start. Each elite unit remains individually gated by its own requirements. Storage Keeper, Grand Nurse and Wood Warden additionally require the **Building the Colony** achievement, which is earned by constructing all three storage buildings.

## Recruitment rules
- Recruitment costs are deducted when training begins.
- The next training action is blocked if the required resources or housing are unavailable.
- Each unit type trains one unit at a time; batch queues can be used when available.
- Found ants, purchased ants and Brood Expert-hatched ants are tracked separately.
- Storage Keepers, Grand Nurses and Wood Wardens are immune to starvation death.

See [Game Mechanics](mechanics.md) for housing, starvation, batch speed and efficiency rules.
