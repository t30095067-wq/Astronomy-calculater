'use client';

import { useEffect, useMemo, useState } from 'react';
import { CONSTANTS, TOPICS, formulasForTopic, searchFormulas, topicById } from '../lib/formulas';
import { PLANETS } from '../lib/astronomy';
import ConstantsModal from './ConstantsModal';
import FormulaCard from './FormulaCard';
import PWAInstallButton from './PWAInstallButton';
import { AstronomyView, HomeView, PlanetDetailView } from './AstroViews';

type AppView = 'home' | 'astronomy' | 'planet' | 'physics' | 'profile';

export default function PhysicsApp() {
  const [view, setView] = useState<AppView>('home');
  const [topicId, setTopicId] = useState('gravitation');
  const [query, setQuery] = useState('');
  const [showConsts, setShowConsts] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [selectedPlanetId, setSelectedPlanetId] = useState('earth');
  const [studentName, setStudentName] = useState('Student');
  const [studyLevel, setStudyLevel] = useState('High school');

  const selectedPlanet = PLANETS.find((planet) => planet.id === selectedPlanetId) ?? PLANETS[2];
  const topic = topicById(topicId) ?? TOPICS[0];
  const searching = query.trim().length > 0;
  const results = useMemo(() => (searching ? searchFormulas(query) : []), [query, searching]);
  const topicFormulas = useMemo(() => formulasForTopic(topicId), [topicId]);
  const homeSectionActive = view === 'home' || view === 'astronomy' || view === 'planet';

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('astrocalc-theme');
    const nextTheme = savedTheme === 'light' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    const savedName = window.localStorage.getItem('astrocalc-student-name');
    const savedLevel = window.localStorage.getItem('astrocalc-study-level');
    if (savedName) setStudentName(savedName);
    if (savedLevel) setStudyLevel(savedLevel);
  }, []);

  useEffect(() => {
    if (!settingsOpen && !infoOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSettingsOpen(false);
        setInfoOpen(false);
      }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [settingsOpen, infoOpen]);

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

  const searchFromHome = () => {
    if (!query.trim()) return;
    setTopicId('gravitation');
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
            <span /><span /><span />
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
                <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
              </svg>
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search physics formulas…" aria-label="Search physics formulas" />
            </div>
          )}

          <div className="header-actions">
            <button className="header-icon-button" type="button" aria-label="Settings" aria-haspopup="dialog" onClick={() => { setInfoOpen(false); setSettingsOpen(true); }}>⚙</button>
            <button className="header-icon-button" type="button" aria-label="About AstroCalc" aria-haspopup="dialog" onClick={() => { setSettingsOpen(false); setInfoOpen(true); }}>i</button>
            <PWAInstallButton />
            {view === 'physics' && <button className="btn-ghost" type="button" onClick={() => setShowConsts(true)}>⚡ Constants</button>}
          </div>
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
            <button className="hero-button" type="button" onClick={() => openView('home')}>Back to home <span aria-hidden="true">→</span></button>
          </section>
        </main>
      )}

      <nav className="bottom-nav" aria-label="Main navigation">
        <button className={`bottom-nav-item ${homeSectionActive ? 'active' : ''}`} type="button" onClick={() => openView('home')} aria-current={homeSectionActive ? 'page' : undefined}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" /></svg><span>Home</span>
        </button>
        <button className={`bottom-nav-item ${view === 'profile' ? 'active' : ''}`} type="button" onClick={() => openView('profile')} aria-current={view === 'profile' ? 'page' : undefined}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg><span>Profile</span>
        </button>
      </nav>

      {settingsOpen && (
        <div className="utility-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSettingsOpen(false); }}>
          <section className="utility-dialog" role="dialog" aria-modal="true" aria-labelledby="settings-title">
            <button className="utility-close" type="button" aria-label="Close settings" onClick={() => setSettingsOpen(false)}>×</button>
            <span className="eyebrow">PERSONALIZE</span>
            <h2 id="settings-title">Settings</h2>
            <p>Choose how AstroCalc looks on this device.</p>
            <div className="theme-choice-label">Appearance</div>
            <div className="theme-choice" role="group" aria-label="Color theme">
              <button type="button" aria-pressed={theme === 'dark'} className={theme === 'dark' ? 'selected' : ''} onClick={() => changeTheme('dark')}><span aria-hidden="true">◐</span> Dark mode</button>
              <button type="button" aria-pressed={theme === 'light'} className={theme === 'light' ? 'selected' : ''} onClick={() => changeTheme('light')}><span aria-hidden="true">☼</span> Light mode</button>
            </div>
            <p className="settings-note">Your choice is saved on this device.</p>
          </section>
        </div>
      )}

      {infoOpen && (
        <div className="utility-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setInfoOpen(false); }}>
          <section className="utility-dialog" role="dialog" aria-modal="true" aria-labelledby="about-title">
            <button className="utility-close" type="button" aria-label="Close information" onClick={() => setInfoOpen(false)}>×</button>
            <span className="eyebrow">ASTROCALC LEARNING LAB</span>
            <h2 id="about-title">About AstroCalc</h2>
            <p>Explore planet facts and astronomy calculations, then use step-by-step physics solvers across motion, forces, energy, waves, optics, and modern physics.</p>
            <p>Calculations run locally in your browser. Planet and space photographs are credited to NASA at their source.</p>
            <button className="utility-done" type="button" onClick={() => setInfoOpen(false)}>Done</button>
          </section>
        </div>
      )}

      {showConsts && <ConstantsModal constants={CONSTANTS} onClose={() => setShowConsts(false)} />}
    </>
  );
}
