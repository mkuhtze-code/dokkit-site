'use client';

import { useEffect, useRef, type ReactNode, type Ref } from 'react';

type TiltProps = {
  children: ReactNode;
  className?: string;
  tag?: 'div' | 'article';
  /** Maximum rotation in degrees. Keep it small; this is paper, not a flyer. */
  strength?: number;
};

/**
 * Surfaces lean a little towards the pointer and draw an accent from the side
 * you entered. Pointer-only and disabled with reduced motion.
 */
export default function Tilt({ children, className = '', tag = 'div', strength = 2.2 }: TiltProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!fine.matches || calm.matches) return;

    let frame = 0;
    let tiltX = 0;
    let tiltY = 0;

    const paint = () => {
      frame = 0;
      el.style.setProperty('--tilt-x', `${tiltX.toFixed(2)}deg`);
      el.style.setProperty('--tilt-y', `${tiltY.toFixed(2)}deg`);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      tiltX = -ny * strength * 2;
      tiltY = nx * strength * 2;
      el.style.setProperty('--tilt-mx', `${((nx + 0.5) * 100).toFixed(1)}%`);
      schedule();
    };

    const onEnter = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty(
        '--sweep-origin',
        event.clientX - rect.left < rect.width / 2 ? '0%' : '100%'
      );
      el.classList.add('is-lit');
    };

    const onLeave = () => {
      tiltX = 0;
      tiltY = 0;
      el.classList.remove('is-lit');
      schedule();
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerenter', onEnter);
    el.addEventListener('pointerleave', onLeave);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerenter', onEnter);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [strength]);

  const classes = `tilt ${className}`;

  if (tag === 'article') {
    return (
      <article ref={ref as Ref<HTMLElement>} className={classes}>
        {children}
      </article>
    );
  }
  return (
    <div ref={ref as Ref<HTMLDivElement>} className={classes}>
      {children}
    </div>
  );
}
