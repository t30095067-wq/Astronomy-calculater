// Topic 10 — Waves and oscillations (SHM).

import { def, sqrt, V } from './helpers';

const G = 9.81;
const PI2 = 2 * Math.PI;

const vars = {
  v: V('Wave speed', 'velocity'),
  f: V('Frequency', 'frequency'),
  lam: V('Wavelength', 'length', { sym: 'λ' }),
  T: V('Period', 'time'),
  w: V('Angular frequency', 'angvel', { sym: 'ω' }),
  m: V('Mass', 'mass'),
  k: V('Spring constant', 'springk'),
  L: V('Length of pendulum', 'length', { sym: 'L' }),
  g: V('Gravitational acceleration', 'acceleration', { def: G }),
  vmax: V('Maximum speed', 'velocity', { sym: 'v_max' }),
  A: V('Amplitude', 'length', { sym: 'A' }),
  amax: V('Maximum acceleration', 'acceleration', { sym: 'a_max' }),
  E: V('Total energy', 'energy', { sym: 'E' }),
  kn: V('Wave number', 'invlength', { sym: 'k' }),
};

export const waveFormulas = [
  def(
    'wav-v',
    'waves',
    'Wave speed',
    'v = f·λ',
    { v: vars.v, f: vars.f, lam: vars.lam },
    {
      v: { sub: '{f} × {lam}', f: (x) => x.f * x.lam },
      f: { eq: 'f = v / λ', sub: '{v} / {lam}', f: (x) => x.v / x.lam },
      lam: { eq: 'λ = v / f', sub: '{v} / {f}', f: (x) => x.v / x.f },
    },
    'Applies to sound, water, light and all travelling waves.'
  ),
  def(
    'wav-t',
    'waves',
    'Period and frequency',
    'T = 1 / f',
    { T: vars.T, f: vars.f },
    {
      T: { sub: '1 / {f}', f: (x) => 1 / x.f },
      f: { eq: 'f = 1 / T', sub: '1 / {T}', f: (x) => 1 / x.T },
    }
  ),
  def(
    'wav-w',
    'waves',
    'Angular frequency',
    'ω = 2·π·f',
    { w: vars.w, f: vars.f },
    {
      w: { sub: '2 × π × {f}', f: (x) => PI2 * x.f },
      f: { eq: 'f = ω / (2π)', sub: '{w} / (2 × π)', f: (x) => x.w / PI2 },
    }
  ),
  def(
    'wav-spring',
    'waves',
    'Mass–spring oscillator period',
    'T = 2·π·√(m / k)',
    { T: vars.T, m: vars.m, k: vars.k },
    {
      T: {
        sub: '2 × π × √({m} / {k})',
        f: (x) => PI2 * sqrt(x.m / x.k),
        steps: (c) => [`m / k = ${c.num(c.si.m / c.si.k)}`],
      },
      m: { eq: 'm = k·T² / 4π²', sub: '{k} × {T}² / (4 × π²)', f: (x) => (x.k * x.T * x.T) / (4 * Math.PI * Math.PI) },
      k: { eq: 'k = 4π²·m / T²', sub: '4 × π² × {m} / {T}²', f: (x) => (4 * Math.PI * Math.PI * x.m) / (x.T * x.T) },
    }
  ),
  def(
    'wav-pend',
    'waves',
    'Simple pendulum period',
    'T = 2·π·√(L / g)',
    { T: vars.T, L: vars.L, g: vars.g },
    {
      T: {
        sub: '2 × π × √({L} / {g})',
        f: (x) => PI2 * sqrt(x.L / x.g),
        steps: (c) => [`L / g = ${c.num(c.si.L / c.si.g)}`],
      },
      L: { eq: 'L = g·T² / 4π²', sub: '{g} × {T}² / (4 × π²)', f: (x) => (x.g * x.T * x.T) / (4 * Math.PI * Math.PI) },
      g: { eq: 'g = 4π²·L / T²', sub: '4 × π² × {L} / {T}²', f: (x) => (4 * Math.PI * Math.PI * x.L) / (x.T * x.T) },
    },
    'Small oscillations only. Click ƒx on g to measure g from a pendulum.'
  ),
  def(
    'wav-vmax',
    'waves',
    'Maximum speed in SHM',
    'v_max = A·ω',
    { vmax: vars.vmax, A: vars.A, w: vars.w },
    {
      vmax: { sub: '{A} × {w}', f: (x) => x.A * x.w },
      A: { eq: 'A = v_max / ω', sub: '{vmax} / {w}', f: (x) => x.vmax / x.w },
      w: { eq: 'ω = v_max / A', sub: '{vmax} / {A}', f: (x) => x.vmax / x.A },
    },
    'Speed is greatest as it passes through the equilibrium point.'
  ),
  def(
    'wav-amax',
    'waves',
    'Maximum acceleration in SHM',
    'a_max = A·ω²',
    { amax: vars.amax, A: vars.A, w: vars.w },
    {
      amax: { sub: '{A} × {w}²', f: (x) => x.A * x.w * x.w },
      A: { eq: 'A = a_max / ω²', sub: '{amax} / {w}²', f: (x) => x.amax / (x.w * x.w) },
      w: { eq: 'ω = √(a_max / A)', sub: '√({amax} / {A})', f: (x) => sqrt(x.amax / x.A) },
    },
    'Acceleration is greatest at the extreme points.'
  ),
  def(
    'wav-e',
    'waves',
    'Energy in a spring oscillator',
    'E = ½·k·A²',
    { E: vars.E, k: vars.k, A: vars.A },
    {
      E: { sub: '½ × {k} × {A}²', f: (x) => 0.5 * x.k * x.A * x.A },
      k: { eq: 'k = 2·E / A²', sub: '2 × {E} / {A}²', f: (x) => (2 * x.E) / (x.A * x.A) },
      A: { eq: 'A = √(2·E / k)', sub: '√(2 × {E} / {k})', f: (x) => sqrt((2 * x.E) / x.k) },
    },
    'Total energy of the oscillator (kinetic + elastic).'
  ),
  def(
    'wav-k',
    'waves',
    'Wave number',
    'k = 2·π / λ',
    { kn: vars.kn, lam: vars.lam },
    {
      kn: { sub: '2 × π / {lam}', f: (x) => PI2 / x.lam },
      lam: { eq: 'λ = 2·π / k', sub: '2 × π / {kn}', f: (x) => PI2 / x.kn },
    }
  ),
];
