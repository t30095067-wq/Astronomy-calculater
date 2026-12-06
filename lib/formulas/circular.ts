// Topic 8 — Circular motion.

import { def, V } from './helpers';

const vars = {
  T: V('Period', 'time', { sym: 'T' }),
  r: V('Radius', 'length'),
  v: V('Speed', 'velocity'),
  f: V('Frequency', 'frequency'),
  w: V('Angular speed', 'angvel', { sym: 'ω' }),
  ac: V('Centripetal acceleration', 'acceleration', { sym: 'a_c' }),
  Fc: V('Centripetal force', 'force', { sym: 'F_c' }),
  m: V('Mass', 'mass'),
};

export const circularFormulas = [
  def(
    'cir-t',
    'circular',
    'Period of circular motion',
    'T = 2·π·r / v',
    { T: vars.T, r: vars.r, v: vars.v },
    {
      T: { sub: '2 × π × {r} / {v}', f: (x) => (2 * Math.PI * x.r) / x.v },
      r: { eq: 'r = T·v / (2π)', sub: '{T} × {v} / (2 × π)', f: (x) => (x.T * x.v) / (2 * Math.PI) },
      v: { eq: 'v = 2·π·r / T', sub: '2 × π × {r} / {T}', f: (x) => (2 * Math.PI * x.r) / x.T },
    }
  ),
  def(
    'cir-f',
    'circular',
    'Frequency and period',
    'f = 1 / T',
    { f: vars.f, T: vars.T },
    {
      f: { sub: '1 / {T}', f: (x) => 1 / x.T },
      T: { eq: 'T = 1 / f', sub: '1 / {f}', f: (x) => 1 / x.f },
    }
  ),
  def(
    'cir-w',
    'circular',
    'Angular speed and frequency',
    'ω = 2·π·f',
    { w: vars.w, f: vars.f },
    {
      w: { sub: '2 × π × {f}', f: (x) => 2 * Math.PI * x.f },
      f: { eq: 'f = ω / (2π)', sub: '{w} / (2 × π)', f: (x) => x.w / (2 * Math.PI) },
    }
  ),
  def(
    'cir-ac',
    'circular',
    'Centripetal acceleration',
    'a_c = v² / r',
    { ac: vars.ac, v: vars.v, r: vars.r },
    {
      ac: { sub: '{v}² / {r}', f: (x) => (x.v * x.v) / x.r },
      v: { eq: 'v = √(a_c·r)', sub: '√({ac} × {r})', f: (x) => Math.sqrt(x.ac * x.r) },
      r: { eq: 'r = v² / a_c', sub: '{v}² / {ac}', f: (x) => (x.v * x.v) / x.ac },
    },
    'Always directed toward the centre of the circle.'
  ),
  def(
    'cir-ac2',
    'circular',
    'Centripetal acceleration (angular)',
    'a_c = ω²·r',
    { ac: vars.ac, w: vars.w, r: vars.r },
    {
      ac: { sub: '{w}² × {r}', f: (x) => x.w * x.w * x.r },
      w: { eq: 'ω = √(a_c / r)', sub: '√({ac} / {r})', f: (x) => Math.sqrt(x.ac / x.r) },
      r: { eq: 'r = a_c / ω²', sub: '{ac} / {w}²', f: (x) => x.ac / (x.w * x.w) },
    }
  ),
  def(
    'cir-fc',
    'circular',
    'Centripetal force',
    'F_c = m·v² / r',
    { Fc: vars.Fc, m: vars.m, v: vars.v, r: vars.r },
    {
      Fc: { sub: '{m} × {v}² / {r}', f: (x) => (x.m * x.v * x.v) / x.r },
      m: { eq: 'm = F_c·r / v²', sub: '{Fc} × {r} / {v}²', f: (x) => (x.Fc * x.r) / (x.v * x.v) },
      v: { eq: 'v = √(F_c·r / m)', sub: '√({Fc} × {r} / {m})', f: (x) => Math.sqrt((x.Fc * x.r) / x.m) },
      r: { eq: 'r = m·v² / F_c', sub: '{m} × {v}² / {Fc}', f: (x) => (x.m * x.v * x.v) / x.Fc },
    },
    'Provided by friction, tension, gravity, … depending on the situation.'
  ),
  def(
    'cir-fc2',
    'circular',
    'Centripetal force (angular)',
    'F_c = m·ω²·r',
    { Fc: vars.Fc, m: vars.m, w: vars.w, r: vars.r },
    {
      Fc: { sub: '{m} × {w}² × {r}', f: (x) => x.m * x.w * x.w * x.r },
      m: { eq: 'm = F_c / (ω²·r)', sub: '{Fc} / ({w}² × {r})', f: (x) => x.Fc / (x.w * x.w * x.r) },
      w: { eq: 'ω = √(F_c / (m·r))', sub: '√({Fc} / ({m} × {r}))', f: (x) => Math.sqrt(x.Fc / (x.m * x.r)) },
      r: { eq: 'r = F_c / (m·ω²)', sub: '{Fc} / ({m} × {w}²)', f: (x) => x.Fc / (x.m * x.w * x.w) },
    }
  ),
];
