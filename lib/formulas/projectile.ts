// Topic 4 — Projectile motion (launched from level ground, no air resistance).

import { acos, asin, def, quadratic, sqrt, V } from './helpers';

const G = 9.81;

const vars = {
  T: V('Time of flight', 'time'),
  H: V('Maximum height', 'length'),
  R: V('Horizontal range', 'length'),
  u: V('Launch speed', 'velocity'),
  th: V('Launch angle', 'angle', { sym: 'θ', defUnit: 'deg' }),
  g: V('Gravitational acceleration', 'acceleration', { def: G }),
  t: V('Time', 'time'),
  x: V('Horizontal position', 'length'),
  y: V('Vertical position', 'length'),
  v: V('Speed at time t', 'velocity'),
};

export const projectileFormulas = [
  def(
    'proj-t',
    'projectile',
    'Time of flight',
    'T = 2·u·sin(θ) / g',
    { T: vars.T, u: vars.u, th: vars.th, g: vars.g },
    {
      T: { sub: '2 × {u} × sin({th}) / {g}', f: (x) => (2 * x.u * Math.sin(x.th)) / x.g },
      u: { eq: 'u = T·g / (2·sin θ)', sub: '{T} × {g} / (2 × sin({th}))', f: (x) => (x.T * x.g) / (2 * Math.sin(x.th)) },
      g: { eq: 'g = 2·u·sin θ / T', sub: '2 × {u} × sin({th}) / {T}', f: (x) => (2 * x.u * Math.sin(x.th)) / x.T },
      th: {
        eq: 'θ = sin⁻¹(T·g / 2u)',
        sub: 'sin θ = {T} × {g} / (2 × {u})',
        f: (x) => asin((x.T * x.g) / (2 * x.u)),
        steps: (c) => [`sin θ = ${c.num((c.si.T * c.si.g) / (2 * c.si.u))}`],
      },
    },
    'For a projectile landing at the launch height.'
  ),
  def(
    'proj-h',
    'projectile',
    'Maximum height',
    'H = u²·sin²(θ) / (2·g)',
    { H: vars.H, u: vars.u, th: vars.th, g: vars.g },
    {
      H: {
        sub: '{u}² × sin²({th}) / (2 × {g})',
        f: (x) => (x.u * x.u * Math.sin(x.th) ** 2) / (2 * x.g),
      },
      u: {
        eq: 'u = √(2·g·H) / sin θ',
        sub: '√(2 × {g} × {H}) / sin({th})',
        f: (x) => sqrt(2 * x.g * x.H) / Math.sin(x.th),
      },
      g: { eq: 'g = u²·sin²θ / (2·H)', sub: '{u}² × sin²({th}) / (2 × {H})', f: (x) => (x.u * x.u * Math.sin(x.th) ** 2) / (2 * x.H) },
      th: {
        eq: 'θ = sin⁻¹(√(2·g·H) / u)',
        sub: 'sin θ = √(2 × {g} × {H}) / {u}',
        f: (x) => asin(sqrt(2 * x.g * x.H) / x.u),
        steps: (c) => [`sin θ = ${c.num(sqrt(2 * c.si.g * c.si.H) / c.si.u)}`],
      },
    },
    'Highest point above level ground.'
  ),
  def(
    'proj-r',
    'projectile',
    'Horizontal range',
    'R = u²·sin(2θ) / g',
    { R: vars.R, u: vars.u, th: vars.th, g: vars.g },
    {
      R: { sub: '{u}² × sin(2 × {th}) / {g}', f: (x) => (x.u * x.u * Math.sin(2 * x.th)) / x.g },
      u: { eq: 'u = √(R·g / sin 2θ)', sub: '√({R} × {g} / sin(2 × {th}))', f: (x) => sqrt((x.R * x.g) / Math.sin(2 * x.th)) },
      g: { eq: 'g = u²·sin 2θ / R', sub: '{u}² × sin(2 × {th}) / {R}', f: (x) => (x.u * x.u * Math.sin(2 * x.th)) / x.R },
      th: {
        eq: 'θ = ½·sin⁻¹(R·g / u²)',
        sub: 'sin(2θ) = {R} × {g} / {u}²',
        f: (x) => 0.5 * asin((x.R * x.g) / (x.u * x.u)),
        steps: (c) => {
          const s = (c.si.R * c.si.g) / (c.si.u * c.si.u);
          return [
            `sin(2θ) = ${c.num(s)}  →  2θ = ${c.num((Math.asin(s) * 180) / Math.PI)}°`,
            `θ = ${c.num((0.5 * Math.asin(s) * 180) / Math.PI)}°   (the complementary angle ${c.num(90 - (0.5 * Math.asin(s) * 180) / Math.PI)}° gives the same range)`,
          ];
        },
      },
    },
    'For a projectile landing at the launch height.'
  ),
  def(
    'proj-x',
    'projectile',
    'Horizontal position at time t',
    'x = u·cos(θ)·t',
    { x: vars.x, u: vars.u, th: vars.th, t: vars.t },
    {
      x: { sub: '{u} × cos({th}) × {t}', f: (x) => x.u * Math.cos(x.th) * x.t },
      u: { eq: 'u = x / (cos θ · t)', sub: '{x} / (cos({th}) × {t})', f: (x) => x.x / (Math.cos(x.th) * x.t) },
      t: { eq: 't = x / (u·cos θ)', sub: '{x} / ({u} × cos({th}))', f: (x) => x.x / (x.u * Math.cos(x.th)) },
      th: {
        eq: 'θ = cos⁻¹(x / (u·t))',
        sub: 'cos θ = {x} / ({u} × {t})',
        f: (x) => acos(x.x / (x.u * x.t)),
        steps: (c) => [`cos θ = ${c.num(c.si.x / (c.si.u * c.si.t))}`],
      },
    },
    'Horizontal motion has constant velocity.'
  ),
  def(
    'proj-y',
    'projectile',
    'Vertical position at time t',
    'y = u·sin(θ)·t − ½·g·t²',
    { y: vars.y, u: vars.u, th: vars.th, t: vars.t, g: vars.g },
    {
      y: { sub: '{u} × sin({th}) × {t} − ½ × {g} × {t}²', f: (x) => x.u * Math.sin(x.th) * x.t - 0.5 * x.g * x.t * x.t },
      u: {
        eq: 'u = (y + ½·g·t²) / (sin θ · t)',
        sub: '({y} + ½ × {g} × {t}²) / (sin({th}) × {t})',
        f: (x) => (x.y + 0.5 * x.g * x.t * x.t) / (Math.sin(x.th) * x.t),
      },
      t: {
        eq: 't = [u·sin θ ± √((u·sin θ)² − 2·g·y)] / g   (positive root)',
        sub: '½ × {g} × t² − ({u} × sin({th})) × t + {y} = 0',
        f: (x) => quadratic(0.5 * x.g, -x.u * Math.sin(x.th), x.y),
        steps: (c) => [
          `u·sin θ = ${c.num(c.si.u * Math.sin(c.si.th))}`,
          `Write as a quadratic in t: ½·g·t² − (u·sin θ)·t + y = 0`,
        ],
      },
      g: {
        eq: 'g = 2·(u·sin θ · t − y) / t²',
        sub: '2 × ({u} × sin({th}) × {t} − {y}) / {t}²',
        f: (x) => (2 * (x.u * Math.sin(x.th) * x.t - x.y)) / (x.t * x.t),
      },
      th: {
        eq: 'θ = sin⁻¹((y + ½·g·t²) / (u·t))',
        sub: 'sin θ = ({y} + ½ × {g} × {t}²) / ({u} × {t})',
        f: (x) => asin((x.y + 0.5 * x.g * x.t * x.t) / (x.u * x.t)),
        steps: (c) => [
          `sin θ = ${c.num((c.si.y + 0.5 * c.si.g * c.si.t * c.si.t) / (c.si.u * c.si.t))}`,
        ],
      },
    },
    'Vertical motion is free fall with initial vertical speed u·sin θ.'
  ),
  def(
    'proj-v',
    'projectile',
    'Speed at time t',
    'v = √((u·cos θ)² + (u·sin θ − g·t)²)',
    { v: vars.v, u: vars.u, th: vars.th, t: vars.t, g: vars.g },
    {
      v: {
        sub: '√(({u} × cos({th}))² + ({u} × sin({th}) − {g} × {t})²)',
        f: (x) => sqrt((x.u * Math.cos(x.th)) ** 2 + (x.u * Math.sin(x.th) - x.g * x.t) ** 2),
        steps: (c) => {
          const vx = c.si.u * Math.cos(c.si.th);
          const vy = c.si.u * Math.sin(c.si.th) - c.si.g * c.si.t;
          return [
            `Horizontal component: vₓ = u·cos θ = ${c.num(vx)} m/s (constant)`,
            `Vertical component: v_y = u·sin θ − g·t = ${c.num(vy)} m/s`,
            `v = √(vₓ² + v_y²) = √(${c.num(vx * vx)} + ${c.num(vy * vy)})`,
          ];
        },
      },
      u: {
        eq: 'u (from v² = u² + 2·g·y … solve the quadratic in u)',
        sub: 'u² − (2·g·t·sin θ)·u + (g²·t² − v²) = 0',
        f: (x) => quadratic(1, -2 * x.g * x.t * Math.sin(x.th), x.g * x.g * x.t * x.t - x.v * x.v),
        steps: (c) => [
          `Expand v² = (u·cos θ)² + (u·sin θ − g·t)² and collect powers of u`,
          `Quadratic: u² − ${c.num(2 * c.si.g * c.si.t * Math.sin(c.si.th))}·u + ${c.num(c.si.g * c.si.g * c.si.t * c.si.t - c.si.v * c.si.v)} = 0`,
        ],
      },
      t: {
        eq: 't (solve the quadratic in t)',
        sub: 'g²·t² − (2·u·g·sin θ)·t + (u² − v²) = 0',
        f: (x) => quadratic(x.g * x.g, -2 * x.u * x.g * Math.sin(x.th), x.u * x.u - x.v * x.v),
        steps: (c) => [
          `Rearrange v² = (u·cos θ)² + (u·sin θ − g·t)² as a quadratic in t`,
        ],
      },
      g: {
        eq: 'g (solve the quadratic in g)',
        sub: 't²·g² − (2·u·t·sin θ)·g + (u² − v²) = 0',
        f: (x) => quadratic(x.t * x.t, -2 * x.u * x.t * Math.sin(x.th), x.u * x.u - x.v * x.v),
        steps: (c) => [`Rearrange as a quadratic in g`],
      },
    },
    'Combines the horizontal and vertical velocity components.'
  ),
];
