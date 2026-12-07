'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

type Phase = 'idle' | 'covering' | 'leaving';

/**
 * Clicking through the site closes the day: two paper bands meet, the
 * destination is named, then the bands part on the page you asked for.
 * Links keep working if this never mounts; reduced motion is untouched.
 */
export default function DayTransitions() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>('idle');
  const [label, setLabel] = useState('');

  const phaseRef = useRef<Phase>('idle');
  const pending = useRef<string | null>(null);
  const pushTimer = useRef<number | undefined>(undefined);
  const leaveTimer = useRef<number | undefined>(undefined);
  const safetyTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    if (!pending.current || pathname !== pending.current) return;
    pending.current = null;
    window.clearTimeout(safetyTimer.current);
    setPhase('leaving');
    leaveTimer.current = window.setTimeout(() => {
      setPhase('idle');
      setLabel('');
    }, 440);
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (phaseRef.current !== 'idle' || pending.current) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href]');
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
        (anchor.dataset.handoffLabel || anchor.textContent || '')
          .replace(/\s+/g, ' ')
          .trim()
          .slice(0, 42)
      );
      setPhase('covering');

      pushTimer.current = window.setTimeout(() => {
        router.push(`${url.pathname}${url.search}${url.hash}`);
      }, 260);

      safetyTimer.current = window.setTimeout(() => {
        pending.current = null;
        setPhase('idle');
        setLabel('');
      }, 4000);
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
      <span className="handoff-band is-top" />
      <span className="handoff-band is-bottom" />
      <span className="handoff-seam" />
      <span className="handoff-label">
        <span className="handoff-kicker mono">Closing the day</span>
        <span className="handoff-destination">{label || 'Dokkit'}</span>
      </span>
    </div>
  );
}
