'use client';

import { useEffect, useMemo, useState } from 'react';

type Unit = { id: string; label: string; symbol: string; factor?: number };
type Category = { id: string; label: string; icon: string; units: Unit[]; temperature?: boolean };

const CATEGORIES: Category[] = [
  { id: 'length', label: 'Length', icon: '↔', units: [
    { id: 'mm', label: 'Millimeter', symbol: 'mm', factor: 0.001 }, { id: 'cm', label: 'Centimeter', symbol: 'cm', factor: 0.01 }, { id: 'm', label: 'Meter', symbol: 'm', factor: 1 }, { id: 'km', label: 'Kilometer', symbol: 'km', factor: 1000 }, { id: 'in', label: 'Inch', symbol: 'in', factor: 0.0254 }, { id: 'ft', label: 'Foot', symbol: 'ft', factor: 0.3048 }, { id: 'yd', label: 'Yard', symbol: 'yd', factor: 0.9144 }, { id: 'mi', label: 'Mile', symbol: 'mi', factor: 1609.344 },
  ] },
  { id: 'mass', label: 'Mass', icon: '⚖', units: [
    { id: 'mg', label: 'Milligram', symbol: 'mg', factor: 0.000001 }, { id: 'g', label: 'Gram', symbol: 'g', factor: 0.001 }, { id: 'kg', label: 'Kilogram', symbol: 'kg', factor: 1 }, { id: 'tonne', label: 'Tonne', symbol: 't', factor: 1000 }, { id: 'lb', label: 'Pound', symbol: 'lb', factor: 0.45359237 },
  ] },
  { id: 'time', label: 'Time', icon: '◷', units: [
    { id: 'ms', label: 'Millisecond', symbol: 'ms', factor: 0.001 }, { id: 's', label: 'Second', symbol: 's', factor: 1 }, { id: 'min', label: 'Minute', symbol: 'min', factor: 60 }, { id: 'h', label: 'Hour', symbol: 'h', factor: 3600 }, { id: 'day', label: 'Day', symbol: 'day', factor: 86400 },
  ] },
  { id: 'speed', label: 'Speed', icon: '➜', units: [
    { id: 'ms2', label: 'Meters per second', symbol: 'm/s', factor: 1 }, { id: 'kmh', label: 'Kilometers per hour', symbol: 'km/h', factor: 0.2777777778 }, { id: 'mph', label: 'Miles per hour', symbol: 'mph', factor: 0.44704 },
  ] },
  { id: 'area', label: 'Area', icon: '▧', units: [
    { id: 'mm2', label: 'Square millimeter', symbol: 'mm²', factor: 0.000001 }, { id: 'cm2', label: 'Square centimeter', symbol: 'cm²', factor: 0.0001 }, { id: 'm2', label: 'Square meter', symbol: 'm²', factor: 1 }, { id: 'km2', label: 'Square kilometer', symbol: 'km²', factor: 1000000 }, { id: 'ha', label: 'Hectare', symbol: 'ha', factor: 10000 },
  ] },
  { id: 'volume', label: 'Volume', icon: '◫', units: [
    { id: 'ml', label: 'Milliliter', symbol: 'mL', factor: 0.000001 }, { id: 'l', label: 'Liter', symbol: 'L', factor: 0.001 }, { id: 'm3', label: 'Cubic meter', symbol: 'm³', factor: 1 }, { id: 'cm3', label: 'Cubic centimeter', symbol: 'cm³', factor: 0.000001 },
  ] },
  { id: 'temperature', label: 'Temperature', icon: '°', temperature: true, units: [
    { id: 'c', label: 'Celsius', symbol: '°C' }, { id: 'f', label: 'Fahrenheit', symbol: '°F' }, { id: 'k', label: 'Kelvin', symbol: 'K' },
  ] },
  { id: 'force', label: 'Force', icon: '✦', units: [
    { id: 'n', label: 'Newton', symbol: 'N', factor: 1 }, { id: 'kn', label: 'Kilonewton', symbol: 'kN', factor: 1000 },
  ] },
  { id: 'energy', label: 'Energy', icon: 'ϟ', units: [
    { id: 'j', label: 'Joule', symbol: 'J', factor: 1 }, { id: 'kj', label: 'Kilojoule', symbol: 'kJ', factor: 1000 }, { id: 'cal', label: 'Calorie', symbol: 'cal', factor: 4.184 }, { id: 'ev', label: 'Electronvolt', symbol: 'eV', factor: 1.602176634e-19 },
  ] },
  { id: 'pressure', label: 'Pressure', icon: '⌁', units: [
    { id: 'pa', label: 'Pascal', symbol: 'Pa', factor: 1 }, { id: 'kpa', label: 'Kilopascal', symbol: 'kPa', factor: 1000 }, { id: 'bar', label: 'Bar', symbol: 'bar', factor: 100000 }, { id: 'atm', label: 'Atmosphere', symbol: 'atm', factor: 101325 },
  ] },
  { id: 'power', label: 'Power', icon: '⏻', units: [
    { id: 'w', label: 'Watt', symbol: 'W', factor: 1 }, { id: 'kw', label: 'Kilowatt', symbol: 'kW', factor: 1000 }, { id: 'hp', label: 'Horsepower', symbol: 'hp', factor: 745.699872 },
  ] },
  { id: 'frequency', label: 'Frequency', icon: '∿', units: [
    { id: 'hz', label: 'Hertz', symbol: 'Hz', factor: 1 }, { id: 'khz', label: 'Kilohertz', symbol: 'kHz', factor: 1000 }, { id: 'mhz', label: 'Megahertz', symbol: 'MHz', factor: 1000000 },
  ] },
];

const formatValue = (value: number) => {
  if (!Number.isFinite(value)) return '—';
  return new Intl.NumberFormat('en-US', { maximumFractionDigits: 10 }).format(value);
};

function toBase(value: number, unit: Unit, temperature: boolean) {
  if (!temperature) return value * (unit.factor ?? 1);
  if (unit.id === 'f') return (value - 32) * (5 / 9);
  if (unit.id === 'k') return value - 273.15;
  return value;
}

function fromBase(value: number, unit: Unit, temperature: boolean) {
  if (!temperature) return value / (unit.factor ?? 1);
  if (unit.id === 'f') return value * (9 / 5) + 32;
  if (unit.id === 'k') return value + 273.15;
  return value;
}

export default function UnitConverter() {
  const [categoryId, setCategoryId] = useState('length');
  const category = CATEGORIES.find((item) => item.id === categoryId) ?? CATEGORIES[0];
  const [fromId, setFromId] = useState(category.units[2].id);
  const [toId, setToId] = useState(category.units[3].id);
  const [input, setInput] = useState('1');

  const fromUnit = category.units.find((unit) => unit.id === fromId) ?? category.units[0];
  const toUnit = category.units.find((unit) => unit.id === toId) ?? category.units[1];
  const output = useMemo(() => {
    try {
      const numericInput = input.trim() === '' ? 0 : Number(input);
      if (!Number.isFinite(numericInput)) return Number.NaN;
      return fromBase(toBase(numericInput, fromUnit, Boolean(category.temperature)), toUnit, Boolean(category.temperature));
    } catch {
      return Number.NaN;
    }
  }, [input, fromUnit, toUnit, category.temperature]);

  useEffect(() => {
    if (!category.units.some((unit) => unit.id === fromId)) setFromId(category.units[0].id);
    if (!category.units.some((unit) => unit.id === toId)) setToId(category.units[1]?.id ?? category.units[0].id);
  }, [category, fromId, toId]);

  const chooseCategory = (id: string) => {
    const next = CATEGORIES.find((item) => item.id === id) ?? CATEGORIES[0];
    setCategoryId(next.id);
    setFromId(next.units[0].id);
    setToId(next.units[1]?.id ?? next.units[0].id);
    setInput('1');
  };

  const swap = () => {
    setFromId(toUnit.id);
    setToId(fromUnit.id);
  };

  return (
    <section className="unit-converter" aria-label="Unit converter">
      <div className="unit-converter-header"><div><span className="unit-converter-kicker">MEASUREMENT TOOL</span><h2>Unit converter</h2></div></div>
      <div className="unit-category-tabs" role="tablist" aria-label="Conversion categories">
        {CATEGORIES.map((item) => <button key={item.id} className={item.id === category.id ? 'active' : ''} type="button" role="tab" aria-selected={item.id === category.id} onClick={() => chooseCategory(item.id)}><span aria-hidden="true">{item.icon}</span>{item.label}</button>)}
      </div>
      <div className="unit-converter-fields" key={category.id}>
        <label className="unit-field"><span>From</span><select key={`${category.id}-from`} value={fromId} onChange={(event) => setFromId(event.target.value)}>{category.units.map((unit) => <option key={unit.id} value={unit.id}>{unit.label} ({unit.symbol})</option>)}</select><div className="unit-input-wrap"><input inputMode="decimal" type="number" value={input} onChange={(event) => setInput(event.target.value)} aria-label={`Value in ${fromUnit.label}`} /><b>{fromUnit.symbol}</b></div></label>
        <button className="unit-swap" type="button" onClick={swap} aria-label="Swap units">⇅</button>
        <label className="unit-field"><span>To</span><select key={`${category.id}-to`} value={toId} onChange={(event) => setToId(event.target.value)}>{category.units.map((unit) => <option key={unit.id} value={unit.id}>{unit.label} ({unit.symbol})</option>)}</select><div className="unit-output-wrap"><strong>{formatValue(output)}</strong><b>{toUnit.symbol}</b></div></label>
      </div>
      <p className="unit-converter-note">{input || '0'} {fromUnit.symbol} = {formatValue(output)} {toUnit.symbol}</p>
    </section>
  );
}
