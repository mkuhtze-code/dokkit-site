'use client';

import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import DokkitMark from './DokkitMark';

const SESSION_KEY = 'dokkit-cinematic-arrival';
const FLIGHT = 8400;
const FALLBACK_SEAM = 280;

const particles = [
  [-390, -190, 0], [-320, 112, 1], [-250, -42, 2], [-180, 220, 3],
  [-110, -250, 4], [-40, 170, 5], [45, -160, 6], [125, 235, 7],
  [205, -215, 8], [285, 95, 9], [365, -75, 10], [430, 190, 11],
];

export default function DayArrival() {
  const [visible, setVisible] = useState(false);
  const [clock, setClock] = useState(() => new Date());
  const [seam, setSeam] = useState(FALLBACK_SEAM);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.location.hash) return;
    try {
      if (window.sessionStorage.getItem(SESSION_KEY)) return;
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Storage can be unavailable; the arrival remains skippable.
    }
    setVisible(true);
    const fallback = window.setTimeout(() => setVisible(false), FLIGHT);
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setVisible(false);
    };
    window.addEventListener('keydown', escape);
    return () => {
      window.clearTimeout(fallback);
      window.removeEventListener('keydown', escape);
    };
  }, []);

  // The opening ends on the masthead's own day rail: the scene collapses onto
  // that line, the curtain parts along it, and the real cover is already behind.
  // Measure the rail so the seam is the header, not a guess.
  useEffect(() => {
    if (!visible) return;

    const measure = () => {
      const rail = document.querySelector<HTMLElement>('.masthead-day');
      if (!rail) return;
      const rect = rail.getBoundingClientRect();
      if (rect.height > 0) setSeam(Math.round(rect.bottom - 4));
    };

    const frame = window.requestAnimationFrame(measure);
    // Re-measure after fonts settle and just before the scene docks.
    const early = window.setTimeout(measure, 900);
    const late = window.setTimeout(measure, 5700);
    window.addEventListener('resize', measure);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(early);
      window.clearTimeout(late);
      window.removeEventListener('resize', measure);
    };
  }, [visible]);

  useEffect(() => {
    if (!visible) return;
    const tick = () => setClock(new Date());
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [visible]);

  useEffect(() => {
    if (!visible) return;
    document.body.classList.add('day-film');
    return () => document.body.classList.remove('day-film');
  }, [visible]);

  if (!visible) return null;

  const pad = (value: number) => String(value).padStart(2, '0');
  const hours = pad(clock.getHours());
  const minutes = pad(clock.getMinutes());
  const seconds = pad(clock.getSeconds());
  const dayRatio = (clock.getHours() * 3600 + clock.getMinutes() * 60 + clock.getSeconds()) / 86400;
  const dateLine = clock.toLocaleDateString('en-NZ', { weekday: 'short', day: 'numeric', month: 'short' });
  const dayOfYear = Math.floor((clock.getTime() - new Date(clock.getFullYear(), 0, 0).getTime()) / 86400000);

  return (
    <div
      className="day-arrival day-arrival-film"
      role="region"
      aria-label="Dokkit cinematic opening simulation"
      style={{ '--film-seam': `${seam}px` } as CSSProperties}
    >
      <div className="film-flap is-top" aria-hidden="true" />
      <div className="film-flap is-bottom" aria-hidden="true" />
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
        <span>SIMULATION 01 <b>/</b> CAPTURE · FIT · ADAPT</span>
      </div>
      <div className="film-act-two" aria-hidden="true"><span>02 / THE DAY MODEL</span>Fixed time holds. The rest finds room.</div>
      <div className="film-scene-wrap">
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
        <g className="film-work-cards">
          <path className="film-card-link" d="M 480 421 V 360 H 370 M 690 470 V 535 H 660 M 900 421 V 360 H 1010 M 1090 470 V 535 H 1180" />
          <g className="film-work-card film-work-card-fixed" transform="translate(250 270)">
            <rect width="240" height="78" rx="5" />
            <text className="film-card-time" x="16" y="21">09:00 / FIXED</text>
            <text className="film-card-title" x="16" y="47">Site visit</text>
            <text className="film-card-meta" x="16" y="64">PLACE · HOLDS ITS TIME</text>
          </g>
          <g className="film-work-card film-work-card-flex" transform="translate(535 535)">
            <rect width="250" height="78" rx="5" />
            <text className="film-card-time" x="16" y="21">45 MIN / FLEXIBLE</text>
            <text className="film-card-title" x="16" y="47">Harbour St quote</text>
            <text className="film-card-meta" x="16" y="64">WORK · FINDS AVAILABLE ROOM</text>
          </g>
          <g className="film-work-card film-work-card-fixed" transform="translate(890 270)">
            <rect width="240" height="78" rx="5" />
            <text className="film-card-time" x="16" y="21">11:30 / FIXED</text>
            <text className="film-card-title" x="16" y="47">Client call</text>
            <text className="film-card-meta" x="16" y="64">PLACE · HOLDS ITS TIME</text>
          </g>
          <g className="film-work-card film-work-card-flex" transform="translate(1080 535)">
            <rect width="240" height="78" rx="5" />
            <text className="film-card-time" x="16" y="21">30 MIN / FLEXIBLE</text>
            <text className="film-card-title" x="16" y="47">Invoice run</text>
            <text className="film-card-meta" x="16" y="64">WORK · FINDS AVAILABLE ROOM</text>
          </g>
        </g>
        <g className="film-rail-ticks">
          <path d="M 170 445 V 465" />
          <path d="M 215.83333333333334 445 V 459" />
          <path d="M 261.6666666666667 445 V 459" />
          <path d="M 307.5 445 V 459" />
          <path d="M 353.33333333333337 445 V 459" />
          <path d="M 399.1666666666667 445 V 459" />
          <path d="M 445 445 V 465" />
          <path d="M 490.83333333333337 445 V 459" />
          <path d="M 536.6666666666667 445 V 459" />
          <path d="M 582.5 445 V 459" />
          <path d="M 628.3333333333334 445 V 459" />
          <path d="M 674.1666666666667 445 V 459" />
          <path d="M 720 445 V 465" />
          <path d="M 765.8333333333334 445 V 459" />
          <path d="M 811.6666666666667 445 V 459" />
          <path d="M 857.5 445 V 459" />
          <path d="M 903.3333333333334 445 V 459" />
          <path d="M 949.1666666666667 445 V 459" />
          <path d="M 995 445 V 465" />
          <path d="M 1040.8333333333335 445 V 459" />
          <path d="M 1086.6666666666667 445 V 459" />
          <path d="M 1132.5 445 V 459" />
          <path d="M 1178.3333333333335 445 V 459" />
          <path d="M 1224.1666666666667 445 V 459" />
          <path d="M 1270 445 V 465" />
          <path className="film-rail-current" d={`M ${170 + 1100 * dayRatio} 432 V 472`} />
          <g className="film-rail-hours">
            <text x="170" y="433" textAnchor="start">00</text>
            <text x="445" y="433" textAnchor="middle">06</text>
            <text x="720" y="433" textAnchor="middle">12</text>
            <text x="995" y="433" textAnchor="middle">18</text>
            <text x="1270" y="433" textAnchor="end">24</text>
          </g>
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
      </div>
      <div className="film-footer" aria-hidden="true">
        <span>ONE DAY</span><span className="film-footer-line" /><span>INFINITE WAYS IT CAN CHANGE</span>
      </div>

      <button className="day-arrival-skip" type="button" onClick={() => setVisible(false)}>
        Skip intro <span aria-hidden="true">↗</span>
      </button>
    </div>
  );
}
