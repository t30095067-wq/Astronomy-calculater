// Central registry: all topics and every formula in the calculator.

import { Formula, Topic } from '../types';
import { angularFormulas } from './angular';
import { circularFormulas } from './circular';
import { electricityFormulas } from './electricity';
import { forceFormulas } from './forces';
import { freefallFormulas } from './freefall';
import { gravitationFormulas } from './gravitation';
import { linearFormulas } from './linear';
import { magnetismFormulas } from './magnetism';
import { modernFormulas } from './modern';
import { momentumFormulas } from './momentum';
import { opticsFormulas } from './optics';
import { projectileFormulas } from './projectile';
import { soundFormulas } from './sound';
import { thermoFormulas } from './thermo';
import { waveFormulas } from './waves';
import { workFormulas } from './work';

export const TOPICS: Topic[] = [
  { id: 'linear', name: 'Linear Motion', icon: '🏃', blurb: 'Velocity, acceleration, displacement and distance with constant acceleration.' },
  { id: 'angular', name: 'Angular Motion', icon: '🔄', blurb: 'Angular displacement, angular velocity, angular acceleration and torque.' },
  { id: 'freefall', name: 'Free Fall & Vertical Motion', icon: '🍎', blurb: 'All the standard free-fall equations, with adjustable g.' },
  { id: 'projectile', name: 'Projectile Motion', icon: '🚀', blurb: 'Range, maximum height, time of flight and position at any instant.' },
  { id: 'forces', name: "Newton's Laws & Force", icon: '⚙️', blurb: 'Newton’s second law, weight, friction, springs, pressure and impulse.' },
  { id: 'work', name: 'Work, Energy & Power', icon: '🔋', blurb: 'Work, kinetic and potential energy, power and conservation of energy.' },
  { id: 'momentum', name: 'Momentum & Impulse', icon: '💥', blurb: 'Momentum, impulse, conservation and elastic collisions.' },
  { id: 'circular', name: 'Circular Motion', icon: '🌀', blurb: 'Period, frequency, centripetal acceleration and centripetal force.' },
  { id: 'gravitation', name: 'Gravitation', icon: '🌍', blurb: 'Newton’s law of gravitation, orbits, escape speed and g on other worlds.' },
  { id: 'waves', name: 'Waves & Oscillations', icon: '🌊', blurb: 'Wave speed, SHM, springs, pendulums and oscillation energy.' },
  { id: 'sound', name: 'Sound & Acoustics', icon: '🔊', blurb: 'Speed of sound, intensity, decibels, beats, Doppler effect and pipes.' },
  { id: 'thermo', name: 'Heat & Thermodynamics', icon: '🌡️', blurb: 'Specific heat, phase changes, gas laws, the first law and efficiency.' },
  { id: 'electricity', name: 'Electricity & Circuits', icon: '🔌', blurb: 'Ohm’s law, power, series/parallel resistors, Coulomb’s law and capacitors.' },
  { id: 'magnetism', name: 'Magnetism & EM', icon: '🧲', blurb: 'Magnetic force, flux, induction, solenoids, transformers and motors.' },
  { id: 'optics', name: 'Optics & Light', icon: '🔍', blurb: 'Refraction, mirrors, lenses, magnification and interference.' },
  { id: 'modern', name: 'Modern Physics', icon: '⚛️', blurb: 'Relativity, photons, photoelectric effect, de Broglie and radioactivity.' },
];

export const ALL_FORMULAS: Formula[] = [
  ...linearFormulas,
  ...angularFormulas,
  ...freefallFormulas,
  ...projectileFormulas,
  ...forceFormulas,
  ...workFormulas,
  ...momentumFormulas,
  ...circularFormulas,
  ...gravitationFormulas,
  ...waveFormulas,
  ...soundFormulas,
  ...thermoFormulas,
  ...electricityFormulas,
  ...magnetismFormulas,
  ...opticsFormulas,
  ...modernFormulas,
];

export function formulasForTopic(topicId: string): Formula[] {
  return ALL_FORMULAS.filter((f) => f.topic === topicId);
}

export function topicById(topicId: string): Topic | undefined {
  return TOPICS.find((t) => t.id === topicId);
}

/** Search across names, equations, descriptions and variable labels. */
export function searchFormulas(query: string): Formula[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return ALL_FORMULAS.filter((f) => {
    const hay = [
      f.name,
      f.eq,
      f.desc ?? '',
      ...Object.values(f.vars).map((v) => `${v.sym} ${v.label}`),
    ]
      .join(' ')
      .toLowerCase();
    return hay.includes(q);
  });
}

/** Physical constants shown in the UI. */
export const CONSTANTS = [
  { sym: 'g', name: 'Acceleration due to gravity', value: '9.80665 m/s²' },
  { sym: 'c', name: 'Speed of light in vacuum', value: '2.998 × 10⁸ m/s' },
  { sym: 'G', name: 'Gravitational constant', value: '6.674 × 10⁻¹¹ N·m²/kg²' },
  { sym: 'h', name: 'Planck constant', value: '6.626 × 10⁻³⁴ J·s' },
  { sym: 'e', name: 'Elementary charge', value: '1.602 × 10⁻¹⁹ C' },
  { sym: 'kₑ', name: 'Coulomb constant', value: '8.988 × 10⁹ N·m²/C²' },
  { sym: 'R', name: 'Ideal gas constant', value: '8.314 J/(mol·K)' },
  { sym: 'μ₀', name: 'Permeability of free space', value: '4π × 10⁻⁷ T·m/A' },
  { sym: 'ε₀', name: 'Permittivity of free space', value: '8.854 × 10⁻¹² F/m' },
  { sym: 'mₑ', name: 'Electron mass', value: '9.109 × 10⁻³¹ kg' },
  { sym: 'mₚ', name: 'Proton mass', value: '1.673 × 10⁻²⁷ kg' },
  { sym: 'N_A', name: 'Avogadro number', value: '6.022 × 10²³ /mol' },
];
