'use client';

import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { ALL_FORMULAS, CONSTANTS, TOPICS, formulasForTopic, searchFormulas, topicById } from '../lib/formulas';
import { PLANETS, planetMetrics, weightOnPlanet } from '../lib/astronomy';
import ConstantsModal from './ConstantsModal';
import FormulaCard from './FormulaCard';
import PWAInstallButton from './PWAInstallButton';

type AppView = 'astronomy' | 'physics' | 'profile';

const formatNumber = (value: number, digits = 2) =>
  new Intl.NumberFormat('en-US', { maximumFractionDigits: digits }).format(value);

export default function PhysicsApp() {
  const [view, setView] = useState<AppView>('astronomy');
  const [topicId, setTopicId] = useState('gravitation');
  const [query, setQuery] = useState('');
  const [showConsts, setShowConsts] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedPlanetId, setSelectedPlanetId] = useState('earth');
  const [massInput, setMassInput] = useState('60');
  const [orbitRadiusInput, setOrbitRadiusInput] = useState('1');
  const [studentName, setStudentName] = useState('Student');
  const [studyLevel, setStudyLevel] = useState('High school');

  const selectedPlanet = PLANETS.find((planet) => planet.id === selectedPlanetId) ?? PLANETS[2];
  const selectedMetrics = planetMetrics(selectedPlanet);
  const topic = topicById(topicId) ?? TOPICS[0];
  const searching = query.trim().length > 0;
  const results = useMemo(() => (searching ? searchFormulas(query) : []), [query, searching]);
  const topicFormulas = useMemo(() => formulasForTopic(topicId), [topicId]);
  const massKg = Math.max(0, Number(massInput) || 0);
  const weightN = weightOnPlanet(massKg, selectedPlanet);
  const orbitRadiusAU = Math.max(0, Number(orbitRadiusInput) || 0);
  const orbitPeriodYears = Math.sqrt(orbitRadiusAU ** 3);

  useEffect(() => {
    const savedName = window.localStorage.getItem('astrocalc-student-name');
    const savedLevel = window.localStorage.getItem('astrocalc-study-level');
    if (savedName) setStudentName(savedName);
    if (savedLevel) setStudyLevel(savedLevel);
  }, []);

  const openView = (nextView: AppView) => {
    setView(nextView);
    setDrawerOpen(false);
    setQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openPhysicsTopic = (nextTopicId: string) => {
    setTopicId(nextTopicId);
    openView('physics');
  };

  const jumpToWidget = (id: string) => {
    setView('astronomy');
    setDrawerOpen(false);
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const choosePlanet = (planetId: string) => {
    const planet = PLANETS.find((item) => item.id === planetId);
    if (!planet) return;
    setSelectedPlanetId(planet.id);
    setOrbitRadiusInput(String(planet.orbitalRadiusAU));
  };

  const saveStudentName = (value: string) => {
    setStudentName(value);
    window.localStorage.setItem('astrocalc-student-name', value);
  };

  const saveStudyLevel = (value: string) => {
    setStudyLevel(value);
    window.localStorage.setItem('astrocalc-study-level', value);
  };

  return (
    <>
      <header className="header">
        <div className="header-inner">
          <button
            className="menu-toggle"
            type="button"
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={drawerOpen}
            aria-controls="app-navigation-drawer"
            onClick={() => setDrawerOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>

          <div className="brand">
            <div className="brand-mark" aria-hidden="true">🪐</div>
            <div>
              <div className="brand-title">Astro<span>Calc</span></div>
              <div className="brand-sub">Astronomy &amp; physics learning lab</div>
            </div>
          </div>

          {view === 'physics' && (
            <div className="search">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search physics formulas…"
                aria-label="Search physics formulas"
              />
            </div>
          )}

          <div className="header-actions">
            <PWAInstallButton />
            {view === 'physics' && (
              <button className="btn-ghost" type="button" onClick={() => setShowConsts(true)}>
                ⚡ Constants
              </button>
            )}
          </div>
        </div>
      </header>

      <div className={`drawer-backdrop ${drawerOpen ? 'visible' : ''}`} onClick={() => setDrawerOpen(false)} aria-hidden="true" />
      <aside
        className={`nav-drawer ${drawerOpen ? 'open' : ''}`}
        id="app-navigation-drawer"
        aria-label="Calculator navigation"
        aria-hidden={!drawerOpen}
      >
        <div className="drawer-head">
          <div>
            <span className="eyebrow">ASTROCALC MENU</span>
            <h2>Explore</h2>
          </div>
          <button className="drawer-close" type="button" aria-label="Close menu" onClick={() => setDrawerOpen(false)}>×</button>
        </div>
        <div className="drawer-scroll">
          <div className="drawer-group">
            <div className="drawer-label">Astronomy</div>
            <button className="drawer-item" type="button" onClick={() => openView('astronomy')}>
              <span className="drawer-item-icon">🪐</span><span>Solar system home</span><span className="drawer-arrow">›</span>
            </button>
            <button className="drawer-item" type="button" onClick={() => jumpToWidget('planet-explorer')}>
              <span className="drawer-item-icon">🌍</span><span>Planet explorer</span><span className="drawer-arrow">›</span>
            </button>
            <button className="drawer-item" type="button" onClick={() => jumpToWidget('weight-widget')}>
              <span className="drawer-item-icon">⚖️</span><span>Weight on a planet</span><span className="drawer-arrow">›</span>
            </button>
            <button className="drawer-item" type="button" onClick={() => jumpToWidget('orbit-widget')}>
              <span className="drawer-item-icon">🛰️</span><span>Orbit calculator</span><span className="drawer-arrow">›</span>
            </button>
            <button className="drawer-item" type="button" onClick={() => jumpToWidget('escape-widget')}>
              <span className="drawer-item-icon">🚀</span><span>Escape speed</span><span className="drawer-arrow">›</span>
            </button>
            <button className="drawer-item" type="button" onClick={() => jumpToWidget('gravity-widget')}>
              <span className="drawer-item-icon">📊</span><span>Compare gravity</span><span className="drawer-arrow">›</span>
            </button>
          </div>
          <div className="drawer-group">
            <div className="drawer-label">Physics calculations</div>
            <p className="drawer-note">Choose a topic to open its step-by-step solver.</p>
            {TOPICS.map((item) => (
              <button
                className={`drawer-item drawer-topic ${view === 'physics' && item.id === topicId ? 'active' : ''}`}
                key={item.id}
                type="button"
                onClick={() => openPhysicsTopic(item.id)}
              >
                <span className="drawer-item-icon">{item.icon}</span>
                <span>{item.name}</span>
                <span className="drawer-count">{formulasForTopic(item.id).length}</span>
              </button>
            ))}
          </div>
        </div>
      </aside>

      {view === 'astronomy' && (
        <main className="astro-page">
          <section className="astro-hero">
            <div className="astro-hero-copy">
              <span className="hero-kicker"><span className="kicker-star">✦</span> YOUR ASTRONOMY LAB</span>
              <h1>Explore the cosmos,<br /><em>one calculation at a time.</em></h1>
              <p>Discover how worlds move, how gravity feels, and what it takes to travel between the planets.</p>
              <button className="hero-button" type="button" onClick={() => jumpToWidget('planet-explorer')}>
                Start exploring <span aria-hidden="true">↓</span>
              </button>
            </div>
            <div className="solar-illustration" aria-hidden="true">
              <div className="solar-orbit orbit-a"><i className="orbit-dot dot-a" /></div>
              <div className="solar-orbit orbit-b"><i className="orbit-dot dot-b" /></div>
              <div className="solar-orbit orbit-c"><i className="orbit-dot dot-c" /></div>
              <div className="solar-sun"><span>☀</span></div>
              <div className="solar-glow" />
              <div className="hero-planet hero-planet-one" />
              <div className="hero-planet hero-planet-two" />
              <div className="hero-planet hero-planet-three" />
              <div className="hero-planet hero-planet-four" />
              <span className="hero-star star-one">✦</span>
              <span className="hero-star star-two">·</span>
              <span className="hero-star star-three">✧</span>
            </div>
          </section>

          <section className="astro-section" id="planet-explorer">
            <div className="section-heading">
              <div><span className="eyebrow">PICK A WORLD</span><h2>Planet explorer</h2></div>
              <span className="section-pill">8 planets · one solar system</span>
            </div>
            <div className="planet-grid">
              {PLANETS.map((planet) => (
                <button
                  className={`planet-card ${selectedPlanet.id === planet.id ? 'selected' : ''}`}
                  data-planet={planet.id}
                  key={planet.id}
                  type="button"
                  aria-pressed={selectedPlanet.id === planet.id}
                  onClick={() => choosePlanet(planet.id)}
                  style={{ '--planet-color': planet.displayColor } as CSSProperties}
                >
                  <span className={`planet-orb ${planet.id === 'saturn' ? 'ringed' : ''}`} aria-hidden="true" />
                  <span className="planet-name">{planet.name}</span>
                  <span className="planet-desc">{planet.description}</span>
                  <span className="planet-select-mark" aria-hidden="true">{selectedPlanet.id === planet.id ? '✓' : '+'}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="astro-section widgets-section" id="widgets">
            <div className="section-heading">
              <div><span className="eyebrow">ASTRONOMY WIDGETS</span><h2>Explore the numbers</h2></div>
              <span className="selected-world"><span className="selected-world-dot" style={{ background: selectedPlanet.displayColor }} /> Viewing {selectedPlanet.name}</span>
            </div>

            <div className="astro-widget-grid">
              <article className="astro-widget weight-widget" id="weight-widget">
                <div className="widget-topline"><span className="widget-icon">⚖</span><span className="widget-number">01 / GRAVITY</span></div>
                <h3>What would you weigh on {selectedPlanet.name}?</h3>
                <p className="widget-description">Your mass stays the same; gravity changes your weight.</p>
                <label className="widget-label" htmlFor="mass-input">Your mass <span>kilograms</span></label>
                <div className="input-with-unit"><input id="mass-input" type="number" min="0" step="0.1" value={massInput} onChange={(event) => setMassInput(event.target.value)} /><span>kg</span></div>
                <div className="widget-result">
                  <div><strong>{formatNumber(weightN, 1)}</strong><span>newtons</span></div>
                  <div className="result-orb" style={{ '--planet-color': selectedPlanet.displayColor } as CSSProperties} aria-hidden="true" />
                </div>
                <p className="result-caption">{formatNumber(selectedMetrics.surfaceGravityMs2 / 9.80665, 2)}× Earth’s surface gravity</p>
              </article>

              <article className="astro-widget orbit-widget" id="orbit-widget">
                <div className="widget-topline"><span className="widget-icon">◌</span><span className="widget-number">02 / ORBITS</span></div>
                <h3>How long is a year there?</h3>
                <p className="widget-description">Estimate an orbital period around the Sun with Kepler’s third law.</p>
                <label className="widget-label" htmlFor="orbit-radius">Average orbital distance <span>astronomical units</span></label>
                <div className="input-with-unit"><input id="orbit-radius" type="number" min="0" step="0.01" value={orbitRadiusInput} onChange={(event) => setOrbitRadiusInput(event.target.value)} /><span>AU</span></div>
                <div className="widget-result orbit-result"><div><strong>{formatNumber(orbitPeriodYears, 2)}</strong><span>Earth years</span></div><div className="orbit-icon" aria-hidden="true"><i /></div></div>
                <p className="result-caption">{formatNumber(orbitPeriodYears * 365.256, 1)} Earth days · assumes a near-circular orbit</p>
              </article>

              <article className="astro-widget escape-widget" id="escape-widget">
                <div className="widget-topline"><span className="widget-icon">🚀</span><span className="widget-number">03 / SPACE TRAVEL</span></div>
                <h3>Could you leave {selectedPlanet.name}?</h3>
                <p className="widget-description">Escape speed is the minimum speed needed to break free from a world’s gravity.</p>
                <div className="speed-display"><strong>{formatNumber(selectedMetrics.escapeVelocityMs / 1000, 2)}</strong><span>km/s</span></div>
                <div className="formula-chip">v = √(2GM / r)</div>
                <p className="result-caption">Calculated from {selectedPlanet.name}’s mass and mean radius.</p>
              </article>

              <article className="astro-widget gravity-widget" id="gravity-widget">
                <div className="widget-topline"><span className="widget-icon">✦</span><span className="widget-number">04 / COMPARE</span></div>
                <h3>Gravity across the planets</h3>
                <p className="widget-description">Select a planet to update every widget on this page.</p>
                <div className="gravity-bars">
                  {PLANETS.map((planet) => {
                    const gravity = planetMetrics(planet).surfaceGravityMs2;
                    return (
                      <button className={`gravity-row ${selectedPlanet.id === planet.id ? 'active' : ''}`} key={planet.id} type="button" onClick={() => choosePlanet(planet.id)} aria-label={`${planet.name}: ${formatNumber(gravity, 2)} meters per second squared`}>
                        <span className="gravity-name">{planet.name}</span>
                        <span className="gravity-track"><i style={{ width: `${Math.max(4, (gravity / 25) * 100)}%`, background: planet.displayColor }} /></span>
                        <span className="gravity-value">{formatNumber(gravity, 1)}</span>
                      </button>
                    );
                  })}
                </div>
                <p className="result-caption">Surface gravity in meters per second squared (m/s²).</p>
              </article>
            </div>
          </section>

          <footer className="footer astro-footer">AstroCalc · Explore responsibly · Planet values are rounded reference estimates.</footer>
        </main>
      )}

      {view === 'physics' && (
        <main className="physics-page">
          <div className="physics-intro">
            <span className="eyebrow">PHYSICS WORKSHOP</span>
            <h1>Step-by-step physics</h1>
            <p>Choose a topic from the menu to solve motion, forces, energy, electricity, waves, and more.</p>
            <div className="physics-topic-shortcut"><span>{topic.icon}</span><div><strong>{topic.name}</strong><small>{topic.blurb}</small></div><span className="shortcut-count">{topicFormulas.length} formulas</span></div>
          </div>

          <div className="physics-content">
            {searching ? (
              <>
                <p className="search-count">{results.length} result{results.length === 1 ? '' : 's'} for <b>“{query.trim()}”</b></p>
                {results.length === 0 ? (
                  <div className="empty"><div className="big">🔭</div>No formula matches that search. Try “velocity”, “circuit” or “energy”.</div>
                ) : (
                  <div className="cards">{results.map((formula) => <FormulaCard key={formula.id} formula={formula} showTopic />)}</div>
                )}
              </>
            ) : (
              <>
                <div className="topic-head">
                  <div className="big-ico">{topic.icon}</div>
                  <div><h2>{topic.name}</h2><p>{topic.blurb}</p></div>
                  <div className="meta">{topicFormulas.length} formulas<br />solve for any quantity</div>
                </div>
                <div className="cards">{topicFormulas.map((formula) => <FormulaCard key={formula.id} formula={formula} />)}</div>
              </>
            )}
          </div>
          <footer className="footer">AstroCalc · Physics calculations run locally in your browser.</footer>
        </main>
      )}

      {view === 'profile' && (
        <main className="profile-page">
          <section className="profile-card">
            <div className="profile-avatar" aria-hidden="true">🧑‍🚀</div>
            <span className="eyebrow">YOUR LEARNING SPACE</span>
            <h1>Student profile</h1>
            <p>Make AstroCalc feel like yours. Your profile stays on this device.</p>
            <label htmlFor="student-name">Your name</label>
            <input id="student-name" value={studentName} onChange={(event) => saveStudentName(event.target.value)} maxLength={40} placeholder="What should we call you?" />
            <label htmlFor="study-level">I’m learning at</label>
            <select id="study-level" value={studyLevel} onChange={(event) => saveStudyLevel(event.target.value)}>
              <option>Middle school</option><option>High school</option><option>University</option><option>Curious explorer</option>
            </select>
            <div className="profile-privacy"><span>✓</span> Saved only on this device. No account needed.</div>
          </section>
          <section className="profile-side-card">
            <span className="profile-side-icon">🌌</span>
            <h2>Keep exploring, {studentName.trim() || 'student'}.</h2>
            <p>Start with a planet, change one number, and see how the universe responds.</p>
            <button className="hero-button" type="button" onClick={() => openView('astronomy')}>Back to astronomy <span aria-hidden="true">→</span></button>
          </section>
        </main>
      )}

      <nav className="bottom-nav" aria-label="Main navigation">
        <button className={`bottom-nav-item ${view === 'astronomy' ? 'active' : ''}`} type="button" onClick={() => openView('astronomy')} aria-current={view === 'astronomy' ? 'page' : undefined}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" /></svg><span>Home</span>
        </button>
        <button className={`bottom-nav-item ${view === 'profile' ? 'active' : ''}`} type="button" onClick={() => openView('profile')} aria-current={view === 'profile' ? 'page' : undefined}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg><span>Profile</span>
        </button>
      </nav>

      {showConsts && <ConstantsModal constants={CONSTANTS} onClose={() => setShowConsts(false)} />}
    </>
  );
}
