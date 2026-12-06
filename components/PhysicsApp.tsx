'use client';

import { useMemo, useState } from 'react';
import { ALL_FORMULAS, CONSTANTS, TOPICS, formulasForTopic, searchFormulas, topicById } from '../lib/formulas';
import ConstantsModal from './ConstantsModal';
import FormulaCard from './FormulaCard';
import PWAInstallButton from './PWAInstallButton';

export default function PhysicsApp() {
  const [topicId, setTopicId] = useState('linear');
  const [query, setQuery] = useState('');
  const [showConsts, setShowConsts] = useState(false);

  const searching = query.trim().length > 0;
  const results = useMemo(() => (searching ? searchFormulas(query) : []), [query, searching]);
  const topic = topicById(topicId)!;
  const topicFormulas = useMemo(() => formulasForTopic(topicId), [topicId]);

  return (
    <>
      <header className="header">
        <div className="header-inner">
          <div className="brand">
            <div className="brand-mark" aria-hidden>
              ⚛
            </div>
            <div>
              <div className="brand-title">
                Physics<span>Calc</span>
              </div>
              <div className="brand-sub">Advanced physics calculator · step-by-step solutions</div>
            </div>
          </div>

          <div className="search">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search formulas… e.g. projectile, Ohm, energy, Snell"
              aria-label="Search formulas"
            />
          </div>

          <div className="header-actions">
            <PWAInstallButton />
            <button className="btn-ghost" onClick={() => setShowConsts(true)}>
              ⚡ Constants
            </button>
          </div>
        </div>
      </header>

      <div className="layout">
        <nav className="sidebar" aria-label="Topics">
          <div className="sidebar-title">Topics</div>
          {TOPICS.map((t) => (
            <button
              key={t.id}
              className={`topic-btn ${!searching && t.id === topicId ? 'active' : ''}`}
              onClick={() => {
                setTopicId(t.id);
                setQuery('');
              }}
            >
              <span className="ico">{t.icon}</span>
              <span>{t.name}</span>
              <span className="count">{formulasForTopic(t.id).length}</span>
            </button>
          ))}
          <div className="sidebar-foot">
            <b>{ALL_FORMULAS.length} formulas</b> across {TOPICS.length} topics.
            Leave one box empty (or press ƒx) to solve for it — units convert automatically.
          </div>
        </nav>

        <main className="main">
          {searching ? (
            <>
              <p className="search-count">
                {results.length} result{results.length === 1 ? '' : 's'} for <b>“{query.trim()}”</b>
                {results.length > 0 && ' — click × to browse topics'}
              </p>
              {results.length === 0 ? (
                <div className="empty">
                  <div className="big">🔭</div>
                  No formula matches that search. Try a topic from the sidebar or a keyword like
                  “velocity”, “circuit” or “half-life”.
                </div>
              ) : (
                <div className="cards">
                  {results.map((f) => (
                    <FormulaCard key={f.id} formula={f} showTopic />
                  ))}
                </div>
              )}
            </>
          ) : (
            <>
              <div className="topic-head">
                <div className="big-ico">{topic.icon}</div>
                <div>
                  <h1>{topic.name}</h1>
                  <p>{topic.blurb}</p>
                </div>
                <div className="meta">
                  {topicFormulas.length} formulas
                  <br />
                  solve for any quantity
                </div>
              </div>

              <div className="cards">
                {topicFormulas.map((f) => (
                  <FormulaCard key={f.id} formula={f} />
                ))}
              </div>
            </>
          )}
        </main>
      </div>

      <footer className="footer">
        PhysicsCalc · built for high school &amp; university students · all calculations run
        locally in your browser — no data leaves your device.
      </footer>

      {showConsts && <ConstantsModal constants={CONSTANTS} onClose={() => setShowConsts(false)} />}
    </>
  );
}
