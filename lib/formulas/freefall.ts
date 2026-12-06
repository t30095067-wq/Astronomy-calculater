// Topic 3 — Free fall and vertical motion.
// Convention: g is treated as a positive magnitude (9.81 m/s² on Earth);
// pick the direction consistently when combining with an initial velocity.

import { def, quadratic, sqrt, V } from './helpers';

const G = 9.81;

const vars = {
  v: V('Final speed', 'velocity'),
  u: V('Initial speed', 'velocity'),
  g: V('Gravitational acceleration', 'acceleration', { def: G }),
  t: V('Time', 'time'),
  h: V('Height / distance', 'length'),
  H: V('Maximum height', 'length', { sym: 'H' }),
};

export const freefallFormulas = [
  def(
    'ff-vel',
    'freefall',
    'Speed during free fall',
    'v = u + g·t',
    { v: vars.v, u: vars.u, g: vars.g, t: vars.t },
    {
      v: { sub: '{u} + {g} × {t}', f: (x) => x.u + x.g * x.t },
      u: { eq: 'u = v − g·t', sub: '{v} − {g} × {t}', f: (x) => x.v - x.g * x.t },
      g: { eq: 'g = (v − u) / t', sub: '({v} − {u}) / {t}', f: (x) => (x.v - x.u) / x.t },
      t: { eq: 't = (v − u) / g', sub: '({v} − {u}) / {g}', f: (x) => (x.v - x.u) / x.g },
    },
    'g defaults to 9.81 m/s² — change it for other planets, or click ƒx to find g.'
  ),
  def(
    'ff-height',
    'freefall',
    'Height in free fall',
    'h = u·t + ½·g·t²',
    { h: vars.h, u: vars.u, g: vars.g, t: vars.t },
    {
      h: { sub: '{u} × {t} + ½ × {g} × {t}²', f: (x) => x.u * x.t + 0.5 * x.g * x.t * x.t },
      u: {
        eq: 'u = (h − ½·g·t²) / t',
        sub: '({h} − ½ × {g} × {t}²) / {t}',
        f: (x) => (x.h - 0.5 * x.g * x.t * x.t) / x.t,
      },
      g: {
        eq: 'g = 2·(h − u·t) / t²',
        sub: '2 × ({h} − {u} × {t}) / {t}²',
        f: (x) => (2 * (x.h - x.u * x.t)) / (x.t * x.t),
      },
      t: {
        eq: 't = [−u ± √(u² + 2·g·h)] / g   (positive root)',
        sub: '½ × {g} × t² + {u} × t − {h} = 0',
        f: (x) => quadratic(0.5 * x.g, x.u, -x.h),
        steps: (c) => [
          `Write as a quadratic in t: ½·g·t² + u·t − h = 0  →  ${c.num(0.5 * c.si.g)}·t² + ${c.num(c.si.u)}·t − ${c.num(c.si.h)} = 0`,
        ],
      },
    },
    'g defaults to 9.81 m/s² (Earth).'
  ),
  def(
    'ff-v2',
    'freefall',
    'Speed without time',
    'v² = u² + 2·g·h',
    { v: vars.v, u: vars.u, g: vars.g, h: vars.h },
    {
      v: { sub: '√({u}² + 2 × {g} × {h})', f: (x) => sqrt(x.u * x.u + 2 * x.g * x.h), note: 'taking the positive root' },
      u: { sub: '√({v}² − 2 × {g} × {h})', f: (x) => sqrt(x.v * x.v - 2 * x.g * x.h), note: 'taking the positive root' },
      g: { eq: 'g = (v² − u²) / (2·h)', sub: '({v}² − {u}²) / (2 × {h})', f: (x) => (x.v * x.v - x.u * x.u) / (2 * x.h) },
      h: { eq: 'h = (v² − u²) / (2·g)', sub: '({v}² − {u}²) / (2 × {g})', f: (x) => (x.v * x.v - x.u * x.u) / (2 * x.g) },
    }
  ),
  def(
    'ff-drop-h',
    'freefall',
    'Height dropped from rest',
    'h = ½·g·t²',
    { h: vars.h, g: vars.g, t: vars.t },
    {
      h: { sub: '½ × {g} × {t}²', f: (x) => 0.5 * x.g * x.t * x.t },
      g: { eq: 'g = 2·h / t²', sub: '2 × {h} / {t}²', f: (x) => (2 * x.h) / (x.t * x.t) },
      t: {
        eq: 't = √(2·h / g)',
        sub: '√(2 × {h} / {g})',
        f: (x) => sqrt((2 * x.h) / x.g),
        steps: (c) => [`2·h / g = ${c.num((2 * c.si.h) / c.si.g)}`],
      },
    },
    'Object starting from rest (u = 0).'
  ),
  def(
    'ff-drop-v',
    'freefall',
    'Speed after falling from rest',
    'v = √(2·g·h)',
    { v: vars.v, g: vars.g, h: vars.h },
    {
      v: { sub: '√(2 × {g} × {h})', f: (x) => sqrt(2 * x.g * x.h) },
      g: { eq: 'g = v² / (2·h)', sub: '{v}² / (2 × {h})', f: (x) => (x.v * x.v) / (2 * x.h) },
      h: { eq: 'h = v² / (2·g)', sub: '{v}² / (2 × {g})', f: (x) => (x.v * x.v) / (2 * x.g) },
    },
    'Object starting from rest (u = 0).'
  ),
  def(
    'ff-max-h',
    'freefall',
    'Maximum height (projected upward)',
    'H = u² / (2·g)',
    { H: vars.H, u: vars.u, g: vars.g },
    {
      H: { sub: '{u}² / (2 × {g})', f: (x) => (x.u * x.u) / (2 * x.g) },
      u: { eq: 'u = √(2·g·H)', sub: '√(2 × {g} × {H})', f: (x) => sqrt(2 * x.g * x.H) },
      g: { eq: 'g = u² / (2·H)', sub: '{u}² / (2 × {H})', f: (x) => (x.u * x.u) / (2 * x.H) },
    },
    'Launch straight up with speed u; speed at the top is zero.'
  ),
  def(
    'ff-time-up',
    'freefall',
    'Time to reach maximum height',
    't = u / g',
    { t: vars.t, u: vars.u, g: vars.g },
    {
      t: { sub: '{u} / {g}', f: (x) => x.u / x.g },
      u: { eq: 'u = g·t', sub: '{g} × {t}', f: (x) => x.g * x.t },
      g: { eq: 'g = u / t', sub: '{u} / {t}', f: (x) => x.u / x.t },
    },
    'Launch straight up; time until the object stops rising.'
  ),
];
