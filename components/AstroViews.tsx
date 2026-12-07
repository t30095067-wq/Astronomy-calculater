'use client';

import { type CSSProperties, useState } from 'react';
import { PLANETS, PLANET_IMAGES, type Planet, planetMetrics, weightOnPlanet } from '../lib/astronomy';

const formatNumber = (value: number, digits = 2) =>
  new Intl.NumberFormat('en-US', { maximumFractionDigits: digits }).format(value);

export function HomeView({
  onAstronomy,
  onPhysics,
  query,
  onQueryChange,
  onSearch,
  onSeeAll,
}: {
  onAstronomy: () => void;
  onPhysics: (topicId: string) => void;
  query: string;
  onQueryChange: (value: string) => void;
  onSearch: () => void;
  onSeeAll: () => void;
}) {
  const quickAccess = [
    { label: 'Planetary Calculator', image: '/quick-access/planetary.webp', alt: 'Saturn and its rings', action: onAstronomy },
    { label: 'Orbital Mechanics', image: '/quick-access/orbital.webp', alt: 'Satellite above Earth', action: () => onPhysics('circular') },
    { label: 'Astronomy Tools', image: '/quick-access/astronomy.webp', alt: 'Telescope beneath the Milky Way', action: () => onPhysics('gravitation') },
    { label: 'Modern Physics', image: '/quick-access/modern-physics.webp', alt: 'Particle detector tracks', action: () => onPhysics('modern') },
    { label: 'Motion & Kinematics', image: '/quick-access/motion.webp', alt: 'Night road light trails', action: () => onPhysics('linear') },
    { label: 'Forces & Dynamics', image: '/quick-access/forces.webp', alt: 'Spring and test weight', action: () => onPhysics('forces') },
    { label: 'Energy & Power', image: '/quick-access/energy.webp', alt: 'Solar flare at the Sun’s edge', action: () => onPhysics('work') },
    { label: 'Waves & Oscillations', image: '/quick-access/waves.webp', alt: 'Concentric ripples on water', action: () => onPhysics('waves') },
  ];

  return (
    <main className="home-page">
      <section className="astro-hero home-hero" aria-labelledby="welcome-title">
        <img className="home-hero-photo" src="/space-horizon.webp" alt="" fetchPriority="high" />
        <div className="astro-hero-copy">
          <span className="hero-kicker"><span className="kicker-star" aria-hidden="true">✦</span> ASTROCALC LEARNING LAB</span>
          <h1 id="welcome-title"><em>Explore · Calculate · Discover</em></h1>
          <p>Your astronomy and physics calculator. Explore planets, solve real calculations, and learn how the universe works.</p>
          <button className="hero-button" type="button" onClick={onAstronomy}>Start calculating <span aria-hidden="true">→</span></button>
        </div>
        <a className="hero-photo-credit" href="https://www.nasa.gov/image-article/milky-way-extends-above-earths-horizon/" target="_blank" rel="noreferrer">NASA / International Space Station</a>
      </section>

      <form className="home-search" role="search" onSubmit={(event) => { event.preventDefault(); if (query.trim()) onSearch(); }}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
        <input value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder="Search any calculation…" aria-label="Search all calculations" />
        <button type="submit" disabled={!query.trim()} aria-label="Search calculations">Search</button>
      </form>

      <section className="home-quick" aria-labelledby="quick-access-title">
        <div className="home-section-heading">
          <h2 id="quick-access-title"><span aria-hidden="true">ϟ</span> Quick Access</h2>
          <button type="button" onClick={onSeeAll}>See all <span aria-hidden="true">→</span></button>
        </div>
        <div className="quick-access-grid">
          {quickAccess.map((item) => (
            <button className="quick-access-card" key={item.label} type="button" onClick={item.action}>
              <img className="quick-access-photo" src={item.image} alt="" aria-hidden="true" loading="lazy" />
              <span className="quick-access-label">{item.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="home-fact" aria-label="Astronomy fact and planet calculator shortcut">
        <div className="home-fact-image" role="img" aria-label="Milky Way above Earth's horizon" />
        <div className="home-fact-copy"><span>QUICK FACT</span><strong>1 AU</strong><p>≈ 149,597,870.7 km<br />One astronomical unit</p></div>
        <button type="button" onClick={onAstronomy}>Open planet calculator <span aria-hidden="true">→</span></button>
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
      <section className="planet-detail-hero" style={{ '--planet-detail-image': `url("${image.src}")` } as CSSProperties}>
        <figure className="planet-detail-visual">
          <img className="planet-detail-photo" src={image.src} alt={image.alt} />
          <figcaption>Image: {image.credit} · <a href={image.sourceUrl} target="_blank" rel="noreferrer">Source</a></figcaption>
        </figure>
        <div className="planet-detail-copy">
          <span className="eyebrow">PLANET CALCULATOR</span>
          <h1>{planet.name}</h1>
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
          </article>
          <article className="planet-calc-card calc-escape">
            <span className="calc-card-icon" aria-hidden="true">🚀</span>
            <span className="calc-card-label">ESCAPE SPEED</span>
            <strong>{formatNumber(metrics.escapeVelocityMs / 1000, 2)} <small>km/s</small></strong>
          </article>
          <article className="planet-calc-card calc-orbit">
            <span className="calc-card-icon" aria-hidden="true">◌</span>
            <span className="calc-card-label">ORBITAL PERIOD</span>
            <strong>{formatNumber(metrics.orbitalPeriodYears, 2)} <small>Earth years</small></strong>
          </article>
          <article className="planet-calc-card calc-weight">
            <span className="calc-card-icon" aria-hidden="true">⚖</span>
            <span className="calc-card-label">YOUR WEIGHT HERE</span>
            <label className="weight-input-label" htmlFor="planet-mass">Enter your mass</label>
            <div className="weight-input"><input id="planet-mass" type="number" min="0" step="0.1" value={massInput} onChange={(event) => setMassInput(event.target.value)} /><span>kg</span></div>
            <div className="weight-answer" aria-live="polite"><strong>{formatNumber(weightN, 1)}</strong><span>newtons</span></div>
          </article>
        </div>
      </section>
    </main>
  );
}
