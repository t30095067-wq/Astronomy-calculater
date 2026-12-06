// The solver: takes a formula, an unknown symbol and the user's inputs
// (raw values + units), then produces a step-by-step solution.

import { fmtNum, parseNumber } from './format';
import {
  Formula,
  SolveDef,
  Solution,
  SolveError,
  Step,
  StepCtx,
  VarDef,
} from './types';
import { fromSI, getDim, getUnit, isSIUnit, needsConversion, toSI } from './units';

export interface Inputs {
  /** Raw text as typed by the user ("" = empty). */
  text: Record<string, string>;
  /** Selected unit per variable. */
  units: Record<string, string>;
}

/** The dimension's SI unit id (m, s, kg, …) or the dimension default. */
function siUnitOf(v: VarDef): string {
  const d = getDim(v.dim);
  const si = d.units.find((x) => x.toSI === 1 && (x.offset ?? 0) === 0);
  return si ? si.id : d.def;
}

function defaultUnitFor(v: VarDef): string {
  return v.defUnit ?? getDim(v.dim).def;
}

/** "45°" for bare degrees, "12 V" / "20 °C" otherwise. */
function numUnit(n: number, label: string): string {
  return label === '°' ? `${fmtNum(n)}°` : `${fmtNum(n)} ${label}`;
}

/** Symbols needed by a rearrangement (uses ∪ {unknown}). */
export function usesOf(formula: Formula, unknown: string): string[] {
  const def = formula.solves[unknown];
  const used = def?.uses ?? Object.keys(formula.vars).filter((s) => s !== unknown);
  return used.includes(unknown) ? used : [...used, unknown];
}

function isEmpty(inputs: Inputs, sym: string): boolean {
  return inputs.text[sym] === undefined || inputs.text[sym].trim() === '';
}

/** Resolve which symbol to solve for. Throws a friendly error when ambiguous. */
export function detectUnknown(formula: Formula, inputs: Inputs, explicit: string | null): string {
  if (explicit) {
    if (!formula.vars[explicit]) throw new SolveError('Unknown symbol not part of this formula.');
    if (!formula.solves[explicit]) {
      throw new SolveError(
        `This formula cannot be rearranged to find "${formula.vars[explicit].label}". Try another quantity.`
      );
    }
    return explicit;
  }

  // Auto-detect: a symbol whose rearrangement exists and is the only empty field it needs.
  const candidates = Object.keys(formula.solves).filter((sym) => {
    const used = usesOf(formula, sym).filter((s) => s !== sym);
    return isEmpty(inputs, sym) && used.every((s) => !isEmpty(inputs, s));
  });
  if (candidates.length === 1) return candidates[0];
  if (candidates.length > 1) {
    throw new SolveError(
      `Which quantity do you want to find — ${candidates
        .map((s) => formula.vars[s].label)
        .join(' or ')}? Click its ƒx button.`
    );
  }

  const empties = Object.keys(formula.vars).filter((s) => isEmpty(inputs, s));
  if (empties.length === 0) {
    throw new SolveError(
      'All fields are filled. Click the ƒx button on the quantity you want to find (or clear one field).'
    );
  }
  if (empties.length === 1 && !formula.solves[empties[0]]) {
    throw new SolveError(
      `This formula cannot be rearranged to find "${formula.vars[empties[0]].label}". Try another quantity (click its ƒx button).`
    );
  }
  throw new SolveError(
    `Fill in a value for every quantity except the one to find. Still empty: ${empties
      .map((s) => formula.vars[s].label)
      .join(', ')}.`
  );
}

function readInputs(formula: Formula, inputs: Inputs, unknown: string) {
  const si: Record<string, number> = {};
  const raw: Record<string, number> = {};
  const units: Record<string, string> = {};
  const missing: string[] = [];
  const bad: string[] = [];

  const required = usesOf(formula, unknown).filter((s) => s !== unknown);
  for (const sym of required) {
    const v: VarDef = formula.vars[sym];
    const unit = inputs.units[sym] ?? defaultUnitFor(v);
    const text = inputs.text[sym];
    const empty = text === undefined || text.trim() === '';
    let n: number | null = empty ? null : parseNumber(text);
    if (n === null && empty && v.def !== undefined) {
      n = v.def; // prefilled constant such as g = 9.81
    }
    if (n === null) {
      missing.push(v.label);
      continue;
    }
    if (!isFinite(n)) {
      bad.push(v.label);
      continue;
    }
    raw[sym] = n;
    units[sym] = unit;
    si[sym] = toSI(v.dim, unit, n);
  }

  if (missing.length) {
    throw new SolveError(`Enter a value for: ${missing.join(', ')}.`);
  }
  if (bad.length) {
    throw new SolveError(`Please enter a valid number for: ${bad.join(', ')}.`);
  }
  return { si, raw, units };
}

/**
 * Solve `formula` for `unknown` given the user's inputs.
 * `outUnit` is the desired unit of the answer (defaults to the variable's unit).
 */
export function solve(
  formula: Formula,
  unknown: string,
  inputs: Inputs,
  outUnit?: string
): Solution {
  const solveDef: SolveDef | undefined = formula.solves[unknown];
  if (!solveDef) {
    throw new SolveError(
      `This formula cannot be rearranged to find "${formula.vars[unknown]?.label ?? unknown}".`
    );
  }

  const { si, raw, units } = readInputs(formula, inputs, unknown);
  const unknownVar = formula.vars[unknown];
  const unit = outUnit ?? inputs.units[unknown] ?? defaultUnitFor(unknownVar);

  let res: number;
  try {
    res = solveDef.f(si);
  } catch (e) {
    if (e instanceof SolveError) throw e;
    throw new SolveError('The calculation could not be completed — check the input values.');
  }
  if (res === undefined || res === null || Number.isNaN(res)) {
    throw new SolveError(
      'The calculation produced an undefined value — check that inputs are within the valid range (e.g. sin⁻¹ argument ≤ 1, discriminant ≥ 0).'
    );
  }
  if (!isFinite(res)) {
    throw new SolveError(
      'The result is infinite — a value you entered is probably zero where it should not be.'
    );
  }

  // ---- build the step-by-step solution ----
  const steps: Step[] = [];

  const givenParts = Object.keys(formula.vars)
    .filter((s) => s !== unknown && raw[s] !== undefined)
    .map((s) => `${formula.vars[s].sym} = ${rawStr(s)}`);
  steps.push({ kind: 'given', text: `Given: ${givenParts.join(',  ')}` });

  // unit conversion notes (input → SI)
  for (const s of Object.keys(raw)) {
    const v = formula.vars[s];
    if (v.dim === 'none') continue;
    if (needsConversion(v.dim, units[s])) {
      steps.push({
        kind: 'convert',
        text: `Convert ${v.sym}: ${numUnit(raw[s], getUnit(v.dim, units[s]).label)} → ${numUnit(si[s], getUnit(v.dim, siUnitOf(v)).label)}`,
      });
    }
  }

  steps.push({ kind: 'formula', text: solveDef.eq ?? formula.eq });

  const ctx: StepCtx = {
    si,
    res,
    raw,
    units,
    rawStr,
    siStr: (sym) => {
      const v = formula.vars[sym];
      return v.dim === 'none' ? fmtNum(si[sym]) : numUnit(si[sym], getUnit(v.dim, siUnitOf(v)).label);
    },
    outStr: (sym, value) => {
      const v = formula.vars[sym];
      const u = units[sym] ?? defaultUnitFor(v);
      const val = value !== undefined ? fromSI(v.dim, u, value) : raw[sym];
      return numUnit(val, getUnit(v.dim, u).label);
    },
    num: fmtNum,
  };

  steps.push({ kind: 'sub', text: `Substitute: ${fill(solveDef.sub, ctx)}` });

  if (solveDef.steps) {
    for (const t of solveDef.steps(ctx)) {
      steps.push({ kind: 'work', text: t });
    }
  }

  const answer = fromSI(unknownVar.dim, unit, res);
  if (unknownVar.dim !== 'none' && !isSIUnit(unknownVar.dim, unit)) {
    steps.push({
      kind: 'work',
      text: `Convert the result: ${numUnit(res, getUnit(unknownVar.dim, siUnitOf(unknownVar)).label)} → ${numUnit(answer, getUnit(unknownVar.dim, unit).label)}`,
    });
  }
  steps.push({
    kind: 'answer',
    text: `${unknownVar.sym} = ${unknownVar.dim === 'none' ? fmtNum(answer) : numUnit(answer, getUnit(unknownVar.dim, unit).label)}`,
  });

  return {
    unknown,
    unknownLabel: unknownVar.label,
    steps,
    answer,
    answerUnit: unknownVar.dim === 'none' ? '' : getUnit(unknownVar.dim, unit).label,
    note: solveDef.note,
  };

  function rawStr(sym: string): string {
    const v = formula.vars[sym];
    const u = units[sym] ?? defaultUnitFor(v);
    return v.dim === 'none' ? fmtNum(raw[sym]) : numUnit(raw[sym], getUnit(v.dim, u).label);
  }
}

/**
 * Replace {sym} placeholders in a substitution template with the SI values
 * (after any unit conversion), e.g. "{u} + {a} × {t}" → "1.3889 m/s + …".
 * A placeholder followed by ²/³ is wrapped in parentheses so that
 * "20 m/s" squared renders as "(20 m/s)²", never "20 m/s²".
 */
function fill(template: string, ctx: StepCtx): string {
  return template.replace(/\{([^}]+)\}([²³])?/g, (_m, sym: string, sup?: string) => {
    let val: string;
    if (sym in ctx.si) val = ctx.siStr(sym);
    else if (sym in ctx.raw) val = ctx.rawStr(sym);
    else val = `{${sym}}`;
    if (sup && val.includes(' ')) val = `(${val})`;
    return val + (sup ?? '');
  });
}

/** Convenience: detect the unknown then solve. */
export function solveAuto(
  formula: Formula,
  inputs: Inputs,
  explicit: string | null,
  outUnit?: string
): Solution {
  const unknown = detectUnknown(formula, inputs, explicit);
  return solve(formula, unknown, inputs, outUnit);
}
