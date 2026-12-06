// Core types for the Physics Calculator formula engine.

export type DimId = string;

export interface UnitDef {
  id: string;
  label: string;
  /** Multiply the value by this factor to obtain the SI value. */
  toSI: number;
  /** Added after scaling (used by temperature units: K, °C, °F). */
  offset?: number;
}

export interface DimDef {
  id: DimId;
  label: string;
  units: UnitDef[];
  /** Default unit id for this dimension. */
  def: string;
}

export interface VarDef {
  /** Short symbol shown to the user, e.g. "v", "d_o". */
  sym: string;
  /** Human readable label, e.g. "Final velocity". */
  label: string;
  dim: DimId;
  /** Prefilled default value (raw, in `defUnit`) – used for constants like g. */
  def?: number;
  /** Override the dimension's default unit for this variable. */
  defUnit?: string;
  /** Extra hint shown under the input. */
  hint?: string;
}

export interface StepCtx {
  /** Input values converted to SI (does not include the unknown). */
  si: Record<string, number>;
  /** Result of the computation, in SI. */
  res: number;
  /** Raw values exactly as the user entered them. */
  raw: Record<string, number>;
  /** Unit ids as selected by the user. */
  units: Record<string, string>;
  /** Format a raw value with its selected unit, e.g. "5 km/h". */
  rawStr(sym: string): string;
  /** Format an input's SI value with its SI unit, e.g. "1.3889 m/s". */
  siStr(sym: string): string;
  /** Format an SI value converted to the user's selected unit for `sym`. */
  outStr(sym: string, siValue?: number): string;
  /** Format a plain number (6 significant digits). */
  num(x: number): string;
}

export interface SolveDef {
  /** Rearranged equation shown for this unknown (falls back to the formula's `eq`). */
  eq?: string;
  /**
   * Symbols this rearrangement actually needs (defaults to every variable
   * except the unknown). Variables outside `uses` are ignored.
   */
  uses?: string[];
  /** Substitution template, e.g. "{u} + {a} × {t}" (placeholders are SI values). */
  sub: string;
  /** Optional extra worked steps shown after the substitution. */
  steps?: (ctx: StepCtx) => string[];
  /** Computes the unknown (SI in → SI out). May throw SolveError. */
  f: (si: Record<string, number>) => number;
  /** Optional remark shown with the answer, e.g. "taking the positive root". */
  note?: string;
}

export interface Formula {
  id: string;
  name: string;
  desc?: string;
  /** Display equation, e.g. "v = u + a·t". */
  eq: string;
  /** Insertion order defines the order of the input rows. */
  vars: Record<string, VarDef>;
  solves: Partial<Record<string, SolveDef>>;
  topic: string;
}

export interface Topic {
  id: string;
  name: string;
  icon: string;
  blurb: string;
}

export type StepKind = 'given' | 'convert' | 'formula' | 'sub' | 'work' | 'answer' | 'note';

export interface Step {
  kind: StepKind;
  text: string;
}

export interface Solution {
  unknown: string;
  unknownLabel: string;
  steps: Step[];
  /** Final value in the chosen output unit. */
  answer: number;
  answerUnit: string;
  note?: string;
}

export class SolveError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'SolveError';
  }
}
