# Choix de roulements

🇫🇷 [Français](#français) · 🇬🇧 [English](#english)

**Essayer l'outil :** https://valentin-auger-laboratoire.github.io/portfolio/outils/roulements/

---

## Français

### Ce que fait l'outil
Outil web de dimensionnement de roulements selon la méthode normalisée (ISO 281), en HTML / CSS / JavaScript pur (courbe en SVG, aucune bibliothèque).

On donne le type de roulement (rigide à billes, à rouleaux cylindriques, ou autre avec les facteurs X et Y du catalogue), ses capacités C et C0, les charges radiale et axiale, la vitesse, la durée de vie voulue, la fiabilité et le facteur de service. L'outil calcule :
- la **charge dynamique équivalente** P (avec interpolation de e et Y pour les roulements à billes) ;
- la **durée de vie L10** en millions de tours et en heures, puis à la fiabilité choisie ;
- la **capacité de charge C nécessaire** pour atteindre la durée voulue ;
- la **sécurité statique** s0 ;
- un **verdict** (suffisant ou insuffisant) et une **comparaison de roulements courants** (séries 62, 63 et NU 2).

La courbe montre la durée de vie selon la charge radiale (échelle logarithmique), avec la durée voulue et le point de fonctionnement.

### Formules
| Grandeur | Formule |
|---|---|
| Charge équivalente | P = fs · (X·Fr + Y·Fa) |
| Durée de vie de base | L10 = (C / P)^p, p = 3 (billes) ou 10/3 (rouleaux) |
| En heures | L10h = 10⁶ · L10 / (60 · n) |
| À une fiabilité donnée | Lnh = a1 · L10h (a1 = 1 à 90 %, 0,25 à 99 %) |
| Capacité nécessaire | C = P · (60 · n · Lh / (a1 · 10⁶))^(1/p) |
| Sécurité statique | s0 = C0 / P0 |

### Fichiers
| Fichier | Rôle |
|---|---|
| `roulements.js` | Moteur de calcul (testable avec Node) |
| `index.html` | Interface, bilingue FR / EN |
| `tests/test.js` | Tests : durée de vie et capacité nécessaire sur des valeurs calculées à la main, interpolation de e et Y, rouleaux et fiabilité, erreurs et avertissements |

```bash
node tests/test.js
```

### Limites
- Les valeurs C et C0 du tableau sont **indicatives** (catalogues courants) : à vérifier chez le fabricant avant tout choix réel.
- Lubrification, température et pollution (facteur a_ISO) ne sont pas prises en compte.

---

## English

### What the tool does
Web tool to size rolling bearings with the standard method (ISO 281), in plain HTML / CSS / JavaScript (SVG chart, no library).

Enter the bearing type (deep groove ball, cylindrical roller, or other with catalogue X and Y factors), its ratings C and C0, radial and axial loads, speed, required life, reliability and service factor. The tool computes the **equivalent dynamic load** P (with interpolated e and Y for ball bearings), the **L10 life** in million revolutions and hours then at the chosen reliability, the **required rating C**, the **static safety factor** s0, a **verdict**, and a **comparison of common bearings** (62, 63 and NU 2 series). The chart shows life versus radial load (log scale) with the required life and the operating point.

### Formulas
See the table above.

### Files
| File | Purpose |
|---|---|
| `roulements.js` | Calculation engine (testable with Node) |
| `index.html` | User interface, bilingual FR / EN |
| `tests/test.js` | Tests: life and required rating against hand-computed values, e and Y interpolation, rollers and reliability, errors and warnings |

```bash
node tests/test.js
```

### Limitations
- C and C0 values in the table are **indicative** (common catalogues): check them with the manufacturer before any real choice.
- Lubrication, temperature and contamination (a_ISO factor) are not taken into account.
