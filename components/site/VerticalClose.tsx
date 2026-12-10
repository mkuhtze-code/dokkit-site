'use client';

import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { formatClock, formatMinutes, useDay } from './DayContext';
import { DAY_MINUTES, DAY_START, layoutDay } from './day-plan';

const PRINCIPLES = [
  [
    'Fixed time holds',
    'A visit at 9 does not move because the list is full. The day works around what is already true.',
  ],
  [
    'Nothing quietly disappears',
    'What cannot fit carries to tomorrow with its time still on it. Carried, not deleted.',
  ],
  [
    'The day is the source of truth',
    'Jobs, meetings and travel attach to the day. They do not become separate systems to maintain.',
  ],
] as const;

const pct = (minutes: number) => ((minutes - DAY_START) / DAY_MINUTES) * 100;
const HOURS = Array.from({ length: 10 }, (_, index) => DAY_START + index * 60);

/**
 * The same day, turned on its side. The close is a tall section with a pinned
 * stage: scroll down it and the clock runs from 09:00 to 18:00, the marker
 * walks down the rail, the blocks of the real day sit where they sit, and the
 * three principles arrive as the hours pass them.
 */
export default function VerticalClose() {
  const { items } = useDay();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [reading, setReading] = useState({ clock: DAY_START, step: 0 });

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      // The stage is what stays on screen. A phone address bar changes
      // window.innerHeight, so read the stage instead: no jump at the change.
      const stageHeight = stageRef.current?.offsetHeight || window.innerHeight;
      const travel = Math.max(1, rect.height - stageHeight);
      const next = Math.min(1, Math.max(0, -rect.top / travel));
      section.style.setProperty('--v', next.toFixed(4));
      const clock = Math.round((DAY_START + next * DAY_MINUTES) / 5) * 5;
      const step = Math.min(PRINCIPLES.length - 1, Math.floor(next * PRINCIPLES.length));
      setReading((current) =>
        current.clock === clock && current.step === step ? current : { clock, step }
      );
    };
    const request = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
    };
  }, []);

  const layout = useMemo(() => layoutDay(items), [items]);
  const carried = layout.carried.reduce((total, block) => total + block.mins, 0);
  const principle = PRINCIPLES[reading.step];

  return (
    <section className="day-vertical" ref={sectionRef} aria-label="The close, as a day">
      <div className="day-vertical-stage" ref={stageRef}>
        <div className="day-vertical-copy">
          <p className="day-vertical-kicker mono">
            The close
            <span>{formatClock(reading.clock)}</span>
          </p>
          <h2>Know what fits.</h2>
          <p className="day-vertical-lede">
            Dokkit is a day instrument for real work. Capture the mess once. See what fits the
            hours you have. Let what does not fit carry, with a reason.
          </p>
          <div className="day-vertical-note" key={principle[0]}>
            <p className="day-vertical-no mono">
              0{reading.step + 1}
              <i>of 03</i>
            </p>
            <h3>{principle[0]}</h3>
            <p>{principle[1]}</p>
          </div>
        </div>

        <div className="day-vertical-rail" aria-hidden="true">
          <span className="day-vertical-line" />
          {HOURS.map((minute) => (
            <span
              className={`day-vertical-hour${minute % 180 === 0 ? ' is-major' : ''}`}
              key={minute}
              style={{ '--y': pct(minute) } as CSSProperties}
            >
              <i>{minute % 180 === 0 ? formatClock(minute) : ''}</i>
            </span>
          ))}

          {layout.blocks.map((block) => (
            <span
              className={`day-vertical-block${block.fixed ? ' is-fixed' : ''}${
                block.mins < 45 ? ' is-short' : ''
              }`}
              key={block.id}
              style={
                {
                  '--y': pct(block.start),
                  '--h': Math.max(1.6, pct(block.end) - pct(block.start)),
                } as CSSProperties
              }
            >
              <b>{block.title}</b>
              <i className="mono">{formatMinutes(block.mins)}</i>
            </span>
          ))}

          {layout.carried.length ? (
            <span
              className="day-vertical-block is-carried"
              style={{ '--y': 100, '--h': 0 } as CSSProperties}
            >
              <b>→ tomorrow</b>
              <i className="mono">{formatMinutes(carried)}</i>
            </span>
          ) : null}

          <span className="day-vertical-now">
            <b className="mono">{formatClock(reading.clock)}</b>
            <i />
          </span>
        </div>
      </div>
    </section>
  );
}
