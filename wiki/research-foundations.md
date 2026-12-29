# Research Foundations

Research Points (RP) are spent when a research node starts. Only one research node can be active at a time. Each node takes its listed real-time duration.

## Core progression chain

| Research | RP cost | Duration | Prerequisite |
|---|---:|---:|---|
| Trial Research | 50 | 60s | None |
| Students | 25 | 60s | Trial Research |
| University | 25 | 60s | Students |
| University Students | 25 | 60s | University |
| Laboratory | 25 | 60s | University Students |
| Professors | 25 | 60s | Laboratory |
| Library | 25 | 60s | Professors |
| Librarian | 25 | 60s | Professors and Library |

These nodes form the central technology progression. The three storage-specialist branches start directly from Trial Research; they do not require the later core-chain nodes. The University and Laboratory research nodes do not themselves unlock the corresponding research buildings.

The Unknown node is a visible placeholder. It requires Students and Professors but has no RP cost, no duration and cannot be started.

## Research buildings

| Building | Maximum | Slots per building | RP production |
|---|---:|---:|---:|
| Research School | 20 | 10 | 0 RP/s |
| University | 10 | 15 | 0.1 RP/s |
| Research Laboratory | 5 | 20 | 0.3 RP/s |

All research buildings require at least one Builder. All available Builders are assigned to the project. The listed base time already includes one Builder; only additional Builders reduce that time.

- The first Research School is available. It unlocks **Initial Education** and grants 100 RP when completed.
- The maximum School count is 20, but only the first School slot is initially unlocked.
- University and Research Laboratory buildings require their respective building unlock levels. These building unlocks are not currently available in the active technology tree.

## Research training tiers
Research Schools provide 10 slots, Universities 15 and Laboratories 20 for their respective tiers. Pupil, Student and Professor unit cards are currently non-recruitable placeholders; they do not produce RP.

## Specialization branches
- [Construction Chamber unlocks](research-construction-chambers.md)
- [Builder Efficiency](research-builder-efficiency.md)
- [Food storage specialization](research-food-storage.md)
- [Larva storage specialization](research-larva-storage.md)
- [Wood storage specialization](research-wood-storage.md)
- [Structure upgrade research](research-structure-upgrades.md)
