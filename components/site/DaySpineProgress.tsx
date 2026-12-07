'use client';

import { useEffect, useRef } from 'react';

/**
 * The day advances as you read it: the spine fills to the reading line, the
 * moment you are in wakes up, and a small marker travels down the page.
 * Decorative only — every moment's content is in the document regardless.
 */
export default function DaySpineProgress() {
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rail = railRef.current;
    const spine = rail?.closest<HTMLElement>('.day-spine');
    if (!rail || !spine) return;

    const moments = Array.from(spine.querySelectorAll<HTMLElement>('.moment'));
    if (!moments.length) return;

    const awake = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-awake');
          awake.unobserve(entry.target);
        }
      },
      { rootMargin: '-6% 0px -12% 0px', threshold: 0.04 }
    );
    moments.forEach((moment) => awake.observe(moment));

    let frame = 0;
    let current: HTMLElement | null = null;

    const update = () => {
      frame = 0;

      const rect = spine.getBoundingClientRect();
      const readingLine = window.innerHeight * 0.42;
      const fill = Math.min(1, Math.max(0, (readingLine - rect.top) / (rect.height || 1)));
      rail.style.setProperty('--day-fill', fill.toFixed(4));

      let active = moments[0];
      for (const moment of moments) {
        if (moment.getBoundingClientRect().top <= readingLine + 32) active = moment;
      }

      if (active !== current) {
        current?.classList.remove('is-current');
        active.classList.add('is-current');
        current = active;
      }
    };

    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
      awake.disconnect();
    };
  }, []);

  return (
    <div className="day-progress" ref={railRef} aria-hidden="true">
      <span className="day-progress-fill" />
      <span className="day-progress-now" />
    </div>
  );
}
