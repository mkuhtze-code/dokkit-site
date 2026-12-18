'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const LEGAL_PREFIXES = ['/privacy', '/terms'];

/**
 * Quiet, shared motion controller for the whole site.
 *
 * - Scenes: [data-scene] elements get --scene-p (0..1 through the viewport)
 *   and --scene-c (-1..1 around the centre). "sticky" scenes measure the
 *   pinned travel instead, so tall sticky sections can drive their own stage.
 * - Pointer scenes: [data-pointer] elements get --px / --py (-1..1) and
 *   --pmx / --pmy (0..100%) so layers can drift with the cursor.
 * - Tilt cards: [data-tilt] elements get --tx / --ty (-1..1) and
 *   --mx / --my (0..100%) for 3D tilt and a glow that follows the pointer.
 *
 * Only the properties change here; CSS does the transforms. Scroll listeners
 * are passive and rAF-throttled, and nothing is pinned or hijacked. With
 * reduced motion or without the html[data-motion="on"] flag this file leaves
 * the page completely alone.
 */
export default function LiveMotion() {
  const pathname = usePathname() ?? '/';

  useEffect(() => {
    if (LEGAL_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))) {
      return;
    }
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const html = document.documentElement;
    if (html.dataset.motion !== 'on') html.dataset.motion = 'on';

    const cleanups: (() => void)[] = [];

    /* ------------------------------------------------------------ scenes */
    const scenes = Array.from(document.querySelectorAll<HTMLElement>('[data-scene]'));
    if (scenes.length) {
      const visible = new Set<HTMLElement>();
      let ticking = false;
      let frame = 0;

      const measure = () => {
        ticking = false;
        const vh = window.innerHeight;
        for (const el of visible) {
          const rect = el.getBoundingClientRect();
          let p: number;
          if (el.dataset.scene === 'sticky') {
            const travel = Math.max(1, rect.height - vh);
            p = Math.min(1, Math.max(0, -rect.top / travel));
          } else {
            const travel = vh + rect.height;
            p = Math.min(1, Math.max(0, (vh - rect.top) / travel));
          }
          el.style.setProperty('--scene-p', p.toFixed(4));
          el.style.setProperty('--scene-c', (p * 2 - 1).toFixed(4));
        }
      };

      const request = () => {
        if (ticking) return;
        ticking = true;
        frame = window.requestAnimationFrame(measure);
      };

      let observer: IntersectionObserver | null = null;
      try {
        observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              const el = entry.target as HTMLElement;
              if (entry.isIntersecting) visible.add(el);
              else visible.delete(el);
            }
            request();
          },
          { rootMargin: '8% 0px 8% 0px' }
        );
        scenes.forEach((el) => observer?.observe(el));
      } catch {
        scenes.forEach((el) => visible.add(el));
      }

      window.addEventListener('scroll', request, { passive: true });
      window.addEventListener('resize', request);
      request();

      cleanups.push(() => {
        observer?.disconnect();
        window.removeEventListener('scroll', request);
        window.removeEventListener('resize', request);
        window.cancelAnimationFrame(frame);
      });
    }

    /* ----------------------------------------------------------- pointer */
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (finePointer) {
      const pointerScenes = Array.from(document.querySelectorAll<HTMLElement>('[data-pointer]'));
      for (const el of pointerScenes) {
        let frame = 0;
        let nx = 0;
        let ny = 0;

        const apply = () => {
          frame = 0;
          el.style.setProperty('--px', nx.toFixed(4));
          el.style.setProperty('--py', ny.toFixed(4));
          el.style.setProperty('--pmx', `${((nx + 1) * 50).toFixed(1)}%`);
          el.style.setProperty('--pmy', `${((ny + 1) * 50).toFixed(1)}%`);
        };

        const onMove = (event: PointerEvent) => {
          const rect = el.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          nx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1));
          ny = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1));
          if (!frame) frame = window.requestAnimationFrame(apply);
        };

        const onLeave = () => {
          nx = 0;
          ny = 0;
          if (!frame) frame = window.requestAnimationFrame(apply);
        };

        el.addEventListener('pointermove', onMove);
        el.addEventListener('pointerleave', onLeave);
        cleanups.push(() => {
          el.removeEventListener('pointermove', onMove);
          el.removeEventListener('pointerleave', onLeave);
          window.cancelAnimationFrame(frame);
        });
      }

      const tiltCards = Array.from(document.querySelectorAll<HTMLElement>('[data-tilt]'));
      for (const el of tiltCards) {
        let frame = 0;
        let tx = 0;
        let ty = 0;

        const apply = () => {
          frame = 0;
          el.style.setProperty('--tx', tx.toFixed(4));
          el.style.setProperty('--ty', ty.toFixed(4));
        };

        const onMove = (event: PointerEvent) => {
          const rect = el.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
          const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
          el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
          el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
          tx = x * 2 - 1;
          ty = y * 2 - 1;
          if (!frame) frame = window.requestAnimationFrame(apply);
        };

        const onLeave = () => {
          tx = 0;
          ty = 0;
          el.style.setProperty('--mx', '50%');
          el.style.setProperty('--my', '50%');
          if (!frame) frame = window.requestAnimationFrame(apply);
        };

        el.addEventListener('pointermove', onMove);
        el.addEventListener('pointerleave', onLeave);
        cleanups.push(() => {
          el.removeEventListener('pointermove', onMove);
          el.removeEventListener('pointerleave', onLeave);
          window.cancelAnimationFrame(frame);
        });
      }
    }

    return () => {
      cleanups.forEach((cleanup) => cleanup());
    };
  }, [pathname]);

  return null;
}
