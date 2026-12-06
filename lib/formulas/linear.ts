// Topic 1 — Linear (rectangular) motion with constant acceleration.

import { SolveDef } from '../types';
import { def, quadratic, sqrt, V } from './helpers';

const vars = {
  v: V('Final velocity', 'velocity'),
  u: V('Initial velocity', 'velocity'),
  a: V('Acceleration', 'acceleration'),
  t: V('Time', 'time'),
  s: V('Displacement', 'length'),
};

export const linearFormulas = [
  def(
    'lin-vel',
    'linear',
    'Velocity from acceleration',
    'v = u + a·t',
    { v: vars.v, u: vars.u, a: vars.a, t: vars.t },
    {
      v: { sub: '{u} + {a} × {t}', f: (x) => x.u + x.a * x.t },
      u: { eq: 'u = v − a·t', sub: '{v} − {a} × {t}', f: (x) => x.v - x.a * x.t },
      a: { eq: 'a = (v − u) / t', sub: '({v} − {u}) / {t}', f: (x) => (x.v - x.u) / x.t },
      t: { eq: 't = (v − u) / a', sub: '({v} − {u}) / {a}', f: (x) => (x.v - x.u) / x.a },
    },
    'Uniform acceleration: relates velocity, acceleration and time.'
  ),
  def(
    'lin-disp',
    'linear',
    'Displacement with constant acceleration',
    's = u·t + ½·a·t²',
    { s: vars.s, u: vars.u, a: vars.a, t: vars.t },
    {
      s: { sub: '{u} × {t} + ½ × {a} × {t}²', f: (x) => x.u * x.t + 0.5 * x.a * x.t * x.t },
      u: {
        eq: 'u = (s − ½·a·t²) / t',
        sub: '({s} − ½ × {a} × {t}²) / {t}',
        f: (x) => (x.s - 0.5 * x.a * x.t * x.t) / x.t,
      },
      a: {
        eq: 'a = 2·(s − u·t) / t²',
        sub: '2 × ({s} − {u} × {t}) / {t}²',
        f: (x) => (2 * (x.s - x.u * x.t)) / (x.t * x.t),
      },
      t: {
        eq: 't = [−u ± √(u² + 2·a·s)] / a   (positive root)',
        sub: '½ × {a} × t² + {u} × t − {s} = 0',
        f: (x) => quadratic(0.5 * x.a, x.u, -x.s),
        steps: (c) => {
          const a2 = 0.5 * c.si.a;
          const disc = c.si.u * c.si.u + 4 * a2 * c.si.s;
          return [
            `Write as a quadratic in t: ½·a·t² + u·t − s = 0  →  ${c.num(a2)}·t² + ${c.num(c.si.u)}·t − ${c.num(c.si.s)} = 0`,
            `Discriminant: u² + 2·a·s = ${c.num(disc)},  √${c.num(disc)} = ${c.num(Math.sqrt(Math.max(disc, 0)))}`,
          ];
        },
      },
    },
    'The core kinematics equation — works for speeding up or slowing down.'
  ),
  def(
    'lin-v2',
    'linear',
    'Velocity without time',
    'v² = u² + 2·a·s',
    { v: vars.v, u: vars.u, a: vars.a, s: vars.s },
    {
      v: { sub: '√({u}² + 2 × {a} × {s})', f: (x) => sqrt(x.u * x.u + 2 * x.a * x.s), note: 'taking the positive root' },
      u: { sub: '√({v}² − 2 × {a} × {s})', f: (x) => sqrt(x.v * x.v - 2 * x.a * x.s), note: 'taking the positive root' },
      a: { eq: 'a = (v² − u²) / (2·s)', sub: '({v}² − {u}²) / (2 × {s})', f: (x) => (x.v * x.v - x.u * x.u) / (2 * x.s) },
      s: { eq: 's = (v² − u²) / (2·a)', sub: '({v}² − {u}²) / (2 × {a})', f: (x) => (x.v * x.v - x.u * x.u) / (2 * x.a) },
    },
    'Useful when time is not known.'
  ),
  def(
    'lin-avg',
    'linear',
    'Displacement from average velocity',
    's = ½·(u + v)·t',
    { s: vars.s, u: vars.u, v: vars.v, t: vars.t },
    {
      s: { sub: '½ × ({u} + {v}) × {t}', f: (x) => 0.5 * (x.u + x.v) * x.t },
      u: { eq: 'u = 2·s / t − v', sub: '2 × {s} / {t} − {v}', f: (x) => (2 * x.s) / x.t - x.v },
      v: { eq: 'v = 2·s / t − u', sub: '2 × {s} / {t} − {u}', f: (x) => (2 * x.s) / x.t - x.u },
      t: { eq: 't = 2·s / (u + v)', sub: '2 × {s} / ({u} + {v})', f: (x) => (2 * x.s) / (x.u + x.v) },
    },
    'For constant acceleration the average velocity is ½(u + v).'
  ),
  def(
    'lin-decel',
    'linear',
    'Displacement from final velocity',
    's = v·t − ½·a·t²',
    { s: vars.s, v: vars.v, a: vars.a, t: vars.t },
    {
      s: { sub: '{v} × {t} − ½ × {a} × {t}²', f: (x) => x.v * x.t - 0.5 * x.a * x.t * x.t },
      v: {
        eq: 'v = (s + ½·a·t²) / t',
        sub: '({s} + ½ × {a} × {t}²) / {t}',
        f: (x) => (x.s + 0.5 * x.a * x.t * x.t) / x.t,
      },
      a: {
        eq: 'a = 2·(v·t − s) / t²',
        sub: '2 × ({v} × {t} − {s}) / {t}²',
        f: (x) => (2 * (x.v * x.t - x.s)) / (x.t * x.t),
      },
      t: {
        eq: 't = [v ± √(v² − 2·a·s)] / a   (positive root)',
        sub: '½ × {a} × t² − {v} × t + {s} = 0',
        f: (x) => quadratic(0.5 * x.a, -x.v, x.s),
        steps: (c) => [
          `Write as a quadratic in t: ½·a·t² − v·t + s = 0  →  ${c.num(0.5 * c.si.a)}·t² − ${c.num(c.si.v)}·t + ${c.num(c.si.s)} = 0`,
        ],
      },
    },
    'Handy when the final velocity is known instead of the initial one.'
  ),
  def(
    'lin-uniform',
    'linear',
    'Uniform motion (no acceleration)',
    's = v·t',
    { s: vars.s, v: vars.v, t: vars.t },
    {
      s: { sub: '{v} × {t}', f: (x) => x.v * x.t },
      v: { eq: 'v = s / t', sub: '{s} / {t}', f: (x) => x.s / x.t },
      t: { eq: 't = s / v', sub: '{s} / {v}', f: (x) => x.s / x.v },
    },
    'Constant speed in a straight line.'
  ),
];

export const linVel: SolveDef | undefined = linearFormulas[0].solves.v;
