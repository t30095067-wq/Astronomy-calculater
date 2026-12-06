// Topic 5 — Newton's laws of motion and force.

import { def, V } from './helpers';

const G = 9.81;

const vars = {
  F: V('Force', 'force'),
  m: V('Mass', 'mass'),
  a: V('Acceleration', 'acceleration'),
  W: V('Weight', 'force', { sym: 'W' }),
  g: V('Gravitational acceleration', 'acceleration', { def: G }),
  f: V('Friction force', 'force', { sym: 'f' }),
  mu: V('Coefficient of friction', 'none', { sym: 'μ' }),
  N: V('Normal force', 'force', { sym: 'N' }),
  k: V('Spring constant', 'springk'),
  x: V('Extension / compression', 'length', { sym: 'x' }),
  dv: V('Change in speed', 'velocity', { sym: 'Δv' }),
  dt: V('Time interval', 'time', { sym: 'Δt' }),
  P: V('Pressure', 'pressure'),
  A: V('Area', 'area'),
};

export const forceFormulas = [
  def(
    'for-newton',
    'forces',
    "Newton's second law",
    'F = m·a',
    { F: vars.F, m: vars.m, a: vars.a },
    {
      F: { sub: '{m} × {a}', f: (x) => x.m * x.a },
      m: { eq: 'm = F / a', sub: '{F} / {a}', f: (x) => x.F / x.a },
      a: { eq: 'a = F / m', sub: '{F} / {m}', f: (x) => x.F / x.m },
    },
    'The net force equals mass times acceleration.'
  ),
  def(
    'for-weight',
    'forces',
    'Weight of an object',
    'W = m·g',
    { W: vars.W, m: vars.m, g: vars.g },
    {
      W: { sub: '{m} × {g}', f: (x) => x.m * x.g },
      m: { eq: 'm = W / g', sub: '{W} / {g}', f: (x) => x.W / x.g },
      g: { eq: 'g = W / m', sub: '{W} / {m}', f: (x) => x.W / x.m },
    },
    'g defaults to 9.81 m/s² — click ƒx on g to find the gravity of another planet.'
  ),
  def(
    'for-friction',
    'forces',
    'Kinetic friction force',
    'f = μ·N',
    { f: vars.f, mu: vars.mu, N: vars.N },
    {
      f: { sub: '{mu} × {N}', f: (x) => x.mu * x.N },
      mu: { eq: 'μ = f / N', sub: '{f} / {N}', f: (x) => x.f / x.N },
      N: { eq: 'N = f / μ', sub: '{f} / {mu}', f: (x) => x.f / x.mu },
    },
    'On a flat surface N = m·g.'
  ),
  def(
    'for-hooke',
    'forces',
    "Hooke's law (spring force)",
    'F = k·x',
    { F: vars.F, k: vars.k, x: vars.x },
    {
      F: { sub: '{k} × {x}', f: (x) => x.k * x.x },
      k: { eq: 'k = F / x', sub: '{F} / {x}', f: (x) => x.F / x.x },
      x: { eq: 'x = F / k', sub: '{F} / {k}', f: (x) => x.F / x.k },
    },
    'Force needed to stretch or compress a spring by x.'
  ),
  def(
    'for-dp',
    'forces',
    'Force from change of momentum',
    'F = m·Δv / Δt',
    { F: vars.F, m: vars.m, dv: vars.dv, dt: vars.dt },
    {
      F: { sub: '{m} × {dv} / {dt}', f: (x) => (x.m * x.dv) / x.dt },
      m: { eq: 'm = F·Δt / Δv', sub: '{F} × {dt} / {dv}', f: (x) => (x.F * x.dt) / x.dv },
      dv: { eq: 'Δv = F·Δt / m', sub: '{F} × {dt} / {m}', f: (x) => (x.F * x.dt) / x.m },
      dt: { eq: 'Δt = m·Δv / F', sub: '{m} × {dv} / {F}', f: (x) => (x.m * x.dv) / x.F },
    },
    "Newton's second law in its momentum form."
  ),
  def(
    'for-pressure',
    'forces',
    'Pressure',
    'P = F / A',
    { P: vars.P, F: vars.F, A: vars.A },
    {
      P: { sub: '{F} / {A}', f: (x) => x.F / x.A },
      F: { eq: 'F = P·A', sub: '{P} × {A}', f: (x) => x.P * x.A },
      A: { eq: 'A = F / P', sub: '{F} / {P}', f: (x) => x.F / x.P },
    },
    'Force spread over an area.'
  ),
];
