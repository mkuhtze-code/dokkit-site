'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type CSSProperties } from 'react';

type Phase = 'idle' | 'covering' | 'leaving';

const HOURS = Array.from({ length: 25 }, (_, hour) => hour);
const pad = (value: number) => String(value).padStart(2, '0');

/**
 * Route changes pass through the day instrument: its 24-hour rail gathers
 * into one line, names the destination, then clears to reveal the new page.
 * Ordinary navigation remains available if this component never hydrates.
 */
export default function DayTransitions() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>('idle');
  const [label, setLabel] = useState('');
  const [dayProgress, setDayProgress] = useState(0.5);

  const phaseRef = useRef<Phase>('idle');
  const pending = useRef<string | null>(null);
  const pushTimer = useRef<number | undefined>(undefined);
  const leaveTimer = useRef<number | undefined>(undefined);
  const safetyTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    const updateDayProgress = () => {
      const now = new Date();
      setDayProgress(
        (now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds()) / 86400
      );
    };
    updateDayProgress();
    const timer = window.setInterval(updateDayProgress, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!pending.current || pathname !== pending.current) return;
    pending.current = null;
    window.clearTimeout(safetyTimer.current);
    setPhase('leaving');
    leaveTimer.current = window.setTimeout(() => {
      setPhase('idle');
      setLabel('');
    }, 460);
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (phaseRef.current !== 'idle' || pending.current) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest<HTMLAnchorElement>('a[href]');
      if (!anchor) return;
      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download') || anchor.dataset.noHandoff !== undefined) return;

      const href = anchor.getAttribute('href') ?? '';
      if (!href.startsWith('/') || href.startsWith('//')) return;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;

      event.preventDefault();
      event.stopPropagation();

      pending.current = url.pathname;
      setLabel(
        (anchor.dataset.handoffLabel || anchor.textContent || url.pathname)
          .replace(/\s+/g, ' ')
          .trim()
          .slice(0, 42)
      );
      setPhase('covering');

      pushTimer.current = window.setTimeout(() => {
        router.push(`${url.pathname}${url.search}${url.hash}`);
      }, 320);

      safetyTimer.current = window.setTimeout(() => {
        pending.current = null;
        setPhase('idle');
        setLabel('');
      }, 5000);
    };

    document.addEventListener('click', onClick, true);

    return () => {
      document.removeEventListener('click', onClick, true);
      window.clearTimeout(pushTimer.current);
      window.clearTimeout(leaveTimer.current);
      window.clearTimeout(safetyTimer.current);
    };
  }, [router]);

  return (
    <div className="handoff" data-phase={phase} aria-hidden="true">
      <div className="handoff-scene">
        <div
          className="handoff-rail"
          style={{ '--day-progress': dayProgress } as CSSProperties}
        >
          <span className="handoff-rail-line" />
          {HOURS.map((hour) => (
            <span
              className={`handoff-tick${hour % 6 === 0 ? ' is-major' : ''}`}
              key={hour}
              style={{ left: `${(hour / 24) * 100}%` }}
            />
          ))}
          <span className="handoff-rail-marker" />
        </div>
        <div className="handoff-copy">
          <span className="handoff-kicker mono">Day / Transfer</span>
          <span className="handoff-destination">{label || 'Dokkit'}</span>
        </div>
      </div>
    </div>
  );
}
