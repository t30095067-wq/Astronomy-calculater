// Topic 6 — Work, energy and power.

import { acos, def, sqrt, V } from './helpers';

const G = 9.81;

const vars = {
  Wrk: V('Work / Energy', 'energy', { sym: 'W' }),
  F: V('Force', 'force'),
  d: V('Distance', 'length', { sym: 'd' }),
  th: V('Angle', 'angle', { sym: 'θ', defUnit: 'deg' }),
  KE: V('Kinetic energy', 'energy', { sym: 'KE' }),
  m: V('Mass', 'mass'),
  v: V('Speed', 'velocity'),
  PE: V('Potential energy', 'energy', { sym: 'PE' }),
  g: V('Gravitational acceleration', 'acceleration', { def: G }),
  h: V('Height', 'length', { sym: 'h' }),
  u: V('Initial speed', 'velocity', { sym: 'u' }),
  P: V('Power', 'power', { sym: 'P' }),
  t: V('Time', 'time', { sym: 't' }),
  E: V('Total mechanical energy', 'energy', { sym: 'E' }),
  k: V('Spring constant', 'springk', { sym: 'k' }),
  x: V('Displacement', 'length', { sym: 'x' }),
};

export const workFormulas = [
  def(
    'wrk-work',
    'work',
    'Work done by a force',
    'W = F·d·cos(θ)',
    { Wrk: vars.Wrk, F: vars.F, d: vars.d, th: vars.th },
    {
      Wrk: { sub: '{F} × {d} × cos({th})', f: (x) => x.F * x.d * Math.cos(x.th) },
      F: { eq: 'F = W / (d·cos θ)', sub: '{Wrk} / ({d} × cos({th}))', f: (x) => x.Wrk / (x.d * Math.cos(x.th)) },
      d: { eq: 'd = W / (F·cos θ)', sub: '{Wrk} / ({F} × cos({th}))', f: (x) => x.Wrk / (x.F * Math.cos(x.th)) },
      th: {
        eq: 'θ = cos⁻¹(W / (F·d))',
        sub: 'cos θ = {Wrk} / ({F} × {d})',
        f: (x) => acos(x.Wrk / (x.F * x.d)),
        steps: (c) => [`cos θ = ${c.num(c.si.Wrk / (c.si.F * c.si.d))}`],
      },
    },
    'θ = 0° when the force is along the displacement.'
  ),
  def(
    'wrk-ke',
    'work',
    'Kinetic energy',
    'KE = ½·m·v²',
    { KE: vars.KE, m: vars.m, v: vars.v },
    {
      KE: { sub: '½ × {m} × {v}²', f: (x) => 0.5 * x.m * x.v * x.v },
      m: { eq: 'm = 2·KE / v²', sub: '2 × {KE} / {v}²', f: (x) => (2 * x.KE) / (x.v * x.v) },
      v: { eq: 'v = √(2·KE / m)', sub: '√(2 × {KE} / {m})', f: (x) => sqrt((2 * x.KE) / x.m), note: 'taking the positive root' },
    }
  ),
  def(
    'wrk-pe',
    'work',
    'Gravitational potential energy',
    'PE = m·g·h',
    { PE: vars.PE, m: vars.m, g: vars.g, h: vars.h },
    {
      PE: { sub: '{m} × {g} × {h}', f: (x) => x.m * x.g * x.h },
      m: { eq: 'm = PE / (g·h)', sub: '{PE} / ({g} × {h})', f: (x) => x.PE / (x.g * x.h) },
      g: { eq: 'g = PE / (m·h)', sub: '{PE} / ({m} × {h})', f: (x) => x.PE / (x.m * x.h) },
      h: { eq: 'h = PE / (m·g)', sub: '{PE} / ({m} × {g})', f: (x) => x.PE / (x.m * x.g) },
    },
    'Height h is measured from the chosen reference level.'
  ),
  def(
    'wrk-net',
    'work',
    'Work–energy theorem',
    'W = ½·m·(v² − u²)',
    { Wrk: vars.Wrk, m: vars.m, v: vars.v, u: vars.u },
    {
      Wrk: { sub: '½ × {m} × ({v}² − {u}²)', f: (x) => 0.5 * x.m * (x.v * x.v - x.u * x.u) },
      m: { eq: 'm = 2·W / (v² − u²)', sub: '2 × {Wrk} / ({v}² − {u}²)', f: (x) => (2 * x.Wrk) / (x.v * x.v - x.u * x.u) },
      v: {
        eq: 'v = √(u² + 2·W / m)',
        sub: '√({u}² + 2 × {Wrk} / {m})',
        f: (x) => sqrt(x.u * x.u + (2 * x.Wrk) / x.m),
        note: 'taking the positive root',
      },
      u: {
        eq: 'u = √(v² − 2·W / m)',
        sub: '√({v}² − 2 × {Wrk} / {m})',
        f: (x) => sqrt(x.v * x.v - (2 * x.Wrk) / x.m),
        note: 'taking the positive root',
      },
    },
    'Net work equals the change in kinetic energy.'
  ),
  def(
    'wrk-power',
    'work',
    'Power from work',
    'P = W / t',
    { P: vars.P, Wrk: vars.Wrk, t: vars.t },
    {
      P: { sub: '{Wrk} / {t}', f: (x) => x.Wrk / x.t },
      Wrk: { eq: 'W = P·t', sub: '{P} × {t}', f: (x) => x.P * x.t },
      t: { eq: 't = W / P', sub: '{Wrk} / {P}', f: (x) => x.Wrk / x.P },
    }
  ),
  def(
    'wrk-pforce',
    'work',
    'Power from force and speed',
    'P = F·v',
    { P: vars.P, F: vars.F, v: vars.v },
    {
      P: { sub: '{F} × {v}', f: (x) => x.F * x.v },
      F: { eq: 'F = P / v', sub: '{P} / {v}', f: (x) => x.P / x.v },
      v: { eq: 'v = P / F', sub: '{P} / {F}', f: (x) => x.P / x.F },
    },
    'For motion at constant speed.'
  ),
  def(
    'wrk-cons',
    'work',
    'Mechanical energy conservation',
    'E = ½·m·v² + m·g·h',
    { E: vars.E, m: vars.m, v: vars.v, g: vars.g, h: vars.h },
    {
      E: { sub: '½ × {m} × {v}² + {m} × {g} × {h}', f: (x) => 0.5 * x.m * x.v * x.v + x.m * x.g * x.h },
      v: {
        eq: 'v = √(2·(E − m·g·h) / m)',
        sub: '√(2 × ({E} − {m} × {g} × {h}) / {m})',
        f: (x) => sqrt((2 * (x.E - x.m * x.g * x.h)) / x.m),
        note: 'taking the positive root',
      },
      h: {
        eq: 'h = (E − ½·m·v²) / (m·g)',
        sub: '({E} − ½ × {m} × {v}²) / ({m} × {g})',
        f: (x) => (x.E - 0.5 * x.m * x.v * x.v) / (x.m * x.g),
      },
      m: {
        eq: 'm = E / (½·v² + g·h)',
        sub: '{E} / (½ × {v}² + {g} × {h})',
        f: (x) => x.E / (0.5 * x.v * x.v + x.g * x.h),
      },
      g: {
        eq: 'g = (E − ½·m·v²) / (m·h)',
        sub: '({E} − ½ × {m} × {v}²) / ({m} × {h})',
        f: (x) => (x.E - 0.5 * x.m * x.v * x.v) / (x.m * x.h),
      },
    },
    'Kinetic + potential energy stays constant when only gravity does work.'
  ),
  def(
    'wrk-spring',
    'work',
    'Elastic potential energy',
    'PE = ½·k·x²',
    { PE: vars.PE, k: vars.k, x: vars.x },
    {
      PE: { sub: '½ × {k} × {x}²', f: (x) => 0.5 * x.k * x.x * x.x },
      k: { eq: 'k = 2·PE / x²', sub: '2 × {PE} / {x}²', f: (x) => (2 * x.PE) / (x.x * x.x) },
      x: { eq: 'x = √(2·PE / k)', sub: '√(2 × {PE} / {k})', f: (x) => sqrt((2 * x.PE) / x.k) },
    }
  ),
];
