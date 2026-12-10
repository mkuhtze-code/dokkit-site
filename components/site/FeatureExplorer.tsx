"use client";

import { useState } from 'react';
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
    body: 'Drop a thought in. Time, place and job can come along when they are there—without filling a form first. Repeated work is recognised as you type.',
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
    body: 'Hold the conversation against the job: people, place, decisions and follow-ups—without a second system of record.',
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
  const active = features.find((feature) => feature.id === activeId) ?? features[0];
  const position = features.findIndex((feature) => feature.id === active.id) + 1;

  return (
    <div className="fx">
      <div className="fx-list" role="tablist" aria-label="Dokkit features" aria-orientation="vertical">
        {features.map((feature, index) => (
          <button
            key={feature.id}
            type="button"
            role="tab"
            id={`fx-tab-${feature.id}`}
            aria-selected={feature.id === active.id}
            aria-controls="fx-panel"
            className={`fx-tab${feature.id === active.id ? ' is-active' : ''}`}
            onClick={() => setActiveId(feature.id)}
          >
            <span>{String(index + 1).padStart(2, '0')}</span>
            <strong>{feature.name}</strong>
            <small>{feature.line}</small>
          </button>
        ))}
      </div>

      <section
        className="fx-panel"
        id="fx-panel"
        role="tabpanel"
        aria-labelledby={`fx-tab-${active.id}`}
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
