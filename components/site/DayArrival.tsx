'use client';

import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import DokkitMark from './DokkitMark';

const SESSION_KEY = 'dokkit-cinematic-arrival';

const particles = [
  [-390, -190, 0], [-320, 112, 1], [-250, -42, 2], [-180, 220, 3],
  [-110, -250, 4], [-40, 170, 5], [45, -160, 6], [125, 235, 7],
  [205, -215, 8], [285, 95, 9], [365, -75, 10], [430, 190, 11],
];

export default function DayArrival() {
  const [visible, setVisible] = useState(false);
  const [clock, setClock] = useState<Date | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.location.hash) return;
    try {
      if (window.sessionStorage.getItem(SESSION_KEY)) return;
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Storage can be unavailable; the arrival remains skippable.
    }
    setVisible(true);
    const fallback = window.setTimeout(() => setVisible(false), 9700);
    return () => window.clearTimeout(fallback);
  }, []);

  useEffect(() => {
    const tick = () => setClock(new Date());
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!visible) return;
    document.body.classList.add('has-day-arrival');
    return () => document.body.classList.remove('has-day-arrival');
  }, [visible]);

  if (!visible) return null;

  const pad = (value: number) => String(value).padStart(2, '0');
  const hours = clock ? pad(clock.getHours()) : '--';
  const minutes = clock ? pad(clock.getMinutes()) : '--';
  const seconds = clock ? pad(clock.getSeconds()) : '--';
  const dayRatio = clock ? (clock.getHours() * 3600 + clock.getMinutes() * 60 + clock.getSeconds()) / 86400 : 0;
  const dateLine = clock ? clock.toLocaleDateString('en-NZ', { weekday: 'short', day: 'numeric', month: 'short' }) : 'Today';
  const dayOfYear = clock ? Math.floor((clock.getTime() - new Date(clock.getFullYear(), 0, 0).getTime()) / 86400000) : null;

  return (
    <div
      className="day-arrival day-arrival-film"
      role="region"
      aria-label="Dokkit cinematic opening simulation"
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) setVisible(false);
      }}
    >
      <div className="film-atmosphere" aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />
      <div className="film-brand" aria-hidden="true">
        <DokkitMark decorative />
        <span>DOKKIT</span>
        <i />
        <span>DAY INSTRUMENT</span>
      </div>
      <div className="film-title" aria-hidden="true">
        <p>AN ORDINARY DAY, RECONSTRUCTED</p>
        <h2>A day takes shape.</h2>
        <span>SIMULATION 01 <b>／</b> CAPTURE · FIT · ADAPT</span>
      </div>
      <div className="film-act-two" aria-hidden="true"><span>02 / THE DAY MODEL</span>Fixed time holds. The rest finds room.</div>
      <svg className="film-scene" viewBox="0 0 1440 900" role="img"
        aria-label="A cinematic simulation of separate pieces of work converging into one structured day, with fixed commitments holding their place as flexible work finds room">
        <defs>
          <radialGradient id="film-core">
            <stop offset="0" stopColor="#dce6ff" stopOpacity=".95" />
            <stop offset=".16" stopColor="#7899ff" stopOpacity=".48" />
            <stop offset="1" stopColor="#2451d4" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="film-rail" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#6689ff" stopOpacity="0" />
            <stop offset=".22" stopColor="#6689ff" />
            <stop offset=".52" stopColor="#dce6ff" />
            <stop offset=".82" stopColor="#6689ff" />
            <stop offset="1" stopColor="#6689ff" stopOpacity="0" />
          </linearGradient>
          <filter id="film-glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="18" />
          </filter>
        </defs>
        <g className="film-coordinate" fill="none" stroke="#a8b7c4">
          {Array.from({ length: 25 }, (_, i) => <path key={`v${i}`} d={`M ${i * 60} 0 V 900`} />)}
          {Array.from({ length: 16 }, (_, i) => <path key={`h${i}`} d={`M 0 ${i * 60} H 1440`} />)}
        </g>
        <g className="film-orbits" fill="none">
          <ellipse cx="720" cy="455" rx="540" ry="230" />
          <ellipse cx="720" cy="455" rx="420" ry="178" transform="rotate(-19 720 455)" />
          <ellipse cx="720" cy="455" rx="300" ry="126" transform="rotate(22 720 455)" />
          <path d="M 105 455 H 1335" />
          <path d="M 720 90 V 820" />
        </g>
        <circle className="film-core-glow" cx="720" cy="455" r="260" fill="url(#film-core)" filter="url(#film-glow)" />
        <g className="film-particles">
          {particles.map(([x, y, index]) => (
            <circle key={index} className={index % 3 === 0 ? 'film-particle film-particle-bright' : 'film-particle'}
              cx={720 + x} cy={455 + y} r={index % 3 === 0 ? 3.5 : 2} style={{ '--particle-x': `${x}px`, '--particle-y': `${y}px`, '--particle-delay': `${index * 55}ms` } as CSSProperties} />
          ))}
        </g>
        <g className="film-convergence">
          <path className="film-rail-ghost" d="M 170 455 H 1270" />
          <path className="film-rail-main" d="M 170 455 H 1270" />
          <path className="film-rail-sweep" d="M 170 455 H 1270" />
          <g className="film-fixed-anchor">
            <circle cx="480" cy="455" r="34" />
            <circle cx="480" cy="455" r="8" />
            <path d="M 480 396 V 514 M 421 455 H 539" />
          </g>
          <g className="film-flex-node film-flex-one"><circle cx="690" cy="455" r="15" /><circle cx="690" cy="455" r="4" /></g>
          <g className="film-flex-node film-flex-two"><circle cx="900" cy="455" r="12" /><circle cx="900" cy="455" r="3" /></g>
          <g className="film-flex-node film-flex-three"><circle cx="1090" cy="455" r="9" /><circle cx="1090" cy="455" r="2.5" /></g>
          <path className="film-anchor-tether" d="M 480 490 V 585" />
          <path className="film-flex-tether" d="M 690 470 V 555 M 900 467 V 555 M 1090 464 V 555" />
        </g>
        <g className="film-labels">
          <text x="480" y="620" textAnchor="middle">FIXED TIME</text>
          <text x="480" y="646" textAnchor="middle">HOLDS ITS PLACE</text>
          <text x="690" y="590" textAnchor="middle">FLEXIBLE WORK</text>
          <text x="900" y="590" textAnchor="middle">ROOM TO MOVE</text>
          <text x="1090" y="590" textAnchor="middle">THE DAY AHEAD</text>
        </g>
        <g className="film-timecode">
          <text x="120" y="790">07:00</text><text x="480" y="790" textAnchor="middle">09:00</text>
          <text x="840" y="790" textAnchor="middle">13:00</text><text x="1200" y="790" textAnchor="middle">18:00</text>
          <path d="M 120 760 H 1320" />
        </g>
      </svg>
      <div className="film-footer" aria-hidden="true">
        <span>ONE DAY</span><span className="film-footer-line" /><span>INFINITE WAYS IT CAN CHANGE</span>
      </div>

      <section className="film-landing-stage" aria-hidden="true">
        <header className="site-masthead is-cover film-landing-masthead">
          <div className="masthead-bar">
            <span className="masthead-brand"><DokkitMark decorative /><span>Dokkit</span></span>
            <nav className="site-nav-links masthead-nav">
              <span><small className="masthead-nav-index mono">01</small>How it works</span>
              <span><small className="masthead-nav-index mono">02</small>Features</span>
              <span><small className="masthead-nav-index mono">03</small>About</span>
              <span><small className="masthead-nav-index mono">04</small>FAQ</span>
            </nav>
            <div className="masthead-actions">
              <span className="masthead-now mono">{hours}:{minutes}</span>
              <span className="btn btn-ghost masthead-signin">Sign in</span>
              <span className="btn btn-steel masthead-cta">Try Dokkit</span>
            </div>
            <div className="site-menu"><span className="film-menu-label">Menu</span></div>
          </div>
          <div className="masthead-launch">
            <div className="masthead-launch-inner">
              <div className="masthead-lede">
                <p className="masthead-kicker mono">Know what fits</p>
                <p className="masthead-statement">The day is already running.</p>
              </div>
              <div className="masthead-face">
                <p className="masthead-clock" aria-hidden="true">
                  <span className="masthead-clock-h mono">{hours}</span>
                  <span className="masthead-clock-sep mono">:</span>
                  <span className="masthead-clock-m mono">{minutes}</span>
                  <span className="masthead-clock-s mono">{seconds}</span>
                </p>
                <p className="masthead-date mono">{dateLine}{dayOfYear ? <span> · Day {dayOfYear}</span> : null}</p>
              </div>
            </div>
            <div className="masthead-day" style={{ '--day-ratio': dayRatio } as CSSProperties}>
              {Array.from({ length: 25 }, (_, hour) => {
                const major = hour % 6 === 0;
                return (
                  <span key={hour}>
                    <i className={`masthead-day-tick${major ? ' is-major' : ''}`} style={{ left: hour === 24 ? 'calc(100% - 1px)' : `${(hour / 24) * 100}%` }} />
                    {major ? <i className={`masthead-day-label mono${hour === 0 ? ' is-first' : ''}${hour === 24 ? ' is-last' : ''}`} style={{ left: `${(hour / 24) * 100}%` }}>{pad(hour)}</i> : null}
                  </span>
                );
              })}
              <i className="masthead-day-now" />
            </div>
          </div>
        </header>
        <section className="day-hero film-landing-hero">
          <div className="day-hero-inner">
            <p className="eyebrow">A thinking tool for real work</p>
            <h1><span className="hero-line"><span>What&apos;s on</span></span>{' '}<span className="hero-line"><span>today?</span></span></h1>
            <p className="section-lead">You don&apos;t need to do more. You need to know what fits. Put the day in the way it sounds in your head—Dokkit holds it, and tells you what still fits.</p>
            <div className="film-landing-console-reveal">
            <section className="console" aria-label="Today sample instrument">
              <div className="console-head">
                <p className="console-head-title"><span className="console-live-dot" />Today <span className="console-head-time mono">14:30</span><span className="console-sample-tag">sample</span></p>
                <div className="console-meta"><span>2h 15m of 3h 30m</span><span className="console-meter"><span style={{ width: '64%' }} /></span><span className="mono">64%</span></div>
              </div>
              <div className="console-grid">
                <div className="console-pane">
                  <div className="console-form">
                    <span className="console-label">What&apos;s on</span>
                    <div className="console-field"><span className="console-caret">›</span><span className="film-console-placeholder">finish the Harbour St quote, site visit at 9, call Michael</span><span className="console-submit">Place it</span></div>
                  </div>
                  <p className="console-hint">Press <span className="mono">↵</span> to place it on the day. Commas and “at 9” are fine.</p>
                  <div className="console-clock">
                    <div className="console-clock-head"><span className="console-label">Move the day</span><span className="console-clock-value mono">14:30 · 3h 30m left</span></div>
                    <div className="console-clock-track"><span className="console-clock-fill" style={{ width: '61%' }} /></div>
                    <div className="console-clock-ticks mono"><span>09:00</span><span>12:00</span><span>15:00</span><span>18:00</span></div>
                  </div>
                  <div className="console-chips"><span className="console-chips-label">Try</span><span className="console-chip">+ Site visit at 9</span><span className="console-chip">+ Finish the quote</span></div>
                </div>
                <div className="console-board">
                  <div className="console-period has-items"><div className="console-period-head"><span className="console-period-name">Morning</span><span className="console-period-range mono">6–12</span><span className="console-period-count mono">2</span></div><ul className="console-items"><li><span className="console-dot is-fixed" /><span className="console-item-title">Site visit</span><span className="console-item-mins mono">9am</span></li><li><span className="console-dot" /><span className="console-item-title">Finish the Harbour St quote</span><span className="console-item-mins mono">45m</span></li></ul></div>
                  <div className="console-period"><div className="console-period-head"><span className="console-period-name">Midday</span><span className="console-period-range mono">12–15</span><span className="console-period-count mono">—</span></div></div>
                  <div className="console-period has-items"><div className="console-period-head"><span className="console-period-name">Afternoon</span><span className="console-period-range mono">15–18</span><span className="console-period-count mono">1</span></div><ul className="console-items"><li><span className="console-dot" /><span className="console-item-title">Invoice run</span><span className="console-item-mins mono">30m</span></li></ul></div>
                  <div className="console-period"><div className="console-period-head"><span className="console-period-name">Evening</span><span className="console-period-range mono">18–</span><span className="console-period-count mono">—</span></div></div>
                </div>
              </div>
              <div className="console-readout"><DokkitMark decorative /><p>A sample day — 2h 15m of the 3h 30m left. Drag the day or type yours in.</p></div>
            </section>
            </div>
          </div>
        </section>
      </section>
      <button className="day-arrival-skip" type="button" onClick={() => setVisible(false)}>
        Skip intro <span aria-hidden="true">↗</span>
      </button>
    </div>
  );
}
