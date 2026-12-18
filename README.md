# Rolling bearing selection

**Try the tool:** https://valentin-auger-laboratoire.github.io/portfolio/outils/roulements/

## What the tool does
A web tool to size rolling bearings with the standard method (ISO 281), in plain HTML / CSS / JavaScript (SVG chart, no library).

You enter the bearing type (deep groove ball bearing, cylindrical roller bearing, or another type with the catalogue X and Y factors), its ratings C and C0, the radial and axial loads, the speed, the required life, the reliability and the service factor. The tool computes:
- the **equivalent dynamic load** P (with interpolation of e and Y for ball bearings);
- the **L10 life** in millions of revolutions and in hours, then at the chosen reliability;
- the **required load rating C** to reach the required life;
- the **static safety factor** s0;
- a **verdict** (sufficient or insufficient) and a **comparison of common bearings** (62, 63 and NU 2 series).

The chart shows the life as a function of the radial load (logarithmic scale), with the required life and the operating point.

## Formulas
| Quantity | Formula |
|---|---|
| Equivalent load | P = fs · (X·Fr + Y·Fa) |
| Basic rating life | L10 = (C / P)^p, p = 3 (balls) or 10/3 (rollers) |
| In hours | L10h = 10⁶ · L10 / (60 · n) |
| At a given reliability | Lnh = a1 · L10h (a1 = 1 at 90 %, 0.25 at 99 %) |
| Required rating | C = P · (60 · n · Lh / (a1 · 10⁶))^(1/p) |
| Static safety | s0 = C0 / P0 |

## Files
| File | Purpose |
|---|---|
| `roulements.js` | Calculation engine (testable with Node) |
| `index.html` | User interface, French / English |
| `tests/test.js` | Tests: life and required rating against hand-computed values, e and Y interpolation, rollers and reliability, errors and warnings |

```bash
node tests/test.js
```

## Limitations
- The C and C0 values in the table are **indicative** (common catalogues): check them with the manufacturer before any real choice.
- Lubrication, temperature and contamination (a_ISO factor) are not taken into account.
