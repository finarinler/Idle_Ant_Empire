# Prestige

Prestige currently provides a **preview calculation** that converts Achievement Points (EP) into Prestige Points (PP). The conversion itself does not yet spend EP, perform a prestige reset or award PP.

## EP cost per Prestige Point

- First PP: **300 EP**.
- Each following PP costs **75% more** than the previous one.
- Each individual PP cost is rounded up to the next whole EP.

The cost for the PP at zero-based index n is:

**ceil(300 × 1.75ⁿ) EP**

| PP | Cost for this PP | Total EP required |
|---:|---:|---:|
| 1 | 300 | 300 |
| 2 | 525 | 825 |
| 3 | 919 | 1,744 |
| 4 | 1,608 | 3,352 |
| 5 | 2,814 | 6,166 |
| 6 | 4,924 | 11,090 |
| 7 | 8,617 | 19,707 |
| 8 | 15,080 | 34,787 |

## EP across prestige runs

- Unspent EP is intended to remain available after a prestige reset.
- EP already converted into PP must not be converted again.
- Normal achievements can be earned again after prestige and can award their EP again.
- The eight permanent EP milestones award 5 EP each and can only be claimed once.

The persistence and reset behavior for these rules is not implemented yet; they are design rules for the later prestige execution.

## Conversion preview

The Prestige screen calculation reports:
- Available EP.
- Number of PP that could be converted.
- EP that would be spent.
- EP remaining after the hypothetical conversion.
- Cost of the next PP.
- Total EP required for the next cumulative PP target.

The preview does not spend EP, reset the colony or award Prestige Points.
