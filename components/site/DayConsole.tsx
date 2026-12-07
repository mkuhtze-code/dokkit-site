'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import DokkitMark from './DokkitMark';
import {
  CLOCK_MAX,
  CLOCK_MIN,
  PERIODS,
  formatClock,
  formatMinutes,
  useDay,
} from './DayContext';

const SUGGESTIONS = [
  'Site visit at 9',
  'Finish the quote',
  'Call Michael',
  'Invoice run',
  'Reply to Sarah',
];

const CLOCK_TICKS = ['09:00', '12:00', '15:00', '18:00'];

export default function DayConsole() {
  const { items, isSample, now, capacity, plan, readout, setNow, addText, removeItem, reset } =
    useDay();
  const [draft, setDraft] = useState('');

  // Rows that were on the day when it opened land one by one; rows you add
  // afterwards arrive immediately and flash once.
  const bootIds = useRef<Set<string>>(new Set());
  if (bootIds.current.size === 0) items.forEach((item) => bootIds.current.add(item.id));

  const knownIds = useRef<Set<string> | null>(null);
  const [flash, setFlash] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (!knownIds.current) {
      knownIds.current = new Set(items.map((item) => item.id));
      return;
    }

    const fresh = items.filter((item) => !knownIds.current?.has(item.id)).map((item) => item.id);
    items.forEach((item) => knownIds.current?.add(item.id));
    if (!fresh.length) return;

    setFlash(new Set(fresh));
    const timer = window.setTimeout(() => setFlash(new Set()), 900);
    return () => window.clearTimeout(timer);
  }, [items]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    addText(text);
    setDraft('');
  }

  const clockPercent = ((now - CLOCK_MIN) / (CLOCK_MAX - CLOCK_MIN)) * 100;

  return (
    <section className="console" aria-label="Try today with your own day">
      <div className="console-head">
        <p className="console-head-title">
          <span className="console-live-dot" aria-hidden="true" />
          Today
          <span className="console-head-time mono">{formatClock(now)}</span>
          {isSample && <span className="console-sample-tag">sample</span>}
        </p>
        <div className="console-meta">
          <span>
            {formatMinutes(plan.used)} of {formatMinutes(capacity)}
          </span>
          <span className={`console-meter${plan.over ? ' is-over' : ''}`} aria-hidden="true">
            <span style={{ width: `${Math.min(100, plan.percent)}%` }} />
          </span>
          <span className={`mono${plan.over ? ' is-over' : ''}`}>{plan.percent}%</span>
        </div>
      </div>

      <div className="console-grid">
        <div className="console-pane">
          <form className="console-form" onSubmit={submit}>
            <label className="console-label" htmlFor="day-input">
              What&apos;s on
            </label>
            <div className="console-field">
              <span className="console-caret" aria-hidden="true">
                ›
              </span>
              <input
                id="day-input"
                name="day"
                type="text"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="finish the Harbour St quote, site visit at 9, call Michael"
                autoComplete="off"
                enterKeyHint="done"
              />
              <button type="submit" className="console-submit" disabled={!draft.trim()}>
                Place it
              </button>
            </div>
          </form>

          <p className="console-hint">
            Press <span className="mono">↵</span> to place it on the day. Commas and
            &ldquo;at 9&rdquo; are fine.
          </p>

          <div className="console-clock">
            <div className="console-clock-head">
              <label className="console-label" htmlFor="day-clock">
                Move the day
              </label>
              <span className="console-clock-value mono">
                {formatClock(now)} · {formatMinutes(capacity)} left
              </span>
            </div>
            <div className="console-clock-track">
              <span
                className="console-clock-fill"
                style={{ width: `${Math.max(0, Math.min(100, clockPercent))}%` }}
                aria-hidden="true"
              />
              <input
                id="day-clock"
                type="range"
                min={CLOCK_MIN}
                max={CLOCK_MAX}
                step={15}
                value={now}
                onChange={(event) => setNow(Number(event.target.value))}
                aria-valuetext={`${formatClock(now)}, ${formatMinutes(capacity)} left`}
              />
            </div>
            <div className="console-clock-ticks mono" aria-hidden="true">
              {CLOCK_TICKS.map((tick) => (
                <span key={tick}>{tick}</span>
              ))}
            </div>
          </div>

          <div className="console-chips">
            <span className="console-chips-label">Try</span>
            {SUGGESTIONS.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                className="console-chip"
                onClick={() => addText(suggestion)}
              >
                + {suggestion}
              </button>
            ))}
          </div>

          {!isSample && items.length > 0 && (
            <button type="button" className="console-reset" onClick={reset}>
              Clear the day
            </button>
          )}
        </div>

        <div className="console-board">
          {PERIODS.map((period) => {
            const periodItems = plan.byPeriod[period.id];
            return (
              <div
                className={`console-period${periodItems.length ? ' has-items' : ''}`}
                key={period.id}
              >
                <div className="console-period-head">
                  <span className="console-period-name">{period.label}</span>
                  <span className="console-period-range mono">{period.range}</span>
                  <span className="console-period-count mono">
                    {periodItems.length || '—'}
                  </span>
                </div>
                {periodItems.length > 0 && (
                  <ul className="console-items">
                    {periodItems.map((item) => {
                      const bootIndex = bootIds.current.has(item.id)
                        ? items.findIndex((entry) => entry.id === item.id)
                        : -1;
                      return (
                        <li
                          key={item.id}
                          className={flash.has(item.id) ? 'is-flash' : undefined}
                          style={
                            bootIndex >= 0
                              ? { animationDelay: `${900 + bootIndex * 120}ms` }
                              : undefined
                          }
                        >
                          <span
                            className={`console-dot${item.fixed ? ' is-fixed' : ''}`}
                            aria-hidden="true"
                          />
                          <span className="console-item-title">{item.title}</span>
                          <span className="console-item-mins mono">
                            {item.fixedLabel ?? formatMinutes(item.mins)}
                          </span>
                          <button
                            type="button"
                            className="console-remove"
                            onClick={() => removeItem(item.id)}
                            aria-label={`Remove ${item.title}`}
                          >
                            ×
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}

          {plan.carrying.length > 0 && (
            <div className="console-carry">
              <p className="console-carry-label">Carrying forward</p>
              <ul>
                {plan.carrying.map((item) => (
                  <li key={item.id}>
                    <span>{item.title}</span>
                    <span className="mono">{formatMinutes(item.mins)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <div className="console-readout" aria-live="polite">
        <DokkitMark decorative />
        <p key={readout}>{readout}</p>
      </div>
    </section>
  );
}
