// Topic 7 — Momentum and impulse.

import { def, guard, V } from './helpers';

const vars = {
  p: V('Momentum', 'momentum'),
  m: V('Mass', 'mass', { sym: 'm' }),
  v: V('Final speed', 'velocity', { sym: 'v' }),
  u: V('Initial speed', 'velocity', { sym: 'u' }),
  J: V('Impulse', 'momentum', { sym: 'J' }),
  F: V('Force', 'force', { sym: 'F' }),
  dt: V('Time interval', 'time', { sym: 'Δt' }),
  m1: V('Mass 1', 'mass', { sym: 'm₁' }),
  m2: V('Mass 2', 'mass', { sym: 'm₂' }),
  u1: V('Initial speed of 1', 'velocity', { sym: 'u₁' }),
  u2: V('Initial speed of 2', 'velocity', { sym: 'u₂' }),
  v1: V('Final speed of 1', 'velocity', { sym: 'v₁' }),
  v2: V('Final speed of 2', 'velocity', { sym: 'v₂' }),
  e: V('Coefficient of restitution', 'none', { sym: 'e' }),
};

const cons = 'm₁·u₁ + m₂·u₂ = m₁·v₁ + m₂·v₂';

export const momentumFormulas = [
  def(
    'mom-p',
    'momentum',
    'Linear momentum',
    'p = m·v',
    { p: vars.p, m: vars.m, v: vars.v },
    {
      p: { sub: '{m} × {v}', f: (x) => x.m * x.v },
      m: { eq: 'm = p / v', sub: '{p} / {v}', f: (x) => x.p / x.v },
      v: { eq: 'v = p / m', sub: '{p} / {m}', f: (x) => x.p / x.m },
    }
  ),
  def(
    'mom-imp',
    'momentum',
    'Impulse from a constant force',
    'J = F·Δt',
    { J: vars.J, F: vars.F, dt: vars.dt },
    {
      J: { sub: '{F} × {dt}', f: (x) => x.F * x.dt },
      F: { eq: 'F = J / Δt', sub: '{J} / {dt}', f: (x) => x.J / x.dt },
      dt: { eq: 'Δt = J / F', sub: '{J} / {F}', f: (x) => x.J / x.F },
    },
    'Impulse equals the change in momentum.'
  ),
  def(
    'mom-dp',
    'momentum',
    'Impulse = change in momentum',
    'J = m·(v − u)',
    { J: vars.J, m: vars.m, v: vars.v, u: vars.u },
    {
      J: { sub: '{m} × ({v} − {u})', f: (x) => x.m * (x.v - x.u) },
      m: { eq: 'm = J / (v − u)', sub: '{J} / ({v} − {u})', f: (x) => x.J / (x.v - x.u) },
      v: { eq: 'v = J / m + u', sub: '{J} / {m} + {u}', f: (x) => x.J / x.m + x.u },
      u: { eq: 'u = v − J / m', sub: '{v} − {J} / {m}', f: (x) => x.v - x.J / x.m },
    }
  ),
  def(
    'mom-cons',
    'momentum',
    'Conservation of momentum (1D)',
    cons,
    {
      m1: vars.m1, u1: vars.u1, m2: vars.m2, u2: vars.u2, v1: vars.v1, v2: vars.v2,
    },
    {
      v1: {
        eq: 'v₁ = (m₁·u₁ + m₂·u₂ − m₂·v₂) / m₁',
        sub: '({m1} × {u1} + {m2} × {u2} − {m2} × {v2}) / {m1}',
        f: (x) => (x.m1 * x.u1 + x.m2 * x.u2 - x.m2 * x.v2) / x.m1,
        uses: ['m1', 'u1', 'm2', 'u2', 'v2'],
      },
      v2: {
        eq: 'v₂ = (m₁·u₁ + m₂·u₂ − m₁·v₁) / m₂',
        sub: '({m1} × {u1} + {m2} × {u2} − {m1} × {v1}) / {m2}',
        f: (x) => (x.m1 * x.u1 + x.m2 * x.u2 - x.m1 * x.v1) / x.m2,
        uses: ['m1', 'u1', 'm2', 'u2', 'v1'],
      },
      u1: {
        eq: 'u₁ = (m₁·v₁ + m₂·v₂ − m₂·u₂) / m₁',
        sub: '({m1} × {v1} + {m2} × {v2} − {m2} × {u2}) / {m1}',
        f: (x) => (x.m1 * x.v1 + x.m2 * x.v2 - x.m2 * x.u2) / x.m1,
        uses: ['m1', 'v1', 'm2', 'v2', 'u2'],
      },
      u2: {
        eq: 'u₂ = (m₁·v₁ + m₂·v₂ − m₁·u₁) / m₂',
        sub: '({m1} × {v1} + {m2} × {v2} − {m1} × {u1}) / {m2}',
        f: (x) => (x.m1 * x.v1 + x.m2 * x.v2 - x.m1 * x.u1) / x.m2,
        uses: ['m1', 'v1', 'm2', 'v2', 'u1'],
      },
      m1: {
        eq: 'm₁ = m₂·(v₂ − u₂) / (u₁ − v₁)',
        sub: '{m2} × ({v2} − {u2}) / ({u1} − {v1})',
        f: (x) => {
          guard(x.u1 - x.v1 !== 0, 'Denominator is zero — u₁ must differ from v₁ for this rearrangement.');
          return (x.m2 * (x.v2 - x.u2)) / (x.u1 - x.v1);
        },
        uses: ['m2', 'u1', 'u2', 'v1', 'v2'],
      },
      m2: {
        eq: 'm₂ = m₁·(v₁ − u₁) / (2·u₂ − u₁ − v₁)',
        sub: '{m1} × ({v1} − {u1}) / (2 × {u2} − {u1} − {v1})',
        f: (x) => {
          const den = 2 * x.u2 - x.u1 - x.v1;
          guard(den !== 0, 'Denominator is zero — check the given velocities.');
          return (x.m1 * (x.v1 - x.u1)) / den;
        },
        uses: ['m1', 'u1', 'u2', 'v1'],
      },
    },
    'Total momentum before = total momentum after (no external forces).'
  ),
  def(
    'mom-el',
    'momentum',
    'Elastic collision (1D)',
    'v₁ = ((m₁ − m₂)·u₁ + 2·m₂·u₂) / (m₁ + m₂)',
    {
      m1: vars.m1, m2: vars.m2, u1: vars.u1, u2: vars.u2, v1: vars.v1, v2: vars.v2,
    },
    {
      v1: {
        sub: '(({m1} − {m2}) × {u1} + 2 × {m2} × {u2}) / ({m1} + {m2})',
        f: (x) => ((x.m1 - x.m2) * x.u1 + 2 * x.m2 * x.u2) / (x.m1 + x.m2),
        uses: ['m1', 'm2', 'u1', 'u2'],
      },
      v2: {
        eq: 'v₂ = ((m₂ − m₁)·u₂ + 2·m₁·u₁) / (m₁ + m₂)',
        sub: '(({m2} − {m1}) × {u2} + 2 × {m1} × {u1}) / ({m1} + {m2})',
        f: (x) => ((x.m2 - x.m1) * x.u2 + 2 * x.m1 * x.u1) / (x.m1 + x.m2),
        uses: ['m1', 'm2', 'u1', 'u2'],
      },
      m1: {
        eq: 'm₁ = m₂·(2·u₂ − u₁ − v₁) / (v₁ − u₁)',
        sub: '{m2} × (2 × {u2} − {u1} − {v1}) / ({v1} − {u1})',
        f: (x) => {
          guard(x.v1 - x.u1 !== 0, 'Denominator is zero — v₁ must differ from u₁ for this rearrangement.');
          return (x.m2 * (2 * x.u2 - x.u1 - x.v1)) / (x.v1 - x.u1);
        },
        uses: ['m2', 'u1', 'u2', 'v1'],
      },
      m2: {
        eq: 'm₂ = m₁·(v₁ − u₁) / (2·u₂ − u₁ − v₁)',
        sub: '{m1} × ({v1} − {u1}) / (2 × {u2} − {u1} − {v1})',
        f: (x) => {
          const den = 2 * x.u2 - x.u1 - x.v1;
          guard(den !== 0, 'Denominator is zero — check the given velocities.');
          return (x.m1 * (x.v1 - x.u1)) / den;
        },
        uses: ['m1', 'u1', 'u2', 'v1'],
      },
    },
    'Both momentum and kinetic energy are conserved.'
  ),
  def(
    'mom-rest',
    'momentum',
    'Coefficient of restitution',
    'e = (v₂ − v₁) / (u₁ − u₂)',
    { e: vars.e, v1: vars.v1, v2: vars.v2, u1: vars.u1, u2: vars.u2 },
    {
      e: {
        sub: '({v2} − {v1}) / ({u1} − {u2})',
        f: (x) => {
          guard(x.u1 - x.u2 !== 0, 'Denominator is zero — the initial speeds must differ.');
          return (x.v2 - x.v1) / (x.u1 - x.u2);
        },
      },
      v1: { eq: 'v₁ = v₂ − e·(u₁ − u₂)', sub: '{v2} − {e} × ({u1} − {u2})', f: (x) => x.v2 - x.e * (x.u1 - x.u2) },
      v2: { eq: 'v₂ = v₁ + e·(u₁ − u₂)', sub: '{v1} + {e} × ({u1} − {u2})', f: (x) => x.v1 + x.e * (x.u1 - x.u2) },
      u1: { eq: 'u₁ = u₂ + (v₂ − v₁) / e', sub: '{u2} + ({v2} − {v1}) / {e}', f: (x) => x.u2 + (x.v2 - x.v1) / x.e },
      u2: { eq: 'u₂ = u₁ − (v₂ − v₁) / e', sub: '{u1} − ({v2} − {v1}) / {e}', f: (x) => x.u1 - (x.v2 - x.v1) / x.e },
    },
    'e = 1 perfectly elastic, e = 0 perfectly inelastic.'
  ),
];
