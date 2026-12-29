# Normal Ant

**Category:** Basic unit · **Housing:** 1 · **Maximum:** no configured cap

## Role
The normal ant is the colony's basic workforce and a resource used by several recruitment and construction actions. It does not produce food by default.

## Recruitment
- **Training time:** 5 seconds.
- **First food cost:** 5 food.
- **Food scaling:** multiplicative segmented curve applied to each subsequent purchased ant: #1–10 ×1.125; 11–20 ×1.1125; 21–40 ×1.10; 41–50 ×1.075; 51–70 ×1.05; 71–80 ×1.025; 81–100 ×1.0125; 101–250 ×1.01; 251–300 ×1.0075; 301–500 ×1.005; 501–1,000 ×1.0025; 1,001–2,500 ×1.00125; 2,501–5,000 ×1.001; 5,001–7,500 ×1.00075; 7,501–10,000 ×1.0001; thereafter ×1.00005.
- **Larvae:** ant 1–100 costs ceil(ant number / 10), i.e. 1–10 larvae in steps of ten. From ant 101, the cost starts at 10 and scales: #101–200 ×1.001; 201–500 ×1.0005; 501–1,000 ×1.00025; thereafter ×1.0001.
- The purchased-ant training discount from achievements applies to both food and larvae costs.

## Production and upkeep
- Base production: 0 food/s.
- Upkeep: 0.5 food/s per living ant.
- **The Golden Age:** removes normal-ant food upkeep.
- **A Thousand Trained Ants:** each currently owned manually trained normal ant produces +0.1 food/s. Found ants and ants hatched by Brood Experts are not paid training actions and do not receive this effect.
- Death refund: 1 food.

## Notes
The scaling count is the lifetime purchased-ant counter, not simply the current living population. Ants found on expeditions and ants hatched by Brood Experts are tracked separately.
