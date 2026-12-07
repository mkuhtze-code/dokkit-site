'use client';

import { useEffect, useRef, type ReactNode } from 'react';

export default function Magnetic({
  children,
  className = '',
  pull = 0.22,
  max = 7,
}: Readonly<{ children: ReactNode; className?: string; pull?: number; max?: number }>) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!fine.matches || calm.matches) return;

    let frame = 0;
    let x = 0;
    let y = 0;

    const paint = () => {
      frame = 0;
      el.style.setProperty('--mag-x', `${x.toFixed(1)}px`);
      el.style.setProperty('--mag-y', `${y.toFixed(1)}px`);
    };

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      x = Math.max(-max, Math.min(max, (event.clientX - (rect.left + rect.width / 2)) * pull));
      y = Math.max(-max, Math.min(max, (event.clientY - (rect.top + rect.height / 2)) * pull));
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const onLeave = () => {
      x = 0;
      y = 0;
      if (!frame) frame = requestAnimationFrame(paint);
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [max, pull]);

  return (
    <span ref={ref} className={`magnetic ${className}`}>
      {children}
    </span>
  );
}
