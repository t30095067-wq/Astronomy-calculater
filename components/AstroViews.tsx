'use client';

import { useState } from 'react';
import { PLANETS, PLANET_IMAGES, type Planet, planetMetrics, weightOnPlanet } from '../lib/astronomy';

const formatNumber = (value: number, digits = 2) =>
  new Intl.NumberFormat('en-US', { maximumFractionDigits: digits }).format(value);

export function HomeView({
  onAstronomy,
  onPhysics,
}: {
  onAstronomy: () => void;
  onPhysics: (topicId: string) => void;
}) {
  return (
    <main className="home-page">
      <section className="home-banner home-banner--welcome" aria-labelledby="welcome-title">
        <img className="home-banner-image" src="/planets/earth.webp" alt="" fetchPriority="high" />
        <span className="home-banner-shade" aria-hidden="true" />
        <div className="home-banner-content">
          <span className="eyebrow">ASTROCALC LEARNING LAB</span>
          <h1 id="welcome-title">Welcome to AstroCalc</h1>
          <p>Explore the universe through astronomy and physics.</p>
        </div>
      </section>

      <section className="launcher-grid" aria-label="Calculator topics">
        <button className="launcher-card home-banner launcher-card--astronomy" type="button" onClick={onAstronomy}>
          <img className="home-banner-image" src="/planets/saturn.webp" alt="" loading="lazy" />
          <span className="home-banner-shade" aria-hidden="true" />
          <span className="home-banner-content">
            <span className="launch-mark">ASTRONOMY</span>
            <h2>Calculate about planets</h2>
            <p>Explore real worlds, their gravity, weight, escape speed, and orbital years.</p>
            <span className="launch-cta">Explore planets <span aria-hidden="true">→</span></span>
          </span>
        </button>

        <section className="launcher-card home-banner launcher-card--physics" aria-labelledby="physics-banner-title">
          <img className="home-banner-image" src="/planets/jupiter.webp" alt="" loading="lazy" />
          <span className="home-banner-shade" aria-hidden="true" />
          <div className="home-banner-content">
            <span className="launch-mark">PHYSICS</span>
            <h2 id="physics-banner-title">Choose a physics lab</h2>
            <p>Explore modern physics or work with motion and forces.</p>
            <div className="home-banner-actions">
              <button type="button" onClick={() => onPhysics('modern')}>Modern physics <span aria-hidden="true">→</span></button>
              <button type="button" onClick={() => onPhysics('forces')}>Motion &amp; forces <span aria-hidden="true">→</span></button>
            </div>
          </div>
        </section>

        <button className="launcher-card home-banner launcher-card--gravity" type="button" onClick={() => onPhysics('gravitation')}>
          <img className="home-banner-image" src="/planets/neptune.webp" alt="" loading="lazy" />
          <span className="home-banner-shade" aria-hidden="true" />
          <span className="home-banner-content">
            <span className="launch-mark">SPACE SCIENCE</span>
            <h2>Space &amp; gravity</h2>
            <p>Explore gravitation, orbits, and escape speed.</p>
            <span className="launch-cta">Open calculations <span aria-hidden="true">→</span></span>
          </span>
        </button>
      </section>
    </main>
  );
}

export function AstronomyView({
  onBack,
  onSelectPlanet,
}: {
  onBack: () => void;
  onSelectPlanet: (planetId: string) => void;
}) {
  return (
    <main className="object-page">
      <button className="page-back" type="button" onClick={onBack}>← Home</button>
      <header className="object-intro">
        <span className="eyebrow">ASTRONOMY CALCULATOR</span>
        <h1>Choose a planet</h1>
        <p>Open a world to see its facts and calculate with its own numbers.</p>
      </header>
      <div className="planet-grid object-grid">
        {PLANETS.map((planet) => {
          const image = PLANET_IMAGES[planet.id];
          return (
            <button
              className="planet-card object-card"
              data-planet={planet.id}
              key={planet.id}
              type="button"
              onClick={() => onSelectPlanet(planet.id)}
            >
              <img className="planet-card-photo" src={image.src} alt={image.alt} loading="lazy" />
              <span className="planet-name">{planet.name}</span>
              <span className="planet-desc">{planet.description}</span>
              <span className="object-open">Open planet <span aria-hidden="true">→</span></span>
            </button>
          );
        })}
      </div>
    </main>
  );
}

export function PlanetDetailView({ planet, onBack }: { planet: Planet; onBack: () => void }) {
  const [massInput, setMassInput] = useState('60');
  const massKg = Math.max(0, Number(massInput) || 0);
  const metrics = planetMetrics(planet);
  const weightN = weightOnPlanet(massKg, planet);
  const image = PLANET_IMAGES[planet.id];

  return (
    <main className="planet-detail-page">
      <button className="page-back" type="button" onClick={onBack}>← All planets</button>
      <section className="planet-detail-hero">
        <figure className="planet-detail-visual">
          <img className="planet-detail-photo" src={image.src} alt={image.alt} />
          <figcaption>Image: {image.credit} · <a href={image.sourceUrl} target="_blank" rel="noreferrer">Source</a></figcaption>
        </figure>
        <div className="planet-detail-copy">
          <span className="eyebrow">PLANET CALCULATOR</span>
          <h1>{planet.name}</h1>
          <p>{planet.description}</p>
          <span className="planet-distance">{formatNumber(planet.orbitalRadiusAU, 3)} AU from the Sun</span>
        </div>
      </section>

      <section className="planet-facts" aria-label={`${planet.name} facts`}>
        <div className="planet-fact"><span>Mass</span><strong>{planet.massKg.toExponential(2)} kg</strong></div>
        <div className="planet-fact"><span>Mean radius</span><strong>{formatNumber(planet.radiusKm, 0)} km</strong></div>
        <div className="planet-fact"><span>Orbital year</span><strong>{formatNumber(metrics.orbitalPeriodYears, 2)} Earth years</strong></div>
      </section>

      <section className="planet-calculations">
        <div className="detail-section-heading">
          <span className="eyebrow">YOUR {planet.name.toUpperCase()} LAB</span>
          <h2>Calculate with this planet</h2>
        </div>
        <div className="planet-calc-grid">
          <article className="planet-calc-card calc-gravity">
            <span className="calc-card-icon" aria-hidden="true">✦</span>
            <span className="calc-card-label">SURFACE GRAVITY</span>
            <strong>{formatNumber(metrics.surfaceGravityMs2, 2)} <small>m/s²</small></strong>
            <p>Gravity at the surface, calculated from this planet’s mass and radius.</p>
          </article>
          <article className="planet-calc-card calc-escape">
            <span className="calc-card-icon" aria-hidden="true">🚀</span>
            <span className="calc-card-label">ESCAPE SPEED</span>
            <strong>{formatNumber(metrics.escapeVelocityMs / 1000, 2)} <small>km/s</small></strong>
            <p>The speed needed to escape this planet’s gravitational pull.</p>
          </article>
          <article className="planet-calc-card calc-orbit">
            <span className="calc-card-icon" aria-hidden="true">◌</span>
            <span className="calc-card-label">ORBITAL PERIOD</span>
            <strong>{formatNumber(metrics.orbitalPeriodYears, 2)} <small>Earth years</small></strong>
            <p>Estimated from its average distance to the Sun using Kepler’s third law.</p>
          </article>
          <article className="planet-calc-card calc-weight">
            <span className="calc-card-icon" aria-hidden="true">⚖</span>
            <span className="calc-card-label">YOUR WEIGHT HERE</span>
            <label className="weight-input-label" htmlFor="planet-mass">Enter your mass</label>
            <div className="weight-input"><input id="planet-mass" type="number" min="0" step="0.1" value={massInput} onChange={(event) => setMassInput(event.target.value)} /><span>kg</span></div>
            <div className="weight-answer" aria-live="polite"><strong>{formatNumber(weightN, 1)}</strong><span>newtons</span></div>
          </article>
        </div>
        <p className="planet-calculation-note">Planet values are rounded reference estimates; orbital periods use a near-circular orbit approximation.</p>
      </section>
    </main>
  );
}
