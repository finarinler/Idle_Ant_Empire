# Prestige

Prestige currently provides a **preview calculation** that converts Achievement Points (EP) into Prestige Points (PP). The conversion itself does not yet perform a prestige reset or award PP.

## EP cost per Prestige Point
- First PP: 100 EP.
- Each following PP costs 10 EP more than the previous one.
- Cost sequence: 100, 110, 120, 130, 140 … EP.

For the next PP after earning n points, the cost is:

**100 + 10 × n EP**

## Total EP required
The cumulative cost for n Prestige Points is:

**100n + 10 × n × (n − 1) / 2 EP**

| Prestige Points | Total EP required |
|---:|---:|
| 1 | 100 |
| 2 | 210 |
| 3 | 330 |
| 4 | 460 |
| 5 | 600 |
| 6 | 750 |
| 7 | 910 |
| 8 | 1,080 |
| 9 | 1,260 |
| 10 | 1,450 |

## Conversion preview
The Prestige screen calculates:
- Total available current EP.
- Number of PP that could be converted.
- EP that would be spent.
- EP remaining after conversion.
- Cost of the next PP.
- Total EP required for the next cumulative PP target.

The preview does not spend EP, reset the colony or award Prestige Points.
