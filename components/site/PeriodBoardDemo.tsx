'use client';

import { useState } from 'react';
import CapacityRing from './CapacityRing';
import { SAMPLE_DAY_CAPACITY } from './day-capacity';

type Period = {
  id: string;
  label: string;
  range: string;
  load: 'Busy' | 'Open' | 'Light';
  items: { title: string; meta: string }[];
};

const PERIODS: Period[] = [
  {
    id: 'morning',
    label: 'Morning',
    range: '6am – 12pm',
    load: 'Busy',
    items: [
      { title: 'Complete proposal for Michael', meta: '45m' },
      { title: 'Customer collection', meta: 'Commitment · 9am' },
    ],
  },
  {
    id: 'midday',
    label: 'Midday',
    range: '12pm – 3pm',
    load: 'Open',
    items: [],
  },
  {
    id: 'afternoon',
    label: 'Afternoon',
    range: '3pm – 6pm',
    load: 'Light',
    items: [{ title: 'From subject received size categories', meta: 'Flexible' }],
  },
  {
    id: 'evening',
    label: 'Evening',
    range: '6pm onwards',
    load: 'Open',
    items: [],
  },
];

const DEFAULT_PERIOD = 'morning';

export default function PeriodBoardDemo() {
  const [activeId, setActiveId] = useState(DEFAULT_PERIOD);
  const active = PERIODS.find((period) => period.id === activeId) ?? PERIODS[0];
  const remaining = PERIODS.filter((period) => period.id !== active.id);
  const remainingItems = remaining.reduce((total, period) => total + period.items.length, 0);

  return (
    <section className="period-demo" aria-label="Illustrative Today as periods of the day">
      <header className="period-demo__header">
        <div>
          <p className="period-demo__kicker">Today</p>
          <p className="period-demo__title">Your day as periods</p>
          <p className="period-demo__sub">Not another list — the work inside the day you have.</p>
        </div>
        <CapacityRing
          className="period-demo__ring"
          progress={SAMPLE_DAY_CAPACITY.progress}
          state={SAMPLE_DAY_CAPACITY.state}
          label={SAMPLE_DAY_CAPACITY.ringLabel}
          revealOnView
        />
      </header>

      <div className="period-demo__cards" role="group" aria-label="Choose a period of the day">
        {PERIODS.map((period) => {
          const isActive = period.id === active.id;
          return (
            <button
              key={period.id}
              type="button"
              className={`period-demo__card${isActive ? ' is-focused' : ''}`}
              aria-pressed={isActive}
              onClick={() => setActiveId(period.id)}
              data-period={period.id}
            >
              <span className="period-demo__card-top">
                <strong>{period.label}</strong>
                <span>
                  {period.items.length} {period.items.length === 1 ? 'item' : 'items'}
                </span>
              </span>
              <span className="period-demo__range">{period.range}</span>
              <span className={`period-demo__load is-${period.load.toLowerCase()}`}>{period.load}</span>
            </button>
          );
        })}
      </div>

      <div className="period-demo__hero" aria-live="polite">
        <div className="period-demo__hero-inner" key={active.id}>
          <header>
            <div>
              <span className="period-demo__kicker">{active.range}</span>
              <h3>{active.label}</h3>
            </div>
            <span className="period-demo__hero-count">
              {active.items.length} {active.items.length === 1 ? 'item' : 'items'}
            </span>
          </header>
          {active.items.length === 0 ? (
            <p className="period-demo__empty">Open — nothing scheduled in this period.</p>
          ) : (
            <ul className="period-demo__rows">
              {active.items.map((item, index) => (
                <li key={item.title} style={{ animationDelay: `${80 + index * 60}ms` }}>
                  <span className="period-demo__dot" aria-hidden="true" />
                  <span className="period-demo__row-copy">
                    <strong>{item.title}</strong>
                    <small>{item.meta}</small>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="period-demo__rest">
        <p>Rest of your day</p>
        <div className="period-demo__rest-row">
          <span>{remaining.map((period) => period.label).join(' · ')}</span>
          <span className="mono">
            {remainingItems} {remainingItems === 1 ? 'item' : 'items'}
          </span>
        </div>
      </div>

      <div className="period-demo__capture">
        <span aria-hidden="true">＋</span> Capture
      </div>
    </section>
  );
}
