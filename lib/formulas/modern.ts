// Topic 16 — Modern physics (relativity, quantum, nuclear).

import { def, guard, ln, V } from './helpers';

export const C_LIGHT = 2.99792458e8; // m/s
export const H_PLANCK = 6.62607015e-34; // J·s
const LN2 = Math.LN2;

const vars = {
  E: V('Energy', 'energy', { sym: 'E' }),
  m: V('Mass', 'mass'),
  f: V('Frequency', 'frequency'),
  lam: V('Wavelength', 'length', { sym: 'λ' }),
  KE: V('Maximum kinetic energy', 'energy', { sym: 'KE_max' }),
  phi: V('Work function', 'energy', { sym: 'φ' }),
  p: V('Momentum', 'momentum'),
  v: V('Speed', 'velocity'),
  N: V('Nuclei remaining', 'none', { sym: 'N' }),
  N0: V('Nuclei at t = 0', 'none', { sym: 'N₀' }),
  lambda: V('Decay constant', 'invtime', { sym: 'λ' }),
  t: V('Elapsed time', 'time'),
  thalf: V('Half-life', 'time', { sym: 't½' }),
  A: V('Activity', 'invtime', { sym: 'A' }),
};

export const modernFormulas = [
  def(
    'mod-emc2',
    'modern',
    'Mass–energy equivalence',
    `E = m·c²   (c = 2.998 × 10⁸ m/s)`,
    { E: vars.E, m: vars.m },
    {
      E: { sub: `{m} × c²`, f: (x) => x.m * C_LIGHT * C_LIGHT, steps: (c) => [`c² = ${c.num(C_LIGHT * C_LIGHT)}`] },
      m: { eq: 'm = E / c²', sub: `{E} / c²`, f: (x) => x.E / (C_LIGHT * C_LIGHT) },
    },
    'A small amount of mass converts into a huge amount of energy.'
  ),
  def(
    'mod-photon-f',
    'modern',
    'Photon energy (from frequency)',
    'E = h·f   (h = 6.626 × 10⁻³⁴ J·s)',
    { E: vars.E, f: vars.f },
    {
      E: { sub: 'h × {f}', f: (x) => H_PLANCK * x.f },
      f: { eq: 'f = E / h', sub: '{E} / h', f: (x) => x.E / H_PLANCK },
    },
    'One photon carries this much energy.'
  ),
  def(
    'mod-photon-l',
    'modern',
    'Photon energy (from wavelength)',
    'E = h·c / λ   (h·c ≈ 1.986 × 10⁻²⁵ J·m)',
    { E: vars.E, lam: vars.lam },
    {
      E: {
        sub: 'h × c / {lam}',
        f: (x) => (H_PLANCK * C_LIGHT) / x.lam,
        steps: (c) => [`h·c = ${c.num(H_PLANCK * C_LIGHT)}`, `Divide by λ = ${c.num(c.si.lam)} m`],
      },
      lam: {
        eq: 'λ = h·c / E',
        sub: 'h × c / {E}',
        f: (x) => (H_PLANCK * C_LIGHT) / x.E,
      },
    },
    'Shorter wavelength means higher photon energy.'
  ),
  def(
    'mod-photo',
    'modern',
    'Photoelectric effect',
    'KE_max = h·f − φ',
    { KE: vars.KE, f: vars.f, phi: vars.phi },
    {
      KE: { sub: 'h × {f} − {phi}', f: (x) => H_PLANCK * x.f - x.phi },
      f: { eq: 'f = (KE_max + φ) / h', sub: '({KE} + {phi}) / h', f: (x) => (x.KE + x.phi) / H_PLANCK },
      phi: { eq: 'φ = h·f − KE_max', sub: 'h × {f} − {KE}', f: (x) => H_PLANCK * x.f - x.KE },
    },
    'No emission unless hf exceeds the work function φ.'
  ),
  def(
    'mod-deb',
    'modern',
    'de Broglie wavelength',
    'λ = h / p',
    { lam: vars.lam, p: vars.p },
    {
      lam: { sub: 'h / {p}', f: (x) => H_PLANCK / x.p },
      p: { eq: 'p = h / λ', sub: 'h / {lam}', f: (x) => H_PLANCK / x.lam },
    },
    'Every particle has a wave nature.'
  ),
  def(
    'mod-deb2',
    'modern',
    'de Broglie wavelength (mass & speed)',
    'λ = h / (m·v)',
    { lam: vars.lam, m: vars.m, v: vars.v },
    {
      lam: { sub: 'h / ({m} × {v})', f: (x) => H_PLANCK / (x.m * x.v) },
      m: { eq: 'm = h / (v·λ)', sub: 'h / ({v} × {lam})', f: (x) => H_PLANCK / (x.v * x.lam) },
      v: { eq: 'v = h / (m·λ)', sub: 'h / ({m} × {lam})', f: (x) => H_PLANCK / (x.m * x.lam) },
    },
    'Momentum p = m·v inserted into λ = h/p.'
  ),
  def(
    'mod-decay',
    'modern',
    'Radioactive decay',
    'N = N₀·e^(−λ·t)',
    { N: vars.N, N0: vars.N0, lambda: vars.lambda, t: vars.t },
    {
      N: {
        sub: '{N0} × e^(−{lambda} × {t})',
        f: (x) => x.N0 * Math.exp(-x.lambda * x.t),
        steps: (c) => [`λ·t = ${c.num(c.si.lambda * c.si.t)},  e^(−λ·t) = ${c.num(Math.exp(-c.si.lambda * c.si.t))}`],
      },
      N0: {
        eq: 'N₀ = N·e^(λ·t)',
        sub: '{N} × e^({lambda} × {t})',
        f: (x) => x.N * Math.exp(x.lambda * x.t),
      },
      lambda: {
        eq: 'λ = −ln(N / N₀) / t',
        sub: '−ln({N} / {N0}) / {t}',
        f: (x) => {
          guard(x.t !== 0, 'Time must not be zero for this rearrangement.');
          const ratio = x.N / x.N0;
          guard(ratio > 0 && ratio <= 1, 'Require 0 < N ≤ N₀ for a decaying sample.');
          return -ln(ratio) / x.t;
        },
        steps: (c) => [`N / N₀ = ${c.num(c.si.N / c.si.N0)},  ln(N/N₀) = ${c.num(ln(c.si.N / c.si.N0))}`],
      },
      t: {
        eq: 't = −ln(N / N₀) / λ',
        sub: '−ln({N} / {N0}) / {lambda}',
        f: (x) => {
          guard(x.lambda !== 0, 'The decay constant cannot be zero.');
          const ratio = x.N / x.N0;
          guard(ratio > 0 && ratio <= 1, 'Require 0 < N ≤ N₀ for a decaying sample.');
          return -ln(ratio) / x.lambda;
        },
        steps: (c) => [`N / N₀ = ${c.num(c.si.N / c.si.N0)}`],
      },
    },
    'N decays exponentially with time.'
  ),
  def(
    'mod-half',
    'modern',
    'Half-life',
    't½ = ln(2) / λ   (ln 2 ≈ 0.693)',
    { thalf: vars.thalf, lambda: vars.lambda },
    {
      thalf: { sub: 'ln(2) / {lambda}', f: (x) => LN2 / x.lambda, steps: (c) => [`ln 2 / λ = ${c.num(LN2)} / ${c.num(c.si.lambda)}`] },
      lambda: { eq: 'λ = ln(2) / t½', sub: 'ln(2) / {thalf}', f: (x) => LN2 / x.thalf },
    },
    'Half of the sample decays every half-life.'
  ),
  def(
    'mod-activity',
    'modern',
    'Activity of a sample',
    'A = λ·N',
    { A: vars.A, lambda: vars.lambda, N: vars.N },
    {
      A: { sub: '{lambda} × {N}', f: (x) => x.lambda * x.N },
      lambda: { eq: 'λ = A / N', sub: '{A} / {N}', f: (x) => x.A / x.N },
      N: { eq: 'N = A / λ', sub: '{A} / {lambda}', f: (x) => x.A / x.lambda },
    },
    'Measured in becquerel (Bq = 1 decay/s).'
  ),
];
