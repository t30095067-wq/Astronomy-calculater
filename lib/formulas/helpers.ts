// Helpers for declaring formulas compactly and safely.

import { Formula, SolveDef, SolveError, VarDef } from '../types';

export type VarInput = Omit<VarDef, 'sym'> & { sym?: string };

/** Declare a variable: V('Final velocity', 'velocity') */
export const V = (label: string, dim: string, extra: Partial<VarDef> = {}): VarInput => ({
  label,
  dim,
  ...extra,
});

/** Declare a formula with its solves map. */
export function def(
  id: string,
  topic: string,
  name: string,
  eq: string,
  vars: Record<string, VarInput>,
  solves: Record<string, SolveDef>,
  desc?: string
): Formula {
  const v: Record<string, VarDef> = {};
  for (const [sym, d] of Object.entries(vars)) v[sym] = { ...d, sym: d.sym ?? sym };
  return { id, topic, name, eq, vars: v, solves, desc };
}

/** Square root with a friendly domain error. */
export function sqrt(x: number): number {
  if (x < 0) {
    throw new SolveError('No real solution: the value under the square root is negative. Check the inputs.');
  }
  return Math.sqrt(x);
}

/** arcsin with a friendly domain error (returns radians). */
export function asin(x: number): number {
  if (x < -1 || x > 1) {
    throw new SolveError('No solution: sin⁻¹ requires an argument between −1 and 1. Check the inputs.');
  }
  return Math.asin(x);
}

/** arccos with a friendly domain error (returns radians). */
export function acos(x: number): number {
  if (x < -1 || x > 1) {
    throw new SolveError('No solution: cos⁻¹ requires an argument between −1 and 1. Check the inputs.');
  }
  return Math.acos(x);
}

/** Natural log with a friendly domain error. */
export function ln(x: number): number {
  if (x <= 0) {
    throw new SolveError('No solution: ln requires a positive argument. Check the inputs.');
  }
  return Math.log(x);
}

/** Throw when a guard fails (e.g. division by zero, out-of-range). */
export function guard(cond: boolean, msg: string): void {
  if (!cond) throw new SolveError(msg);
}

/**
 * Solve a·x² + b·x + c = 0 and return the smallest positive root
 * (the first physical time at which the condition holds).
 */
export function quadratic(a: number, b: number, c: number): number {
  if (Math.abs(a) < 1e-14) {
    guard(Math.abs(b) > 1e-14, 'The equation degenerates (zero coefficients) — check the inputs.');
    const r = -c / b;
    guard(r > 0, 'No positive solution — check the signs and values of the inputs.');
    return r;
  }
  const disc = b * b - 4 * a * c;
  guard(disc >= 0, 'No real solution: the discriminant b² − 4ac is negative. Check the inputs.');
  const r1 = (-b + Math.sqrt(disc)) / (2 * a);
  const r2 = (-b - Math.sqrt(disc)) / (2 * a);
  const positives = [r1, r2].filter((x) => x > 1e-12);
  guard(positives.length > 0, 'No positive real solution — check the signs and values of the inputs.');
  return Math.min(...positives);
}

/** π (kept here so formula files stay tidy). */
export const PI = Math.PI;
