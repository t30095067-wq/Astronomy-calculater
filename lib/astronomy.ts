export type Planet = {
  readonly id: string;
  readonly name: string;
  readonly emoji: string;
  readonly description: string;
  readonly displayColor: string;
  readonly radiusKm: number;
  readonly massKg: number;
  readonly orbitalRadiusAU: number;
  readonly orbitalPeriodDays: number;
};

export const PLANETS = [
  {
    id: "mercury",
    name: "Mercury",
    emoji: "☿️",
    description: "The smallest planet and the closest to the Sun.",
    displayColor: "#A6A6A6",
    radiusKm: 2439.7,
    massKg: 3.3011e23,
    orbitalRadiusAU: 0.3871,
    orbitalPeriodDays: 87.969,
  },
  {
    id: "venus",
    name: "Venus",
    emoji: "♀️",
    description: "A cloud-covered world with an intensely hot surface.",
    displayColor: "#E6B566",
    radiusKm: 6051.8,
    massKg: 4.8675e24,
    orbitalRadiusAU: 0.7233,
    orbitalPeriodDays: 224.701,
  },
  {
    id: "earth",
    name: "Earth",
    emoji: "🌍",
    description: "Our ocean-rich home and the only known world with life.",
    displayColor: "#4A90E2",
    radiusKm: 6371,
    massKg: 5.97237e24,
    orbitalRadiusAU: 1,
    orbitalPeriodDays: 365.256,
  },
  {
    id: "mars",
    name: "Mars",
    emoji: "♂️",
    description: "A cold, rusty world with the tallest volcano in the Solar System.",
    displayColor: "#D96C4F",
    radiusKm: 3389.5,
    massKg: 6.4171e23,
    orbitalRadiusAU: 1.5237,
    orbitalPeriodDays: 686.98,
  },
  {
    id: "jupiter",
    name: "Jupiter",
    emoji: "🟠",
    description: "The largest planet, known for its immense storms.",
    displayColor: "#D9A066",
    radiusKm: 69911,
    massKg: 1.8982e27,
    orbitalRadiusAU: 5.2028,
    orbitalPeriodDays: 4332.59,
  },
  {
    id: "saturn",
    name: "Saturn",
    emoji: "🪐",
    description: "A gas giant distinguished by its broad, bright rings.",
    displayColor: "#D8C28A",
    radiusKm: 58232,
    massKg: 5.6834e26,
    orbitalRadiusAU: 9.5388,
    orbitalPeriodDays: 10759.22,
  },
  {
    id: "uranus",
    name: "Uranus",
    emoji: "🔵",
    description: "An icy giant that rotates on its side.",
    displayColor: "#7BC8D3",
    radiusKm: 25362,
    massKg: 8.681e25,
    orbitalRadiusAU: 19.1914,
    orbitalPeriodDays: 30688.5,
  },
  {
    id: "neptune",
    name: "Neptune",
    emoji: "🔷",
    description: "A distant, deep-blue ice giant with powerful winds.",
    displayColor: "#4169E1",
    radiusKm: 24622,
    massKg: 1.02413e26,
    orbitalRadiusAU: 30.0611,
    orbitalPeriodDays: 60182,
  },
] as const satisfies readonly Planet[];

export const GRAVITATIONAL_CONSTANT = 6.6743e-11;

const ASTRONOMICAL_UNIT_METERS = 149_597_870_700;
const SOLAR_MASS_KG = 1.98847e30;
const SECONDS_PER_JULIAN_YEAR = 365.25 * 24 * 60 * 60;

export function planetMetrics(planet: Planet): {
  surfaceGravityMs2: number;
  escapeVelocityMs: number;
  orbitalPeriodYears: number;
} {
  const radiusMeters = planet.radiusKm * 1_000;
  const semiMajorAxisMeters = planet.orbitalRadiusAU * ASTRONOMICAL_UNIT_METERS;

  return {
    surfaceGravityMs2:
      (GRAVITATIONAL_CONSTANT * planet.massKg) / radiusMeters ** 2,
    escapeVelocityMs: Math.sqrt(
      (2 * GRAVITATIONAL_CONSTANT * planet.massKg) / radiusMeters,
    ),
    orbitalPeriodYears:
      (2 * Math.PI *
        Math.sqrt(
          semiMajorAxisMeters ** 3 /
            (GRAVITATIONAL_CONSTANT * SOLAR_MASS_KG),
        )) /
      SECONDS_PER_JULIAN_YEAR,
  };
}

export function weightOnPlanet(massKg: number, planet: Planet): number {
  return massKg * planetMetrics(planet).surfaceGravityMs2;
}
