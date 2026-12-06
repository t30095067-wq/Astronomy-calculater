// Topic 11 — Sound and acoustics.

import { def, guard, V } from './helpers';

const I0 = 1e-12; // reference intensity W/m²
const C0 = 331; // speed of sound at 0 °C in m/s

const vars = {
  v: V('Speed of sound / wave speed', 'velocity'),
  f: V('Frequency', 'frequency'),
  lam: V('Wavelength', 'length', { sym: 'λ' }),
  T: V('Air temperature', 'temperature', { sym: 'T', defUnit: '°C' }),
  I: V('Intensity', 'intensity', { sym: 'I' }),
  P: V('Power', 'power'),
  A: V('Area', 'area'),
  beta: V('Sound level', 'none', { sym: 'β', hint: 'in decibels (dB)' }),
  fb: V('Beat frequency', 'frequency', { sym: 'f_b' }),
  f1: V('Frequency 1', 'frequency', { sym: 'f₁' }),
  f2: V('Frequency 2', 'frequency', { sym: 'f₂' }),
  fp: V('Frequency heard', 'frequency', { sym: "f′" }),
  fs: V('Source frequency', 'frequency', { sym: 'f' }),
  vs: V('Source speed', 'velocity', { sym: 'v_s' }),
  L: V('Pipe length', 'length', { sym: 'L' }),
};

export const soundFormulas = [
  def(
    'snd-v',
    'sound',
    'Speed of sound (from frequency & wavelength)',
    'v = f·λ',
    { v: vars.v, f: vars.f, lam: vars.lam },
    {
      v: { sub: '{f} × {lam}', f: (x) => x.f * x.lam },
      f: { eq: 'f = v / λ', sub: '{v} / {lam}', f: (x) => x.v / x.lam },
      lam: { eq: 'λ = v / f', sub: '{v} / {f}', f: (x) => x.v / x.f },
    },
    'The same wave equation used for all waves.'
  ),
  def(
    'snd-temp',
    'sound',
    'Speed of sound in air from temperature',
    'v = 331 + 0.6·T',
    { v: vars.v, T: vars.T },
    {
      v: {
        sub: '331 + 0.6 × T(°C)',
        f: (x) => C0 + 0.6 * (x.T - 273.15),
        steps: (c) => {
          const tC = c.si.T - 273.15;
          return [`Temperature in °C: T = ${c.num(c.si.T)} − 273.15 = ${c.num(tC)} °C`, `v = 331 + 0.6 × ${c.num(tC)}`];
        },
      },
      T: {
        eq: 'T = (v − 331) / 0.6   (in °C)',
        sub: '({v} − 331) / 0.6',
        f: (x) => (x.v - C0) / 0.6 + 273.15,
        steps: (c) => [`T(°C) = (${c.num(c.si.v)} − 331) / 0.6 = ${c.num((c.si.v - C0) / 0.6)} °C`],
      },
    },
    'T is the air temperature in °C (v in m/s).'
  ),
  def(
    'snd-int',
    'sound',
    'Sound intensity',
    'I = P / A',
    { I: vars.I, P: vars.P, A: vars.A },
    {
      I: { sub: '{P} / {A}', f: (x) => x.P / x.A },
      P: { eq: 'P = I·A', sub: '{I} × {A}', f: (x) => x.I * x.A },
      A: { eq: 'A = P / I', sub: '{P} / {I}', f: (x) => x.P / x.I },
    },
    'Power spread over a spherical area A = 4πr².'
  ),
  def(
    'snd-db',
    'sound',
    'Sound level in decibels',
    'β = 10·log₁₀(I / I₀),  I₀ = 10⁻¹² W/m²',
    { beta: vars.beta, I: vars.I },
    {
      beta: {
        sub: '10 × log₁₀({I} / 10⁻¹²)',
        f: (x) => {
          guard(x.I > 0, 'Intensity must be positive for the logarithm.');
          return 10 * Math.log10(x.I / I0);
        },
        steps: (c) => [`I / I₀ = ${c.num(c.si.I / I0)}`],
      },
      I: {
        eq: 'I = I₀·10^(β/10)',
        sub: '10⁻¹² × 10^(β / 10)',
        f: (x) => I0 * Math.pow(10, x.beta / 10),
        steps: (c) => [`β / 10 = ${c.num(c.si.beta / 10)},  10^(β/10) = ${c.num(Math.pow(10, c.si.beta / 10))}`],
      },
    },
    'Every +10 dB means ten times the intensity.'
  ),
  def(
    'snd-beat',
    'sound',
    'Beat frequency',
    'f_b = |f₁ − f₂|',
    { fb: vars.fb, f1: vars.f1, f2: vars.f2 },
    {
      fb: {
        sub: '|{f1} − {f2}|',
        f: (x) => Math.abs(x.f1 - x.f2),
      },
      f1: {
        eq: 'f₁ = f₂ + f_b   (assuming f₁ ≥ f₂)',
        sub: '{f2} + {fb}',
        f: (x) => x.f2 + x.fb,
        note: 'the other possibility is f₁ = |f₂ − f_b|',
      },
      f2: {
        eq: 'f₂ = f₁ − f_b   (assuming f₁ ≥ f₂)',
        sub: '{f1} − {fb}',
        f: (x) => {
          const a = x.f1 - x.fb;
          return a > 0 ? a : x.f1 + x.fb;
        },
        note: 'the smaller positive solution is taken',
      },
    },
    'The slow wavering sound heard when two close frequencies combine.'
  ),
  def(
    'snd-dop1',
    'sound',
    'Doppler effect – source approaching',
    "f′ = f·v / (v − v_s)",
    { fp: vars.fp, fs: vars.fs, v: vars.v, vs: vars.vs },
    {
      fp: {
        sub: '{fs} × {v} / ({v} − {vs})',
        f: (x) => {
          guard(x.v - x.vs !== 0, 'The source speed cannot equal the sound speed here.');
          return (x.fs * x.v) / (x.v - x.vs);
        },
      },
      fs: { eq: 'f = f′·(v − v_s) / v', sub: '{fp} × ({v} − {vs}) / {v}', f: (x) => (x.fp * (x.v - x.vs)) / x.v },
      v: {
        eq: 'v = f′·v_s / (f′ − f)',
        sub: '{fp} × {vs} / ({fp} − {fs})',
        f: (x) => {
          guard(x.fp - x.fs !== 0, 'f′ must differ from f for this rearrangement.');
          return (x.fp * x.vs) / (x.fp - x.fs);
        },
      },
      vs: {
        eq: 'v_s = v·(1 − f / f′)',
        sub: '{v} × (1 − {fs} / {fp})',
        f: (x) => x.v * (1 - x.fs / x.fp),
      },
    },
    'Observer at rest; the approaching source raises the heard pitch.'
  ),
  def(
    'snd-dop2',
    'sound',
    'Doppler effect – source receding',
    "f′ = f·v / (v + v_s)",
    { fp: vars.fp, fs: vars.fs, v: vars.v, vs: vars.vs },
    {
      fp: {
        sub: '{fs} × {v} / ({v} + {vs})',
        f: (x) => (x.fs * x.v) / (x.v + x.vs),
      },
      fs: { eq: 'f = f′·(v + v_s) / v', sub: '{fp} × ({v} + {vs}) / {v}', f: (x) => (x.fp * (x.v + x.vs)) / x.v },
      v: {
        eq: 'v = f′·v_s / (f − f′)',
        sub: '{fp} × {vs} / ({fs} − {fp})',
        f: (x) => {
          guard(x.fs - x.fp !== 0, 'f must differ from f′ for this rearrangement.');
          return (x.fp * x.vs) / (x.fs - x.fp);
        },
      },
      vs: {
        eq: 'v_s = v·(f / f′ − 1)',
        sub: '{v} × ({fs} / {fp} − 1)',
        f: (x) => x.v * (x.fs / x.fp - 1),
      },
    },
    'Observer at rest; the receding source lowers the heard pitch.'
  ),
  def(
    'snd-open',
    'sound',
    'Open pipe – fundamental',
    'L = v / (2·f)',
    { L: vars.L, v: vars.v, f: vars.f },
    {
      L: { sub: '{v} / (2 × {f})', f: (x) => x.v / (2 * x.f) },
      v: { eq: 'v = 2·f·L', sub: '2 × {f} × {L}', f: (x) => 2 * x.f * x.L },
      f: { eq: 'f = v / (2·L)', sub: '{v} / (2 × {L})', f: (x) => x.v / (2 * x.L) },
    },
    'Both ends open — antinodes at each end.'
  ),
  def(
    'snd-closed',
    'sound',
    'Closed pipe – fundamental',
    'L = v / (4·f)',
    { L: vars.L, v: vars.v, f: vars.f },
    {
      L: { sub: '{v} / (4 × {f})', f: (x) => x.v / (4 * x.f) },
      v: { eq: 'v = 4·f·L', sub: '4 × {f} × {L}', f: (x) => 4 * x.f * x.L },
      f: { eq: 'f = v / (4·L)', sub: '{v} / (4 × {L})', f: (x) => x.v / (4 * x.L) },
    },
    'One end closed — node at the closed end.'
  ),
];
