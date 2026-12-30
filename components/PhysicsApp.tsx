'use client';

import { useEffect, useMemo, useState } from 'react';
import { CONSTANTS, TOPICS, formulasForTopic, searchFormulas, topicById } from '../lib/formulas';
import { findMoon, MOONS, PLANETS } from '../lib/astronomy';
import ConstantsModal from './ConstantsModal';
import FormulaCard from './FormulaCard';
import PWAInstallButton from './PWAInstallButton';
import { AstronomyView, HomeView, MoonDetailView, PlanetDetailView } from './AstroViews';
import CalculatorView from './CalculatorView';

type AppView = 'home' | 'astronomy' | 'planet' | 'moon' | 'physics' | 'calculator' | 'profile';

const ABOUT_FEATURES = [
  { icon: '✦', title: 'Astronomy Calculations', text: 'Explore astronomical concepts and solve space-related mathematical problems.' },
  { icon: '⌗', title: 'Physics Calculator', text: 'Calculate velocity, acceleration, displacement, force, momentum, energy, and much more.' },
  { icon: '↗', title: 'Motion Calculations', text: 'Solve linear motion, rotational motion, circular motion, and free-fall problems.' },
  { icon: '⚛', title: 'Modern Physics', text: 'Calculate problems related to quantum physics, relativity, photoelectric effects, and other modern physics topics.' },
  { icon: '⇄', title: 'Unit Converter', text: 'Convert different scientific and physical units quickly and easily.' },
  { icon: 'ƒx', title: 'Scientific Formulas', text: 'Access useful formulas and mathematical relationships.' },
  { icon: '✓', title: 'Accurate Results', text: 'Get calculated results with clear mathematical steps.' },
];

export default function PhysicsApp() {
  const [view, setView] = useState<AppView>('home');
  const [topicId, setTopicId] = useState('gravitation');
  const [query, setQuery] = useState('');
  const [showConsts, setShowConsts] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [selectedFormulaId, setSelectedFormulaId] = useState<string | null>(null);
  const [selectedPlanetId, setSelectedPlanetId] = useState('earth');
  const [selectedMoonId, setSelectedMoonId] = useState('moon');
  const [studentName, setStudentName] = useState('Student');

  const selectedPlanet = PLANETS.find((planet) => planet.id === selectedPlanetId) ?? PLANETS[2];
  const topic = topicById(topicId) ?? TOPICS[0];
  const searching = query.trim().length > 0;
  const results = useMemo(() => (searching ? searchFormulas(query) : []), [query, searching]);
  const topicFormulas = useMemo(() => formulasForTopic(topicId), [topicId]);
  const availableFormulas = searching ? results : topicFormulas;
  const selectedFormula = availableFormulas.find((formula) => formula.id === selectedFormulaId) ?? availableFormulas[0];
  const homeSectionActive = view === 'home' || view === 'astronomy' || view === 'planet' || view === 'moon';

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('astrocalc-theme');
    const nextTheme = savedTheme === 'light' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    const savedName = window.localStorage.getItem('astrocalc-student-name');
    if (savedName) setStudentName(savedName);
  }, []);

  useEffect(() => {
    if (!infoOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setInfoOpen(false);
      }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [infoOpen]);

  const openView = (nextView: AppView) => {
    setView(nextView);
    setDrawerOpen(false);
    setQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openPhysicsTopic = (nextTopicId: string) => {
    setTopicId(nextTopicId);
    setSelectedFormulaId(null);
    openView('physics');
  };

  const searchFromHome = () => {
    if (!query.trim()) return;
    setTopicId('gravitation');
    setSelectedFormulaId(null);
    setView('physics');
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const changeTheme = (nextTheme: 'dark' | 'light') => {
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem('astrocalc-theme', nextTheme);
  };

  const selectPlanet = (planetId: string) => {
    if (!PLANETS.some((planet) => planet.id === planetId)) return;
    setSelectedPlanetId(planetId);
    openView('planet');
  };

  const selectMoon = (moonId: string) => {
    if (!MOONS.some((moon) => moon.id === moonId)) return;
    setSelectedMoonId(moonId);
    openView('moon');
  };

  const saveStudentName = (value: string) => {
    setStudentName(value);
    window.localStorage.setItem('astrocalc-student-name', value);
  };

  return (
    <>
      <header className="header">
        <div className="header-inner">
          <div className="brand">
            <img className="brand-mark" src="/icon-512.png" alt="" aria-hidden="true" />
            <div>
              <div className="brand-title">Astro<span>Calc</span></div>
              <div className="brand-sub">Astronomy &amp; physics learning lab</div>
            </div>
          </div>

          {view === 'physics' && (
            <div className="search">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
              </svg>
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search physics formulas…" aria-label="Search physics formulas" />
            </div>
          )}

          <div className="header-actions">
            <PWAInstallButton />
            {view === 'physics' && <button className="btn-ghost" type="button" onClick={() => setShowConsts(true)}>⚡ Constants</button>}
          </div>

          <button
            className="menu-toggle"
            type="button"
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={drawerOpen}
            aria-controls="app-navigation-drawer"
            onClick={() => setDrawerOpen((open) => !open)}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      <div className={`drawer-backdrop ${drawerOpen ? 'visible' : ''}`} onClick={() => setDrawerOpen(false)} aria-hidden="true" />
      <aside className={`nav-drawer ${drawerOpen ? 'open' : ''}`} id="app-navigation-drawer" aria-label="Calculator navigation" aria-hidden={!drawerOpen}>
        <div className="drawer-head">
          <div><span className="eyebrow">ASTROCALC MENU</span><h2>Explore</h2></div>
          <button className="drawer-close" type="button" aria-label="Close menu" onClick={() => setDrawerOpen(false)}>×</button>
        </div>
        <div className="drawer-scroll">
          <div className="drawer-group">
            <div className="drawer-label">Home &amp; astronomy</div>
            <button className="drawer-item" type="button" onClick={() => openView('home')}><span className="drawer-item-icon">⌂</span><span>Calculator home</span><span className="drawer-arrow">›</span></button>
            <button className="drawer-item" type="button" onClick={() => openView('astronomy')}><span className="drawer-item-icon">🪐</span><span>Planet calculators</span><span className="drawer-arrow">›</span></button>
          </div>
          <div className="drawer-group">
            <div className="drawer-label">Physics calculations</div>
            <p className="drawer-note">Choose a topic to open its step-by-step solver.</p>
            {TOPICS.map((item) => (
              <button className={`drawer-item drawer-topic ${view === 'physics' && item.id === topicId ? 'active' : ''}`} key={item.id} type="button" onClick={() => openPhysicsTopic(item.id)}>
                <span className="drawer-item-icon">{item.icon}</span><span>{item.name}</span><span className="drawer-count">{formulasForTopic(item.id).length}</span>
              </button>
            ))}
          </div>
        </div>
      </aside>

      {view === 'home' && <HomeView onAstronomy={() => openView('astronomy')} onPhysics={openPhysicsTopic} query={query} onQueryChange={setQuery} onSearch={searchFromHome} onSeeAll={() => setDrawerOpen(true)} />}
      {view === 'astronomy' && <AstronomyView onBack={() => openView('home')} onSelectPlanet={selectPlanet} onSelectMoon={selectMoon} />}
      {view === 'planet' && <PlanetDetailView planet={selectedPlanet} onBack={() => openView('astronomy')} />}
      {view === 'moon' && <MoonDetailView moon={findMoon(selectedMoonId) ?? MOONS[0]} onBack={() => openView('astronomy')} />}
      {view === 'calculator' && <CalculatorView onBack={() => openView('astronomy')} />}

      {view === 'physics' && (
        <main className="physics-page">
          <div className="physics-intro">
            <span className="physics-topic-icon" aria-hidden="true">{searching ? '⌕' : topic.icon}</span>
            <div>
              <span className="physics-kicker">{searching ? 'CALCULATION SEARCH' : 'SELECTED TOPIC'}</span>
              <h1>{searching ? 'Search results' : topic.name}</h1>
            </div>
          </div>

          <div className="physics-content">
            {availableFormulas.length > 0 ? (
              <>
                <nav className="calculator-tabs" role="tablist" aria-label={`${searching ? 'Search result' : topic.name} calculators`}>
                  {availableFormulas.map((formula) => (
                    <button
                      className={`calculator-tab ${selectedFormula?.id === formula.id ? 'active' : ''}`}
                      key={formula.id}
                      type="button"
                      role="tab"
                      aria-selected={selectedFormula?.id === formula.id}
                      onClick={() => setSelectedFormulaId(formula.id)}
                    >
                      {formula.name}
                    </button>
                  ))}
                </nav>
                {selectedFormula && (
                  <div className="selected-calculator" role="tabpanel">
                    <FormulaCard key={selectedFormula.id} formula={selectedFormula} showTopic={searching} />
                  </div>
                )}
              </>
            ) : (
              <div className="empty"><div className="big">🔭</div>No matching calculations.</div>
            )}
          </div>
        </main>
      )}

      {view === 'profile' && (
        <main className="profile-page">
          <section className="profile-card">
            <div className="profile-avatar" aria-hidden="true">🧑‍🚀</div>
            <span className="eyebrow">PROFILE</span>
            <h1>{studentName.trim() || 'Profile'}</h1>
            <label htmlFor="student-name">Name</label>
            <input id="student-name" value={studentName} onChange={(event) => saveStudentName(event.target.value)} maxLength={40} placeholder="Name" />

            <section className="profile-settings" aria-labelledby="profile-settings-title">
              <h2 id="profile-settings-title">Settings</h2>
              <span className="theme-choice-label">Appearance</span>
              <div className="theme-choice" role="group" aria-label="Color theme">
                <button type="button" aria-pressed={theme === 'dark'} className={theme === 'dark' ? 'selected' : ''} onClick={() => changeTheme('dark')}><span aria-hidden="true">◐</span> Dark mode</button>
                <button type="button" aria-pressed={theme === 'light'} className={theme === 'light' ? 'selected' : ''} onClick={() => changeTheme('light')}><span aria-hidden="true">☼</span> Light mode</button>
              </div>
            </section>

            <button className="profile-about-button" type="button" onClick={() => setInfoOpen(true)}>ⓘ About App</button>
          </section>
        </main>
      )}

      {view !== 'calculator' && <nav className="bottom-nav" aria-label="Main navigation">
        <button className={`bottom-nav-item ${homeSectionActive ? 'active' : ''}`} type="button" onClick={() => openView('home')} aria-current={homeSectionActive ? 'page' : undefined}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" /></svg><span>Home</span>
        </button>
        <button className="bottom-nav-item bottom-nav-calculator" type="button" onClick={() => openView('calculator')}>
          <span className="bottom-nav-calculator-icon" aria-hidden="true">⌗</span><span>Calculator</span>
        </button>
        <button className={`bottom-nav-item ${view === 'profile' ? 'active' : ''}`} type="button" onClick={() => openView('profile')} aria-current={view === 'profile' ? 'page' : undefined}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg><span>Profile</span>
        </button>
      </nav>}

      {infoOpen && (
        <div className="utility-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setInfoOpen(false); }}>
          <section className="utility-dialog about-dialog" role="dialog" aria-modal="true" aria-labelledby="about-title">
            <button className="utility-close" type="button" aria-label="Close information" onClick={() => setInfoOpen(false)}>×</button>
            <header className="about-hero">
              <img src="/space-horizon.webp" alt="" aria-hidden="true" />
              <div className="about-hero-copy">
                <span className="about-kicker">🌌 ABOUT ASTRONOMY CALCULATOR</span>
                <h2 id="about-title">About Astronomy Calculator</h2>
                <p>Astronomy Calculator is an all-in-one scientific calculation tool designed to make physics, astronomy, and scientific computations easier, faster, and more accurate.</p>
              </div>
            </header>
            <div className="about-content">
              <p className="about-intro">Whether you are a student, teacher, science enthusiast, or researcher, this application provides useful tools to solve scientific problems, explore physical concepts, and understand the universe through calculations.</p>

              <section className="about-section" aria-labelledby="about-features-title">
                <h3 id="about-features-title"><span aria-hidden="true">🚀</span> KEY FEATURES</h3>
                <div className="about-feature-grid">
                  {ABOUT_FEATURES.map((feature, index) => (
                    <article className="about-feature-card" key={feature.title}>
                      <span className="about-feature-icon" aria-hidden="true">{feature.icon}</span>
                      <div><span className="about-feature-number">{String(index + 1).padStart(2, '0')}</span><h4>{feature.title}</h4><p>{feature.text}</p></div>
                    </article>
                  ))}
                </div>
              </section>

              <section className="about-section about-mission" aria-labelledby="about-mission-title">
                <h3 id="about-mission-title"><span aria-hidden="true">🎯</span> OUR MISSION</h3>
                <p>Our mission is to make science and scientific calculations accessible to everyone by bringing powerful calculation tools into one simple application.</p>
              </section>

              <section className="about-section" aria-labelledby="about-team-title">
                <h3 id="about-team-title"><span aria-hidden="true">👨‍💻</span> DEVELOPER &amp; TEAM</h3>
                <div className="about-team-grid">
                  <div><span>DEVELOPMENT TEAM</span><strong>Astronomy Calculator Development Team</strong></div>
                </div>
                <div className="about-club"><span>SCIENCE CLUB</span><strong>ETHIO COSMOS <span aria-hidden="true">🌌</span></strong></div>
              </section>

              <section className="about-section about-vision" aria-labelledby="about-vision-title">
                <h3 id="about-vision-title">OUR VISION</h3>
                <p>Exploring the universe through science, technology, mathematics, and innovation.</p>
              </section>

              <blockquote className="about-motto"><span aria-hidden="true">✦</span><div><span>OUR MOTTO</span><strong>“Explore the Universe. Calculate Everything.”</strong></div></blockquote>
              <button className="utility-done about-done" type="button" onClick={() => setInfoOpen(false)}>Done</button>
            </div>
          </section>
        </div>
      )}

      {showConsts && <ConstantsModal constants={CONSTANTS} onClose={() => setShowConsts(false)} />}
    </>
  );
}
