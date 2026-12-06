// Topic 14 — Magnetism and electromagnetism.

import { acos, asin, def, V } from './helpers';

const MU0 = 4 * Math.PI * 1e-7; // permeability of free space, T·m/A

const vars = {
  F: V('Magnetic force', 'force'),
  B: V('Magnetic field', 'bfield'),
  I: V('Current', 'current'),
  L: V('Wire length', 'length'),
  th: V('Angle', 'angle', { sym: 'θ', defUnit: 'deg' }),
  q: V('Charge', 'charge'),
  v: V('Speed', 'velocity'),
  Phi: V('Magnetic flux', 'flux', { sym: 'Φ' }),
  A: V('Area', 'area'),
  emf: V('Induced emf', 'voltage', { sym: 'ε' }),
  N: V('Number of turns', 'none', { sym: 'N' }),
  dPhi: V('Change in flux', 'flux', { sym: 'ΔΦ' }),
  dt: V('Time interval', 'time', { sym: 'Δt' }),
  n: V('Turns per unit length', 'invlength'),
  Vs: V('Secondary voltage', 'voltage', { sym: 'V_s' }),
  Vp: V('Primary voltage', 'voltage', { sym: 'V_p' }),
  Ns: V('Secondary turns', 'none', { sym: 'N_s' }),
  Np: V('Primary turns', 'none', { sym: 'N_p' }),
  m: V('Mass', 'mass'),
  r: V('Path radius', 'length'),
  tau: V('Torque', 'torque', { sym: 'τ' }),
};

export const magnetismFormulas = [
  def(
    'mag-wire',
    'magnetism',
    'Force on a current-carrying wire',
    'F = B·I·L·sin(θ)',
    { F: vars.F, B: vars.B, I: vars.I, L: vars.L, th: vars.th },
    {
      F: { sub: '{B} × {I} × {L} × sin({th})', f: (x) => x.B * x.I * x.L * Math.sin(x.th) },
      B: { eq: 'B = F / (I·L·sin θ)', sub: '{F} / ({I} × {L} × sin({th}))', f: (x) => x.F / (x.I * x.L * Math.sin(x.th)) },
      I: { eq: 'I = F / (B·L·sin θ)', sub: '{F} / ({B} × {L} × sin({th}))', f: (x) => x.F / (x.B * x.L * Math.sin(x.th)) },
      L: { eq: 'L = F / (B·I·sin θ)', sub: '{F} / ({B} × {I} × sin({th}))', f: (x) => x.F / (x.B * x.I * Math.sin(x.th)) },
      th: {
        eq: 'θ = sin⁻¹(F / (B·I·L))',
        sub: 'sin θ = {F} / ({B} × {I} × {L})',
        f: (x) => asin(x.F / (x.B * x.I * x.L)),
        steps: (c) => [`sin θ = ${c.num(c.si.F / (c.si.B * c.si.I * c.si.L))}`],
      },
    },
    'Maximum force when the wire is perpendicular to the field (θ = 90°).'
  ),
  def(
    'mag-charge',
    'magnetism',
    'Magnetic force on a moving charge',
    'F = q·v·B·sin(θ)',
    { F: vars.F, q: vars.q, v: vars.v, B: vars.B, th: vars.th },
    {
      F: { sub: '{q} × {v} × {B} × sin({th})', f: (x) => x.q * x.v * x.B * Math.sin(x.th) },
      q: { eq: 'q = F / (v·B·sin θ)', sub: '{F} / ({v} × {B} × sin({th}))', f: (x) => x.F / (x.v * x.B * Math.sin(x.th)) },
      v: { eq: 'v = F / (q·B·sin θ)', sub: '{F} / ({q} × {B} × sin({th}))', f: (x) => x.F / (x.q * x.B * Math.sin(x.th)) },
      B: { eq: 'B = F / (q·v·sin θ)', sub: '{F} / ({q} × {v} × sin({th}))', f: (x) => x.F / (x.q * x.v * Math.sin(x.th)) },
      th: {
        eq: 'θ = sin⁻¹(F / (q·v·B))',
        sub: 'sin θ = {F} / ({q} × {v} × {B})',
        f: (x) => asin(x.F / (x.q * x.v * x.B)),
        steps: (c) => [`sin θ = ${c.num(c.si.F / (c.si.q * c.si.v * c.si.B))}`],
      },
    },
    'θ is the angle between the velocity and the field.'
  ),
  def(
    'mag-flux',
    'magnetism',
    'Magnetic flux',
    'Φ = B·A·cos(θ)',
    { Phi: vars.Phi, B: vars.B, A: vars.A, th: vars.th },
    {
      Phi: { sub: '{B} × {A} × cos({th})', f: (x) => x.B * x.A * Math.cos(x.th) },
      B: { eq: 'B = Φ / (A·cos θ)', sub: '{Phi} / ({A} × cos({th}))', f: (x) => x.Phi / (x.A * Math.cos(x.th)) },
      A: { eq: 'A = Φ / (B·cos θ)', sub: '{Phi} / ({B} × cos({th}))', f: (x) => x.Phi / (x.B * Math.cos(x.th)) },
      th: {
        eq: 'θ = cos⁻¹(Φ / (B·A))',
        sub: 'cos θ = {Phi} / ({B} × {A})',
        f: (x) => acos(x.Phi / (x.B * x.A)),
        steps: (c) => [`cos θ = ${c.num(c.si.Phi / (c.si.B * c.si.A))}`],
      },
    },
    'Maximum flux when the field is perpendicular to the surface (θ = 0°).'
  ),
  def(
    'mag-faraday',
    'magnetism',
    "Faraday's law of induction",
    'ε = N·ΔΦ / Δt',
    { emf: vars.emf, N: vars.N, dPhi: vars.dPhi, dt: vars.dt },
    {
      emf: { sub: '{N} × {dPhi} / {dt}', f: (x) => (x.N * x.dPhi) / x.dt },
      N: { eq: 'N = ε·Δt / ΔΦ', sub: '{emf} × {dt} / {dPhi}', f: (x) => (x.emf * x.dt) / x.dPhi },
      dPhi: { eq: 'ΔΦ = ε·Δt / N', sub: '{emf} × {dt} / {N}', f: (x) => (x.emf * x.dt) / x.N },
      dt: { eq: 'Δt = N·ΔΦ / ε', sub: '{N} × {dPhi} / {emf}', f: (x) => (x.N * x.dPhi) / x.emf },
    },
    'Lenz’s law gives the direction of the induced emf.'
  ),
  def(
    'mag-sol',
    'magnetism',
    'Solenoid magnetic field',
    `B = μ₀·n·I   (μ₀ = 4π × 10⁻⁷ T·m/A)`,
    { B: vars.B, n: vars.n, I: vars.I },
    {
      B: { sub: 'μ₀ × {n} × {I}', f: (x) => MU0 * x.n * x.I, steps: (c) => [`μ₀·n = ${c.num(MU0 * c.si.n)}`] },
      n: { eq: 'n = B / (μ₀·I)', sub: '{B} / (μ₀ × {I})', f: (x) => x.B / (MU0 * x.I) },
      I: { eq: 'I = B / (μ₀·n)', sub: '{B} / (μ₀ × {n})', f: (x) => x.B / (MU0 * x.n) },
    },
    'n is the number of turns per metre.'
  ),
  def(
    'mag-trans',
    'magnetism',
    'Transformer turns ratio',
    'V_s / V_p = N_s / N_p',
    { Vs: vars.Vs, Vp: vars.Vp, Ns: vars.Ns, Np: vars.Np },
    {
      Vs: { eq: 'V_s = V_p·N_s / N_p', sub: '{Vp} × {Ns} / {Np}', f: (x) => (x.Vp * x.Ns) / x.Np },
      Vp: { eq: 'V_p = V_s·N_p / N_s', sub: '{Vs} × {Np} / {Ns}', f: (x) => (x.Vs * x.Np) / x.Ns },
      Ns: { eq: 'N_s = N_p·V_s / V_p', sub: '{Np} × {Vs} / {Vp}', f: (x) => (x.Np * x.Vs) / x.Vp },
      Np: { eq: 'N_p = N_s·V_p / V_s', sub: '{Ns} × {Vp} / {Vs}', f: (x) => (x.Ns * x.Vp) / x.Vs },
    },
    'Ideal transformer (no energy losses).'
  ),
  def(
    'mag-cyc',
    'magnetism',
    'Radius of a charged particle’s path',
    'r = m·v / (q·B)',
    { r: vars.r, m: vars.m, v: vars.v, q: vars.q, B: vars.B },
    {
      r: { sub: '{m} × {v} / ({q} × {B})', f: (x) => (x.m * x.v) / (x.q * x.B) },
      m: { eq: 'm = r·q·B / v', sub: '{r} × {q} × {B} / {v}', f: (x) => (x.r * x.q * x.B) / x.v },
      v: { eq: 'v = r·q·B / m', sub: '{r} × {q} × {B} / {m}', f: (x) => (x.r * x.q * x.B) / x.m },
      q: { eq: 'q = m·v / (r·B)', sub: '{m} × {v} / ({r} × {B})', f: (x) => (x.m * x.v) / (x.r * x.B) },
      B: { eq: 'B = m·v / (r·q)', sub: '{m} × {v} / ({r} × {q})', f: (x) => (x.m * x.v) / (x.r * x.q) },
    },
    'The magnetic force provides the centripetal force: qvB = mv²/r.'
  ),
  def(
    'mag-torque',
    'magnetism',
    'Torque on a current loop',
    'τ = N·I·A·B·sin(θ)',
    { tau: vars.tau, N: vars.N, I: vars.I, A: vars.A, B: vars.B, th: vars.th },
    {
      tau: { sub: '{N} × {I} × {A} × {B} × sin({th})', f: (x) => x.N * x.I * x.A * x.B * Math.sin(x.th) },
      N: { eq: 'N = τ / (I·A·B·sin θ)', sub: '{tau} / ({I} × {A} × {B} × sin({th}))', f: (x) => x.tau / (x.I * x.A * x.B * Math.sin(x.th)) },
      I: { eq: 'I = τ / (N·A·B·sin θ)', sub: '{tau} / ({N} × {A} × {B} × sin({th}))', f: (x) => x.tau / (x.N * x.A * x.B * Math.sin(x.th)) },
      A: { eq: 'A = τ / (N·I·B·sin θ)', sub: '{tau} / ({N} × {I} × {B} × sin({th}))', f: (x) => x.tau / (x.N * x.I * x.B * Math.sin(x.th)) },
      B: { eq: 'B = τ / (N·I·A·sin θ)', sub: '{tau} / ({N} × {I} × {A} × sin({th}))', f: (x) => x.tau / (x.N * x.I * x.A * Math.sin(x.th)) },
      th: {
        eq: 'θ = sin⁻¹(τ / (N·I·A·B))',
        sub: 'sin θ = {tau} / ({N} × {I} × {A} × {B})',
        f: (x) => asin(x.tau / (x.N * x.I * x.A * x.B)),
        steps: (c) => [`sin θ = ${c.num(c.si.tau / (c.si.N * c.si.I * c.si.A * c.si.B))}`],
      },
    },
    'The basis of electric motors.'
  ),
];
