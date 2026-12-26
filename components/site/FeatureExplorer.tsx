"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import PeriodBoardDemo from './PeriodBoardDemo';
import ThinkingDemo from './ThinkingDemo';
import ReshuffleDemo from './ReshuffleDemo';
import JobsSnapshot from './JobsSnapshot';
import MeetingsSnapshot from './MeetingsSnapshot';
import TravelSnapshot from './TravelSnapshot';
import PatternsSnapshot from './PatternsSnapshot';
import RealityCheckDemo from './RealityCheckDemo';

const features = [
  {
    id: 'today',
    name: 'Today as periods',
    line: 'Four parts of the day, not one long list',
    body: 'See the day in Morning, Midday, Afternoon and Evening. Each period shows its work and load, while the focused view keeps capacity and what remains visible without flattening the day.',
    demo: 'period',
  },
  {
    id: 'capture',
    name: 'Capture without ceremony',
    line: 'Get it out of your head in one line',
    body: 'Drop a quote, callback or reminder in from your phone. On Android, quick capture and home screen widgets make it one tap. Time, place and job can come along when they are there—without filling a form first.',
    demo: 'capture',
  },
  {
    id: 'capacity',
    name: 'Honest capacity',
    line: 'The day never looks emptier than it is',
    body: 'Estimates are optional. When they are missing, Dokkit uses what it has learned so the day does not look open when it is not.',
    demo: 'facts',
  },
  {
    id: 'carry',
    name: 'Selective carry',
    line: 'What usually moves, moves',
    body: 'When the day is full, work that usually moves can shift forward with a clear reason. Same-day anchors stay protected, and nothing disappears quietly.',
    demo: 'carry',
  },
  {
    id: 'reality',
    name: 'Reality Check',
    line: 'The plan meets what happened',
    body: 'Plans are hypotheses. Reality Check is how Dokkit learns what actually happened—quietly, without turning the evening into admin.',
    demo: 'reality',
  },
  {
    id: 'jobs',
    name: 'Jobs',
    line: 'Multi-day work stays in one place',
    body: 'Jobs sit over the same tasks: remaining effort, what is on today, and what comes next. One job, one thread, no second copy to maintain.',
    demo: 'jobs',
  },
  {
    id: 'meetings',
    name: 'Meetings',
    line: 'The conversation keeps its context',
    body: 'Hold the conversation against the job: people, place, decisions, callbacks and follow-ups—without a second system of record.',
    demo: 'meetings',
  },
  {
    id: 'travel',
    name: 'Travel',
    line: 'The day can move with you',
    body: 'Trips, stops and the work around them stay in one picture when the day is on the road.',
    demo: 'travel',
  },
  {
    id: 'patterns',
    name: 'Patterns',
    line: 'Experience becomes context',
    body: 'Quiet signals that change how the day is read: estimate feel, carry habits, recurring work—not a score.',
    demo: 'patterns',
  },
] as const;

type DemoKey = (typeof features)[number]['demo'];

function Demo({ kind }: { kind: DemoKey }) {
  switch (kind) {
    case 'period':
      return <PeriodBoardDemo />;
    case 'capture':
      return <ThinkingDemo />;
    case 'carry':
      return <ReshuffleDemo />;
    case 'reality':
      return <RealityCheckDemo />;
    case 'jobs':
      return <JobsSnapshot />;
    case 'meetings':
      return <MeetingsSnapshot />;
    case 'travel':
      return <TravelSnapshot />;
    case 'patterns':
      return <PatternsSnapshot />;
    default:
      return (
        <ul className="fx-facts">
          <li>
            <b>Estimate</b>
            <span>Optional. A missing time never becomes zero minutes.</span>
          </li>
          <li>
            <b>Learned</b>
            <span>Similar work already finished gives the day a fair cost.</span>
          </li>
          <li>
            <b>Read</b>
            <span>A full day looks full before you start fitting work into it.</span>
          </li>
        </ul>
      );
  }
}

export default function FeatureExplorer() {
  const [activeId, setActiveId] = useState<(typeof features)[number]['id']>('today');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const listRef = useRef<HTMLDivElement>(null);
  const active = features.find((feature) => feature.id === activeId) ?? features[0];
  const activeIndex = features.findIndex((feature) => feature.id === active.id);
  const position = activeIndex + 1;

  // Keep the sliding active bar on the selected tab (desktop only; hidden on the phone strip).
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const update = () => {
      const tab = tabRefs.current[activeIndex];
      if (!tab) return;
      list.style.setProperty('--fx-y', `${tab.offsetTop}px`);
      list.style.setProperty('--fx-h', `${tab.offsetHeight}px`);
    };
    update();
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null;
    observer?.observe(list);
    window.addEventListener('resize', update);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [activeIndex]);

  const moveTo = (index: number) => {
    const nextIndex = (index + features.length) % features.length;
    setActiveId(features[nextIndex].id);
    window.requestAnimationFrame(() => tabRefs.current[nextIndex]?.focus());
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault();
      moveTo(index + 1);
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault();
      moveTo(index - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      moveTo(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      moveTo(features.length - 1);
    }
  };

  return (
    <div className="fx">
      <div
        ref={listRef}
        className="fx-list"
        role="tablist"
        aria-label="Dokkit features"
        aria-orientation="vertical"
      >
        <span className="fx-marker" aria-hidden="true" />
        {features.map((feature, index) => {
          const selected = feature.id === active.id;
          return (
            <button
              key={feature.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`fx-tab-${feature.id}`}
              aria-selected={selected}
              aria-controls="fx-panel"
              tabIndex={selected ? 0 : -1}
              className={`fx-tab${selected ? ' is-active' : ''}`}
              onClick={() => setActiveId(feature.id)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              <strong>{feature.name}</strong>
              <small>{feature.line}</small>
            </button>
          );
        })}
      </div>

      <section
        className="fx-panel"
        id="fx-panel"
        role="tabpanel"
        aria-labelledby={`fx-tab-${active.id}`}
        tabIndex={0}
        key={active.id}
      >
        <div className="fx-panel-head">
          <p>{active.name}</p>
          <span>
            {String(position).padStart(2, '0')} / {String(features.length).padStart(2, '0')}
          </span>
        </div>
        <h3>{active.line}</h3>
        <p>{active.body}</p>
        <div className="fx-demo">
          <Demo kind={active.demo} />
        </div>
      </section>
    </div>
  );
}
