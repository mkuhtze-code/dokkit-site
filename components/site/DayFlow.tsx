'use client';

import { useEffect, useRef } from 'react';
import { useDay } from './DayContext';

const phases = ['problem', 'adapt', 'understand', 'remember', 'lenses', 'reality', 'principles', 'people', 'questions'];

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

/**
 * A page-level motion model. Scroll, pointer and active content all feed the
 * same set of CSS variables, so the site responds as one continuous surface.
 */
export default function DayFlow() {
  const progressRef = useRef<HTMLSpanElement>(null);
  const { items, isSample, plan, now } = useDay();

  useEffect(() => {
    const page = document.querySelector<HTMLElement>('.day-page');
    const progress = progressRef.current;
    if (!page || !progress) return;

    const moments = Array.from(page.querySelectorAll<HTMLElement>('.day-spine > .moment'));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let pointerFrame = 0;
    let pointerX = 0.5;
    let pointerY = 0.42;
    let active = -1;

    const setActive = (index: number) => {
      if (index === active || !moments[index]) return;
      active = index;
      const moment = moments[index];
      page.dataset.flowPhase = phases[index] ?? 'today';
      page.dataset.flowIndex = String(index + 1).padStart(2, '0');
      moments.forEach((item, position) => {
        item.classList.toggle('is-flow-active', position === index);
      });
    };

    const update = () => {
      frame = 0;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = clamp(window.scrollY / max, 0, 1);
      progress.style.transform = `scaleX(${ratio})`;
      page.style.setProperty('--flow-progress', ratio.toFixed(4));

      const readingLine = window.innerHeight * 0.43;
      let index = 0;
      moments.forEach((moment, position) => {
        if (moment.getBoundingClientRect().top <= readingLine) index = position;
      });
      setActive(index);
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const updatePointer = () => {
      pointerFrame = 0;
      page.style.setProperty('--flow-x', `${(pointerX * 100).toFixed(2)}%`);
      page.style.setProperty('--flow-y', `${(pointerY * 100).toFixed(2)}%`);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (reduced || event.pointerType === 'touch') return;
      pointerX = clamp(event.clientX / Math.max(1, window.innerWidth), 0, 1);
      pointerY = clamp(event.clientY / Math.max(1, window.innerHeight), 0, 1);
      if (!pointerFrame) pointerFrame = window.requestAnimationFrame(updatePointer);
    };

    const reveal = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-flow-visible');
        });
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.08 }
    );
    moments.forEach((moment) => reveal.observe(moment));

    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    useEffect(() => {
    const page = document.querySelector<HTMLElement>('.day-page');
    if (!page) return;

    const state = plan.over || plan.carrying.length > 0
      ? 'tight'
      : items.length === 0
        ? 'open'
        : plan.percent >= 82
          ? 'filling'
          : 'room';
    page.dataset.dayState = state;
    page.style.setProperty('--day-load', String(Math.min(1, Math.max(0, plan.percent / 100))));
    page.dataset.daySample = String(isSample);
    page.dataset.dayClock = String(now);

    return () => {
      delete page.dataset.dayState;
      delete page.dataset.daySample;
      delete page.dataset.dayClock;
      page.style.removeProperty('--day-load');
    };
  }, [items.length, isSample, plan.over, plan.carrying.length, plan.percent, now]);

  return () => {
      if (frame) window.cancelAnimationFrame(frame);
      if (pointerFrame) window.cancelAnimationFrame(pointerFrame);
      reveal.disconnect();
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      window.removeEventListener('pointermove', onPointerMove);
      delete page.dataset.flowPhase;
      delete page.dataset.flowIndex;
      page.style.removeProperty('--flow-progress');
      page.style.removeProperty('--flow-x');
      page.style.removeProperty('--flow-y');
    };
  }, []);

  return (
    <div className="day-flow-progress" aria-hidden="true">
      <span ref={progressRef} />
    </div>
  );
}
