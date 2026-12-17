'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

type Phase = 'idle' | 'covering' | 'leaving';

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
    const enter = window.setTimeout(() => setPhase('leaving'), 0);
    leaveTimer.current = window.setTimeout(() => {
      setPhase('idle');
      setLabel('');
    }, 460);
    return () => window.clearTimeout(enter);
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
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;

      event.preventDefault();
      event.stopPropagation();
      // The handoff owns this navigation, so the menu cannot close itself.
      window.dispatchEvent(new Event('dokkit:handoff'));

      pending.current = url.pathname;
      setLabel(
        (anchor.dataset.handoffLabel || anchor.textContent || url.pathname)
          .replace(/\s+/g, ' ')
          .trim()
          .slice(0, 42)
      );
      setPhase('covering');

      // Let the rail and destination label resolve before changing routes.
      pushTimer.current = window.setTimeout(() => {
        router.push(`${url.pathname}${url.search}${url.hash}`);
      }, 620);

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
        <div className="handoff-copy">
          <span className="handoff-kicker mono">Day / Transfer</span>
          <span className="handoff-destination">{label || 'Dokkit'}</span>
        </div>
      </div>
    </div>
  );
}
