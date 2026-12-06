// Unit registry: every dimension with its units and conversion factors to SI.
// Conversion: SI value = raw * toSI + offset  (offset only used by temperature).

import { DimDef, DimId, UnitDef } from './types';

const u = (id: string, label: string, toSI: number, offset = 0): UnitDef => ({
  id,
  label,
  toSI,
  offset,
});

const DIMS: DimDef[] = [
  {
    id: 'length',
    label: 'Length',
    def: 'm',
    units: [
      u('m', 'm', 1),
      u('cm', 'cm', 0.01),
      u('mm', 'mm', 0.001),
      u('km', 'km', 1000),
      u('in', 'in', 0.0254),
      u('ft', 'ft', 0.3048),
      u('mi', 'mi', 1609.344),
    ],
  },
  {
    id: 'area',
    label: 'Area',
    def: 'm²',
    units: [u('m²', 'm²', 1), u('cm²', 'cm²', 1e-4), u('mm²', 'mm²', 1e-6), u('km²', 'km²', 1e6), u('ft²', 'ft²', 0.09290304)],
  },
  {
    id: 'volume',
    label: 'Volume',
    def: 'm³',
    units: [u('m³', 'm³', 1), u('L', 'L', 0.001), u('mL', 'mL', 1e-6), u('cm³', 'cm³', 1e-6)],
  },
  {
    id: 'time',
    label: 'Time',
    def: 's',
    units: [u('s', 's', 1), u('ms', 'ms', 0.001), u('min', 'min', 60), u('h', 'h', 3600), u('day', 'day', 86400), u('yr', 'yr', 31557600)],
  },
  {
    id: 'mass',
    label: 'Mass',
    def: 'kg',
    units: [u('kg', 'kg', 1), u('g', 'g', 0.001), u('mg', 'mg', 1e-6), u('t', 't', 1000), u('lb', 'lb', 0.45359237)],
  },
  {
    id: 'velocity',
    label: 'Speed / Velocity',
    def: 'm/s',
    units: [u('m/s', 'm/s', 1), u('km/h', 'km/h', 1 / 3.6), u('mph', 'mph', 0.44704), u('ft/s', 'ft/s', 0.3048), u('cm/s', 'cm/s', 0.01)],
  },
  {
    id: 'acceleration',
    label: 'Acceleration',
    def: 'm/s²',
    units: [u('m/s²', 'm/s²', 1), u('cm/s²', 'cm/s²', 0.01), u('km/h²', 'km/h²', 1 / 12960), u('g₀', 'g₀', 9.80665)],
  },
  {
    id: 'force',
    label: 'Force',
    def: 'N',
    units: [u('N', 'N', 1), u('kN', 'kN', 1000), u('MN', 'MN', 1e6), u('dyn', 'dyn', 1e-5), u('lbf', 'lbf', 4.4482216153)],
  },
  {
    id: 'energy',
    label: 'Energy / Work / Heat',
    def: 'J',
    units: [
      u('J', 'J', 1),
      u('kJ', 'kJ', 1000),
      u('MJ', 'MJ', 1e6),
      u('cal', 'cal', 4.184),
      u('kcal', 'kcal', 4184),
      u('kWh', 'kWh', 3.6e6),
      u('eV', 'eV', 1.602176634e-19),
      u('erg', 'erg', 1e-7),
      u('BTU', 'BTU', 1055.05585262),
    ],
  },
  {
    id: 'power',
    label: 'Power',
    def: 'W',
    units: [u('W', 'W', 1), u('kW', 'kW', 1000), u('MW', 'MW', 1e6), u('hp', 'hp', 745.699871582), u('mW', 'mW', 0.001)],
  },
  {
    id: 'pressure',
    label: 'Pressure',
    def: 'Pa',
    units: [u('Pa', 'Pa', 1), u('kPa', 'kPa', 1000), u('MPa', 'MPa', 1e6), u('atm', 'atm', 101325), u('bar', 'bar', 1e5), u('mmHg', 'mmHg', 133.322387415), u('psi', 'psi', 6894.757293168)],
  },
  {
    id: 'angle',
    label: 'Angle',
    def: 'deg',
    units: [u('deg', '°', Math.PI / 180), u('rad', 'rad', 1), u('grad', 'grad', Math.PI / 200), u('rev', 'rev', 2 * Math.PI)],
  },
  {
    id: 'angvel',
    label: 'Angular velocity',
    def: 'rad/s',
    units: [u('rad/s', 'rad/s', 1), u('deg/s', '°/s', Math.PI / 180), u('rpm', 'rpm', Math.PI / 30), u('rev/s', 'rev/s', 2 * Math.PI)],
  },
  {
    id: 'angacc',
    label: 'Angular acceleration',
    def: 'rad/s²',
    units: [u('rad/s²', 'rad/s²', 1), u('deg/s²', '°/s²', Math.PI / 180)],
  },
  {
    id: 'frequency',
    label: 'Frequency',
    def: 'Hz',
    units: [u('Hz', 'Hz', 1), u('kHz', 'kHz', 1000), u('MHz', 'MHz', 1e6), u('GHz', 'GHz', 1e9), u('rpm', 'rpm', 1 / 60), u('1/s', '1/s', 1)],
  },
  {
    id: 'temperature',
    label: 'Temperature',
    def: 'K',
    units: [u('K', 'K', 1), u('°C', '°C', 1, 273.15), u('°F', '°F', 5 / 9, 255.3722222222222)],
  },
  {
    id: 'momentum',
    label: 'Momentum / Impulse',
    def: 'kg·m/s',
    units: [u('kg·m/s', 'kg·m/s', 1), u('N·s', 'N·s', 1), u('g·cm/s', 'g·cm/s', 1e-5), u('kg·km/h', 'kg·km/h', 1 / 3.6)],
  },
  {
    id: 'torque',
    label: 'Torque',
    def: 'N·m',
    units: [u('N·m', 'N·m', 1), u('kN·m', 'kN·m', 1000), u('dyn·cm', 'dyn·cm', 1e-7)],
  },
  {
    id: 'inertia',
    label: 'Moment of inertia',
    def: 'kg·m²',
    units: [u('kg·m²', 'kg·m²', 1), u('g·cm²', 'g·cm²', 1e-7)],
  },
  {
    id: 'charge',
    label: 'Electric charge',
    def: 'C',
    units: [u('C', 'C', 1), u('mC', 'mC', 1e-3), u('μC', 'μC', 1e-6), u('nC', 'nC', 1e-9), u('e', 'e', 1.602176634e-19)],
  },
  {
    id: 'voltage',
    label: 'Voltage / Potential',
    def: 'V',
    units: [u('V', 'V', 1), u('mV', 'mV', 1e-3), u('kV', 'kV', 1000), u('μV', 'μV', 1e-6)],
  },
  {
    id: 'current',
    label: 'Current',
    def: 'A',
    units: [u('A', 'A', 1), u('mA', 'mA', 1e-3), u('μA', 'μA', 1e-6), u('kA', 'kA', 1000)],
  },
  {
    id: 'resistance',
    label: 'Resistance',
    def: 'Ω',
    units: [u('Ω', 'Ω', 1), u('kΩ', 'kΩ', 1000), u('MΩ', 'MΩ', 1e6), u('mΩ', 'mΩ', 1e-3)],
  },
  {
    id: 'capacitance',
    label: 'Capacitance',
    def: 'F',
    units: [u('F', 'F', 1), u('mF', 'mF', 1e-3), u('μF', 'μF', 1e-6), u('nF', 'nF', 1e-9), u('pF', 'pF', 1e-12)],
  },
  {
    id: 'bfield',
    label: 'Magnetic field',
    def: 'T',
    units: [u('T', 'T', 1), u('mT', 'mT', 1e-3), u('μT', 'μT', 1e-6), u('G', 'G', 1e-4)],
  },
  {
    id: 'flux',
    label: 'Magnetic flux',
    def: 'Wb',
    units: [u('Wb', 'Wb', 1), u('mWb', 'mWb', 1e-3), u('Mx', 'Mx', 1e-8)],
  },
  {
    id: 'efield',
    label: 'Electric field',
    def: 'N/C',
    units: [u('N/C', 'N/C', 1), u('V/m', 'V/m', 1), u('kV/m', 'kV/m', 1000)],
  },
  {
    id: 'resistivity',
    label: 'Resistivity',
    def: 'Ω·m',
    units: [u('Ω·m', 'Ω·m', 1), u('Ω·cm', 'Ω·cm', 0.01)],
  },
  {
    id: 'invlength',
    label: 'Inverse length',
    def: '1/m',
    units: [u('1/m', '1/m', 1), u('D', 'D', 1), u('1/cm', '1/cm', 100), u('turns/m', 'turns/m', 1)],
  },
  {
    id: 'invtemp',
    label: 'Coefficient / Expansion',
    def: '1/K',
    units: [u('1/K', '1/K', 1), u('1/°C', '1/°C', 1)],
  },
  {
    id: 'none',
    label: 'Dimensionless',
    def: '—',
    units: [u('—', '—', 1)],
  },
  {
    id: 'springk',
    label: 'Spring constant',
    def: 'N/m',
    units: [u('N/m', 'N/m', 1), u('N/cm', 'N/cm', 100), u('kN/m', 'kN/m', 1000)],
  },
  {
    id: 'intensity',
    label: 'Intensity',
    def: 'W/m²',
    units: [u('W/m²', 'W/m²', 1), u('W/cm²', 'W/cm²', 1e4), u('mW/m²', 'mW/m²', 1e-3), u('kW/m²', 'kW/m²', 1000)],
  },
  {
    id: 'specheat',
    label: 'Specific heat capacity',
    def: 'J/(kg·°C)',
    units: [
      u('J/(kg·°C)', 'J/(kg·°C)', 1),
      u('J/(g·°C)', 'J/(g·°C)', 1000),
      u('cal/(g·°C)', 'cal/(g·°C)', 4184),
      u('kcal/(kg·°C)', 'kcal/(kg·°C)', 4184),
    ],
  },
  {
    id: 'latent',
    label: 'Latent heat',
    def: 'J/kg',
    units: [u('J/kg', 'J/kg', 1), u('kJ/kg', 'kJ/kg', 1000), u('cal/g', 'cal/g', 4184), u('kcal/kg', 'kcal/kg', 4184000)],
  },
  {
    id: 'amount',
    label: 'Amount of substance',
    def: 'mol',
    units: [u('mol', 'mol', 1), u('mmol', 'mmol', 0.001), u('kmol', 'kmol', 1000)],
  },
  {
    id: 'thcond',
    label: 'Thermal conductivity',
    def: 'W/(m·K)',
    units: [u('W/(m·K)', 'W/(m·K)', 1), u('W/(cm·K)', 'W/(cm·K)', 100)],
  },
  {
    id: 'tempdiff',
    label: 'Temperature difference',
    def: 'K',
    units: [u('K', 'K', 1), u('°C', '°C', 1), u('°F', '°F', 5 / 9)],
  },
  {
    id: 'invtime',
    label: 'Rate (per unit time)',
    def: '1/s',
    units: [u('1/s', '1/s', 1), u('1/min', '1/min', 1 / 60), u('1/yr', '1/yr', 1 / 31557600)],
  },
];

export const DIM_MAP: Record<DimId, DimDef> = Object.fromEntries(DIMS.map((d) => [d.id, d]));

export function getDim(id: DimId): DimDef {
  const d = DIM_MAP[id];
  if (!d) throw new Error(`Unknown dimension: ${id}`);
  return d;
}

export function getUnit(dim: DimId, unitId: string): UnitDef {
  const d = getDim(dim);
  return d.units.find((x) => x.id === unitId) ?? d.units[0];
}

/** Convert a raw value in `unit` to SI. */
export function toSI(dim: DimId, unitId: string, value: number): number {
  const un = getUnit(dim, unitId);
  return value * un.toSI + (un.offset ?? 0);
}

/** Convert an SI value to `unit`. */
export function fromSI(dim: DimId, unitId: string, value: number): number {
  const un = getUnit(dim, unitId);
  return (value - (un.offset ?? 0)) / un.toSI;
}

/** Convert between two units of the same dimension. */
export function convert(dim: DimId, value: number, from: string, to: string): number {
  return fromSI(dim, to, toSI(dim, from, value));
}

/** True when the unit is the dimension's SI unit (factor 1, no offset). */
export function isSIUnit(dim: DimId, unitId: string): boolean {
  const un = getUnit(dim, unitId);
  return un.toSI === 1 && (un.offset ?? 0) === 0;
}

/** True when a conversion to/from SI actually changes the number. */
export function needsConversion(dim: DimId, unitId: string): boolean {
  const un = getUnit(dim, unitId);
  return un.toSI !== 1 || (un.offset ?? 0) !== 0;
}
