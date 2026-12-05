'use client';

import { useEffect, useState } from 'react';
import { placements, hackathons, PHOTO_BASE } from '@/data/achievements';

const TABS = [
  { id: 'placements', label: 'Placements & Offers', list: placements, statLabel: 'Package' },
  { id: 'hackathons', label: 'Hackathons & Internships', list: hackathons, statLabel: 'Highlight' },
];

const src = (p) => (p ? `${PHOTO_BASE}${p}` : null);
const initials = (n) =>
  n
    .replace(/[^A-Za-z ]/g, ' ')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

/* Photo with an initials fallback if the image is missing */
function Portrait({ person, className }) {
  const [broken, setBroken] = useState(false);
  useEffect(() => setBroken(false), [person.photo]);
  if (!person.photo || broken) {
    return (
      <div className={`${className} ach-fallback`} aria-hidden="true">
        {initials(person.name)}
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src(person.photo)} alt={person.name} className={className} loading="lazy" onError={() => setBroken(true)} />
  );
}

function Stars({ n }) {
  return (
    <span className="ach-stars" aria-label={`${n} star`}>
      {Array.from({ length: n }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.8-6.2 3.8 1.6-7L2 9.2l7.1-.6z" />
        </svg>
      ))}
    </span>
  );
}

export default function Achievements() {
  const [tab, setTab] = useState(0);
  const [i, setI] = useState(0);
  const { list, statLabel } = TABS[tab];
  const p = list[i];

  const go = (d) => setI((v) => (v + d + list.length) % list.length);
  const switchTab = (t) => {
    setTab(t);
    setI(0);
  };

  return (
    <section id="achievements" className="ach">
      <div className="container">
        <header className="ach-head">
          <p className="ach-kicker">Hall of Fame</p>
          <h2 className="ach-title">Achievements &amp; Success Stories</h2>
          <div className="ach-tabs" role="tablist">
            {TABS.map((t, idx) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={tab === idx}
                className={`ach-tab ${tab === idx ? 'is-on' : ''}`}
                onClick={() => switchTab(idx)}
              >
                {t.label}
                <span>{t.list.length}</span>
              </button>
            ))}
          </div>
        </header>

        {/* ── Showcase (like a character's detail page) ── */}
        <div className={`ach-stage r${p.rarity}`} key={`${tab}-${i}`}>
          <p className="ach-ghost" aria-hidden="true">
            {p.name.split(' ')[0]}
          </p>

          <div className="ach-portrait-wrap">
            <div className="ach-portrait-glow" aria-hidden="true" />
            <Portrait person={p} className="ach-portrait" />
          </div>

          <div className="ach-info">
            <p className="ach-cat">{TABS[tab].label}</p>
            <h3 className="ach-name">{p.name}</h3>
            <Stars n={p.rarity} />

            <dl className="ach-stats">
              <div>
                <dt>Role</dt>
                <dd>{p.role}</dd>
              </div>
              {p.org && (
                <div>
                  <dt>{tab === 0 ? 'Company' : 'Event / Company'}</dt>
                  <dd>{p.org}</dd>
                </div>
              )}
              {p.title && (
                <div>
                  <dt>Achievement</dt>
                  <dd>{p.title}</dd>
                </div>
              )}
            </dl>

            {p.detail && (
              <div className="ach-big">
                <span>{statLabel}</span>
                <strong>{p.detail}</strong>
              </div>
            )}

            <div className="ach-links">
              {p.github && (
                <a href={p.github} target="_blank" rel="noreferrer" className="ach-link">
                  GitHub
                </a>
              )}
              {p.linkedin && (
                <a href={p.linkedin} target="_blank" rel="noreferrer" className="ach-link">
                  LinkedIn
                </a>
              )}
            </div>

            <div className="ach-nav">
              <button onClick={() => go(-1)} aria-label="Previous">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </button>
              <span>
                {String(i + 1).padStart(2, '0')} <em>/ {String(list.length).padStart(2, '0')}</em>
              </span>
              <button onClick={() => go(1)} aria-label="Next">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* ── Roster of character cards ── */}
        <div className="ach-roster" role="listbox" aria-label="Members">
          {list.map((m, idx) => (
            <button
              key={`${m.name}-${idx}`}
              role="option"
              aria-selected={idx === i}
              className={`ach-card r${m.rarity} ${idx === i ? 'is-on' : ''}`}
              onClick={() => setI(idx)}
            >
              <span className="ach-card-art">
                <Portrait person={m} className="ach-card-img" />
              </span>
              <span className="ach-card-plate">
                <Stars n={m.rarity} />
                <span className="ach-card-name">{m.name}</span>
                {m.org && <span className="ach-card-org">{m.org}</span>}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
