# Food Expedition Rewards

## Starting and duration
Starting a Food Expedition has no resource cost. The reward is added to Food when the expedition finishes.

## Duration and automation
- Normal duration: 10 seconds.
- After **Swift Paws** (500 completed expeditions): 5 seconds.
- The Scout can automatically start a new expedition when no expedition is active and its recovery timer has expired.
- Scout recovery is 5 seconds after an automatically started expedition.
- Manual expeditions do not trigger Scout recovery.
- Manual starts are locked while Scout automation is enabled.
- Food Expeditions do not progress offline.

## Failure chance
The failure roll happens before the critical-success and normal-reward rolls.
| Achievement | Failure chance |
|---|---:|
| No misfortune achievement | 5% |
| Unlucky Bird (50 failures) | 2.5% |
| Master of Misfortune (100 failures) | 1% |
| Unlucky Legend (150 failures) | 0% |

A failed expedition grants no food and cannot find an ant.

## Normal food reward
| Food found | Probability |
|---:|---:|
| 10 | 5% |
| 9 | 6% |
| 8 | 7% |
| 7 | 8% |
| 6 | 9% |
| 5 | 11% |
| 4 | 12% |
| 3 | 13% |
| 2 | 14% |
| 1 | 15% |

## Critical-success chance and reward
| Achievement state | Critical chance |
|---|---:|
| No critical expedition achievement | 5% |
| Expedition Veteran (50 expeditions) | 10% |
| Unlucky Legend (150 failures) | 15% |

The critical reward is rolled separately:
| Food found | Probability |
|---:|---:|
| 25 | 4% |
| 24 | 5% |
| 23 | 6% |
| 22 | 7% |
| 21 | 8% |
| 20 | 9% |
| 19 | 10% |
| 18 | 11% |
| 17 | 12% |
| 16 | 13% |
| 15 | 15% |

**Expedition Master** (250 critical expeditions) increases the critical food reward by 50%, rounded up, and guarantees an attempt to add one stray ant.

## Stray ants
- **Small Collector** (150 food held) enables a 5% stray-ant find chance on non-failed expeditions.
- **Ant Rescuer** (10 stray ants found) raises that chance to 10%.
- With Expedition Master, every critical success guarantees an ant-finding attempt, regardless of the normal stray-ant chance.
- A found ant joins the colony only if at least one housing place is free. Otherwise the expedition reports that no housing was available.
- Found ants are tracked separately from purchased and bred ants.

## Reward storage
Food rewards are added through the normal resource storage rules. If the food store is full, any amount above the remaining capacity is lost.
