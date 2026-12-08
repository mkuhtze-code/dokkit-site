'use client';

import { useEffect, useState } from 'react';
import DokkitMark from './DokkitMark';

const SESSION_KEY = 'dokkit-cinematic-arrival';

export default function DayArrival() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.location.hash) {
      return;
    }

    try {
      if (window.sessionStorage.getItem(SESSION_KEY)) return;
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Storage can be unavailable; the arrival remains skippable.
    }

    setVisible(true);
    const fallback = window.setTimeout(() => setVisible(false), 5400);
    return () => window.clearTimeout(fallback);
  }, []);

  useEffect(() => {
    if (!visible) return;
    document.body.classList.add('has-day-arrival');
    return () => document.body.classList.remove('has-day-arrival');
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className="day-arrival"
      role="dialog"
      aria-modal="true"
      aria-label="Dokkit opening sequence"
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) setVisible(false);
      }}
    >
      <div className="day-arrival-atmosphere" aria-hidden="true" />
      <div className="day-arrival-content">
        <div className="day-arrival-mark" aria-hidden="true">
          <DokkitMark decorative />
        </div>
        <svg
          className="day-arrival-scene"
          viewBox="0 0 1200 680"
          role="img"
          aria-label="Scattered work resolves into a day with fixed commitments and flexible space"
        >
          <defs>
            <radialGradient id="arrival-glow">
              <stop offset="0" stopColor="#6f91ff" stopOpacity=".32" />
              <stop offset="1" stopColor="#6f91ff" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="arrival-rail" x1="0" x2="1">
              <stop offset="0" stopColor="#6689ff" stopOpacity="0" />
              <stop offset=".48" stopColor="#8eacff" />
              <stop offset="1" stopColor="#6689ff" stopOpacity="0" />
            </linearGradient>
            <filter id="arrival-soft-glow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="12" />
            </filter>
          </defs>

          <g className="arrival-grid" fill="none" stroke="#a8b7c4" strokeOpacity=".1">
            {Array.from({ length: 17 }, (_, index) => (
              <path key={`v-${index}`} d={`M ${90 + index * 64} 90 V 590`} />
            ))}
            {Array.from({ length: 8 }, (_, index) => (
              <path key={`h-${index}`} d={`M 90 ${110 + index * 64} H 1110`} />
            ))}
          </g>

          <ellipse className="arrival-aura" cx="600" cy="350" rx="390" ry="220" fill="url(#arrival-glow)" />

          <g className="arrival-regions" fill="none">
            <rect x="155" y="176" width="220" height="350" rx="18" />
            <rect x="390" y="176" width="220" height="350" rx="18" />
            <rect x="625" y="176" width="220" height="350" rx="18" />
            <rect x="860" y="176" width="185" height="350" rx="18" />
          </g>

          <g className="arrival-guides" fill="none" stroke="#9aafc2" strokeWidth="1">
            <path d="M 188 348 H 1015" />
            <path d="M 265 238 V 470 M 500 238 V 470 M 735 238 V 470 M 950 238 V 470" />
          </g>

          <g className="arrival-threads" fill="none" stroke="#83a0ff" strokeWidth="1.5">
            <path d="M 120 150 C 245 145 255 260 330 345" />
            <path d="M 1065 130 C 990 175 930 260 735 345" />
            <path d="M 140 520 C 300 505 405 430 500 365" />
            <path d="M 1090 520 C 970 505 900 440 835 365" />
            <path d="M 430 110 C 440 220 480 280 500 345" />
            <path d="M 790 570 C 790 480 760 410 735 365" />
          </g>

          <g className="arrival-fragments">
            <circle className="arrival-fragment fragment-a" cx="330" cy="345" r="7" />
            <circle className="arrival-fragment fragment-b" cx="500" cy="365" r="7" />
            <circle className="arrival-fragment fragment-c" cx="735" cy="345" r="7" />
            <circle className="arrival-fragment fragment-d" cx="835" cy="365" r="7" />
            <circle className="arrival-fragment fragment-e" cx="265" cy="286" r="5" />
            <circle className="arrival-fragment fragment-f" cx="950" cy="418" r="5" />
            <circle className="arrival-fragment fragment-g" cx="500" cy="450" r="4" />
            <circle className="arrival-fragment fragment-h" cx="735" cy="270" r="4" />
          </g>

          <g className="arrival-work" fill="none">
            <rect className="arrival-work-bar work-a" x="410" y="310" width="118" height="18" rx="9" />
            <rect className="arrival-work-bar work-b" x="570" y="390" width="142" height="18" rx="9" />
            <rect className="arrival-work-bar work-c" x="790" y="310" width="112" height="18" rx="9" />
            <rect className="arrival-work-bar work-d" x="285" y="390" width="92" height="18" rx="9" />
          </g>

          <g className="arrival-fixed">
            <circle className="arrival-fixed-halo" cx="330" cy="348" r="38" />
            <circle className="arrival-fixed-ring" cx="330" cy="348" r="17" />
            <circle className="arrival-fixed-core" cx="330" cy="348" r="4" />
            <circle className="arrival-fixed-halo" cx="835" cy="348" r="38" />
            <circle className="arrival-fixed-ring" cx="835" cy="348" r="17" />
            <circle className="arrival-fixed-core" cx="835" cy="348" r="4" />
          </g>

          <path className="arrival-main-rail" d="M 185 348 H 1015" />
          <g className="arrival-ticks">
            {Array.from({ length: 25 }, (_, index) => (
              <path key={index} d={`M ${185 + index * 34.5} 340 V 356`} />
            ))}
          </g>
          <circle className="arrival-now" cx="600" cy="348" r="5" />
        </svg>
      </div>
      <button className="day-arrival-skip" type="button" onClick={() => setVisible(false)}>
        Skip intro <span aria-hidden="true">↗</span>
      </button>
    </div>
  );
}
