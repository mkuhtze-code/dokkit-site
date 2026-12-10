'use client';

import { useEffect, useRef, type CSSProperties } from 'react';

const HOURS = Array.from({ length: 10 }, (_, index) => 9 + index);

/**
 * The close is a day too. A vertical rail runs down the right edge with the
 * hours on it, and a bone marker follows the reader as the page scrolls. The
 * parts of the close arrive as they come into view.
 *
 * The marker is a CSS variable written once per frame. Nothing here re-renders.
 */
export default function CloseRail() {
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rail = railRef.current;
    const section = rail?.closest<HTMLElement>('.day-close');
    if (!rail || !section) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight * 0.5);
      const next = Math.min(1, Math.max(0, (window.innerHeight * 0.4 - rect.top) / travel));
      rail.style.setProperty('--close-progress', next.toFixed(3));
    };
    const request = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);

    const items = Array.from(section.querySelectorAll<HTMLElement>('[data-reveal]'));
    let observer: IntersectionObserver | null = null;
    if (reduced.matches || typeof IntersectionObserver === 'undefined') {
      items.forEach((item) => item.classList.add('is-in'));
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-in');
            observer?.unobserve(entry.target);
          });
        },
        { rootMargin: '0px 0px -10% 0px', threshold: 0.12 }
      );
      items.forEach((item) => observer?.observe(item));
    }

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
      observer?.disconnect();
    };
  }, []);

  return (
    <div className="day-close-rail" ref={railRef} aria-hidden="true">
      {HOURS.map((hour, index) => (
        <span
          className="day-close-rail-tick"
          key={hour}
          style={{ '--y': (index / (HOURS.length - 1)) * 100 } as CSSProperties}
        >
          {index % 3 === 0 ? <i>{String(hour).padStart(2, '0')}:00</i> : null}
        </span>
      ))}
      <span className="day-close-rail-now" />
    </div>
  );
}
