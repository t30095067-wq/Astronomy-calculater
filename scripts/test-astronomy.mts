import { MOONS, moonMetrics, PLANETS, planetMetrics, weightOnMoon, weightOnPlanet } from '../lib/astronomy';

let passed = 0;
const failures: string[] = [];

function check(condition: boolean, label: string): void {
  if (!condition) failures.push(label);
  else passed++;
}

function near(actual: number, expected: number, tolerance: number): boolean {
  return Number.isFinite(actual) && Math.abs(actual - expected) <= tolerance;
}

const earth = PLANETS.find((planet) => planet.id === 'earth');
if (!earth) throw new Error('Earth is missing from the planet dataset');
const earthMetrics = planetMetrics(earth);

check(near(earthMetrics.surfaceGravityMs2, 9.82, 0.02), 'Earth surface gravity is near 9.82 m/s²');
check(near(earthMetrics.escapeVelocityMs, 11186, 5), 'Earth escape speed is near 11.186 km/s');
check(near(earthMetrics.orbitalPeriodYears, 1, 0.001), 'Earth orbital period is near one Julian year');
check(near(weightOnPlanet(60, earth), 589.2, 1), '60 kg on Earth weighs near 589.2 N');
check(weightOnPlanet(0, earth) === 0, 'zero mass produces zero weight');
check(weightOnPlanet(-2, earth) < 0, 'weight helper preserves the sign of a direct negative input');

for (const planet of PLANETS) {
  const metrics = planetMetrics(planet);
  check(Number.isFinite(metrics.surfaceGravityMs2) && metrics.surfaceGravityMs2 > 0, `${planet.name} surface gravity is positive and finite`);
  check(Number.isFinite(metrics.escapeVelocityMs) && metrics.escapeVelocityMs > 0, `${planet.name} escape speed is positive and finite`);
  check(Number.isFinite(metrics.orbitalPeriodYears) && metrics.orbitalPeriodYears > 0, `${planet.name} orbital period is positive and finite`);
  const keplerYears = Math.sqrt(planet.orbitalRadiusAU ** 3);
  check(near(metrics.orbitalPeriodYears, keplerYears, 0.02), `${planet.name} orbital period agrees with Kepler's third law`);
}

const earthMoon = MOONS.find((moon) => moon.id === 'moon');
if (!earthMoon) throw new Error("Earth's Moon is missing from the moon dataset");
const earthMoonMetrics = moonMetrics(earthMoon);
check(near(earthMoonMetrics.surfaceGravityMs2, 1.62, 0.03), "Earth's Moon surface gravity is near 1.62 m/s²");
check(near(earthMoonMetrics.escapeVelocityMs, 2380, 40), "Earth's Moon escape speed is near 2.38 km/s");
check(near(earthMoon.orbitalPeriodDays, 27.3217, 0.001), "Earth's Moon period is about 27.32 days");
check(near(weightOnMoon(60, earthMoon), 97.2, 2), "60 kg on Earth's Moon weighs near 97.2 N");

check(MOONS.length === 11, 'the moon list remains a concise set of famous moons');
for (const moon of MOONS) {
  const metrics = moonMetrics(moon);
  check(Number.isFinite(moon.massKg) && moon.massKg > 0, `${moon.name} mass is positive and finite`);
  check(Number.isFinite(moon.orbitalRadiusKm) && moon.orbitalRadiusKm > 0, `${moon.name} orbital distance is positive and finite`);
  check(Number.isFinite(moon.orbitalPeriodDays) && moon.orbitalPeriodDays > 0, `${moon.name} orbital period is positive and finite`);
  check(Number.isFinite(metrics.surfaceGravityMs2) && metrics.surfaceGravityMs2 > 0, `${moon.name} surface gravity is positive and finite`);
  check(Number.isFinite(metrics.escapeVelocityMs) && metrics.escapeVelocityMs > 0, `${moon.name} escape speed is positive and finite`);
}

if (failures.length) {
  console.error(`${failures.length} astronomy check(s) failed:`);
  for (const failure of failures) console.error(` - ${failure}`);
  process.exitCode = 1;
} else {
  console.log(`${passed} astronomy checks passed, 0 failed.`);
}
