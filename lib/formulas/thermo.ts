// Topic 12 — Heat and thermodynamics.

import { def, guard, sqrt, V } from './helpers';

const R_GAS = 8.314; // J/(mol·K)

const vars = {
  Q: V('Heat energy', 'energy'),
  m: V('Mass', 'mass'),
  c: V('Specific heat capacity', 'specheat'),
  dT: V('Temperature change', 'tempdiff', { sym: 'ΔT' }),
  L: V('Latent heat', 'latent'),
  dL: V('Change in length', 'length', { sym: 'ΔL' }),
  L0: V('Original length', 'length', { sym: 'L₀' }),
  alpha: V('Expansion coefficient', 'invtemp', { sym: 'α', defUnit: '1/K' }),
  P: V('Pressure', 'pressure'),
  Vv: V('Volume', 'volume', { sym: 'V' }),
  n: V('Amount of substance', 'amount'),
  T: V('Absolute temperature', 'temperature', { sym: 'T' }),
  P1: V('Initial pressure', 'pressure', { sym: 'P₁' }),
  V1: V('Initial volume', 'volume', { sym: 'V₁' }),
  T1: V('Initial temperature', 'temperature', { sym: 'T₁' }),
  P2: V('Final pressure', 'pressure', { sym: 'P₂' }),
  V2: V('Final volume', 'volume', { sym: 'V₂' }),
  T2: V('Final temperature', 'temperature', { sym: 'T₂' }),
  dU: V('Change in internal energy', 'energy', { sym: 'ΔU' }),
  W: V('Work done by the gas', 'energy', { sym: 'W' }),
  eta: V('Efficiency', 'none', { sym: 'η' }),
  Tc: V('Cold reservoir temperature', 'temperature', { sym: 'T_c' }),
  Th: V('Hot reservoir temperature', 'temperature', { sym: 'T_h' }),
  Hh: V('Heat current', 'power', { sym: 'H' }),
  k: V('Thermal conductivity', 'thcond'),
  A: V('Area', 'area'),
  d: V('Thickness', 'length', { sym: 'd' }),
};

export const thermoFormulas = [
  def(
    'tho-heat',
    'thermo',
    'Heat to change temperature',
    'Q = m·c·ΔT',
    { Q: vars.Q, m: vars.m, c: vars.c, dT: vars.dT },
    {
      Q: { sub: '{m} × {c} × {dT}', f: (x) => x.m * x.c * x.dT },
      m: { eq: 'm = Q / (c·ΔT)', sub: '{Q} / ({c} × {dT})', f: (x) => x.Q / (x.c * x.dT) },
      c: { eq: 'c = Q / (m·ΔT)', sub: '{Q} / ({m} × {dT})', f: (x) => x.Q / (x.m * x.dT) },
      dT: { eq: 'ΔT = Q / (m·c)', sub: '{Q} / ({m} × {c})', f: (x) => x.Q / (x.m * x.c) },
    },
    'No phase change during this heating.'
  ),
  def(
    'tho-lat',
    'thermo',
    'Heat for a phase change',
    'Q = m·L',
    { Q: vars.Q, m: vars.m, L: vars.L },
    {
      Q: { sub: '{m} × {L}', f: (x) => x.m * x.L },
      m: { eq: 'm = Q / L', sub: '{Q} / {L}', f: (x) => x.Q / x.L },
      L: { eq: 'L = Q / m', sub: '{Q} / {m}', f: (x) => x.Q / x.m },
    },
    'Melting, boiling, freezing — temperature stays constant.'
  ),
  def(
    'tho-exp',
    'thermo',
    'Linear thermal expansion',
    'ΔL = L₀·α·ΔT',
    { dL: vars.dL, L0: vars.L0, alpha: vars.alpha, dT: vars.dT },
    {
      dL: { sub: '{L0} × {alpha} × {dT}', f: (x) => x.L0 * x.alpha * x.dT },
      L0: { eq: 'L₀ = ΔL / (α·ΔT)', sub: '{dL} / ({alpha} × {dT})', f: (x) => x.dL / (x.alpha * x.dT) },
      alpha: { eq: 'α = ΔL / (L₀·ΔT)', sub: '{dL} / ({L0} × {dT})', f: (x) => x.dL / (x.L0 * x.dT) },
      dT: { eq: 'ΔT = ΔL / (L₀·α)', sub: '{dL} / ({L0} × {alpha})', f: (x) => x.dL / (x.L0 * x.alpha) },
    },
    'α ≈ 2.4 × 10⁻⁵ /K for steel, ≈ 1.2 × 10⁻⁵ /K for copper.'
  ),
  def(
    'tho-gas',
    'thermo',
    'Ideal gas law',
    'P·V = n·R·T   (R = 8.314 J/(mol·K))',
    { P: vars.P, Vv: vars.Vv, n: vars.n, T: vars.T },
    {
      P: { eq: 'P = n·R·T / V', sub: '{n} × 8.314 × {T} / {Vv}', f: (x) => (x.n * R_GAS * x.T) / x.Vv },
      Vv: { eq: 'V = n·R·T / P', sub: '{n} × 8.314 × {T} / {P}', f: (x) => (x.n * R_GAS * x.T) / x.P },
      n: { eq: 'n = P·V / (R·T)', sub: '{P} × {Vv} / (8.314 × {T})', f: (x) => (x.P * x.Vv) / (R_GAS * x.T) },
      T: { eq: 'T = P·V / (n·R)', sub: '{P} × {Vv} / ({n} × 8.314)', f: (x) => (x.P * x.Vv) / (x.n * R_GAS) },
    },
    'T must be in kelvin (K) — the unit picker converts °C for you.'
  ),
  def(
    'tho-combined',
    'thermo',
    'Combined gas law (fixed amount of gas)',
    'P₁·V₁ / T₁ = P₂·V₂ / T₂',
    {
      P1: vars.P1, V1: vars.V1, T1: vars.T1, P2: vars.P2, V2: vars.V2, T2: vars.T2,
    },
    {
      P1: {
        eq: 'P₁ = P₂·V₂·T₁ / (T₂·V₁)',
        sub: '{P2} × {V2} × {T1} / ({T2} × {V1})',
        f: (x) => (x.P2 * x.V2 * x.T1) / (x.T2 * x.V1),
        uses: ['V1', 'T1', 'P2', 'V2', 'T2'],
      },
      V1: {
        eq: 'V₁ = P₂·V₂·T₁ / (T₂·P₁)',
        sub: '{P2} × {V2} × {T1} / ({T2} × {P1})',
        f: (x) => (x.P2 * x.V2 * x.T1) / (x.T2 * x.P1),
        uses: ['P1', 'T1', 'P2', 'V2', 'T2'],
      },
      T1: {
        eq: 'T₁ = P₁·V₁·T₂ / (P₂·V₂)',
        sub: '{P1} × {V1} × {T2} / ({P2} × {V2})',
        f: (x) => (x.P1 * x.V1 * x.T2) / (x.P2 * x.V2),
        uses: ['P1', 'V1', 'P2', 'V2', 'T2'],
      },
      P2: {
        eq: 'P₂ = P₁·V₁·T₂ / (T₁·V₂)',
        sub: '{P1} × {V1} × {T2} / ({T1} × {V2})',
        f: (x) => (x.P1 * x.V1 * x.T2) / (x.T1 * x.V2),
        uses: ['P1', 'V1', 'T1', 'V2', 'T2'],
      },
      V2: {
        eq: 'V₂ = P₁·V₁·T₂ / (T₁·P₂)',
        sub: '{P1} × {V1} × {T2} / ({T1} × {P2})',
        f: (x) => (x.P1 * x.V1 * x.T2) / (x.T1 * x.P2),
        uses: ['P1', 'V1', 'T1', 'P2', 'T2'],
      },
      T2: {
        eq: 'T₂ = P₂·V₂·T₁ / (P₁·V₁)',
        sub: '{P2} × {V2} × {T1} / ({P1} × {V1})',
        f: (x) => (x.P2 * x.V2 * x.T1) / (x.P1 * x.V1),
        uses: ['P1', 'V1', 'T1', 'P2', 'V2'],
      },
    },
    'Combine with Boyle’s, Charles’s or Gay-Lussac’s law by holding a variable fixed.'
  ),
  def(
    'tho-1st',
    'thermo',
    'First law of thermodynamics',
    'ΔU = Q − W',
    { dU: vars.dU, Q: vars.Q, W: vars.W },
    {
      dU: { sub: '{Q} − {W}', f: (x) => x.Q - x.W },
      Q: { eq: 'Q = ΔU + W', sub: '{dU} + {W}', f: (x) => x.dU + x.W },
      W: { eq: 'W = Q − ΔU', sub: '{Q} − {dU}', f: (x) => x.Q - x.dU },
    },
    'Energy supplied as heat goes into internal energy and work.'
  ),
  def(
    'tho-carnot',
    'thermo',
    'Carnot (maximum) efficiency',
    'η = 1 − T_c / T_h',
    { eta: vars.eta, Tc: vars.Tc, Th: vars.Th },
    {
      eta: {
        sub: '1 − {Tc} / {Th}',
        f: (x) => {
          guard(x.Th !== 0, 'The hot-reservoir temperature cannot be zero.');
          return 1 - x.Tc / x.Th;
        },
        note: 'temperatures must be absolute (K)',
      },
      Tc: {
        eq: 'T_c = T_h·(1 − η)',
        sub: '{Th} × (1 − {eta})',
        f: (x) => x.Th * (1 - x.eta),
        note: 'temperatures must be absolute (K)',
      },
      Th: {
        eq: 'T_h = T_c / (1 − η)',
        sub: '{Tc} / (1 − {eta})',
        f: (x) => {
          guard(1 - x.eta !== 0, 'Efficiency of 100 % would require an infinite hot-reservoir temperature.');
          return x.Tc / (1 - x.eta);
        },
        note: 'temperatures must be absolute (K)',
      },
    },
    'No real engine beats this efficiency. η is a fraction (0.4 = 40 %).'
  ),
  def(
    'tho-cond',
    'thermo',
    'Heat conduction rate',
    'H = k·A·ΔT / d',
    { Hh: vars.Hh, k: vars.k, A: vars.A, dT: vars.dT, d: vars.d },
    {
      Hh: { sub: '{k} × {A} × {dT} / {d}', f: (x) => (x.k * x.A * x.dT) / x.d },
      k: { eq: 'k = H·d / (A·ΔT)', sub: '{Hh} × {d} / ({A} × {dT})', f: (x) => (x.Hh * x.d) / (x.A * x.dT) },
      A: { eq: 'A = H·d / (k·ΔT)', sub: '{Hh} × {d} / ({k} × {dT})', f: (x) => (x.Hh * x.d) / (x.k * x.dT) },
      dT: { eq: 'ΔT = H·d / (k·A)', sub: '{Hh} × {d} / ({k} × {A})', f: (x) => (x.Hh * x.d) / (x.k * x.A) },
      d: { eq: 'd = k·A·ΔT / H', sub: '{k} × {A} × {dT} / {Hh}', f: (x) => (x.k * x.A * x.dT) / x.Hh },
    },
    'Steady flow of heat through a flat slab.'
  ),
];
