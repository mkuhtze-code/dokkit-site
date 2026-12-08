'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const chapters = [
  {
    id: 'capture',
    eyebrow: '01 / Capture',
    title: 'The day starts scattered.',
    body: 'Work arrives from everywhere: a call, a site visit, a message, something you promised to finish. Get it out of your head without having to organise it first.',
    signal: 'INCOMING WORK',
    metric: '05 signals',
  },
  {
    id: 'understand',
    eyebrow: '02 / Understand',
    title: 'The pieces become a picture.',
    body: 'Separate tasks, fixed commitments and the work around them. Keep the context connected instead of flattening everything into another list.',
    signal: 'CONTEXT CONNECTED',
    metric: '04 periods',
  },
  {
    id: 'fit',
    eyebrow: '03 / Fit',
    title: 'Give the day a shape that holds.',
    body: 'Fixed time stays fixed. Flexible work finds the room that remains. The day becomes legible without pretending every minute is available.',
    signal: 'AVAILABLE TIME',
    metric: '02h 15m held',
  },
  {
    id: 'adapt',
    eyebrow: '04 / Adapt',
    title: 'When reality moves, the plan moves.',
    body: 'A new commitment arrives. The structure responds around it. What cannot fit is carried forward deliberately, not hidden or silently dropped.',
    signal: 'PLAN REVISED',
    metric: '01 change absorbed',
  },
  {
    id: 'learn',
    eyebrow: '05 / Learn',
    title: 'Tomorrow starts with better information.',
    body: 'Actual time, repeated work and what tends to carry forward create a more honest picture. No score. Just a clearer starting point.',
    signal: 'PATTERN RETAINED',
    metric: 'A better starting point',
  },
];

export default function DayStorySequence() {
  const rootRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const steps = Array.from(root.querySelectorAll<HTMLElement>('[data-story-step]'));
    if (!steps.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const index = Number((visible.target as HTMLElement).dataset.storyStep);
        if (Number.isInteger(index)) setActive(index);
      },
      { rootMargin: '-32% 0px -32% 0px', threshold: [0.05, 0.2, 0.45, 0.7] }
    );

    steps.forEach((step) => observer.observe(step));
    return () => observer.disconnect();
  }, []);

  const jumpTo = useCallback((index: number) => {
    const root = rootRef.current;
    const step = root?.querySelector<HTMLElement>(`[data-story-step="${index}"]`);
    if (!step) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    step.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
  }, []);

  const chapter = chapters[active];

  return (
    <section className="day-story-sequence" ref={rootRef} aria-label="How Dokkit makes sense of a day">
      <div className="day-story-stage-wrap">
        <div className="day-story-stage" data-phase={chapter.id}>
          <div className="day-story-stage-meta">
            <span className="day-story-live-dot" />
            <span>THE DAY, TAKING SHAPE</span>
            <span className="day-story-stage-count mono">0{active + 1} / 05</span>
          </div>
          <div className="day-story-stage-signal" aria-live="polite">
            <span className="mono">{chapter.signal}</span>
            <strong key={chapter.metric}>{chapter.metric}</strong>
          </div>
          <svg className="day-story-art" viewBox="0 0 560 520" role="img" aria-label="A visual model of work becoming a structured, adaptable day">
            <defs>
              <linearGradient id="story-blue" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#9bb2ff" />
                <stop offset="1" stopColor="#2451d4" />
              </linearGradient>
              <radialGradient id="story-light">
                <stop offset="0" stopColor="#6689ff" stopOpacity=".3" />
                <stop offset="1" stopColor="#6689ff" stopOpacity="0" />
              </radialGradient>
            </defs>

            <g className="story-grid" fill="none">
              {Array.from({ length: 9 }, (_, i) => (
                <path key={`v-${i}`} d={`M ${48 + i * 58} 48 V 472`} />
              ))}
              {Array.from({ length: 8 }, (_, i) => (
                <path key={`h-${i}`} d={`M 42 ${72 + i * 54} H 518`} />
              ))}
            </g>

            <g className="story-atmosphere">
              <circle cx="280" cy="250" r="220" fill="url(#story-light)" />
              <circle className="story-orbit orbit-one" cx="280" cy="250" r="176" />
              <circle className="story-orbit orbit-two" cx="280" cy="250" r="126" />
              <circle className="story-orbit orbit-three" cx="280" cy="250" r="76" />
            </g>

            <g className="story-flow" fill="none">
              <path d="M 42 118 C 128 42 172 188 260 132 S 418 42 518 118" />
              <path d="M 42 398 C 126 470 182 316 270 370 S 420 474 518 398" />
              <path d="M 84 250 C 168 192 206 192 280 250 S 392 308 476 250" />
            </g>

            <g className="story-scatter" fill="none" stroke="url(#story-blue)" strokeWidth="2">
              <path d="M 54 90 l 48 -24 l 16 28 l -48 24 z" />
              <path d="M 430 62 l 54 18 l -10 32 l -54 -18 z" />
              <path d="M 68 376 l 44 -8 l 7 34 l -44 8 z" />
              <path d="M 420 404 l 58 -24 l 14 30 l -58 24 z" />
              <path d="M 242 34 l 34 -12 l 12 30 l -34 12 z" />
              <path d="M 250 450 l 44 0 l 0 24 l -44 0 z" />
              <circle cx="174" cy="172" r="5" />
              <circle cx="378" cy="170" r="7" />
              <circle cx="186" cy="330" r="4" />
              <circle cx="364" cy="332" r="5" />
            </g>

            <g className="story-structure" fill="none">
              <rect x="48" y="88" width="104" height="330" rx="12" />
              <rect x="164" y="88" width="104" height="330" rx="12" />
              <rect x="280" y="88" width="104" height="330" rx="12" />
              <rect x="396" y="88" width="104" height="330" rx="12" />
              <path d="M 68 166 H 480 M 68 250 H 480 M 68 334 H 480" />
            </g>

            <g className="story-items" fill="none">
              <rect className="story-task task-one" x="72" y="190" width="56" height="16" rx="8" />
              <rect className="story-task task-two" x="188" y="274" width="56" height="16" rx="8" />
              <rect className="story-task task-three" x="304" y="190" width="56" height="16" rx="8" />
              <rect className="story-task task-four" x="420" y="274" width="56" height="16" rx="8" />
              <rect className="story-task task-five" x="188" y="358" width="56" height="16" rx="8" />
            </g>

            <g className="story-fixed">
              <circle cx="100" cy="250" r="22" />
              <circle cx="332" cy="250" r="22" />
              <circle cx="100" cy="250" r="5" />
              <circle cx="332" cy="250" r="5" />
            </g>

            <g className="story-timeline" fill="none">
              <path d="M 50 250 H 510" />
              {Array.from({ length: 17 }, (_, i) => (
                <path key={i} d={`M ${50 + i * 28.75} 242 V 258`} />
              ))}
              <circle className="story-now" cx="280" cy="250" r="7" />
            </g>

            <g className="story-change" fill="none">
              <path d="M 280 78 V 442" />
              <path d="M 260 98 L 280 78 L 300 98" />
              <path d="M 260 422 L 280 442 L 300 422" />
              <circle cx="280" cy="250" r="42" />
              <path d="M 280 208 A 42 42 0 0 1 322 250" />
            </g>

            <g className="story-carry" fill="none">
              <rect x="398" y="350" width="84" height="34" rx="7" />
              <path d="M 410 367 H 470" />
              <path d="M 410 375 H 450" />
            </g>

            <g className="story-patterns" fill="none">
              <path d="M 72 386 C 125 340 155 340 205 300 S 300 270 350 218 S 420 170 486 118" />
              <circle cx="72" cy="386" r="5" />
              <circle cx="205" cy="300" r="5" />
              <circle cx="350" cy="218" r="5" />
              <circle cx="486" cy="118" r="5" />
              <path d="M 72 420 H 486" strokeDasharray="2 8" />
            </g>
          </svg>
          <div className="day-story-stage-foot">
            <span>FIXED TIME HOLDS</span>
            <span className="day-story-stage-line" />
            <span>FLEXIBLE WORK MOVES</span>
          </div>
          <nav className="day-story-controls" aria-label="Choose a day story chapter">
            {chapters.map((item, index) => (
              <button
                type="button"
                key={item.id}
                className={active === index ? 'is-active' : undefined}
                onClick={() => jumpTo(index)}
                aria-label={`Go to ${item.eyebrow}`}
                aria-pressed={active === index}
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      <div className="day-story-copy">
        {chapters.map((item, index) => (
          <article
            className={`day-story-step${active === index ? ' is-active' : ''}`}
            data-story-step={index}
            id={`day-story-${item.id}`}
            key={item.id}
            aria-current={active === index ? 'step' : undefined}
          >
            <p className="day-story-eyebrow mono">{item.eyebrow}</p>
            <h2>{item.title}</h2>
            <p>{item.body}</p>
            <span className="day-story-step-index mono">0{index + 1}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
