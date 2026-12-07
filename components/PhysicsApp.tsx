'use client';

import { useEffect, useMemo, useState } from 'react';
import { CONSTANTS, TOPICS, formulasForTopic, searchFormulas, topicById } from '../lib/formulas';
import { PLANETS } from '../lib/astronomy';
import ConstantsModal from './ConstantsModal';
import FormulaCard from './FormulaCard';
import PWAInstallButton from './PWAInstallButton';
import { AstronomyView, HomeView, PlanetDetailView } from './AstroViews';
import CalculatorView from './CalculatorView';

type AppView = 'home' | 'astronomy' | 'planet' | 'physics' | 'calculator' | 'profile';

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
  const [studentName, setStudentName] = useState('Student');

  const selectedPlanet = PLANETS.find((planet) => planet.id === selectedPlanetId) ?? PLANETS[2];
  const topic = topicById(topicId) ?? TOPICS[0];
  const searching = query.trim().length > 0;
  const results = useMemo(() => (searching ? searchFormulas(query) : []), [query, searching]);
  const topicFormulas = useMemo(() => formulasForTopic(topicId), [topicId]);
  const availableFormulas = searching ? results : topicFormulas;
  const selectedFormula = availableFormulas.find((formula) => formula.id === selectedFormulaId) ?? availableFormulas[0];
  const homeSectionActive = view === 'home' || view === 'astronomy' || view === 'planet';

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

  const saveStudentName = (value: string) => {
    setStudentName(value);
    window.localStorage.setItem('astrocalc-student-name', value);
  };

  return (
    <>
      <header className="header">
        <div className="header-inner">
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
      {view === 'astronomy' && <AstronomyView onBack={() => openView('home')} onSelectPlanet={selectPlanet} />}
      {view === 'planet' && <PlanetDetailView planet={selectedPlanet} onBack={() => openView('astronomy')} />}
      {view === 'calculator' && <CalculatorView onBack={() => openView('home')} />}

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

            <button className="profile-about-button" type="button" onClick={() => setInfoOpen(true)}>ⓘ About AstroCalc</button>
          </section>
        </main>
      )}

      <nav className="bottom-nav" aria-label="Main navigation">
        <button className={`bottom-nav-item ${homeSectionActive ? 'active' : ''}`} type="button" onClick={() => openView('home')} aria-current={homeSectionActive ? 'page' : undefined}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" /></svg><span>Home</span>
        </button>
        <button className={`bottom-nav-item bottom-nav-calculator ${view === 'calculator' ? 'active' : ''}`} type="button" onClick={() => openView('calculator')} aria-current={view === 'calculator' ? 'page' : undefined}>
          <span className="bottom-nav-calculator-icon" aria-hidden="true">⌗</span><span>Calculator</span>
        </button>
        <button className={`bottom-nav-item ${view === 'profile' ? 'active' : ''}`} type="button" onClick={() => openView('profile')} aria-current={view === 'profile' ? 'page' : undefined}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg><span>Profile</span>
        </button>
      </nav>

      {infoOpen && (
        <div className="utility-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setInfoOpen(false); }}>
          <section className="utility-dialog" role="dialog" aria-modal="true" aria-labelledby="about-title">
            <button className="utility-close" type="button" aria-label="Close information" onClick={() => setInfoOpen(false)}>×</button>
            <span className="eyebrow">ASTROCALC LEARNING LAB</span>
            <h2 id="about-title">About AstroCalc</h2>
            <p>Astronomy calculators and physics tools for exploring the universe.</p>
            <button className="utility-done" type="button" onClick={() => setInfoOpen(false)}>Done</button>
          </section>
        </div>
      )}

      {showConsts && <ConstantsModal constants={CONSTANTS} onClose={() => setShowConsts(false)} />}
    </>
  );
}
