'use client';

import { useEffect, useRef, useState } from 'react';
import { formatClock } from './DayContext';

type Tick = { time: string; label: string; ratio: number; minutes: number };

function toMinutes(time: string) {
  const [hours, minutes] = time.split(':').map(Number);
  return (Number.isFinite(hours) ? hours : 0) * 60 + (Number.isFinite(minutes) ? minutes : 0);
}

/**
 * A day instrument at the edge of the page: it reads where you are, fills as
 * you go, and jumps you to any moment. Desktop only; the spine remains the
 * scroll cue on small screens.
 */
export default function DayHud() {
  const momentsRef = useRef<HTMLElement[]>([]);
  const railRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const nowRef = useRef<HTMLSpanElement>(null);
  const [ticks, setTicks] = useState<Tick[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const spine = document.querySelector<HTMLElement>('.day-spine');
    if (!spine) return;

    const measure = () => {
      const moments = Array.from(spine.querySelectorAll<HTMLElement>('.moment'));
      momentsRef.current = moments;
      const start = spine.getBoundingClientRect().top + window.scrollY;
      const height = spine.offsetHeight || 1;

      setTicks(
        moments.map((moment) => {
          const top = moment.getBoundingClientRect().top + window.scrollY;
          const time = moment.querySelector('.moment-time')?.textContent?.trim() ?? '';
          return {
            time,
            label:
              moment.querySelector('.eyebrow')?.textContent?.replace(/\s+/g, ' ').trim() ?? '',
            ratio: Math.min(1, Math.max(0, (top - start + 24) / height)),
            minutes: toMinutes(time),
          };
        })
      );
    };

    measure();
    const settle = window.setTimeout(measure, 900);
    window.addEventListener('resize', measure);

    return () => {
      window.clearTimeout(settle);
      window.removeEventListener('resize', measure);
    };
  }, []);

  useEffect(() => {
    let frame = 0;
    let lastIndex = -1;
    let lastFill = -1;

    const update = () => {
      frame = 0;
      const moments = momentsRef.current;
      if (!moments.length) return;

      const line = window.innerHeight * 0.42;
      let index = 0;
      moments.forEach((moment, position) => {
        if (moment.getBoundingClientRect().top <= line + 32) index = position;
      });
      if (index !== lastIndex) {
        lastIndex = index;
        setActive(index);
      }

      // The day story owns its own progress (01–05); the moment rail steps
      // aside while a chapter is on screen instead of reading the wrong moment.
      const story = document.querySelector<HTMLElement>('.day-story-sequence');
      const nav = navRef.current;
      if (story && nav) {
        const rect = story.getBoundingClientRect();
        const inStory = rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2;
        if (nav.classList.contains('is-story') !== inStory) {
          nav.classList.toggle('is-story', inStory);
          nav.toggleAttribute('inert', inStory);
        }
      }

      const spine = moments[0]?.closest<HTMLElement>('.day-spine');
      if (!spine || !railRef.current) return;
      const rect = spine.getBoundingClientRect();
      const fill = Math.min(1, Math.max(0, (line - rect.top) / (rect.height || 1)));
      if (Math.abs(fill - lastFill) > 0.002) {
        lastFill = fill;
        railRef.current.style.setProperty('--hud-fill', fill.toFixed(3));
      }

      // The clock runs between moments rather than jumping at boundaries.
      const current = ticks[index];
      const next = ticks[index + 1];
      if (current && nowRef.current) {
        let minutes = current.minutes;
        if (next && next.ratio > current.ratio && fill > current.ratio) {
          const spill = Math.min(1, (fill - current.ratio) / (next.ratio - current.ratio));
          minutes = current.minutes + (next.minutes - current.minutes) * spill;
        }
        const text = formatClock(minutes);
        if (nowRef.current.textContent !== text) nowRef.current.textContent = text;
      }
    };

    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
    };
  }, [ticks]);

  const go = (index: number) => {
    const moment = momentsRef.current[index];
    if (!moment) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const top = moment.getBoundingClientRect().top + window.scrollY - 84;
    window.scrollTo({ top, behavior: calm ? 'auto' : 'smooth' });
  };

  const current = ticks[active];

  return (
    <nav className="day-hud" aria-label="Moments in the day" ref={navRef}>
      <div className="day-hud-readout">
        <span className="day-hud-now mono" ref={nowRef}>
          {current?.time ?? ''}
        </span>
        <span className="day-hud-where" key={current?.time}>
          {current?.label ?? 'Today'}
        </span>
      </div>
      <div className="day-hud-rail" ref={railRef}>
        <span className="day-hud-fill" aria-hidden="true" />
        {ticks.map((tick, index) => (
          <button
            key={`${tick.time}-${index}`}
            type="button"
            className={`day-hud-tick${index === active ? ' is-active' : ''}`}
            style={{ top: `${(tick.ratio * 100).toFixed(2)}%` }}
            onClick={() => go(index)}
            aria-label={`${tick.time} ${tick.label}`}
            aria-current={index === active ? 'location' : undefined}
          >
            <span className="day-hud-dot" aria-hidden="true" />
            <span className="day-hud-time mono">{tick.time}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
