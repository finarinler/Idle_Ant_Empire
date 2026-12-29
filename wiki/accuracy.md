# Balance, source of truth and accuracy

## Source of truth
The current implementation in the `work` branch is authoritative for this wiki. Main/live releases may be behind it. This documentation pass is based on the code inspected on 29 December 2026.

## Status labels
- **Implemented:** the value or rule is present in the current code.
- **Provisional:** the balance configuration explicitly marks the value provisional; it is implemented but may be rebalanced.
- **Needs extraction:** the system exists, but its complete detailed table has not yet been transcribed.
- **Placeholder:** a visible research node or UI entry without an active gameplay effect; do not describe it as an implemented bonus.

## Current coverage
- Individual pages exist for all 10 unit types and all 11 buildings.
- Individual topic pages cover the core research chain, construction-chamber unlock chain, Builder Efficiency, all three storage-specialization branches and structure-upgrade placeholders.
- Individual pages exist for all 51 achievements listed in the achievement overview, plus all 8 lifetime-EP milestones.
- Overview pages remain the directory and cross-system reference.

## Known provisional balance
The balance configuration marks several systems as provisional, including:
- Basic structure costs and construction times.
- Housing costs and upgrades.
- Construction-chamber cost growth and some structure builder requirements.
- Some elite recruitment costs.
- Capacity-upgrade cost and time table.
- Brood hatching cost.

A provisional value is the current implemented value, but it may be rebalanced. Individual articles should retain this status where applicable.

## Remaining verification and extraction work
The following areas still need a deeper source-level audit before the wiki can be called fully exhaustive:
- The complete 100-level Queen Chamber cost table and the shared nine-level capacity-upgrade table are now transcribed from the balance configuration.
- Full dynamic cost schedules for normal ants, collectors, research buildings and all elite units, including rounding and count-based training details.
- Regular and wood expedition reward tables, odds, duration rules, failure/success modifiers and exact costs.
- Exact effect text and completion behavior for every storage-specialization research node, checked against the research effect application code.
- Achievement thresholds and effects should be cross-checked individually against their implementation files, not only the consolidated overview table.
- A full browser pass for navigation, search, hash routing, mobile layout and article rendering.

## Update checklist
When gameplay changes on the working branch:
1. Update the relevant individual article and its category overview.
2. Recheck costs, rates, maximums, prerequisites and time calculations against the code.
3. Mark provisional values clearly.
4. Remove or revise obsolete rules rather than leaving contradictory historical values.
5. Update this page's branch/version scope.

The wiki is a player-facing reference with developer-level detail. Internal secrets, credentials, private test data and unpublished security-sensitive information must never be added.
