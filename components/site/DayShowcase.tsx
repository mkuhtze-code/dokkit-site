'use client';

import { useEffect, useRef, useState } from 'react';
import DayRail from './DayRail';
import CapacityRing from './CapacityRing';
import { WindowFrame } from './DeviceFrames';
import { FIXED_DAY, formatMinutes } from './day-sample';
import { capacityFromLayout } from './day-capacity';
import { DAY_MINUTES, layoutDay } from './day-plan';

const layout = layoutDay(FIXED_DAY);
const capacity = capacityFromLayout(layout);
const carried = layout.carried;

const STEPS = [
  {
    id: 'capture',
    no: '01',
    title: 'Capture',
    body: 'Type it as it comes, or use quick capture on Android. Dokkit turns one line into a task with a time on it — no form first.',
  },
  {
    id: 'fit',
    no: '02',
    title: 'Fit',
    body: 'Fixed holds stay on the clock. Flexible work packs into the hours that are really left, and the day rail shows both.',
  },
  {
    id: 'close',
    no: '03',
    title: 'Close',
    body: 'Close the day. Reality Check compares plan with actual, and what did not fit carries to tomorrow with its time still on it.',
  },
] as const;

function StepItem({
  step,
  index,
  active,
  id,
}: {
  step: (typeof STEPS)[number];
  index: number;
  active: boolean;
  id?: string;
}) {
  return (
    <li
      id={id}
      data-step={index}
      className={`day-wow-step${active ? ' is-active' : ''}`}
    >
      <span className="day-wow-step-rail" aria-hidden="true">
        <i />
      </span>
      <div className="day-wow-step-body">
        <p className="day-wow-step-no mono">
          {step.no} / 03
        </p>
        <h3>{step.title}</h3>
        <p>{step.body}</p>
      </div>
    </li>
  );
}

/**
 * The build-up section: the real Today window sits on a sticky stage while
 * the three steps scroll past. Whichever step is at the reading line lights
 * its layer of the app: capture in, fit on the rail, carry to tomorrow.
 * Nothing is pinned by script and no scroll position is taken over.
 */
export default function DayShowcase() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    if (!section || !sticky) return;
    // Desktop keeps all three steps in the track. On phones the last step is
    // moved outside it so the sticky stage releases while the copy is still
    // in view. Only the visible copy takes part in the reading line.
    const steps = Array.from(document.querySelectorAll<HTMLElement>('.day-wow-step[data-step]')).filter(
      (node) => node.getClientRects().length > 0
    );
    if (!steps.length) return;

    let frame = 0;
    let last = -1;

    const measure = () => {
      frame = 0;
      const vh = window.innerHeight;
      const narrow = window.matchMedia('(max-width: 980px)').matches;
      const stickyRect = sticky.getBoundingClientRect();
      section.style.setProperty('--wow-sticky-h', `${Math.round(stickyRect.height)}px`);

      // The reading line sits in the middle of the space the sticky stage
      // leaves free. On desktop the stage is a side column, so it is the
      // middle of the viewport.
      let line = vh * 0.5;
      if (narrow) {
        if (stickyRect.height >= vh * 0.8) {
          // Tall stage on a short screen (landscape phone): read near the bottom.
          line = vh * 0.8;
        } else {
          const bottom = Math.min(vh, Math.max(0, stickyRect.bottom));
          line = bottom + (vh - bottom) / 2;
        }
      }

      let next = 0;
      let best = Infinity;
      let found = false;
      steps.forEach((step) => {
        const rect = step.getBoundingClientRect();
        const stepIndex = Number(step.dataset.step);
        if (rect.top <= line && rect.bottom >= line) {
          next = stepIndex;
          found = true;
          return;
        }
        if (found) return;
        const distance = Math.min(Math.abs(rect.top - line), Math.abs(rect.bottom - line));
        if (distance < best) {
          best = distance;
          next = stepIndex;
        }
      });

      if (next !== last) {
        last = next;
        setActive(next);
      }
    };

    const request = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };

    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    request();

    return () => {
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={sectionRef} className="day-wow" aria-labelledby="day-wow-title">
      <span className="day-wow-glow day-wow-glow--one" aria-hidden="true" />
      <span className="day-wow-glow day-wow-glow--two" aria-hidden="true" />
      <div className="home-inner day-wow-intro">
        <p className="home-kicker mono" data-reveal="small">
          The day, in one view
        </p>
        <div className="home-head-grid">
          <h2 id="day-wow-title" data-reveal data-reveal-delay="60">
            Watch the day <em>find its shape.</em>
          </h2>
          <p className="home-lead" data-reveal data-reveal-delay="120">
            One sample day, from the first capture to the close. The real app screens stay in
            view; each step lights the part of Dokkit that does the work.
          </p>
        </div>
      </div>

      <div className="home-inner day-wow-track" data-scene="sticky">
        <div ref={stickyRef} className="day-wow-sticky">
          <div className="day-wow-stage" data-active={STEPS[active].id}>
            <span className="day-wow-floor" aria-hidden="true" />
            <div className="day-wow-window px-layer">
              <WindowFrame
                src="/screenshots/today-desktop.png"
                alt="Dokkit Today on a desktop window, with the capacity ring, committed time and the morning list"
                width={1440}
                height={900}
                sizes="(max-width: 980px) 92vw, 640px"
                label="Dokkit — Today · Monday, 2 Mar"
                reveal="device"
              />
            </div>

            <div className="wow-layers">
              <div className="wow-layer wow-layer--capture" data-show={active === 0 ? 'true' : 'false'} aria-hidden="true">
                <span className="wow-dot" />
                <div className="wow-capture-copy">
                  <span className="wow-label mono">Capture</span>
                  <span className="wow-typed">
                    Call Michael
                    <i className="mono">30m · Midday</i>
                  </span>
                </div>
                <span className="wow-caret" />
              </div>

              <div className="wow-layer wow-layer--fit" data-show={active === 1 ? 'true' : 'false'} aria-hidden="true">
                <div className="wow-fit-head">
                  <span className="wow-label mono">The day rail</span>
                  <span className="mono">09:00 — 18:00</span>
                </div>
                <DayRail blocks={layout.blocks} compact />
                <div className="wow-fit-foot">
                  <CapacityRing
                    progress={capacity.progress}
                    state={capacity.state}
                    label={capacity.ringLabel}
                    revealOnView
                  />
                  <span className="wow-fit-copy mono">
                    {formatMinutes(capacity.committedMinutes)} committed
                    <br />
                    {formatMinutes(capacity.workdayLeftMinutes)} left of {formatMinutes(DAY_MINUTES)}
                  </span>
                </div>
              </div>

              <div className="wow-layer wow-layer--carry" data-show={active === 2 ? 'true' : 'false'} aria-hidden="true">
                <span className="wow-label mono">↧ To tomorrow</span>
                <strong className="wow-carry-total">{formatMinutes(capacity.carriedMinutes)}</strong>
                <ul>
                  {carried.slice(0, 2).map((block) => (
                    <li key={block.id}>
                      <span className="mono">{formatMinutes(block.mins)}</span>
                      {block.title}
                    </li>
                  ))}
                </ul>
                <span className="wow-carry-foot mono">
                  {carried.length} carried · first in tomorrow
                </span>
              </div>
            </div>

            <div className="wow-steps-mini mono" aria-hidden="true">
              {STEPS.map((step, index) => (
                <span key={step.id} className={index === active ? 'is-active' : undefined}>
                  {step.no}
                </span>
              ))}
            </div>
          </div>
        </div>

        <ol className="day-wow-steps">
          {STEPS.map((step, index) => (
            <StepItem
              key={step.id}
              step={step}
              index={index}
              active={index === active}
              id={`wow-step-${step.id}`}
            />
          ))}
        </ol>
      </div>

      <div className="home-inner day-wow-tail">
        <ol className="day-wow-steps day-wow-steps--tail" start={STEPS.length}>
          <StepItem
            key={`tail-${STEPS[STEPS.length - 1].id}`}
            step={STEPS[STEPS.length - 1]}
            index={STEPS.length - 1}
            active={active === STEPS.length - 1}
          />
        </ol>
      </div>
    </section>
  );
}
