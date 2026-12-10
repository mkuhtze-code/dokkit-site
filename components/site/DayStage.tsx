'use client';

import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import DayBar from './DayBar';
import DayField from './DayField';
import { formatClock, formatMinutes, useDay } from './DayContext';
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
    label: 'Running',
    at: 0,
    kicker: 'The day, already running',
    lines: ['Work happens.', 'Make the day', 'make sense.'],
    body: 'It started before you opened this page. The work and the hours are already here.',
  },
  {
    id: 'lands',
    no: '02',
    label: 'Lands',
    at: 0.13,
    kicker: 'What arrives',
    lines: ['Everything lands', 'in one place.'],
    body: 'A quote, a site visit, a call you owe someone. They do not arrive sorted. Nothing here asks you to file them first.',
  },
  {
    id: 'holds',
    no: '03',
    label: 'Held',
    at: 0.28,
    kicker: 'Fixed time',
    lines: ['9:00 is 9:00.'],
    body: 'A site visit does not move because the list is full. It holds its place, and the rest of the day works around it.',
  },
  {
    id: 'fits',
    no: '04',
    label: 'Fits',
    at: 0.43,
    kicker: 'The rest finds room',
    lines: ['The rest', 'finds room.'],
    body: 'Flexible work packs into the time that is really left — not the time you wish you had. What is left over stays visible as space.',
  },
  {
    id: 'changes',
    no: '05',
    label: 'Changes',
    at: 0.58,
    kicker: 'Fixed time, all day',
    lines: ['14:00.', 'The day holds.'],
    body: 'The measure is on the day from the start. Nothing is booked halfway through the story, and nothing asks you to start again. Fixed time stays; the rest sits in the room that is left.',
  },
  {
    id: 'carry',
    no: '06',
    label: 'Carry',
    at: 0.74,
    kicker: 'Nothing disappears',
    lines: ['What does not fit', 'is not lost.'],
    body: 'It carries to tomorrow with its time still on it. Carried, not deleted. No score, no guilt, just the truth of the day.',
  },
  {
    id: 'tomorrow',
    no: '07',
    label: 'Tomorrow',
    at: 0.88,
    kicker: 'Tomorrow',
    lines: ['Tomorrow starts', 'with today.'],
    body: 'Durations, habits, what kept moving. The next day arrives a little closer to true, because this one was recorded honestly.',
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
      // The sticky stage is the height that stays on screen. window.innerHeight
      // grows when a phone hides its address bar, and that made the clock jump.
      const stageHeight = stageRef.current?.offsetHeight || window.innerHeight;
      const distance = track.offsetHeight - stageHeight;
      const next = distance > 0 ? Math.min(1, Math.max(0, -track.getBoundingClientRect().top / distance)) : 0;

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
  const anchors = layout.blocks.filter((block) => block.fixed);

  const annot = (() => {
    switch (chapter.id) {
      case 'lands':
        return {
          value: String(layout.blocks.length + layout.carried.length),
          unit: 'pieces',
          note: 'one picture, not a list',
        };
      case 'holds':
        return {
          value: String(anchors.length),
          unit: 'anchors',
          note: `${formatMinutes(anchors.reduce((total, block) => total + block.mins, 0))} held`,
        };
      case 'fits':
        return { value: formatMinutes(layout.used), unit: 'placed', note: `${formatMinutes(layout.spare)} spare` };
      case 'changes':
        return { value: '14:00', unit: 'already placed', note: 'fixed, like 9:00' };
      case 'carry':
        return { value: formatMinutes(carriedMinutes), unit: 'carried', note: 'not lost' };
      case 'tomorrow':
        return { value: '09:00', unit: 'tomorrow starts', note: 'with what today carried' };
      default:
        return { value: String(layout.blocks.length), unit: 'blocks', note: 'the whole day, at once' };
    }
  })();

  const seek = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const distance = track.offsetHeight - (stageRef.current?.offsetHeight || window.innerHeight);
    window.scrollTo({ top: track.offsetTop + CHAPTERS[index].at * distance + 2, behavior: 'smooth' });
  };

  const railStyle = { '--now': pct(clock), '--rail-visible': clock >= DAY_START ? 1 : 0 } as CSSProperties;

  return (
    <div className="day-track" ref={trackRef} data-phase={chapter.id}>
      <div className="day-stage" ref={stageRef}>
        <DayField
          progress={progress}
          intensity={0.2 + 0.8 * Math.min(1, progress / 0.3)}
          railFraction={narrow ? 0.56 : 0.6}
        />
        <DayBar />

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
            <div className="day-rail-now" aria-hidden="true">
              <span className="mono">{formatClock(clock)}</span>
            </div>

            {layout.gaps.map((gap) => {
              const style = { '--x': pct(gap.start), '--w': pct(gap.end) - pct(gap.start) } as CSSProperties;
              const gapMins = gap.end - gap.start;
              return (
                <span key={`${gap.start}-${gap.end}`} className="day-gap" style={style} aria-hidden="true">
                  {gapMins >= 45 ? <i>{formatMinutes(gapMins)} free</i> : null}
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

        {annot ? (
          <aside className="day-annot" aria-hidden="true">
            <p className="day-annot-value mono">{annot.value}</p>
            <p className="day-annot-unit mono">{annot.unit}</p>
            <p className="day-annot-note">{annot.note}</p>
          </aside>
        ) : null}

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

        <div className="day-readout">
          <div className="day-readout-clock">
            <span className="mono">{formatClock(clock)}</span>
            <i>{formatMinutes(Math.max(0, DAY_END - clock))} left in the day</i>
          </div>
          <p className="day-readout-load">
            <b>{formatMinutes(layout.used)}</b> placed of {formatMinutes(DAY_MINUTES)}
            {carriedMinutes ? (
              <span> · {formatMinutes(carriedMinutes)} to tomorrow</span>
            ) : (
              <span> · {formatMinutes(layout.spare)} spare</span>
            )}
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
          style={{ top: `calc((100% - 100svh) * ${entry.at})` }}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}
