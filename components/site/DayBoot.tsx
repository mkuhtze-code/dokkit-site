'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import DokkitMark from './DokkitMark';

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const LINES = [
  { time: '06:58', text: 'waking the day' },
  { time: '06:59', text: 'reading what is fixed' },
  { time: '07:00', text: 'holding what can move' },
];

/**
 * The day opening: a short, skippable curtain that runs once per session and
 * clears itself with CSS even if the JavaScript never arrives.
 */
export default function DayBoot() {
  const [gone, setGone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (!rootRef.current) return;

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (calm || window.location.hash) {
      setGone(true);
      return;
    }

    try {
      if (sessionStorage.getItem('dokkit-day-open')) {
        setGone(true);
        return;
      }
      sessionStorage.setItem('dokkit-day-open', '1');
    } catch {
      // Private mode: the CSS animation still lifts the curtain.
    }
  }, []);

  if (gone) return null;

  return (
    <div
      ref={rootRef}
      className="day-boot"
      aria-hidden="true"
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) setGone(true);
      }}
    >
      <div className="day-boot-inner">
        <p className="day-boot-brand mono">
          <DokkitMark decorative />
          Dokkit
          <span>day instrument</span>
        </p>
        <ul className="day-boot-lines">
          {LINES.map((line, index) => (
            <li key={line.text} style={{ animationDelay: `${260 + index * 220}ms` }}>
              <span className="day-boot-time mono">{line.time}</span>
              {line.text}
            </li>
          ))}
        </ul>
        <p className="day-boot-rule">
          <span />
        </p>
        <p className="day-boot-note mono">What&apos;s on today?</p>
      </div>
    </div>
  );
}
