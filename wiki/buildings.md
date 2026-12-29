# Buildings

## Individual building pages

- [Mushroom Farm](building-mushroom-farm.md)
- [Woodcutter's Hut](building-woodcutters-hut.md)
- [Housing Chamber](building-housing-chamber.md)
- [Queen Chamber](building-queen-chamber.md)
- [Complete shared capacity-upgrade table](building-capacity-upgrades.md)
- [Storage Room](building-storage-room.md)
- [Brood Chamber](building-brood-chamber.md)
- [Wood Chamber](building-wood-chamber.md)
- [Construction Chamber](building-construction-chamber.md)
- [Research School](building-research-school.md)
- [University](building-university.md)
- [Research Laboratory](building-research-laboratory.md)


Building prices and times may depend on the building number, target level and assigned builders. Resource rates are per second.

## Production buildings

### Mushroom Farm
- **Production:** 1 food/s per farm.
- **Maximum:** no configured maximum.
- **Cost curve:** shared basic-structure curve. First farm costs 100 food; second 150; third 200; later food costs grow by 7.5% per additional farm. From farm 51, wood is also required, starting at 250 wood and growing by 7.5% per farm.
- **Base construction time:** count-based: 10s through building 10, then +5s per ten-building band through 55s for 91–100, then 60s.
- Collector bonus is applied to total farm production; see [units](units.md#collector).

### Woodcutter's Hut
- **Production:** 0.1 wood/s per hut.
- **Maximum:** no configured maximum.
- **Cost and construction time:** same basic-structure curve and count-based timing as Mushroom Farm.

## Housing and storage

### Housing Chamber
- **Starting state:** one free chamber with 10 housing places.
- **Capacity:** +5 housing places per completed global upgrade level, per chamber. New chambers start at the current global level.
- **Maximum internal level:** 11 (visible levels 0–10).
- **Build cost:** shares the basic-structure curve with Mushroom Farms. Later buildings require wood from building number 51.
- **Upgrade costs (food) for visible levels 0→1 through 9→10:** 500, 1,000, 5,000, 10,000, 15,000, 50,000, 100,000, 250,000, 500,000 and 1,000,000.
- **Upgrade times:** 120s, 300s, 600s, 900s, 1,200s, 1,800s, 2,700s, 3,600s, 5,400s and 7,200s.
- Skipping multiple levels sums intervening costs and times, then applies +20% cost and ×2 time. Builder reduction is applied to construction time.

### Storage Room
- **Initial capacity:** 10,000 food.
- **Maximum:** 10 levels; each further level adds 10,000 food, for 100,000 base capacity at level 10.
- **Initial cost:** 1,000 food, 50 larvae, 75 ants and 200 wood.
- **Initial build time:** 900s.
- **Requirement:** Small Colony achievement.
- **Upgrades:** research unlocks levels individually. Shared capacity-upgrade cost table and times are used; see [balance configuration notes](accuracy.md).

### Brood Chamber
- **Initial capacity:** 2,500 larvae.
- **Maximum:** 10 levels; each further level adds 2,500 larvae, for 25,000 base capacity at level 10.
- **Initial cost:** 1,500 food, 75 larvae, 100 ants and 200 wood.
- **Initial build time:** 900s.
- **Requirement:** Small Colony achievement.
- **Upgrades:** research unlocks levels individually; uses the shared capacity-upgrade table.

### Wood Chamber
- **Initial capacity:** 7,500 wood.
- **Maximum:** 10 levels; each further level adds 7,500 wood, for 75,000 base capacity at level 10.
- **Initial cost:** 2,000 food, 100 larvae, 125 ants and 200 wood.
- **Initial build time:** 900s (current implementation uses the storage-room build-time setting).
- **Requirement:** Small Colony achievement.
- **Upgrades:** research unlocks levels individually; uses the shared capacity-upgrade table.

## Construction and queen buildings

### Construction Chamber
- Available from the start; maximum 10 chambers.
- Each chamber adds one builder slot. The number of recruitable builders cannot exceed chambers built.
- First chamber: 1,000 food, 75 larvae, 50 ants and 100 wood; 600s.
- Cost growth: 1.5× per additional chamber. Queen cost equals the chamber number.
- Build times for chamber 1–10: 600, 900, 1,200, 1,500, 1,800, 2,100, 2,400, 2,700, 3,000 and 3,600 seconds.
- Research unlocks additional chambers sequentially.

### Queen Chamber
- One building; maximum level 100.
- **Larva production bonus:** +1 percentage point per level through level 50; +2 percentage points per level from 51–100. Maximum: +150% at level 100.
- **Wood upkeep:** fixed by current level band, not cumulative: levels 1–9: 1 wood/s; 10–19: 2; 20–29: 3; 30–39: 4; 40–49: 5; 50–59: 6; 60–69: 7; 70–79: 8; 80–89: 9; 90–99: 10; level 100: 15 wood/s. During an upgrade, the old level's upkeep remains until completion.
- **Upgrade cost table:** each target level has a fixed row in the balance configuration in this order: food, ants, queens, larvae, wood. Level 1 costs 250 food, 25 ants, 1 queen, 25 larvae and 50 wood. Level 100 costs 3,000,000 food, 500 ants, 15 queens, 300,000 larvae and 600,000 wood.
- **Build time:** levels 1–9: 5m; 10–19: 10m; 20–29: 15m; 30–39: 20m; 40–49: 25m; 50–59: 30m; 60–69: 35m; 70–79: 40m; 80–89: 45m; 90–99: 50m; level 100: 60m.
- **Builder requirement by target level:** 1–9: 0; 10–19: 1; 20–29: 2; 30–39: 3; 40–49: 4; 50–59: 5; 60–69: 6; 70–79: 7; 80–89: 8; 90–99: 9; level 100: 10.
- **Level 100 special effect:** creates one additional queen every five minutes if queen housing is available; the timer pauses when no queen housing is free.

## Research buildings

| Building | Maximum | Research point production | First build time |
|---|---:|---:|---:|
| Research School | 20 | 0 RP/s | 10m |
| University | 10 | 0.1 RP/s | 30m |
| Research Laboratory | 5 | 0.3 RP/s | 60m |

All three require builders. Their costs increase with building number according to separate formulas in the balance configuration. School, university and laboratory construction unlocks are research-gated.
