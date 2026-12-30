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

export type Moon = {
  readonly id: string;
  readonly name: string;
  readonly parentName: string;
  readonly description: string;
  readonly displayColor: string;
  readonly radiusKm: number;
  readonly massKg: number;
  readonly orbitalRadiusKm: number;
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

// Masses and mean radii use JPL satellite physical parameters (mass derived
// from GM); orbital distances and periods use NASA/JPL satellite tables.
export const MOONS = [
  { id: 'moon', name: 'Moon', parentName: 'Earth', description: "Earth's only natural satellite.", displayColor: '#b8becb', radiusKm: 1737.4, massKg: 7.346e22, orbitalRadiusKm: 384400, orbitalPeriodDays: 27.3217 },
  { id: 'io', name: 'Io', parentName: 'Jupiter', description: 'A volcanically active Galilean moon.', displayColor: '#e5bf65', radiusKm: 1821.49, massKg: 8.9319e22, orbitalRadiusKm: 421800, orbitalPeriodDays: 1.769138 },
  { id: 'europa', name: 'Europa', parentName: 'Jupiter', description: 'An icy moon with a likely subsurface ocean.', displayColor: '#c5a98b', radiusKm: 1560.8, massKg: 4.800e22, orbitalRadiusKm: 671100, orbitalPeriodDays: 3.551181 },
  { id: 'ganymede', name: 'Ganymede', parentName: 'Jupiter', description: 'The largest moon in the Solar System.', displayColor: '#a58f7c', radiusKm: 2631.2, massKg: 1.4819e23, orbitalRadiusKm: 1070400, orbitalPeriodDays: 7.154553 },
  { id: 'callisto', name: 'Callisto', parentName: 'Jupiter', description: 'A heavily cratered outer Galilean moon.', displayColor: '#8b7869', radiusKm: 2410.3, massKg: 1.0759e23, orbitalRadiusKm: 1882700, orbitalPeriodDays: 16.689017 },
  { id: 'mimas', name: 'Mimas', parentName: 'Saturn', description: 'A small icy moon known for its large impact crater.', displayColor: '#bbc4cf', radiusKm: 198.2, massKg: 3.75e19, orbitalRadiusKm: 185520, orbitalPeriodDays: 0.9424218 },
  { id: 'enceladus', name: 'Enceladus', parentName: 'Saturn', description: 'An icy moon that releases water-rich plumes.', displayColor: '#e0e9ef', radiusKm: 252.1, massKg: 1.08e20, orbitalRadiusKm: 238020, orbitalPeriodDays: 1.370218 },
  { id: 'rhea', name: 'Rhea', parentName: 'Saturn', description: 'Saturn’s second-largest moon, made mostly of ice.', displayColor: '#bec2c4', radiusKm: 763.5, massKg: 2.3057e21, orbitalRadiusKm: 527040, orbitalPeriodDays: 4.5175 },
  { id: 'titan', name: 'Titan', parentName: 'Saturn', description: 'A hazy world with lakes and rivers of liquid hydrocarbons.', displayColor: '#d39b56', radiusKm: 2574.76, massKg: 1.3455e23, orbitalRadiusKm: 1221870, orbitalPeriodDays: 15.945421 },
  { id: 'iapetus', name: 'Iapetus', parentName: 'Saturn', description: 'A distant Saturnian moon with striking light and dark hemispheres.', displayColor: '#817767', radiusKm: 734.3, massKg: 1.805e21, orbitalRadiusKm: 3560850, orbitalPeriodDays: 79.330183 },
  { id: 'triton', name: 'Triton', parentName: 'Neptune', description: 'Neptune’s large moon, orbiting in the opposite direction to Neptune’s rotation.', displayColor: '#b9c8cb', radiusKm: 1352.6, massKg: 2.139e22, orbitalRadiusKm: 354760, orbitalPeriodDays: 5.876854 },
] as const satisfies readonly Moon[];

export function findMoon(moonId: string): Moon | undefined {
  return MOONS.find((moon) => moon.id === moonId);
}

export const MOON_IMAGES: Record<string, { src: string; alt: string; credit: string; sourceUrl: string }> = {
  moon: { src: '/moons/moon.jpg', alt: 'Apollo 11 photograph of the lunar surface with astronaut Buzz Aldrin', credit: 'NASA photo AS11-40-5903; Neil A. Armstrong', sourceUrl: 'https://eol.jsc.nasa.gov/SearchPhotos/photo.pl?mission=AS11&roll=40&frame=5903' },
  io: { src: '/moons/io.jpg', alt: 'Galileo spacecraft global color mosaic of Jupiter’s volcanic moon Io', credit: 'NASA / JPL / University of Arizona', sourceUrl: 'https://science.nasa.gov/resource/global-image-of-io-true-color/' },
  europa: { src: '/moons/europa.jpg', alt: 'Galileo spacecraft close-up of Europa’s bright icy ridged plains', credit: 'NASA / JPL', sourceUrl: 'https://www.jpl.nasa.gov/images/pia01178-high-resolution-image-of-europas-ridged-plains/' },
  ganymede: { src: '/moons/ganymede.jpg', alt: 'Voyager 1 photograph of Ganymede’s ray craters and cratered terrain', credit: 'NASA / JPL', sourceUrl: 'https://science.nasa.gov/photojournal/ganymede-high-resolution/' },
  callisto: { src: '/moons/callisto.jpg', alt: 'Galileo spacecraft global color view of Callisto’s heavily cratered surface', credit: 'NASA / JPL / DLR', sourceUrl: 'https://science.nasa.gov/resource/global-callisto-in-color/' },
  mimas: { src: '/moons/mimas.jpg', alt: 'Cassini spacecraft image of Mimas in front of Saturn’s rings', credit: 'NASA / JPL / Space Science Institute', sourceUrl: 'https://science.nasa.gov/resource/mimas-and-rings-raw-image/' },
  enceladus: { src: '/moons/enceladus.jpg', alt: 'Cassini visible-light photograph of Enceladus’ icy surface', credit: 'NASA / JPL-Caltech / Space Science Institute', sourceUrl: 'https://www.nasa.gov/image-article/brilliant-enceladus/' },
  rhea: { src: '/moons/rhea.jpg', alt: 'Cassini natural-color view of Rhea’s cratered trailing hemisphere', credit: 'NASA / JPL / Space Science Institute', sourceUrl: 'https://www.jpl.nasa.gov/images/pia06578-rhea-in-natural-color/' },
  titan: { src: '/moons/titan.jpg', alt: 'Cassini near-infrared view of Titan beneath its hazy atmosphere', credit: 'NASA / JPL / Space Science Institute', sourceUrl: 'https://www.jpl.nasa.gov/images/pia06228-cassinis-views-of-titan-monochrome-view/' },
  iapetus: { src: '/moons/iapetus.jpg', alt: 'Cassini views showing Iapetus’ contrasting dark and bright hemispheres', credit: 'NASA / JPL / Space Science Institute', sourceUrl: 'https://www.jpl.nasa.gov/images/pia11690-global-view-of-iapetus-dichotomy/' },
  triton: { src: '/moons/triton.jpg', alt: 'Voyager 2 color photograph of Neptune’s moon Triton', credit: 'NASA / JPL', sourceUrl: 'https://www.jpl.nasa.gov/images/pia02211-triton/' },
};

export const PLANET_IMAGES: Record<string, { src: string; alt: string; credit: string; sourceUrl: string }> = {
  mercury: {
    src: "/planets/mercury.webp",
    alt: "MESSENGER global view of Mercury's cratered surface in enhanced color",
    credit: "NASA MESSENGER",
    sourceUrl: "https://science.nasa.gov/photojournal/mercurys-cratered-surface/",
  },
  venus: {
    src: "/planets/venus.webp",
    alt: "Mariner 10 image of the cloud-covered planet Venus",
    credit: "NASA / Mariner 10",
    sourceUrl: "https://science.nasa.gov/photojournal/venus-from-mariner-10/",
  },
  earth: {
    src: "/planets/earth.webp",
    alt: "Apollo 17 photograph of Earth, showing blue oceans and white clouds",
    credit: "NASA / Apollo 17",
    sourceUrl: "https://science.nasa.gov/earth/earth-observatory/the-blue-marble-from-apollo-17-1133/",
  },
  mars: {
    src: "/planets/mars.webp",
    alt: "Viking orbiter photograph of the red planet Mars",
    credit: "NASA / Viking",
    sourceUrl: "https://science.nasa.gov/mars/",
  },
  jupiter: {
    src: "/planets/jupiter.webp",
    alt: "Juno spacecraft image of Jupiter's cloud bands and swirling storms",
    credit: "NASA / JPL-Caltech / SwRI / MSSS",
    sourceUrl: "https://www.jpl.nasa.gov/images/pia22946-jupiter-marble/",
  },
  saturn: {
    src: "/planets/saturn.webp",
    alt: "Cassini photograph of Saturn and its rings",
    credit: "NASA / JPL-Caltech / Space Science Institute",
    sourceUrl: "https://science.nasa.gov/photojournal/saturn-in-color/",
  },
  uranus: {
    src: "/planets/uranus.webp",
    alt: "Voyager 2 photograph of the pale blue planet Uranus",
    credit: "NASA / JPL",
    sourceUrl: "https://www.jpl.nasa.gov/images/pia00143-uranus-final-image/",
  },
  neptune: {
    src: "/planets/neptune.webp",
    alt: "Voyager 2 photograph of deep-blue Neptune",
    credit: "NASA / JPL",
    sourceUrl: "https://science.nasa.gov/image-detail/amf-2a9a3aef-acf0-4334-b13e-9adb839cf331/",
  },
};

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

export function moonMetrics(moon: Moon): { surfaceGravityMs2: number; escapeVelocityMs: number } {
  const radiusMeters = moon.radiusKm * 1_000;
  return {
    surfaceGravityMs2: (GRAVITATIONAL_CONSTANT * moon.massKg) / radiusMeters ** 2,
    escapeVelocityMs: Math.sqrt((2 * GRAVITATIONAL_CONSTANT * moon.massKg) / radiusMeters),
  };
}

export function weightOnMoon(massKg: number, moon: Moon): number {
  return massKg * moonMetrics(moon).surfaceGravityMs2;
}
