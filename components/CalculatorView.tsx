'use client';

import { useEffect, useState } from 'react';
import UnitConverter from './UnitConverter';

type Operator = '+' | '−' | '×' | '÷';

const isOperator = (value: string): value is Operator => ['+', '−', '×', '÷'].includes(value);

function evaluateExpression(expression: string) {
  const normalized = expression
    .replaceAll('×', '*')
    .replaceAll('÷', '/')
    .replaceAll('−', '-')
    .replace(/(\d+(?:\.\d+)?)%/g, '($1/100)');

  if (!/^[0-9+\-*/().\s]+$/.test(normalized)) throw new Error('Invalid expression');
  const value = Function(`"use strict"; return (${normalized})`)();
  if (typeof value !== 'number' || !Number.isFinite(value)) throw new Error('Invalid result');
  return value;
}

const formatResult = (value: number) =>
  new Intl.NumberFormat('en-US', { maximumFractionDigits: 10 }).format(value);

export default function CalculatorView({ onBack }: { onBack: () => void }) {
  const [expression, setExpression] = useState('');
  const [display, setDisplay] = useState('0');
  const [justEvaluated, setJustEvaluated] = useState(false);
  const [converterOpen, setConverterOpen] = useState(false);

  const reset = () => {
    setExpression('');
    setDisplay('0');
    setJustEvaluated(false);
  };

  const addValue = (value: string) => {
    if (justEvaluated && !isOperator(value) && value !== '%') {
      setExpression(value === '.' ? '0.' : value);
      setDisplay(value === '.' ? '0.' : value);
      setJustEvaluated(false);
      return;
    }

    const next = `${expression}${value}`;
    setExpression(next);
    setDisplay(next || '0');
    setJustEvaluated(false);
  };

  const toggleSign = () => {
    if (!expression) return;
    const match = expression.match(/(\d+(?:\.\d+)?)$/);
    if (!match || match.index === undefined) return;
    const start = match.index;
    const before = expression.slice(0, start);
    const previous = before.endsWith('−') && (start === 0 || before.length === 1 || isOperator(before[before.length - 2] as Operator));
    const next = previous ? `${before.slice(0, -1)}${match[1]}` : `${before}−${match[1]}`;
    setExpression(next);
    setDisplay(next);
  };

  const backspace = () => {
    const next = expression.slice(0, -1);
    setExpression(next);
    setDisplay(next || '0');
    setJustEvaluated(false);
  };

  const calculate = () => {
    if (!expression) return;
    try {
      const result = evaluateExpression(expression);
      setDisplay(formatResult(result));
      setExpression(String(result));
      setJustEvaluated(true);
    } catch {
      setDisplay('Error');
      setExpression('');
      setJustEvaluated(true);
    }
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const keyMap: Record<string, string> = { '*': '×', '/': '÷', '-': '−', Enter: '=', '=': '=' };
      if (/^[0-9.]$/.test(event.key) || ['+', '*', '/', '-', '%'].includes(event.key)) {
        event.preventDefault();
        addValue(keyMap[event.key] ?? event.key);
      } else if (event.key === 'Enter' || event.key === '=') {
        event.preventDefault();
        calculate();
      } else if (event.key === 'Backspace') {
        event.preventDefault();
        backspace();
      } else if (event.key === 'Escape') {
        event.preventDefault();
        reset();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const buttons = [
    { label: 'C', className: 'calculator-key--clear', action: reset },
    { label: '⌫', className: 'calculator-key--utility', action: backspace, aria: 'Delete last character' },
    { label: '%', className: 'calculator-key--utility', action: () => addValue('%') },
    { label: '÷', className: 'calculator-key--operator', action: () => addValue('÷') },
    { label: '7', action: () => addValue('7') },
    { label: '8', action: () => addValue('8') },
    { label: '9', action: () => addValue('9') },
    { label: '×', className: 'calculator-key--operator', action: () => addValue('×') },
    { label: '4', action: () => addValue('4') },
    { label: '5', action: () => addValue('5') },
    { label: '6', action: () => addValue('6') },
    { label: '−', className: 'calculator-key--operator', action: () => addValue('−') },
    { label: '1', action: () => addValue('1') },
    { label: '2', action: () => addValue('2') },
    { label: '3', action: () => addValue('3') },
    { label: '+', className: 'calculator-key--operator', action: () => addValue('+') },
    { label: '±', className: 'calculator-key--utility', action: toggleSign },
    { label: '0', action: () => addValue('0') },
    { label: '.', action: () => addValue('.') },
    { label: '=', className: 'calculator-key--equals', action: calculate },
  ];

  return (
    <main className="calculator-page">
      <section className="calculator-shell" aria-label="Basic calculator">
        <button className="calculator-back" type="button" onClick={onBack} aria-label="Back to planet calculators">‹</button>
        <div className="calculator-tools" aria-label="Calculator tools">
          <button className="calculator-tool" type="button" aria-label="Calculation history" title="Calculation history">◷</button>
          <button className={`calculator-tool calculator-tool--converter ${converterOpen ? 'active' : ''}`} type="button" onClick={() => setConverterOpen((open) => !open)} aria-label={converterOpen ? 'Close unit converter' : 'Open unit converter'} aria-pressed={converterOpen} title="Unit converter">▥</button>
          <button className="calculator-tool" type="button" aria-label="Scientific calculator" title="Scientific calculator">π</button>
          <button className="calculator-tool calculator-tool--delete" type="button" onClick={backspace} aria-label="Delete last character" title="Delete last character">⌫</button>
        </div>
        {converterOpen ? <UnitConverter /> : <>
          <div className="calculator-display" aria-live="polite">
            <span className="calculator-expression">{expression || 'Ready when you are'}</span>
            <strong>{display}</strong>
          </div>
          <div className="calculator-keypad">
            {buttons.map((button) => <button key={button.label} className={`calculator-key ${button.className ?? ''}`} type="button" onClick={button.action} aria-label={button.aria ?? button.label}>{button.label}</button>)}
          </div>
        </>}
        <p className="calculator-hint">Tip: use your keyboard, Enter to solve, Esc to clear.</p>
      </section>
    </main>
  );
}
