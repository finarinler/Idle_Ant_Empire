# Balance, source of truth and accuracy

## Source of truth

The current implementation in the `work` branch is authoritative for this wiki. Main/live releases may be behind the work branch. This first wiki edition is based on the code inspected on 29 December 2026.

## Status labels

- **Implemented:** verified in the current code.
- **Provisional:** the balance configuration explicitly marks the value provisional.
- **Needs extraction:** the system exists, but the complete detailed table (for example reward odds or every research node) has not yet been transcribed into this edition.
- **Placeholder:** a visible research node or UI entry without an active gameplay effect; do not describe it as an implemented bonus.

## Known provisional balance

The balance configuration marks several systems as provisional, including:
- Basic structure costs and construction times.
- Housing costs and upgrades.
- Construction-chamber cost growth and some structure builder requirements.
- Some elite recruitment costs.
- Capacity-upgrade cost and time table.
- Brood hatching cost.

A provisional value is the current implemented value, but it may be rebalanced.

## Documentation gaps in this first edition

The following should be expanded from their source files before publishing exact tables:
- Full per-level capacity-upgrade cost/time rows.
- Every research node's prerequisites, costs, durations and effects.
- All achievement thresholds, exact unlock descriptions and reward texts.
- Regular and wood expedition reward tables, odds and duration rules.
- Full dynamic cost schedules for normal ants, collectors, research buildings and elite units.

## Update checklist

When a gameplay change is merged into the working branch:
1. Update the relevant page in the same change set.
2. Recheck costs, rates, maximums, prerequisites and time calculations against the code.
3. Mark provisional values clearly.
4. Remove or revise obsolete rules rather than leaving contradictory historical values.
5. Keep this page's branch/version scope current.

The wiki is a player-facing reference with developer-level detail. Internal secrets, credentials, private test data and unpublished security-sensitive information must never be added.
