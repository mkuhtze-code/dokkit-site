'use client';

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import DayBar from './DayBar';
import DayField from './DayField';
import { formatClock, formatMinutes, useDay, type DayItem } from './DayContext';
import {
  DAY_END,
  DAY_MINUTES,
  DAY_START,
  hitsFixed,
  layoutDay,
  type DayBlock,
  type DayLayout,
} from './day-plan';

/** 14:00. The call that makes the rest of the day re-solve. */
const THE_CALL: DayItem = {
  id: 'call-henderson-measure',
  title: 'Henderson measure',
  mins: 90,
  period: 'afternoon',
  fixed: true,
  fixedLabel: '2:00pm',
};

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
    body: 'It started before you opened this page. Dokkit holds the work, the commitments and the hours you actually have — one picture, not another list.',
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
    kicker: 'Then it changes',
    lines: ['14:00.', 'The phone rings.'],
    body: 'A measure gets booked. The day re-solves around it, without asking you to start again. Drag a block into a gap, or push it past an anchor.',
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

const SUGGESTIONS = ['Site visit at 9', 'Finish the quote', 'Call Michael', 'Invoice run'];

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
  const { items, isSample, addText, removeItem, reset } = useDay();
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLElement | null>(null);
  const narrowRef = useRef(false);
  const selectedRef = useRef<string | null>(null);
  // A finger on the strip wins over the scroll for a moment, so a swipe to
  // look around is not snapped back under the hand.
  const holdRef = useRef(0);
  const dragRef = useRef<{ id: string; start: number; origin: number; width: number; mins: number } | null>(null);
  const targetRef = useRef(0);

  // Scroll is read every frame, but the stage only redraws when the clock
  // reaches a new five minutes or the chapter changes. Everything else on the
  // rail is DOM and CSS, so a phone is not asked to rebuild the day 800 times.
  const progressRef = useRef(0);
  const [reading, setReading] = useState(() => ({ clock: clockAt(0), index: 0 }));
  const [narrow, setNarrow] = useState(false);
  const [overrides, setOverrides] = useState<Record<string, number>>({});
  const [drag, setDrag] = useState<{ id: string; start: number } | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [rejected, setRejected] = useState<string | null>(null);
  const [notice, setNotice] = useState('');
  const [draft, setDraft] = useState('');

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
      if (narrowRef.current && rail && !selectedRef.current && performance.now() > holdRef.current) {
        if (!stripRef.current) stripRef.current = rail.querySelector<HTMLElement>('.day-rail-track');
        const strip = stripRef.current;
        if (strip) rail.scrollLeft = next * strip.offsetWidth;
      }

      progressRef.current = next;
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

  useEffect(() => {
    selectedRef.current = selected;
  }, [selected]);

  // A touch on the strip pauses the automatic centring, then lets it go.
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const hold = () => {
      holdRef.current = performance.now() + 1500;
    };
    rail.addEventListener('pointerdown', hold, { passive: true });
    rail.addEventListener('pointerup', hold, { passive: true });
    rail.addEventListener('pointercancel', hold, { passive: true });
    return () => {
      rail.removeEventListener('pointerdown', hold);
      rail.removeEventListener('pointerup', hold);
      rail.removeEventListener('pointercancel', hold);
    };
  }, []);

  const chapterIndex = reading.index;
  const chapter = CHAPTERS[chapterIndex];
  const clock = reading.clock;
  // The field needs only a coarse progress, and the clock already carries it.
  const progress = Math.min(1, Math.max(0, 0.04 + ((clock - 570) / 510) * 0.9));
  const withCall = chapterIndex >= 4 && isSample;

  const dayItems = useMemo(() => (withCall ? [...items, THE_CALL] : items), [items, withCall]);
  const layout = useMemo(() => layoutDay(dayItems, overrides), [dayItems, overrides]);
  const carriedMinutes = layout.carried.reduce((total, block) => total + block.mins, 0);
  // A pointer drags. A finger taps a block, then a gap or the arrows.
  const canDrag = chapterIndex >= 3 && !narrow;
  const canSelect = chapterIndex >= 3 && narrow && chapter.id !== 'tomorrow';
  const selectedBlock = canSelect
    ? layout.blocks.find((block) => block.id === selected && !block.fixed) ?? null
    : null;

  const anchors = layout.blocks.filter((block) => block.fixed);
  const annot = (() => {
    switch (chapter.id) {
      case 'lands':
        return { value: String(layout.blocks.length + layout.carried.length), unit: 'pieces', note: 'no order yet' };
      case 'holds':
        return {
          value: String(anchors.length),
          unit: 'anchors',
          note: `${formatMinutes(anchors.reduce((total, block) => total + block.mins, 0))} held`,
        };
      case 'fits':
        return { value: formatMinutes(layout.used), unit: 'placed', note: `${formatMinutes(layout.spare)} spare` };
      case 'changes':
        return { value: String(layout.blocks.length), unit: 'blocks', note: 'the day re-solved' };
      case 'carry':
        return { value: formatMinutes(carriedMinutes), unit: 'carried', note: 'not lost' };
      case 'tomorrow':
        return { value: '09:00', unit: 'tomorrow starts', note: 'with what today carried' };
      default:
        return { value: formatMinutes(DAY_MINUTES), unit: 'ahead', note: 'nothing claimed yet' };
    }
  })();

  const reject = (id: string, message: string) => {
    setRejected(id);
    setNotice(message);
    window.setTimeout(() => setRejected((current) => (current === id ? null : current)), 620);
  };

  // On a phone the rail is a strip that slides. Keep the moved block in view
  // so the reader sees where it went.
  const revealBlock = (id: string) => {
    const rail = railRef.current;
    const element = rail?.querySelector<HTMLElement>(`[data-block="${id}"]`);
    if (!rail || !element || rail.scrollWidth <= rail.clientWidth + 8) return;
    const railBox = rail.getBoundingClientRect();
    const box = element.getBoundingClientRect();
    rail.scrollTo({ left: rail.scrollLeft + box.left + box.width / 2 - (railBox.left + rail.clientWidth / 2), behavior: 'smooth' });
  };

  // Scroll the strip so the block in hand and the nearest gap that can take it
  // are on screen. On a phone the day is wider than the viewport, so the
  // answer is often off screen after the tap.
  const revealSelection = (id: string) => {
    const rail = railRef.current;
    const block = rail?.querySelector<HTMLElement>(`[data-block="${id}"]`);
    if (!rail || !block || rail.scrollWidth <= rail.clientWidth + 8) return;
    const railBox = rail.getBoundingClientRect();
    const blockBox = block.getBoundingClientRect();
    let left = blockBox.left;
    let right = blockBox.right;
    const gaps = Array.from(rail.querySelectorAll<HTMLElement>('.day-gap.is-target'));
    const nearest = gaps.sort(
      (a, b) =>
        Math.abs(a.getBoundingClientRect().left - blockBox.left) - Math.abs(b.getBoundingClientRect().left - blockBox.left)
    )[0];
    if (nearest) {
      const gapBox = nearest.getBoundingClientRect();
      const unionLeft = Math.min(left, gapBox.left);
      const unionRight = Math.max(right, gapBox.right);
      if (unionRight - unionLeft <= rail.clientWidth - 32) {
        left = unionLeft;
        right = unionRight;
      } else {
        left = gapBox.left;
        right = gapBox.right;
      }
    }
    rail.scrollBy({ left: (left + right) / 2 - (railBox.left + rail.clientWidth / 2), behavior: 'smooth' });
  };

  // A move only fails at an anchor. Flexible work in the way is pushed later,
  // so a drop always lands where the reader put it.
  const tryStart = (block: DayBlock, start: number) => {
    if (start === block.start) {
      setNotice(`${block.title} already sits at ${formatClock(start)}.`);
      return;
    }
    if (hitsFixed(layout, block, start)) {
      reject(block.id, `${formatClock(start)} is held. Fixed time does not move.`);
      return;
    }
    setOverrides((current) => ({ ...current, [block.id]: start }));
    setNotice(`${block.title} moved to ${formatClock(start)}. The rest of the day re-solved.`);
    // Wait for the rail to redraw at the new time before scrolling to it.
    if (narrow) {
      window.setTimeout(() => {
        // Let the strip finish its own slide before the scroll takes it back.
        holdRef.current = performance.now() + 2200;
        revealBlock(block.id);
      }, 120);
    }
  };

  const selectBlock = (block: DayBlock) => {
    if (!canSelect) return;
    if (selected === block.id) {
      setSelected(null);
      setNotice('Put down. Nothing moved.');
      return;
    }
    setSelected(block.id);
    setNotice(`${block.title} picked up. Tap where it should go, or step it with the arrows.`);
    window.setTimeout(() => revealSelection(block.id), 60);
  };

  // Where a block would really land if the reader drops it at `wanted`: the
  // spot itself, or the far side of the anchor in the way. Null when the hours
  // left cannot hold it at all.
  const dropStart = (block: DayBlock, wanted: number): number | null => {
    const anchorAt = (start: number) =>
      layout.blocks.find(
        (other) =>
          other.fixed && other.id !== block.id && start < other.end && start + block.mins > other.start
      ) ?? null;
    // A drop late in the day still has to fit before the day ends.
    const start = Math.min(Math.max(wanted, DAY_START), DAY_END - block.mins);
    const clash = anchorAt(start);
    if (!clash) return start;
    for (const candidate of [clash.end, clash.start - block.mins]) {
      if (candidate < DAY_START || candidate + block.mins > DAY_END) continue;
      if (!anchorAt(candidate)) return candidate;
    }
    return null;
  };

  const placeInGap = (block: DayBlock, gapStart: number) => {
    const start = dropStart(block, gapStart);
    if (start === null) {
      reject(block.id, `The hours left do not hold ${formatMinutes(block.mins)}. Step it with the arrows.`);
      return;
    }
    tryStart(block, start);
  };

  // Every place a block can actually go. A gap too short for it still offers
  // the far side of the anchor, because the work in the way moves.
  const dropTargets: { start: number; mins: number; landing: number }[] = [];
  if (selectedBlock) {
    const offer = (start: number, mins: number) => {
      const landing = dropStart(selectedBlock, start);
      if (landing === null || landing === selectedBlock.start) return;
      if (dropTargets.some((target) => target.landing === landing)) return;
      dropTargets.push({ start, mins, landing });
    };
    layout.gaps.forEach((gap) => offer(gap.start, gap.end - gap.start));
    layout.blocks.filter((block) => block.fixed).forEach((block) => offer(block.end, 45));
    dropTargets.sort((a, b) => a.start - b.start);
  }

  const onPointerDown = (event: ReactPointerEvent<HTMLElement>, block: DayBlock) => {
    if (!canDrag || block.fixed) return;
    const rail = railRef.current;
    if (!rail) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      id: block.id,
      start: block.start,
      origin: event.clientX,
      width: rail.getBoundingClientRect().width,
      mins: block.mins,
    };
    targetRef.current = block.start;
    setDrag({ id: block.id, start: block.start });
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    const state = dragRef.current;
    if (!state) return;
    const delta = ((event.clientX - state.origin) / Math.max(1, state.width)) * DAY_MINUTES;
    const snapped = Math.round((state.start + delta) / 15) * 15;
    const clamped = Math.min(DAY_END - state.mins, Math.max(DAY_START, snapped));
    targetRef.current = clamped;
    setDrag({ id: state.id, start: clamped });
  };

  const endDrag = (block: DayBlock) => {
    if (!dragRef.current) return;
    const target = targetRef.current;
    dragRef.current = null;
    setDrag(null);
    tryStart(block, target);
  };

  // Arrow keys walk to the next place the block actually fits, so a reader
  // never presses a key and gets nothing.
  const nudge = (block: DayBlock, direction: -1 | 1) => {
    const next = block.start + direction * 15;
    if (next < DAY_START || next + block.mins > DAY_END) {
      reject(block.id, direction > 0 ? 'No room later today.' : 'No room earlier today.');
      return;
    }
    tryStart(block, next);
  };

  const seek = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const distance = track.offsetHeight - (stageRef.current?.offsetHeight || window.innerHeight);
    window.scrollTo({ top: track.offsetTop + CHAPTERS[index].at * distance + 2, behavior: 'smooth' });
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    addText(text);
    setDraft('');
    setNotice('Placed on the day. Watch the rail answer.');
  };

  const onBlockKey = (event: KeyboardEvent<HTMLButtonElement>, block: DayBlock) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      nudge(block, 1);
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      nudge(block, -1);
    }
    if (event.key === 'Backspace' || event.key === 'Delete') {
      event.preventDefault();
      removeItem(block.id);
      setNotice(`${block.title} taken off the day.`);
    }
  };

  const railStyle = { '--now': pct(clock), '--rail-visible': clock >= DAY_START ? 1 : 0 } as CSSProperties;

  return (
    <div className="day-track" ref={trackRef} data-phase={chapter.id} data-selecting={selectedBlock ? 'true' : 'false'}>
      <div className="day-stage" ref={stageRef}>
        <DayField progress={progress} intensity={0.2 + 0.8 * Math.min(1, progress / 0.3)} railFraction={narrow ? 0.56 : 0.6} accent={isSample ? 'sample' : 'yours'} />
        <DayBar />

        <div className="day-copy" aria-live="polite">
          <p className="day-kicker mono">
            <span>{chapter.no}</span>
            {chapter.kicker}
          </p>
          <h1 className="day-title" key={`${chapter.id}-title`}>
            {(chapter.id === 'changes' && !isSample
              ? ['Move it.', 'The day answers.']
              : chapter.lines
            ).map((line, index) => (
              <span key={line} style={{ '--line': index } as CSSProperties}>
                {line}
              </span>
            ))}
          </h1>
          <p className="day-body" key={`${chapter.id}-body`}>
            {chapter.id === 'changes' && !isSample
              ? 'Drag a block into a gap, or push it past an anchor. Fixed time holds. The rest re-solves around what you decide.'
              : chapter.body}
          </p>
          {chapterIndex >= 3 &&
            (selectedBlock ? (
              <div className="day-move">
                <p className="day-move-name">
                  <b>{selectedBlock.title}</b>
                  <span className="mono">
                    {formatMinutes(selectedBlock.mins)} · from {formatClock(selectedBlock.start)}
                  </span>
                </p>
                <div className="day-move-keys">
                  <button type="button" onClick={() => nudge(selectedBlock, -1)} aria-label={`Move ${selectedBlock.title} earlier`}>
                    ← Earlier
                  </button>
                  <button type="button" onClick={() => nudge(selectedBlock, 1)} aria-label={`Move ${selectedBlock.title} later`}>
                    Later →
                  </button>
                  <button type="button" className="day-move-done" onClick={() => setSelected(null)}>
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <p className="day-hint mono">
                {narrow ? 'Tap a block to move it · swipe to look around' : 'Drag a block · ← → to nudge · ⌫ to remove'}
              </p>
            ))}
        </div>

        <div className="day-rail" ref={railRef} style={railStyle}>
          <div className="day-rail-track">
          <div className="day-rail-hours" aria-hidden="true">
            {Array.from({ length: 10 }, (_, index) => DAY_START + index * 60).map((minute) => (
              <span key={minute} style={{ '--x': pct(minute) } as CSSProperties} className={minute % 180 === 0 ? 'is-major' : ''}>
                <i />
                {minute % 180 === 0 ? formatClock(minute) : ''}
              </span>
            ))}
          </div>
          <div className="day-rail-line" aria-hidden="true" />
          <div className="day-rail-now" aria-hidden="true">
            <span className="mono">{formatClock(clock)}</span>
          </div>

          {selectedBlock
            ? dropTargets.map((target) => {
                const style = {
                  '--x': pct(target.start),
                  '--w': Math.max(1.6, (target.mins / DAY_MINUTES) * 100),
                } as CSSProperties;
                const label =
                  target.landing === target.start
                    ? `place at ${formatClock(target.landing)}`
                    : `shift to ${formatClock(target.landing)}`;
                return (
                  <button
                    key={`${target.start}-${target.landing}`}
                    type="button"
                    className="day-gap is-target"
                    style={style}
                    onClick={() => placeInGap(selectedBlock, target.start)}
                    aria-label={`Put ${selectedBlock.title} at ${formatClock(target.landing)}`}
                  >
                    <i>{target.mins >= 45 ? label : 'place'}</i>
                  </button>
                );
              })
            : layout.gaps.map((gap) => {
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
            const isDragging = drag?.id === block.id;
            const shownStart = isDragging && drag ? drag.start : block.start;
            // Only an anchor refuses a drop; flexible work moves out of the way.
            const invalid = isDragging && drag ? hitsFixed(layout, block, drag.start) : false;

            if (block.fixed) {
              return (
                <div
                  key={block.id}
                  className="day-block is-fixed"
                  style={style}
                  data-block={block.id}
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
              <button
                key={block.id}
                type="button"
                data-block={block.id}
                className={`day-block is-flex${isDragging ? ' is-dragging' : ''}${invalid ? ' is-invalid' : ''}${rejected === block.id ? ' is-rejected' : ''}${selectedBlock?.id === block.id ? ' is-selected' : ''}`}
                style={style}
                onPointerDown={(event) => onPointerDown(event, block)}
                onPointerMove={onPointerMove}
                onPointerUp={() => endDrag(block)}
                onPointerCancel={() => endDrag(block)}
                onClick={() => selectBlock(block)}
                onKeyDown={(event) => onBlockKey(event, block)}
                aria-pressed={canSelect ? selectedBlock?.id === block.id : undefined}
                aria-label={`${block.title}, ${formatMinutes(block.mins)}, from ${formatClock(block.start)}. ${narrow ? 'Tap to move it.' : 'Move with arrow keys.'}`}
              >
                <span className="day-block-time mono">{formatClock(shownStart)}</span>
                <span className="day-block-title">{block.title}</span>
                <span className="day-block-meta mono">{formatMinutes(block.mins)}</span>
              </button>
            );
          })}

          </div>
        </div>

        {chapter.id === 'arrive' ? (
          <p className="day-open mono" aria-hidden="true">
            <b>{formatMinutes(DAY_MINUTES)}</b> ahead · nothing claimed yet
          </p>
        ) : null}

        <div className="day-carry" data-empty={layout.carried.length === 0}>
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

        <form className="day-add" onSubmit={submit}>
          <label className="mono" htmlFor="day-add-input">
            What&apos;s on
          </label>
          <div className="day-add-field">
            <span aria-hidden="true">›</span>
            <input
              id="day-add-input"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder={isSample ? 'try it — site visit at 9, invoice run, call Michael' : 'add the next thing'}
              autoComplete="off"
              enterKeyHint="done"
            />
            <button type="submit" disabled={!draft.trim()}>
              Place it
            </button>
          </div>
          <div className="day-add-chips">
            {SUGGESTIONS.map((suggestion) => (
              <button key={suggestion} type="button" onClick={() => addText(suggestion)}>
                + {suggestion}
              </button>
            ))}
            {!isSample && (
              <button type="button" className="day-add-reset" onClick={reset}>
                clear
              </button>
            )}
          </div>
        </form>

        <div className="day-readout">
          <div className="day-readout-clock">
            <span className="mono">{formatClock(clock)}</span>
            <i>{formatMinutes(Math.max(0, DAY_END - clock))} left in the day</i>
          </div>
          <p className="day-readout-load">
            {chapter.id === 'arrive' ? (
              <>
                <b>{formatMinutes(DAY_MINUTES)}</b> ahead <span>· nothing claimed yet</span>
              </>
            ) : (
              <>
                <b>{formatMinutes(layout.used)}</b> placed of {formatMinutes(DAY_MINUTES)}
                {carriedMinutes ? (
                  <span> · {formatMinutes(carriedMinutes)} to tomorrow</span>
                ) : (
                  <span> · {formatMinutes(layout.spare)} spare</span>
                )}
              </>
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

        <p className="day-notice" role="status">
          {notice}
        </p>

        <div className="day-day-badge" data-yours={!isSample}>
          {isSample ? 'Sample day — yours replaces it' : 'Your day, kept'}
        </div>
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
