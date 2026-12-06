// Topic 2 — Angular (rotational) motion with constant angular acceleration.

import { def, quadratic, sqrt, V } from './helpers';

const vars = {
  w: V('Final angular velocity', 'angvel', { sym: 'ω' }),
  w0: V('Initial angular velocity', 'angvel', { sym: 'ω₀' }),
  al: V('Angular acceleration', 'angacc', { sym: 'α' }),
  t: V('Time', 'time'),
  th: V('Angular displacement', 'angle', { sym: 'θ', defUnit: 'rad' }),
  r: V('Radius', 'length'),
  v: V('Linear speed', 'velocity'),
  tau: V('Torque', 'torque', { sym: 'τ' }),
  I: V('Moment of inertia', 'inertia', { sym: 'I' }),
};

export const angularFormulas = [
  def(
    'ang-vel',
    'angular',
    'Angular velocity from angular acceleration',
    'ω = ω₀ + α·t',
    { w: vars.w, w0: vars.w0, al: vars.al, t: vars.t },
    {
      w: { sub: '{w0} + {al} × {t}', f: (x) => x.w0 + x.al * x.t },
      w0: { eq: 'ω₀ = ω − α·t', sub: '{w} − {al} × {t}', f: (x) => x.w - x.al * x.t },
      al: { eq: 'α = (ω − ω₀) / t', sub: '({w} − {w0}) / {t}', f: (x) => (x.w - x.w0) / x.t },
      t: { eq: 't = (ω − ω₀) / α', sub: '({w} − {w0}) / {al}', f: (x) => (x.w - x.w0) / x.al },
    },
    'Rotational analogue of v = u + a·t.'
  ),
  def(
    'ang-disp',
    'angular',
    'Angular displacement',
    'θ = ω₀·t + ½·α·t²',
    { th: vars.th, w0: vars.w0, al: vars.al, t: vars.t },
    {
      th: { sub: '{w0} × {t} + ½ × {al} × {t}²', f: (x) => x.w0 * x.t + 0.5 * x.al * x.t * x.t },
      w0: {
        eq: 'ω₀ = (θ − ½·α·t²) / t',
        sub: '({th} − ½ × {al} × {t}²) / {t}',
        f: (x) => (x.th - 0.5 * x.al * x.t * x.t) / x.t,
      },
      al: {
        eq: 'α = 2·(θ − ω₀·t) / t²',
        sub: '2 × ({th} − {w0} × {t}) / {t}²',
        f: (x) => (2 * (x.th - x.w0 * x.t)) / (x.t * x.t),
      },
      t: {
        eq: 't = [−ω₀ ± √(ω₀² + 2·α·θ)] / α   (positive root)',
        sub: '½ × {al} × t² + {w0} × t − {th} = 0',
        f: (x) => quadratic(0.5 * x.al, x.w0, -x.th),
        steps: (c) => [
          `Write as a quadratic in t: ½·α·t² + ω₀·t − θ = 0  →  ${c.num(0.5 * c.si.al)}·t² + ${c.num(c.si.w0)}·t − ${c.num(c.si.th)} = 0`,
        ],
      },
    },
    'Rotational analogue of s = u·t + ½·a·t².'
  ),
  def(
    'ang-v2',
    'angular',
    'Angular velocity without time',
    'ω² = ω₀² + 2·α·θ',
    { w: vars.w, w0: vars.w0, al: vars.al, th: vars.th },
    {
      w: { sub: '√({w0}² + 2 × {al} × {th})', f: (x) => sqrt(x.w0 * x.w0 + 2 * x.al * x.th), note: 'taking the positive root' },
      w0: { sub: '√({w}² − 2 × {al} × {th})', f: (x) => sqrt(x.w * x.w - 2 * x.al * x.th), note: 'taking the positive root' },
      al: { eq: 'α = (ω² − ω₀²) / (2·θ)', sub: '({w}² − {w0}²) / (2 × {th})', f: (x) => (x.w * x.w - x.w0 * x.w0) / (2 * x.th) },
      th: { eq: 'θ = (ω² − ω₀²) / (2·α)', sub: '({w}² − {w0}²) / (2 × {al})', f: (x) => (x.w * x.w - x.w0 * x.w0) / (2 * x.al) },
    },
    'Rotational analogue of v² = u² + 2·a·s.'
  ),
  def(
    'ang-avg',
    'angular',
    'Angular displacement from average angular velocity',
    'θ = ½·(ω₀ + ω)·t',
    { th: vars.th, w0: vars.w0, w: vars.w, t: vars.t },
    {
      th: { sub: '½ × ({w0} + {w}) × {t}', f: (x) => 0.5 * (x.w0 + x.w) * x.t },
      w0: { eq: 'ω₀ = 2·θ / t − ω', sub: '2 × {th} / {t} − {w}', f: (x) => (2 * x.th) / x.t - x.w },
      w: { eq: 'ω = 2·θ / t − ω₀', sub: '2 × {th} / {t} − {w0}', f: (x) => (2 * x.th) / x.t - x.w0 },
      t: { eq: 't = 2·θ / (ω₀ + ω)', sub: '2 × {th} / ({w0} + {w})', f: (x) => (2 * x.th) / (x.w0 + x.w) },
    }
  ),
  def(
    'ang-lin',
    'angular',
    'Linear speed from rotation',
    'v = r·ω',
    { v: vars.v, r: vars.r, w: vars.w },
    {
      v: { sub: '{r} × {w}', f: (x) => x.r * x.w },
      w: { eq: 'ω = v / r', sub: '{v} / {r}', f: (x) => x.v / x.r },
      r: { eq: 'r = v / ω', sub: '{v} / {w}', f: (x) => x.v / x.w },
    },
    'Connects rotational and translational quantities.'
  ),
  def(
    'ang-torque',
    'angular',
    "Newton's second law for rotation",
    'τ = I·α',
    { tau: vars.tau, I: vars.I, al: vars.al },
    {
      tau: { sub: '{I} × {al}', f: (x) => x.I * x.al },
      I: { eq: 'I = τ / α', sub: '{tau} / {al}', f: (x) => x.tau / x.al },
      al: { eq: 'α = τ / I', sub: '{tau} / {I}', f: (x) => x.tau / x.I },
    },
    'Torque is the rotational analogue of force.'
  ),
];
