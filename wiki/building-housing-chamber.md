# Housing Chamber

**Category:** Housing building · **Starting amount:** 1 free chamber · **Maximum:** Unlimited

## Housing capacity
- The colony starts with 1 Housing Chamber and 10 housing places.
- Every completed global housing upgrade adds 5 places to **each** Housing Chamber.
- New chambers immediately use the current global housing level.
- Housing is shared by all units that have a housing requirement. Builders use 0 housing.

## Building additional chambers
The first chamber is free. Additional chambers use the shared basic-structure cost curve:
- Chamber #2: 150 food.
- Chamber #3: 200 food.
- From #4: 200 × 1.075^(chamber number − 3) food.
- From chamber #51: wood is also required, starting at 250 wood and growing by ×1.075 per additional chamber.
- Construction time uses the standard building-number bands: 10s for #1–10, then +5s per ten buildings, reaching 60s from #101.
- Chambers #1–25 require no Builder; #26–75 require 1; #76–150 require 2; #151 onward require 3.

Construction time by chamber number:
| Chamber number | Base time |
|---:|---:|
| 1–10 | 10s |
| 11–20 | 15s |
| 21–30 | 20s |
| 31–40 | 25s |
| 41–50 | 30s |
| 51–60 | 35s |
| 61–70 | 40s |
| 71–80 | 45s |
| 81–90 | 50s |
| 91–100 | 55s |
| 101+ | 60s |

## Global housing upgrades
There are 10 upgrade levels. Each completed level adds +5 housing places per chamber. Upgrade food costs by target level:
| Upgrade | Food | Base time | Required Builders |
|---:|---:|---:|---:|
| 0→1 | 500 | 2m | 1 |
| 1→2 | 1,000 | 5m | 2 |
| 2→3 | 5,000 | 10m | 3 |
| 3→4 | 10,000 | 15m | 4 |
| 4→5 | 15,000 | 20m | 5 |
| 5→6 | 50,000 | 30m | 6 |
| 6→7 | 100,000 | 45m | 7 |
| 7→8 | 250,000 | 60m | 8 |
| 8→9 | 500,000 | 90m | 9 |
| 9→10 | 1,000,000 | 120m | 10 |

Skipping levels in one project adds 20% to the summed food cost and doubles the summed base time. Builder speed reduction is applied after that calculation.

Housing upgrades are currently locked; the Structure Upgrades research branch is not yet an active research action.
