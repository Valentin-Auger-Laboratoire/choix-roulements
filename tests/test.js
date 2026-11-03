// Tests du moteur de choix de roulements : node tests/test.js
const assert = require('assert');
const R = require('../roulements.js');
const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol * Math.abs(b), msg + ' : ' + a + ' au lieu de ' + b);

// 1. 6205 (C = 14,8 kN), Fr = 3 000 N, n = 1 500 tr/min : L10 = (14,8/3)³ = 120,1 Mtr, L10h = 1 334 h
let r = R.select({ type: 'ball', fr: 3000, fa: 0, n: 1500, lh: 10000, C: 14.8, C0: 7.8, fs: 1, rel: 90 });
near(r.L10, Math.pow(14.8 / 3, 3), 1e-12, 'L10');
near(r.L10h, (Math.pow(14.8 / 3, 3) * 1e6) / (60 * 1500), 1e-12, 'L10h');
// capacité nécessaire pour 10 000 h : 3 000 · (60·1 500·10 000 / 10⁶)^(1/3)
near(r.Creq, (3000 * Math.cbrt(900)) / 1000, 1e-12, 'C nécessaire');
assert.ok(!r.enough);

// 2. Charge combinée : Fa/C0 = 800/7 800 = 0,1026 -> e et Y interpolés entre 0,084 et 0,11
r = R.select({ type: 'ball', fr: 2000, fa: 800, n: 1500, lh: 1000, C: 14.8, C0: 7.8, fs: 1, rel: 90 });
const k = (800 / 7800 - 0.084) / (0.11 - 0.084);
near(r.e, 0.28 + k * 0.02, 1e-12, 'e');
near(r.Y, 1.55 - k * 0.10, 1e-12, 'Y');
assert.strictEqual(r.X, 0.56);
near(r.P, 0.56 * 2000 + r.Y * 800, 1e-12, 'P');

// 3. Faible charge axiale (Fa/Fr <= e) : X = 1, Y = 0
r = R.select({ type: 'ball', fr: 2000, fa: 100, n: 1500, lh: 1000, C: 14.8, C0: 7.8, fs: 1, rel: 90 });
assert.strictEqual(r.X, 1); assert.strictEqual(r.Y, 0);

// 4. Rouleaux : exposant 10/3, fiabilité 95 % -> a1 = 0,64, facteur de service 1,2
r = R.select({ type: 'cyl', fr: 5000, fa: 0, n: 1000, lh: 20000, C: 32.5, C0: 27, fs: 1.2, rel: 95 });
near(r.P, 6000, 1e-12, 'P rouleaux');
near(r.Lnh, (0.64 * Math.pow(32500 / 6000, 10 / 3) * 1e6) / 60000, 1e-12, 'Lnh rouleaux');

// 5. Plus la charge est grande, plus la durée de vie est courte
const s = R.sweep({ type: 'ball', fr: 2000, fa: 0, n: 1500, lh: 1000, C: 14.8, C0: 7.8, fs: 1, rel: 90 }, 40);
for (let i = 1; i < s.length; i++) assert.ok(s[i].h < s[i - 1].h);

// 6. Erreurs et avertissements
assert.ok(!R.select({ type: 'ball', fr: 0, fa: 0, n: 1500, lh: 1000, C: 14.8, C0: 7.8, fs: 1, rel: 90 }).ok);
const w = R.select({ type: 'cyl', fr: 2000, fa: 500, n: 1500, lh: 1000, C: 29, C0: 25, fs: 1, rel: 90 });
assert.ok(w.issues.some((i) => i.code === 'cylAxial'));
const st = R.select({ type: 'ball', fr: 9000, fa: 0, n: 10, lh: 10, C: 14.8, C0: 7.8, fs: 1, rel: 90 });
assert.ok(st.issues.some((i) => i.code === 'static'));

console.log('OK : tous les tests passent');
