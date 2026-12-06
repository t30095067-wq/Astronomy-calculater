// Topic 15 — Optics and light.

import { asin, def, guard, V } from './helpers';

const C_LIGHT = 2.99792458e8; // speed of light, m/s

const vars = {
  n1: V('Refractive index 1', 'none', { sym: 'n₁' }),
  th1: V('Angle of incidence', 'angle', { sym: 'θ₁', defUnit: 'deg' }),
  n2: V('Refractive index 2', 'none', { sym: 'n₂' }),
  th2: V('Angle of refraction', 'angle', { sym: 'θ₂', defUnit: 'deg' }),
  thc: V('Critical angle', 'angle', { sym: 'θ_c', defUnit: 'deg' }),
  n: V('Refractive index', 'none', { sym: 'n' }),
  v: V('Speed in the medium', 'velocity'),
  f: V('Focal length', 'length', { sym: 'f' }),
  dobj: V('Object distance', 'length', { sym: 'd_o' }),
  dim: V('Image distance', 'length', { sym: 'd_i' }),
  mag: V('Magnification', 'none', { sym: 'm' }),
  P: V('Lens power', 'invlength', { sym: 'P', defUnit: 'D' }),
  y: V('Fringe spacing', 'length', { sym: 'y' }),
  lam: V('Wavelength', 'length', { sym: 'λ' }),
  D: V('Screen distance', 'length', { sym: 'D' }),
  d: V('Slit separation', 'length', { sym: 'd' }),
  th: V('Diffraction angle', 'angle', { sym: 'θ', defUnit: 'deg' }),
  order: V('Order number', 'none', { sym: 'n' }),
};

export const opticsFormulas = [
  def(
    'opt-snell',
    'optics',
    "Snell's law of refraction",
    'n₁·sin(θ₁) = n₂·sin(θ₂)',
    { n1: vars.n1, th1: vars.th1, n2: vars.n2, th2: vars.th2 },
    {
      th1: {
        eq: 'θ₁ = sin⁻¹(n₂·sin θ₂ / n₁)',
        sub: 'sin θ₁ = {n2} × sin({th2}) / {n1}',
        f: (x) => asin((x.n2 * Math.sin(x.th2)) / x.n1),
        steps: (c) => [`sin θ₁ = ${c.num((c.si.n2 * Math.sin(c.si.th2)) / c.si.n1)}`],
      },
      th2: {
        eq: 'θ₂ = sin⁻¹(n₁·sin θ₁ / n₂)',
        sub: 'sin θ₂ = {n1} × sin({th1}) / {n2}',
        f: (x) => asin((x.n1 * Math.sin(x.th1)) / x.n2),
        steps: (c) => [`sin θ₂ = ${c.num((c.si.n1 * Math.sin(c.si.th1)) / c.si.n2)}`],
      },
      n1: {
        eq: 'n₁ = n₂·sin θ₂ / sin θ₁',
        sub: '{n2} × sin({th2}) / sin({th1})',
        f: (x) => {
          const s = Math.sin(x.th1);
          guard(s !== 0, 'sin θ₁ = 0 — the incident ray is along the normal.');
          return (x.n2 * Math.sin(x.th2)) / s;
        },
      },
      n2: {
        eq: 'n₂ = n₁·sin θ₁ / sin θ₂',
        sub: '{n1} × sin({th1}) / sin({th2})',
        f: (x) => {
          const s = Math.sin(x.th2);
          guard(s !== 0, 'sin θ₂ = 0 — the refracted ray is along the normal.');
          return (x.n1 * Math.sin(x.th1)) / s;
        },
      },
    },
    'Light bends toward the normal when it enters a slower medium.'
  ),
  def(
    'opt-crit',
    'optics',
    'Critical angle (total internal reflection)',
    'θ_c = sin⁻¹(n₂ / n₁)',
    { thc: vars.thc, n1: vars.n1, n2: vars.n2 },
    {
      thc: {
        sub: 'sin⁻¹({n2} / {n1})',
        f: (x) => asin(x.n2 / x.n1),
        steps: (c) => [`n₂ / n₁ = ${c.num(c.si.n2 / c.si.n1)}`],
      },
      n1: {
        eq: 'n₁ = n₂ / sin θ_c',
        sub: '{n2} / sin({thc})',
        f: (x) => {
          const s = Math.sin(x.thc);
          guard(s !== 0, 'sin θ_c = 0 — check the angle.');
          return x.n2 / s;
        },
      },
      n2: { eq: 'n₂ = n₁·sin θ_c', sub: '{n1} × sin({thc})', f: (x) => x.n1 * Math.sin(x.thc) },
    },
    'Light going from the denser medium (n₁ > n₂), e.g. glass to air.'
  ),
  def(
    'opt-index',
    'optics',
    'Refractive index',
    `n = c / v   (c = 3 × 10⁸ m/s)`,
    { n: vars.n, v: vars.v },
    {
      n: { sub: `c / {v}`, f: (x) => C_LIGHT / x.v },
      v: { eq: 'v = c / n', sub: `c / {n}`, f: (x) => C_LIGHT / x.n },
    },
    'How much light slows down inside a material.'
  ),
  def(
    'opt-lens',
    'optics',
    'Thin lens / mirror equation',
    '1/f = 1/d_o + 1/d_i',
    { f: vars.f, dobj: vars.dobj, dim: vars.dim },
    {
      f: {
        eq: 'f = 1 / (1/d_o + 1/d_i)',
        sub: '1 / (1/{dobj} + 1/{dim})',
        f: (x) => {
          const s = 1 / x.dobj + 1 / x.dim;
          guard(s !== 0, 'Cannot divide by zero — check the distances.');
          return 1 / s;
        },
        steps: (c) => [
          `1/d_o + 1/d_i = ${c.num(1 / c.si.dobj)} + ${c.num(1 / c.si.dim)} = ${c.num(1 / c.si.dobj + 1 / c.si.dim)} m⁻¹`,
        ],
      },
      dobj: {
        eq: 'd_o = 1 / (1/f − 1/d_i)',
        sub: '1 / (1/{f} − 1/{dim})',
        f: (x) => {
          const s = 1 / x.f - 1 / x.dim;
          guard(s !== 0, 'Cannot divide by zero — check f and d_i.');
          return 1 / s;
        },
      },
      dim: {
        eq: 'd_i = 1 / (1/f − 1/d_o)',
        sub: '1 / (1/{f} − 1/{dobj})',
        f: (x) => {
          const s = 1 / x.f - 1 / x.dobj;
          guard(s !== 0, 'Cannot divide by zero — check f and d_o.');
          return 1 / s;
        },
      },
    },
    'Use magnitudes of distances; apply your sign convention for mirrors/lenses.'
  ),
  def(
    'opt-mag',
    'optics',
    'Magnification',
    'm = d_i / d_o',
    { mag: vars.mag, dim: vars.dim, dobj: vars.dobj },
    {
      mag: { sub: '{dim} / {dobj}', f: (x) => x.dim / x.dobj },
      dim: { eq: 'd_i = m·d_o', sub: '{mag} × {dobj}', f: (x) => x.mag * x.dobj },
      dobj: { eq: 'd_o = d_i / m', sub: '{dim} / {mag}', f: (x) => x.dim / x.mag },
    },
    'm > 1 means the image is enlarged (h′/h = m).'
  ),
  def(
    'opt-power',
    'optics',
    'Lens power',
    'P = 1 / f',
    { P: vars.P, f: vars.f },
    {
      P: { sub: '1 / {f}', f: (x) => 1 / x.f },
      f: { eq: 'f = 1 / P', sub: '1 / {P}', f: (x) => 1 / x.P },
    },
    'Focal length in metres gives dioptres (D).'
  ),
  def(
    'opt-yd',
    'optics',
    'Young’s double-slit fringes',
    'y = λ·D / d',
    { y: vars.y, lam: vars.lam, D: vars.D, d: vars.d },
    {
      y: { sub: '{lam} × {D} / {d}', f: (x) => (x.lam * x.D) / x.d },
      lam: { eq: 'λ = y·d / D', sub: '{y} × {d} / {D}', f: (x) => (x.y * x.d) / x.D },
      D: { eq: 'D = y·d / λ', sub: '{y} × {d} / {lam}', f: (x) => (x.y * x.d) / x.lam },
      d: { eq: 'd = λ·D / y', sub: '{lam} × {D} / {y}', f: (x) => (x.lam * x.D) / x.y },
    },
    'Fringe spacing on a screen in a Young’s experiment.'
  ),
  def(
    'opt-grating',
    'optics',
    'Diffraction grating',
    'd·sin(θ) = n·λ',
    { d: vars.d, th: vars.th, order: vars.order, lam: vars.lam },
    {
      th: {
        eq: 'θ = sin⁻¹(n·λ / d)',
        sub: 'sin θ = {order} × {lam} / {d}',
        f: (x) => asin((x.order * x.lam) / x.d),
        steps: (c) => [`n·λ / d = ${c.num((c.si.order * c.si.lam) / c.si.d)}`],
      },
      d: {
        eq: 'd = n·λ / sin θ',
        sub: '{order} × {lam} / sin({th})',
        f: (x) => {
          const s = Math.sin(x.th);
          guard(s !== 0, 'sin θ = 0 — check the angle.');
          return (x.order * x.lam) / s;
        },
      },
      lam: {
        eq: 'λ = d·sin θ / n',
        sub: '{d} × sin({th}) / {order}',
        f: (x) => {
          guard(x.order !== 0, 'The order number n cannot be zero.');
          return (x.d * Math.sin(x.th)) / x.order;
        },
      },
      order: {
        eq: 'n = d·sin θ / λ',
        sub: '{d} × sin({th}) / {lam}',
        f: (x) => (x.d * Math.sin(x.th)) / x.lam,
      },
    },
    'n = 1, 2, 3 … is the order of the bright maximum.'
  ),
];
