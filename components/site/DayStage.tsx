'use client';

import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import CapacityRing from './CapacityRing';
import DayField from './DayField';
import { formatClock, formatMinutes, useDay } from './DayContext';
import { capacityFromLayout } from './day-capacity';
import { DAY_END, DAY_MINUTES, DAY_START, layoutDay, type DayLayout } from './day-plan';

type Chapter = {
  id: string;
  no: string;
  label: string;
  at: number;
  kicker: string;
  lines: string[];
  body: string;
};

const CHAPTERS: Chapter[] = [
  {
    id: 'arrive',
    no: '01',
    label: 'Capture',
    at: 0,
    kicker: 'The day, already running',
    lines: ['Work happens.', 'Make the day', 'make sense.'],
    body: 'It started before you opened this page. The work and the hours are already here. A quote, a site visit, a call you owe someone — they do not arrive sorted. Nothing here asks you to file them first.',
  },
  {
    id: 'holds',
    no: '02',
    label: 'Holds',
    at: 0.35,
    kicker: 'Fixed time, all day',
    lines: ['9:00 is 9:00.', 'The rest finds room.'],
    body: 'Fixed time holds: a site visit does not move because the list is full, and 14:00 holds too. The measure is on the day from the start: nothing is booked halfway, and nothing asks you to start again. Flexible work packs into the time really left — not the time you wish you had — and what is left over stays visible as space.',
  },
  {
    id: 'tomorrow',
    no: '03',
    label: 'Carry',
    at: 0.7,
    kicker: 'Nothing disappears',
    lines: ['What does not fit', 'is not lost.'],
    body: 'It carries to tomorrow with its time still on it. Carried, not deleted. No score, no guilt, just the truth of the day. Durations, habits, what kept moving: the next day arrives a little closer to true, because this one was recorded honestly.',
  },
];

const pct = (minutes: number) => ((minutes - DAY_START) / DAY_MINUTES) * 100;

type TomorrowRow = { time: string; title: string; note: string };

/** What today hands to tomorrow, taken from the day itself. */
function tomorrowRows(layout: DayLayout): TomorrowRow[] {
  const rows: TomorrowRow[] = [];
  layout.carried.slice(0, 2).forEach((block) => {
    rows.push({ time: '09:00', title: block.title, note: 'carried — first in tomorrow' });
  });
  layout.blocks
    .filter((block) => block.fixed)
    .slice(0, 2)
    .forEach((block) => {
      rows.push({ time: formatClock(block.start), title: block.title, note: 'holds, as today' });
    });
  const longest = [...layout.blocks]
    .filter((block) => !block.fixed)
    .sort((a, b) => b.mins - a.mins)[0];
  if (longest) {
    rows.push({ time: formatClock(longest.start), title: longest.title, note: 'learned — runs long' });
  }
  return rows;
}

function clockAt(progress: number) {
  const t = Math.min(1, Math.max(0, (progress - 0.04) / 0.9));
  return Math.round((9 * 60 + 30 + t * 8.5 * 60) / 5) * 5;
}

function chapterAt(progress: number) {
  let index = 0;
  CHAPTERS.forEach((chapter, position) => {
    if (progress + 0.0015 >= chapter.at) index = position;
  });
  return index;
}

export default function DayStage() {
  const { items } = useDay();
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLElement | null>(null);
  const narrowRef = useRef(false);

  // Scroll is read every frame, but the stage only redraws when the clock
  // reaches a new five minutes or the chapter changes. Everything else on the
  // rail is DOM and CSS, so a phone is not asked to rebuild the day 800 times.
  const [reading, setReading] = useState(() => ({ clock: clockAt(0), index: 0 }));
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const track = trackRef.current;
      if (!track) return;
      // The sticky stage is the height that stays on screen below the shared
      // bar. Measure from the scroll position where the track starts.
      const stage = stageRef.current;
      const stageHeight = stage?.offsetHeight || window.innerHeight;
      const stickyTop = stage ? Number.parseFloat(window.getComputedStyle(stage).top) || 0 : 0;
      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      const startScroll = trackTop - stickyTop;
      const distance = track.offsetHeight - stageHeight;
      const scrolled = window.scrollY - startScroll;
      const next = distance > 0 ? Math.min(1, Math.max(0, scrolled / distance)) : 0;

      // The strip is a window on the day. Move it with the scroll, every frame,
      // so the day slides smoothly instead of stepping once every five minutes.
      const rail = railRef.current;
      if (narrowRef.current && rail) {
        if (!stripRef.current) stripRef.current = rail.querySelector<HTMLElement>('.day-rail-track');
        const strip = stripRef.current;
        if (strip) rail.scrollLeft = next * strip.offsetWidth;
      }

      const clock = clockAt(next);
      const index = chapterAt(next);
      setReading((current) =>
        current.clock === clock && current.index === index ? current : { clock, index }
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

  useEffect(() => {
    const query = window.matchMedia('(max-width: 860px)');
    const sync = () => {
      narrowRef.current = query.matches;
      setNarrow(query.matches);
    };
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  const chapterIndex = reading.index;
  const chapter = CHAPTERS[chapterIndex];
  const clock = reading.clock;
  // The field needs only a coarse progress, and the clock already carries it.
  const progress = Math.min(1, Math.max(0, 0.04 + ((clock - 570) / 510) * 0.9));

  const layout = useMemo(() => layoutDay(items), [items]);
  const carriedMinutes = layout.carried.reduce((total, block) => total + block.mins, 0);
  const capacity = capacityFromLayout(layout);

  const seek = (index: number) => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;
    const stickyTop = Number.parseFloat(window.getComputedStyle(stage).top) || 0;
    const distance = track.offsetHeight - (stage.offsetHeight || window.innerHeight);
    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    const startScroll = trackTop - stickyTop;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: startScroll + CHAPTERS[index].at * distance + 2,
      behavior: reduced ? 'auto' : 'smooth',
    });
  };

  const railStyle = { '--now': pct(clock), '--rail-visible': clock >= DAY_START ? 1 : 0 } as CSSProperties;

  return (
    <div className="day-track" ref={trackRef} data-phase={chapter.id}>
      <div className="day-stage" ref={stageRef}>
        <DayField
          progress={progress}
          intensity={0.2 + 0.8 * Math.min(1, progress / 0.3)}
          railFraction={narrow ? 0.72 : 0.74}
        />

        <div className="day-copy" aria-live="polite">
          <p className="day-kicker mono">
            <span>{chapter.no}</span>
            {chapter.kicker}
          </p>
          <h1 className="day-title" key={`${chapter.id}-title`}>
            {chapter.lines.map((line, index) => (
              <span key={line} style={{ '--line': index } as CSSProperties}>
                {line}
              </span>
            ))}
          </h1>
          <p className="day-body" key={`${chapter.id}-body`}>
            {chapter.body}
          </p>
        </div>

        <section className="today-panel" aria-label="Today context">
          <div className="today-hero">
            <div className="today-hero-copy">
              <p className="today-hero-kicker mono">Workday</p>
              <h2 className="today-hero-title">Today</h2>
              <p className="today-hero-read">{capacity.read}</p>
            </div>
            <CapacityRing
              className="today-hero-ring"
              progress={capacity.progress}
              state={capacity.state}
              label={capacity.ringLabel}
            />
          </div>

          <div className="today-runway" data-runway-state={capacity.state} aria-hidden="true">
            <span style={{ width: `${Math.round(capacity.progress * 100)}%` }} />
          </div>

          <div className="today-metrics" aria-label="Committed demand and remaining workday time">
            <div className="today-metric">
              <span>Committed</span>
              <strong>{formatMinutes(capacity.committedMinutes)}</strong>
            </div>
            <div className="today-metric">
              <span>Workday left</span>
              <strong>{formatMinutes(capacity.workdayLeftMinutes)}</strong>
            </div>
            {capacity.carriedMinutes > 0 ? (
              <div className="today-metric today-metric--carry">
                <span>To tomorrow</span>
                <strong>{formatMinutes(capacity.carriedMinutes)}</strong>
              </div>
            ) : null}
          </div>

          <div className="day-rail" ref={railRef} style={railStyle}>
            <div className="day-rail-track">
              <div className="day-rail-hours" aria-hidden="true">
                {Array.from({ length: 10 }, (_, index) => DAY_START + index * 60).map((minute) => (
                  <span
                    key={minute}
                    style={{ '--x': pct(minute) } as CSSProperties}
                    className={minute % 180 === 0 ? 'is-major' : ''}
                  >
                    <i />
                    {minute % 180 === 0 ? formatClock(minute) : ''}
                  </span>
                ))}
              </div>
              <div className="day-rail-line" aria-hidden="true" />
              <div className="day-rail-now" aria-hidden="true" />

              {layout.gaps.map((gap) => {
                const gapMins = gap.end - gap.start;
                // A gap too small for its label would render as an empty band.
                if (gapMins < 45) return null;
                const style = { '--x': pct(gap.start), '--w': pct(gap.end) - pct(gap.start) } as CSSProperties;
                return (
                  <span key={`${gap.start}-${gap.end}`} className="day-gap" style={style} aria-hidden="true">
                    <i>{formatMinutes(gapMins)} free</i>
                  </span>
                );
              })}

              {layout.blocks.map((block) => {
                const style = {
                  '--x': pct(block.start),
                  '--w': Math.max(1.2, pct(block.end) - pct(block.start)),
                } as CSSProperties;

                if (block.fixed) {
                  return (
                    <div
                      key={block.id}
                      className="day-block is-fixed"
                      style={style}
                      title={`${block.title} · ${formatClock(block.start)} — fixed`}
                    >
                      <span className="day-block-stem" aria-hidden="true" />
                      <span className="day-block-ring" aria-hidden="true" />
                      <span className="day-block-time mono">{formatClock(block.start)}</span>
                      <span className="day-block-title">{block.title}</span>
                      <span className="day-block-meta mono">{formatMinutes(block.mins)} held</span>
                    </div>
                  );
                }

                return (
                  <div key={block.id} className="day-block is-flex" style={style}>
                    <span className="day-block-time mono">{formatClock(block.start)}</span>
                    <span className="day-block-title">{block.title}</span>
                    <span className="day-block-meta mono">{formatMinutes(block.mins)}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="day-carry">
            <p className="day-carry-label mono">
              <span aria-hidden="true">↧</span> To tomorrow
              <i>{carriedMinutes ? formatMinutes(carriedMinutes) : 'nothing yet'}</i>
            </p>
            <ul>
              {layout.carried.map((block) => (
                <li key={block.id}>
                  <span className="mono">{formatMinutes(block.mins)}</span>
                  {block.title}
                </li>
              ))}
            </ul>
          </div>

          {chapter.id === 'tomorrow' ? (
            <div className="day-tomorrow">
              <p className="day-tomorrow-label mono">Tomorrow · shaped by today</p>
              <ul>
                {tomorrowRows(layout).map((row) => (
                  <li key={`${row.title}-${row.note}`}>
                    <span className="mono">{row.time}</span>
                    <b>{row.title}</b>
                    <i>{row.note}</i>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>

        <div className="day-readout">
          <div className="day-readout-clock">
            <span className="mono">{formatClock(clock)}</span>
            <i>{formatMinutes(Math.max(0, DAY_END - clock))} left in the day</i>
          </div>
          <p className="day-readout-load">
            <b>Committed {formatMinutes(capacity.committedMinutes)}</b> · Workday left {formatMinutes(capacity.workdayLeftMinutes)}
            {carriedMinutes ? (
              <span> · {formatMinutes(carriedMinutes)} to tomorrow</span>
            ) : null}
          </p>
          <div className="day-pips" role="group" aria-label="Chapters">
            {CHAPTERS.map((entry, index) => (
              <button
                key={entry.id}
                type="button"
                className={index === chapterIndex ? 'is-active' : index < chapterIndex ? 'is-done' : ''}
                onClick={() => seek(index)}
                aria-label={`Chapter ${entry.no}: ${entry.label}`}
                aria-current={index === chapterIndex ? 'step' : undefined}
              >
                <i />
                <span>{entry.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="day-day-badge">Sample day · fixed schedule</div>
      </div>

      {CHAPTERS.map((entry) => (
        <span
          key={entry.id}
          id={entry.id}
          className="day-anchor"
          style={{ top: `calc((100% - 100svh + var(--site-bar-h)) * ${entry.at})` }}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}
