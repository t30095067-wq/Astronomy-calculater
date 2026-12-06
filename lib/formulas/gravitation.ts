// Topic 9 — Gravitation.
// G = 6.674 × 10⁻¹¹ N·m²/kg² (used inside the computations).

import { def, sqrt, V } from './helpers';

export const G_CONST = 6.674e-11;

const vars = {
  F: V('Gravitational force', 'force'),
  M: V('Mass of the larger body', 'mass'),
  m: V('Mass of the smaller body', 'mass'),
  r: V('Separation (centre to centre)', 'length'),
  g: V('Gravitational field strength', 'acceleration'),
  v: V('Orbital speed', 'velocity'),
  T: V('Orbital period', 'time'),
  ve: V('Escape speed', 'velocity', { sym: 'v_e' }),
};

const gStr = G_CONST.toExponential(4).replace('e+', '×10^').replace('e-', '×10^-');

export const gravitationFormulas = [
  def(
    'grav-f',
    'gravitation',
    "Newton's law of gravitation",
    `F = G·M·m / r²   (G = ${gStr} N·m²/kg²)`,
    { F: vars.F, M: vars.M, m: vars.m, r: vars.r },
    {
      F: {
        sub: `G × {M} × {m} / {r}²   with G = ${gStr}`,
        f: (x) => (G_CONST * x.M * x.m) / (x.r * x.r),
        steps: (c) => [`G·M·m = ${c.num(G_CONST * c.si.M * c.si.m)}`, `Divide by r² = ${c.num(c.si.r * c.si.r)}`],
      },
      M: {
        eq: 'M = F·r² / (G·m)',
        sub: '{F} × {r}² / (G × {m})',
        f: (x) => (x.F * x.r * x.r) / (G_CONST * x.m),
        steps: (c) => [`F·r² = ${c.num(c.si.F * c.si.r * c.si.r)}`, `Divide by G·m = ${c.num(G_CONST * c.si.m)}`],
      },
      m: {
        eq: 'm = F·r² / (G·M)',
        sub: '{F} × {r}² / (G × {M})',
        f: (x) => (x.F * x.r * x.r) / (G_CONST * x.M),
      },
      r: {
        eq: 'r = √(G·M·m / F)',
        sub: '√(G × {M} × {m} / {F})',
        f: (x) => sqrt((G_CONST * x.M * x.m) / x.F),
        steps: (c) => [`G·M·m = ${c.num(G_CONST * c.si.M * c.si.m)}`],
      },
    },
    'Every pair of masses attracts with this force.'
  ),
  def(
    'grav-g',
    'gravitation',
    'Gravitational field strength',
    'g = G·M / r²',
    { g: vars.g, M: vars.M, r: vars.r },
    {
      g: { sub: `G × {M} / {r}²`, f: (x) => (G_CONST * x.M) / (x.r * x.r) },
      M: { eq: 'M = g·r² / G', sub: '{g} × {r}² / G', f: (x) => (x.g * x.r * x.r) / G_CONST },
      r: { eq: 'r = √(G·M / g)', sub: '√(G × {M} / {g})', f: (x) => sqrt((G_CONST * x.M) / x.g) },
    },
    'Find g on a planet, or the planet’s mass from the local g.'
  ),
  def(
    'grav-v',
    'gravitation',
    'Orbital speed',
    'v = √(G·M / r)',
    { v: vars.v, M: vars.M, r: vars.r },
    {
      v: { sub: '√(G × {M} / {r})', f: (x) => sqrt((G_CONST * x.M) / x.r) },
      M: { eq: 'M = v²·r / G', sub: '{v}² × {r} / G', f: (x) => (x.v * x.v * x.r) / G_CONST },
      r: { eq: 'r = G·M / v²', sub: 'G × {M} / {v}²', f: (x) => (G_CONST * x.M) / (x.v * x.v) },
    },
    'For a circular orbit of radius r around mass M.'
  ),
  def(
    'grav-t',
    'gravitation',
    'Orbital period (Kepler’s third law)',
    'T = 2·π·√(r³ / (G·M))',
    { T: vars.T, r: vars.r, M: vars.M },
    {
      T: {
        sub: '2 × π × √({r}³ / (G × {M}))',
        f: (x) => 2 * Math.PI * sqrt((x.r * x.r * x.r) / (G_CONST * x.M)),
        steps: (c) => [
          `r³ = ${c.num(c.si.r ** 3)}`,
          `G·M = ${c.num(G_CONST * c.si.M)}`,
          `r³ / (G·M) = ${c.num(c.si.r ** 3 / (G_CONST * c.si.M))}`,
        ],
      },
      r: {
        eq: 'r = ∛(T²·G·M / 4π²)',
        sub: '∛({T}² × G × {M} / (4 × π²))',
        f: (x) => Math.cbrt((x.T * x.T * G_CONST * x.M) / (4 * Math.PI * Math.PI)),
        steps: (c) => [`T²·G·M / 4π² = ${c.num((c.si.T * c.si.T * G_CONST * c.si.M) / (4 * Math.PI * Math.PI))}`],
      },
      M: {
        eq: 'M = 4π²·r³ / (G·T²)',
        sub: '4 × π² × {r}³ / (G × {T}²)',
        f: (x) => (4 * Math.PI * Math.PI * x.r * x.r * x.r) / (G_CONST * x.T * x.T),
        steps: (c) => [`4π²·r³ = ${c.num(4 * Math.PI * Math.PI * c.si.r ** 3)}`],
      },
    },
    'Same relation as Kepler’s third law T² ∝ r³.'
  ),
  def(
    'grav-ve',
    'gravitation',
    'Escape speed',
    'v_e = √(2·G·M / r)',
    { ve: vars.ve, M: vars.M, r: vars.r },
    {
      ve: { sub: '√(2 × G × {M} / {r})', f: (x) => sqrt((2 * G_CONST * x.M) / x.r) },
      M: { eq: 'M = v_e²·r / (2·G)', sub: '{ve}² × {r} / (2 × G)', f: (x) => (x.ve * x.ve * x.r) / (2 * G_CONST) },
      r: { eq: 'r = 2·G·M / v_e²', sub: '2 × G × {M} / {ve}²', f: (x) => (2 * G_CONST * x.M) / (x.ve * x.ve) },
    },
    'Minimum speed to escape the gravitational field (ignoring atmosphere).'
  ),
];
