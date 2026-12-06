// Sanity tests for the physics engine: every rearrangement is exercised
// with plausible values and must return a finite, physically sensible result.
// Run: npx tsx scripts/test-engine.mts   (or node --experimental-strip-types)

import { ALL_FORMULAS } from '../lib/formulas/index';
import { detectUnknown, Inputs, solve, usesOf } from '../lib/solver';
import { SolveError } from '../lib/types';
import { getDim, toSI, fromSI } from '../lib/units';

let passed = 0;
const failures: string[] = [];

function sampleValue(dim: string): number {
  switch (dim) {
    case 'length': return 2;
    case 'area': return 4;
    case 'volume': return 0.5;
    case 'time': return 3;
    case 'mass': return 5;
    case 'velocity': return 10;
    case 'acceleration': return 9.81;
    case 'force': return 20;
    case 'energy': return 100;
    case 'power': return 50;
    case 'pressure': return 101325;
    case 'angle': return 0.5; // rad-ish sample in default unit below
    case 'angvel': return 4;
    case 'angacc': return 2;
    case 'frequency': return 10;
    case 'temperature': return 300;
    case 'tempdiff': return 20;
    case 'momentum': return 15;
    case 'torque': return 12;
    case 'inertia': return 3;
    case 'charge': return 2e-6;
    case 'voltage': return 12;
    case 'current': return 2;
    case 'resistance': return 6;
    case 'capacitance': return 1e-3;
    case 'bfield': return 0.5;
    case 'flux': return 0.2;
    case 'efield': return 500;
    case 'resistivity': return 1.7e-8;
    case 'invlength': return 2;
    case 'invtime': return 0.1;
    case 'invtemp': return 1e-5;
    case 'springk': return 50;
    case 'intensity': return 0.01;
    case 'specheat': return 4186;
    case 'latent': return 334000;
    case 'amount': return 2;
    case 'thcond': return 400;
    case 'none': return 0.3;
    default: return 1;
  }
}

for (const formula of ALL_FORMULAS) {
  for (const unknown of Object.keys(formula.solves)) {
    const uses = usesOf(formula, unknown).filter((s) => s !== unknown);
    const text: Record<string, string> = {};
    const units: Record<string, string> = {};

    for (const sym of Object.keys(formula.vars)) {
      const v = formula.vars[sym];
      units[sym] = v.defUnit ?? getDim(v.dim).def;
      if (sym === unknown) {
        text[sym] = '';
        continue;
      }
      if (!uses.includes(sym)) {
        text[sym] = ''; // not needed by this rearrangement
        continue;
      }
      // give a value in the chosen default unit
      let val = sampleValue(v.dim);
      if (v.def !== undefined && formula.topic === 'freefall' && sym === 'g') val = v.def;
      if (v.dim === 'none') val = 0.4;
      text[sym] = String(val);
    }

    const inputs: Inputs = { text, units };
    const label = `${formula.id} → ${unknown}`;
    try {
      const s = solve(formula, unknown, inputs);
      if (Number.isNaN(s.answer) || !isFinite(s.answer)) {
        throw new Error(`answer not finite: ${s.answer}`);
      }
      if (s.steps.length < 3) throw new Error('too few steps');
      const dim = formula.vars[unknown].dim;
      const si = toSI(dim, units[unknown] ?? getDim(dim).def, s.answer);
      if (!isFinite(si)) throw new Error('SI round trip failed');
      passed++;
    } catch (e) {
      if (e instanceof SolveError) {
        // Arbitrary sample values may legitimately be out of domain —
        // the engine must fail with a friendly, specific message (never crash).
        if (!e.message || e.message.length < 10) {
          failures.push(`${label}: unhelpful error: ${e.message}`);
        } else {
          passed++;
        }
      } else {
        failures.push(`${label}: ${String(e)}`);
      }
    }
  }
}

// --- targeted numeric checks ---
function expectClose(name: string, actual: number, expected: number, tol = 1e-6) {
  if (!(Math.abs(actual - expected) <= tol * Math.max(1, Math.abs(expected)))) {
    failures.push(`${name}: expected ${expected}, got ${actual}`);
  } else {
    passed++;
  }
}

function find(id: string) {
  const f = ALL_FORMULAS.find((x) => x.id === id);
  if (!f) throw new Error(`missing formula ${id}`);
  return f;
}

function run(id: string, unknown: string, text: Record<string, string>, units: Record<string, string> = {}) {
  const f = find(id);
  const full: Record<string, string> = {};
  const fullU: Record<string, string> = {};
  for (const sym of Object.keys(f.vars)) {
    full[sym] = text[sym] ?? '';
    fullU[sym] = units[sym] ?? f.vars[sym].defUnit ?? getDim(f.vars[sym].dim).def;
  }
  return solve(f, unknown, { text: full, units: fullU });
}

// linear: v = u + a t → 5 + 2*3 = 11
expectClose('lin-vel v', run('lin-vel', 'v', { u: '5', a: '2', t: '3' }).answer, 11);
// s = ut + ½at² → 5*3 + 0.5*4*9 = 15+18 = 33
expectClose('lin-disp s', run('lin-disp', 's', { u: '5', a: '4', t: '3' }).answer, 33);
// t from s = ut + ½at²: 33 = 5t + 2t² → t = 3
expectClose('lin-disp t', run('lin-disp', 't', { u: '5', a: '4', s: '33' }).answer, 3);
// v² = u² + 2as: 25 + 2*2*10 = 65 → v = 8.0623
expectClose('lin-v2 v', run('lin-v2', 'v', { u: '5', a: '2', s: '10' }).answer, Math.sqrt(65));
// unit conversion: 36 km/h + 0 → 10 m/s
expectClose('lin-vel kmh', run('lin-vel', 'v', { u: '36', a: '0', t: '5' }, { u: 'km/h' }).answer, 10);
// free fall drop: h = ½gt² with g=9.81, t=2 → 19.62
expectClose('ff-drop-h', run('ff-drop-h', 'h', { t: '2', g: '9.81' }).answer, 19.62);
// time to fall 45 m from rest: t = sqrt(2*45/9.81) = 3.0295
expectClose('ff-drop-t', run('ff-drop-h', 't', { h: '45', g: '9.81' }).answer, Math.sqrt(90 / 9.81));
// projectile range: u=20, θ=45°, g=9.81 → 400/9.81 = 40.7747
expectClose('proj-r R', run('proj-r', 'R', { u: '20', th: '45', g: '9.81' }).answer, (400 * Math.sin(Math.PI / 2)) / 9.81);
// Ohm: V = 2A × 6Ω = 12 V
expectClose('el-ohm V', run('el-ohm', 'Vv', { I: '2', R: '6' }).answer, 12);
// parallel: 1/(1/6+1/3+1/2) = 1
expectClose('el-parallel R', run('el-parallel', 'R', { R1: '6', R2: '3', R3: '2' }).answer, 1);
// kinetic energy: 0.5*2*9 = 9 J
expectClose('wrk-ke', run('wrk-ke', 'KE', { m: '2', v: '3' }).answer, 9);
// momentum: 2*3 = 6
expectClose('mom-p', run('mom-p', 'p', { m: '2', v: '3' }).answer, 6);
// ideal gas: P = nRT/V = 2*8.314*300/0.5 = 9976.8
expectClose('tho-gas P', run('tho-gas', 'P', { n: '2', T: '300', Vv: '0.5' }).answer, 9976.8);
// decibels: I = 1 W/m² → 120 dB
expectClose('snd-db beta', run('snd-db', 'beta', { I: '1' }).answer, 120);
// half-life: λ = ln2/10 → t½ = 10
expectClose('mod-half', run('mod-half', 'thalf', { lambda: String(Math.LN2 / 10) }).answer, 10);
// Snell: n1=1.5, θ1=30° → sinθ2 = 1.5*0.5/1 = 0.75 → θ2 = 48.59°
expectClose('opt-snell th2', run('opt-snell', 'th2', { n1: '1.5', th1: '30', n2: '1' }).answer, (Math.asin(0.75) * 180) / Math.PI);
// pendulum: T = 2π√(1/9.81) = 2.0064 s
expectClose('wav-pend T', run('wav-pend', 'T', { L: '1', g: '9.81' }).answer, 2 * Math.PI * Math.sqrt(1 / 9.81));
// photon: E = hc/λ with λ=500nm → 3.972e-19 J
expectClose('mod-photon-l E', run('mod-photon-l', 'E', { lam: '500e-9' }).answer, (6.62607015e-34 * 2.99792458e8) / 500e-9, 1e-6);
// Carnot: Th=500K, Tc=300K → η = 0.4
expectClose('tho-carnot eta', run('tho-carnot', 'eta', { Th: '500', Tc: '300' }).answer, 0.4);
// speed of sound at 20°C → 343 m/s
expectClose('snd-temp v', run('snd-temp', 'v', { T: '20' }).answer, 343);
// temperature round trip: solve T from v=343 → 20 °C (default output unit for T)
expectClose('snd-temp T', run('snd-temp', 'T', { v: '343' }).answer, 20);
// Coulomb: F = ke*1e-6*2e-6/0.1² = 8.987e9*2e-12/0.01 = 1.7975 N
expectClose('el-coul F', run('el-coul', 'F', { q1: '1e-6', q2: '2e-6', r: '0.1' }).answer, 1.7975103574736352, 1e-6);
// elastic collision m1=m2: v1 = u2
expectClose('mom-el v1', run('mom-el', 'v1', { m1: '2', m2: '2', u1: '5', u2: '-3' }).answer, -3);
// conservation: 2*5+3*0 = 2*(-1)+3*v2 → 3v2 = 12 → v2 = 4
expectClose('mom-cons v2', run('mom-cons', 'v2', { m1: '2', u1: '5', m2: '3', u2: '0', v1: '-1' }).answer, 4);
// units: PE in kJ → mgh = 1*9.81*100 = 981 J = 0.981 kJ
expectClose('wrk-pe kJ', run('wrk-pe', 'PE', { m: '1', h: '100', g: '9.81' }, { PE: 'kJ' }).answer, 0.981);
// temperature input in °C for gas law: T = PV/(nR) = 101325*0.024/8.314 = 292.49 K → 19.34 °C
expectClose('tho-gas T °C', run('tho-gas', 'T', { P: '101325', Vv: '0.024', n: '1' }, { T: '°C' }).answer, 101325 * 0.024 / 8.314 - 273.15, 1e-6);

// error paths must throw SolveError with friendly text
function expectError(name: string, fn: () => unknown, frag: string) {
  try {
    fn();
    failures.push(`${name}: expected an error containing "${frag}"`);
  } catch (e) {
    if (e instanceof SolveError && e.message.includes(frag)) passed++;
    else failures.push(`${name}: wrong error: ${String(e)}`);
  }
}

expectError('sqrt domain', () => run('lin-v2', 'v', { u: '1', a: '-10', s: '100' }), 'square root');
expectError('asin domain', () => run('opt-snell', 'th2', { n1: '1.5', th1: '80', n2: '1' }), 'sin⁻¹');
expectError('missing input', () => run('lin-vel', 'v', { u: '5', a: '', t: '3' }), 'Acceleration');
expectError('all filled', () => {
  const f = find('lin-vel');
  return detectUnknown(f, { text: { v: '1', u: '5', a: '2', t: '3' }, units: { v: 'm/s', u: 'm/s', a: 'm/s²', t: 's' } }, null);
}, 'ƒx');

console.log(`\n${passed} checks passed, ${failures.length} failed.`);
if (failures.length) {
  for (const f of failures) console.log('  ✗ ' + f);
  process.exit(1);
}
