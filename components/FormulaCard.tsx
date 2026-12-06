'use client';

import { useMemo, useState } from 'react';
import { detectUnknown, solve, usesOf, type Inputs } from '../lib/solver';
import { Formula, Solution, SolveError } from '../lib/types';
import { getDim } from '../lib/units';
import { topicById } from '../lib/formulas';

interface Props {
  formula: Formula;
  showTopic?: boolean;
}

function initText(f: Formula): Record<string, string> {
  const t: Record<string, string> = {};
  for (const sym of Object.keys(f.vars)) {
    const v = f.vars[sym];
    t[sym] = v.def !== undefined ? String(v.def) : '';
  }
  return t;
}

function initUnits(f: Formula): Record<string, string> {
  const u: Record<string, string> = {};
  for (const sym of Object.keys(f.vars)) {
    const v = f.vars[sym];
    u[sym] = v.defUnit ?? getDim(v.dim).def;
  }
  return u;
}

export default function FormulaCard({ formula, showTopic }: Props) {
  const syms = useMemo(() => Object.keys(formula.vars), [formula]);
  const [text, setText] = useState<Record<string, string>>(() => initText(formula));
  const [units, setUnits] = useState<Record<string, string>>(() => initUnits(formula));
  const [explicit, setExplicit] = useState<string | null>(null);
  const [stash, setStash] = useState<Record<string, string>>({});
  const [solution, setSolution] = useState<Solution | null>(null);
  const [error, setError] = useState<string | null>(null);

  const inputs: Inputs = { text, units };

  // Rows outside the active rearrangement are dimmed.
  const activeUses = useMemo(() => {
    const target = explicit ?? solution?.unknown ?? null;
    if (!target) return null;
    return new Set(usesOf(formula, target));
  }, [formula, explicit, solution]);

  const canSolveFor = (sym: string) => Boolean(formula.solves[sym]);

  function patchText(sym: string, value: string) {
    setText((t) => ({ ...t, [sym]: value }));
    setSolution(null);
    setError(null);
  }

  function patchUnit(sym: string, value: string) {
    setUnits((u) => ({ ...u, [sym]: value }));
    setError(null);
    // keep a displayed solution in sync with the new output unit
    if (solution && solution.unknown === sym) {
      try {
        const s = solve(formula, sym, { text, units: { ...units, [sym]: value } }, value);
        setSolution(s);
      } catch {
        setSolution(null);
      }
    } else if (solution) {
      setSolution(null);
    }
  }

  function toggleUnknown(sym: string) {
    if (!canSolveFor(sym)) return;
    const next = { ...text };
    if (explicit) next[explicit] = stash[explicit] ?? next[explicit] ?? '';
    if (explicit === sym) {
      next[sym] = stash[sym] ?? '';
      setExplicit(null);
    } else {
      setStash({ ...stash, [sym]: text[sym] ?? '' });
      next[sym] = '';
      setExplicit(sym);
    }
    setText(next);
    setSolution(null);
    setError(null);
  }

  function doSolve() {
    try {
      const unknown = detectUnknown(formula, inputs, explicit);
      const outUnit = units[unknown] ?? initUnits(formula)[unknown];
      const s = solve(formula, unknown, inputs, outUnit);
      setSolution(s);
      setError(null);
    } catch (e) {
      setSolution(null);
      setError(e instanceof SolveError ? e.message : 'Something went wrong — check your inputs.');
    }
  }

  function reset() {
    setText(initText(formula));
    setUnits(initUnits(formula));
    setExplicit(null);
    setStash({});
    setSolution(null);
    setError(null);
  }

  function onKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') doSolve();
  }

  const topic = topicById(formula.topic);

  return (
    <section className="card" aria-label={formula.name}>
      <div className="card-head">
        <h3>{formula.name}</h3>
        {showTopic && topic && <span className="topic-tag">{topic.icon} {topic.name}</span>}
        <button className="btn-clear" onClick={reset} title="Reset this formula">
          Clear
        </button>
      </div>

      {formula.desc && <p className="card-desc">{formula.desc}</p>}

      <div className="eq" title={formula.eq}>
        {formula.eq}
      </div>

      <div className="rows">
        {syms.map((sym) => {
          const v = formula.vars[sym];
          const dim = getDim(v.dim);
          const isUnknown = explicit === sym || solution?.unknown === sym;
          const inactive = activeUses !== null && !activeUses.has(sym);
          const unknownish = isUnknown || (solution?.unknown === sym);
          return (
            <div key={sym} className={`row ${unknownish ? 'unknown' : ''} ${inactive ? 'inactive' : ''}`}>
              <button
                className={`fx ${explicit === sym ? 'on' : ''}`}
                onClick={() => toggleUnknown(sym)}
                disabled={!canSolveFor(sym)}
                title={
                  canSolveFor(sym)
                    ? explicit === sym
                      ? 'Stop solving for this — click to edit it again'
                      : `Solve for ${v.label}`
                    : `This formula cannot be rearranged to find ${v.label}`
                }
                aria-pressed={explicit === sym}
              >
                ƒx
              </button>
              <span className="sym">{v.sym}</span>
              <span className="vlabel" title={v.label}>
                {v.label}
                {v.hint && <small>{v.hint}</small>}
              </span>
              {unknownish && <span className="find-badge">result</span>}
              <input
                className="val"
                value={unknownish ? '' : text[sym] ?? ''}
                placeholder={unknownish ? '→' : v.def !== undefined ? String(v.def) : 'value'}
                disabled={unknownish}
                inputMode="decimal"
                onChange={(e) => patchText(sym, e.target.value)}
                onKeyDown={onKey}
                aria-label={`${v.label} (${v.sym})`}
              />
              <select
                className="unit"
                value={units[sym]}
                onChange={(e) => patchUnit(sym, e.target.value)}
                disabled={dim.units.length <= 1}
                aria-label={`Unit for ${v.label}`}
              >
                {dim.units.map((un) => (
                  <option key={un.id} value={un.id}>
                    {un.label}
                  </option>
                ))}
              </select>
            </div>
          );
        })}
      </div>

      <div className="actions">
        <button className="btn-solve" onClick={doSolve}>
          Solve →
        </button>
        <span className="hint">⏎ Enter works too</span>
      </div>

      {error && <div className="error">{error}</div>}

      {solution && (
        <div className="solution">
          <div className="sol-head">
            <span className="sol-title">Solution</span>
            <span className="sol-find">
              find <b>{solution.unknownLabel}</b>
            </span>
            {(() => {
              const v = formula.vars[solution.unknown];
              const dim = getDim(v.dim);
              if (dim.units.length <= 1) return null;
              const current =
                units[solution.unknown] ?? v.defUnit ?? getDim(v.dim).def;
              return (
                <select
                  value={current}
                  onChange={(e) => {
                    const val = e.target.value;
                    setUnits((u) => ({ ...u, [solution.unknown]: val }));
                    try {
                      setSolution(
                        solve(formula, solution.unknown, { text, units: { ...units, [solution.unknown]: val } }, val)
                      );
                      setError(null);
                    } catch (err) {
                      setSolution(null);
                      setError(err instanceof SolveError ? err.message : 'Could not recompute.');
                    }
                  }}
                  aria-label="Answer unit"
                >
                  {dim.units.map((un) => (
                    <option key={un.id} value={un.id}>
                      in {un.label}
                    </option>
                  ))}
                </select>
              );
            })()}
          </div>

          <ol className="steps">
            {solution.steps.map((s, i) => (
              <li key={i} className={`k-${s.kind}`}>
                <span className="dot" aria-hidden />
                <span className="stext">{s.text}</span>
              </li>
            ))}
          </ol>

          {solution.note && <div className="sol-note">Note: {solution.note}</div>}
        </div>
      )}
    </section>
  );
}
