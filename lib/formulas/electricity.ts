// Topic 13 — Electricity and electric circuits.

import { def, guard, sqrt, V } from './helpers';

const K_E = 8.9875517873681764e9; // Coulomb constant, N·m²/C²

const vars = {
  Vv: V('Voltage (potential difference)', 'voltage', { sym: 'V' }),
  I: V('Current', 'current'),
  R: V('Resistance', 'resistance'),
  P: V('Power', 'power'),
  R1: V('Resistance 1', 'resistance', { sym: 'R₁' }),
  R2: V('Resistance 2', 'resistance', { sym: 'R₂' }),
  R3: V('Resistance 3', 'resistance', { sym: 'R₃' }),
  Q: V('Charge', 'charge'),
  t: V('Time', 'time'),
  F: V('Electric force', 'force'),
  q1: V('Charge 1', 'charge', { sym: 'q₁' }),
  q2: V('Charge 2', 'charge', { sym: 'q₂' }),
  r: V('Separation', 'length'),
  C: V('Capacitance', 'capacitance'),
  E: V('Energy stored', 'energy'),
  Ef: V('Electric field', 'efield', { sym: 'E' }),
  q: V('Charge', 'charge', { sym: 'q' }),
  d: V('Plate separation', 'length', { sym: 'd' }),
  rho: V('Resistivity', 'resistivity', { sym: 'ρ' }),
  L: V('Length of conductor', 'length', { sym: 'L' }),
  A: V('Cross-section area', 'area', { sym: 'A' }),
};

export const electricityFormulas = [
  def(
    'el-ohm',
    'electricity',
    "Ohm's law",
    'V = I·R',
    { Vv: vars.Vv, I: vars.I, R: vars.R },
    {
      Vv: { sub: '{I} × {R}', f: (x) => x.I * x.R },
      I: { eq: 'I = V / R', sub: '{Vv} / {R}', f: (x) => x.Vv / x.R },
      R: { eq: 'R = V / I', sub: '{Vv} / {I}', f: (x) => x.Vv / x.I },
    },
    'For an ohmic resistor at constant temperature.'
  ),
  def(
    'el-pvi',
    'electricity',
    'Electrical power',
    'P = V·I',
    { P: vars.P, Vv: vars.Vv, I: vars.I },
    {
      P: { sub: '{Vv} × {I}', f: (x) => x.Vv * x.I },
      Vv: { eq: 'V = P / I', sub: '{P} / {I}', f: (x) => x.P / x.I },
      I: { eq: 'I = P / V', sub: '{P} / {Vv}', f: (x) => x.P / x.Vv },
    }
  ),
  def(
    'el-pi2r',
    'electricity',
    'Power through a resistor',
    'P = I²·R',
    { P: vars.P, I: vars.I, R: vars.R },
    {
      P: { sub: '{I}² × {R}', f: (x) => x.I * x.I * x.R },
      I: { eq: 'I = √(P / R)', sub: '√({P} / {R})', f: (x) => sqrt(x.P / x.R) },
      R: { eq: 'R = P / I²', sub: '{P} / {I}²', f: (x) => x.P / (x.I * x.I) },
    },
    'Also written P = I²R — the heating (Joule) power.'
  ),
  def(
    'el-pv2r',
    'electricity',
    'Power from voltage and resistance',
    'P = V² / R',
    { P: vars.P, Vv: vars.Vv, R: vars.R },
    {
      P: { sub: '{Vv}² / {R}', f: (x) => (x.Vv * x.Vv) / x.R },
      Vv: { eq: 'V = √(P·R)', sub: '√({P} × {R})', f: (x) => sqrt(x.P * x.R) },
      R: { eq: 'R = V² / P', sub: '{Vv}² / {P}', f: (x) => (x.Vv * x.Vv) / x.P },
    }
  ),
  def(
    'el-series',
    'electricity',
    'Resistors in series',
    'R = R₁ + R₂ + R₃',
    { R: vars.R, R1: vars.R1, R2: vars.R2, R3: vars.R3 },
    {
      R: { sub: '{R1} + {R2} + {R3}', f: (x) => x.R1 + x.R2 + x.R3 },
      R1: { eq: 'R₁ = R − R₂ − R₃', sub: '{R} − {R2} − {R3}', f: (x) => x.R - x.R2 - x.R3 },
      R2: { eq: 'R₂ = R − R₁ − R₃', sub: '{R} − {R1} − {R3}', f: (x) => x.R - x.R1 - x.R3 },
      R3: { eq: 'R₃ = R − R₁ − R₂', sub: '{R} − {R1} − {R2}', f: (x) => x.R - x.R1 - x.R2 },
    },
    'The total resistance is simply the sum.'
  ),
  def(
    'el-parallel',
    'electricity',
    'Resistors in parallel',
    '1/R = 1/R₁ + 1/R₂ + 1/R₃',
    { R: vars.R, R1: vars.R1, R2: vars.R2, R3: vars.R3 },
    {
      R: {
        eq: 'R = 1 / (1/R₁ + 1/R₂ + 1/R₃)',
        sub: '1 / (1/{R1} + 1/{R2} + 1/{R3})',
        f: (x) => {
          const s = 1 / x.R1 + 1 / x.R2 + 1 / x.R3;
          guard(s !== 0, 'Cannot divide by zero — check the resistances.');
          return 1 / s;
        },
        steps: (c) => [
          `1/R₁ + 1/R₂ + 1/R₃ = ${c.num(1 / c.si.R1 + 1 / c.si.R2 + 1 / c.si.R3)} Ω⁻¹`,
        ],
      },
      R1: {
        eq: 'R₁ = 1 / (1/R − 1/R₂ − 1/R₃)',
        sub: '1 / (1/{R} − 1/{R2} − 1/{R3})',
        f: (x) => {
          const s = 1 / x.R - 1 / x.R2 - 1 / x.R3;
          guard(s > 0, 'No physical solution — the total R must be smaller than each branch.');
          return 1 / s;
        },
      },
      R2: {
        eq: 'R₂ = 1 / (1/R − 1/R₁ − 1/R₃)',
        sub: '1 / (1/{R} − 1/{R1} − 1/{R3})',
        f: (x) => {
          const s = 1 / x.R - 1 / x.R1 - 1 / x.R3;
          guard(s > 0, 'No physical solution — the total R must be smaller than each branch.');
          return 1 / s;
        },
      },
      R3: {
        eq: 'R₃ = 1 / (1/R − 1/R₁ − 1/R₂)',
        sub: '1 / (1/{R} − 1/{R1} − 1/{R2})',
        f: (x) => {
          const s = 1 / x.R - 1 / x.R1 - 1 / x.R2;
          guard(s > 0, 'No physical solution — the total R must be smaller than each branch.');
          return 1 / s;
        },
      },
    },
    'The total is always smaller than the smallest branch.'
  ),
  def(
    'el-charge',
    'electricity',
    'Electric charge from current',
    'Q = I·t',
    { Q: vars.Q, I: vars.I, t: vars.t },
    {
      Q: { sub: '{I} × {t}', f: (x) => x.I * x.t },
      I: { eq: 'I = Q / t', sub: '{Q} / {t}', f: (x) => x.Q / x.t },
      t: { eq: 't = Q / I', sub: '{Q} / {I}', f: (x) => x.Q / x.I },
    }
  ),
  def(
    'el-coul',
    'electricity',
    "Coulomb's law",
    `F = k_e·q₁·q₂ / r²   (k_e ≈ 8.988 × 10⁹ N·m²/C²)`,
    { F: vars.F, q1: vars.q1, q2: vars.q2, r: vars.r },
    {
      F: {
        sub: 'k_e × {q1} × {q2} / {r}²',
        f: (x) => (K_E * x.q1 * x.q2) / (x.r * x.r),
        steps: (c) => [`k_e·q₁·q₂ = ${c.num(K_E * c.si.q1 * c.si.q2)}`, `Divide by r² = ${c.num(c.si.r * c.si.r)}`],
      },
      q1: {
        eq: 'q₁ = F·r² / (k_e·q₂)',
        sub: '{F} × {r}² / (k_e × {q2})',
        f: (x) => (x.F * x.r * x.r) / (K_E * x.q2),
      },
      q2: {
        eq: 'q₂ = F·r² / (k_e·q₁)',
        sub: '{F} × {r}² / (k_e × {q1})',
        f: (x) => (x.F * x.r * x.r) / (K_E * x.q1),
      },
      r: {
        eq: 'r = √(k_e·q₁·q₂ / F)',
        sub: '√(k_e × {q1} × {q2} / {F})',
        f: (x) => sqrt((K_E * x.q1 * x.q2) / x.F),
      },
    },
    'Like charges repel, unlike charges attract — the magnitude is shown.'
  ),
  def(
    'el-cap',
    'electricity',
    'Capacitance',
    'C = Q / V',
    { C: vars.C, Q: vars.Q, Vv: vars.Vv },
    {
      C: { sub: '{Q} / {Vv}', f: (x) => x.Q / x.Vv },
      Q: { eq: 'Q = C·V', sub: '{C} × {Vv}', f: (x) => x.C * x.Vv },
      Vv: { eq: 'V = Q / C', sub: '{Q} / {C}', f: (x) => x.Q / x.C },
    }
  ),
  def(
    'el-cap-e',
    'electricity',
    'Energy stored in a capacitor',
    'E = ½·C·V²',
    { E: vars.E, C: vars.C, Vv: vars.Vv },
    {
      E: { sub: '½ × {C} × {Vv}²', f: (x) => 0.5 * x.C * x.Vv * x.Vv },
      C: { eq: 'C = 2·E / V²', sub: '2 × {E} / {Vv}²', f: (x) => (2 * x.E) / (x.Vv * x.Vv) },
      Vv: { eq: 'V = √(2·E / C)', sub: '√(2 × {E} / {C})', f: (x) => sqrt((2 * x.E) / x.C) },
    }
  ),
  def(
    'el-efield',
    'electricity',
    'Electric field of a point charge',
    `E = k_e·q / r²`,
    { Ef: vars.Ef, q: vars.q, r: vars.r },
    {
      Ef: { sub: `k_e × {q} / {r}²`, f: (x) => (K_E * x.q) / (x.r * x.r) },
      q: { eq: 'q = E·r² / k_e', sub: '{Ef} × {r}² / k_e', f: (x) => (x.Ef * x.r * x.r) / K_E },
      r: { eq: 'r = √(k_e·q / E)', sub: '√(k_e × {q} / {Ef})', f: (x) => sqrt((K_E * x.q) / x.Ef) },
    },
    'Direction: away from a positive charge, toward a negative one.'
  ),
  def(
    'el-plate',
    'electricity',
    'Field between parallel plates',
    'E = V / d',
    { Ef: vars.Ef, Vv: vars.Vv, d: vars.d },
    {
      Ef: { sub: '{Vv} / {d}', f: (x) => x.Vv / x.d },
      Vv: { eq: 'V = E·d', sub: '{Ef} × {d}', f: (x) => x.Ef * x.d },
      d: { eq: 'd = V / E', sub: '{Vv} / {Ef}', f: (x) => x.Vv / x.Ef },
    },
    'Uniform field between the plates.'
  ),
  def(
    'el-res',
    'electricity',
    'Resistance from resistivity',
    'R = ρ·L / A',
    { R: vars.R, rho: vars.rho, L: vars.L, A: vars.A },
    {
      R: { sub: '{rho} × {L} / {A}', f: (x) => (x.rho * x.L) / x.A },
      rho: { eq: 'ρ = R·A / L', sub: '{R} × {A} / {L}', f: (x) => (x.R * x.A) / x.L },
      L: { eq: 'L = R·A / ρ', sub: '{R} × {A} / {rho}', f: (x) => (x.R * x.A) / x.rho },
      A: { eq: 'A = ρ·L / R', sub: '{rho} × {L} / {R}', f: (x) => (x.rho * x.L) / x.R },
    },
    'Copper ρ ≈ 1.68 × 10⁻⁸ Ω·m at 20 °C.'
  ),
];
