'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const LEGAL_PREFIXES = ['/privacy', '/terms'];

/** Same formatting as day-sample.ts; kept local so the client stays small. */
function formatMinutes(total: number) {
  const mins = Math.max(0, Math.round(total));
  const hours = Math.floor(mins / 60);
  const rest = mins % 60;
  if (!hours) return `${rest}m`;
  if (!rest) return `${hours}h`;
  return `${hours}h ${rest}m`;
}

/**
 * One observer for the whole site. Finds [data-reveal] and [data-reveal-ring]
 * elements and adds .is-in the first time each enters the screen, then stops
 * watching it. A small inline script in the layout sets html[data-motion="on"]
 * before first paint, so content is visible by default with no JS, no
 * IntersectionObserver or reduced motion. Legal pages are left alone.
 */
export default function ScrollReveal() {
  const pathname = usePathname() ?? '/';

  useEffect(() => {
    if (LEGAL_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))) {
      return;
    }
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const html = document.documentElement;
    if (html.dataset.motion !== 'on') html.dataset.motion = 'on';

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal], [data-reveal-ring]')
    );
    if (!targets.length) return;

    const timers: number[] = [];
    const frames: number[] = [];

    const countUp = (el: HTMLElement, delay: number) => {
      const target = Number(el.dataset.count);
      if (!Number.isFinite(target)) return;
      const finalText = el.textContent ?? formatMinutes(target);
      timers.push(
        window.setTimeout(() => {
          const start = performance.now();
          const duration = 500;
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = t >= 1 ? finalText : formatMinutes(target * eased);
            if (t < 1) frames.push(window.requestAnimationFrame(tick));
          };
          frames.push(window.requestAnimationFrame(tick));
        }, delay)
      );
    };

    let observer: IntersectionObserver;
    try {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const node = entry.target as HTMLElement;
            observer.unobserve(node);
            if (node.classList.contains('is-in')) continue;
            node.classList.add('is-in');

            const ownDelay = Number(node.dataset.revealDelay ?? 0);
            const counts = node.hasAttribute('data-count')
              ? [node]
              : Array.from(node.querySelectorAll<HTMLElement>('[data-count]'));
            for (const el of counts) {
              countUp(el, ownDelay + (el === node ? 0 : 120));
            }
          }
        },
        { threshold: 0.15, rootMargin: '0px 0px -6% 0px' }
      );
    } catch {
      delete html.dataset.motion;
      return;
    }

    for (const node of targets) {
      const delay = node.dataset.revealDelay;
      if (delay) node.style.setProperty('--reveal-delay', `${delay}ms`);
      observer.observe(node);
    }

    return () => {
      observer.disconnect();
      timers.forEach((id) => window.clearTimeout(id));
      frames.forEach((id) => window.cancelAnimationFrame(id));
    };
  }, [pathname]);

  return null;
}
