'use client';

import { useEffect, useRef } from 'react';

/**
 * The atmosphere the homepage day sits in: a dark field, a horizon of light,
 * and dust. The rail, the hour labels and the work blocks are DOM and live
 * above this canvas, so nothing here draws a line that could be mistaken for
 * the day itself.
 *
 * Props are read from a ref, so changing them never restarts the loop.
 */

export type DayFieldProps = {
  /** 0..1 scroll progress through the whole page. */
  progress: number;
  /** 0..1 how awake the field is: 0 at the top, 1 mid-page. */
  intensity: number;
  /** Where the day's horizon sits, as a fraction of canvas height. */
  railFraction: number;
  /** 'yours' warms the field slightly: the visitor has put their own work in. */
  accent?: 'sample' | 'yours';
};

const NAVY_TOP = '#05070f';
const NAVY_MID = '#0a1226';
const NAVY_LOW = '#060810';
const BLUE = '143, 169, 255';
const STEEL = '36, 81, 212';
const PAPER = '241, 239, 230';
const WARM = '206, 138, 86';
const DUST_COUNT = 80;
const FLOOR_RAYS = 9;
const FLOOR_LINES = 5;
const SWEEP_SECONDS = 14;

function hash(value: number) {
  const raw = Math.sin(value * 127.1 + 311.7) * 43758.5453;
  return raw - Math.floor(raw);
}

export default function DayField({
  progress,
  intensity,
  railFraction,
  accent = 'sample',
}: DayFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const propsRef = useRef({ progress, intensity, railFraction, accent });

  useEffect(() => {
    propsRef.current = { progress, intensity, railFraction, accent };
  }, [progress, intensity, railFraction, accent]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d', { alpha: false });
    if (!context) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const dust = Array.from({ length: DUST_COUNT }, (_, index) => ({
      x: hash(index + 1),
      y: hash(index + 11),
      depth: 0.25 + hash(index + 21) * 0.75,
      drift: 0.15 + hash(index + 31) * 0.6,
      phase: hash(index + 41) * Math.PI * 2,
      radius: 0.6 + hash(index + 51) * 1.4,
    }));

    let width = 0;
    let height = 0;
    let frame = 0;
    let running = true;
    let pointerX = 0;
    let pointerY = 0;
    let leanX = 0;
    let leanY = 0;
    let started = performance.now();
    let last = started;
    let lastDraw = 0;
    let onScreen = true;
    // The page is moving: hold the field still until the scroll rests. The dust
    // and the sweep are slow, so a short pause cannot be seen, and the scroll
    // keeps the whole frame on a phone.
    let stillUntil = 0;

    const resize = () => {
      // A phone draws this field at a lower density: the haze and dust do not
      // need a retina canvas, and the frame time is what makes scrolling stutter.
      const cap = window.innerWidth <= 860 ? 1.25 : 1.75;
      const ratio = Math.min(cap, window.devicePixelRatio || 1);
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = (time: number) => {
      if (width < 2 || height < 2) return;
      const dt = Math.min(64, Math.max(0, time - last));
      last = time;
      const seconds = (time - started) / 1000;
      const calm = reduced.matches;
      const { progress: pageProgress, intensity: level, railFraction: rail, accent: tone } =
        propsRef.current;

      const awake = Math.max(0, Math.min(1, level));
      leanX += (pointerX - leanX) * 0.04;
      leanY += (pointerY - leanY) * 0.04;

      const horizon = height * Math.max(0.2, Math.min(0.8, rail)) + leanY * 10;
      const vanishX = width * 0.5 + leanX * 26;

      // 1. Base sky, darker at both ends.
      const sky = context.createLinearGradient(0, 0, 0, height);
      sky.addColorStop(0, NAVY_TOP);
      sky.addColorStop(0.42, NAVY_MID);
      sky.addColorStop(0.72, NAVY_MID);
      sky.addColorStop(1, NAVY_LOW);
      context.globalCompositeOperation = 'source-over';
      context.fillStyle = sky;
      context.fillRect(0, 0, width, height);

      context.globalCompositeOperation = 'lighter';

      // 2. The light the day sits in: steel core low-left, pale bloom right.
      const core = context.createRadialGradient(
        width * 0.36 + leanX * 18,
        horizon,
        0,
        width * 0.36 + leanX * 18,
        horizon,
        Math.max(width, height) * 0.54
      );
      core.addColorStop(0, `rgba(${STEEL}, ${0.5 * awake})`);
      core.addColorStop(0.38, `rgba(${BLUE}, ${0.17 * awake})`);
      core.addColorStop(1, `rgba(${BLUE}, 0)`);
      context.fillStyle = core;
      context.fillRect(0, 0, width, height);

      const bloom = context.createRadialGradient(
        width * 0.78 - leanX * 12,
        horizon - height * 0.04,
        0,
        width * 0.78 - leanX * 12,
        horizon - height * 0.04,
        Math.max(width, height) * 0.4
      );
      bloom.addColorStop(0, `rgba(${PAPER}, ${0.08 * awake})`);
      bloom.addColorStop(1, `rgba(${PAPER}, 0)`);
      context.fillStyle = bloom;
      context.fillRect(0, 0, width, height);

      if (tone === 'yours') {
        const warm = context.createRadialGradient(
          width * 0.62,
          horizon + height * 0.02,
          0,
          width * 0.62,
          horizon + height * 0.02,
          Math.max(width, height) * 0.34
        );
        warm.addColorStop(0, `rgba(${WARM}, ${0.1 * awake})`);
        warm.addColorStop(1, `rgba(${WARM}, 0)`);
        context.fillStyle = warm;
        context.fillRect(0, 0, width, height);
      }

      // 3. A floor of faint lines, so the field has depth and not just glow.
      context.lineWidth = 1;
      for (let index = 0; index < FLOOR_RAYS; index += 1) {
        const spread = (index - (FLOOR_RAYS - 1) / 2) * 0.3;
        context.strokeStyle = `rgba(${BLUE}, ${0.055 * awake + 0.015})`;
        context.beginPath();
        context.moveTo(vanishX, horizon);
        context.lineTo(width * (0.5 + spread), height + 40);
        context.stroke();
      }
      for (let index = 1; index <= FLOOR_LINES; index += 1) {
        const y = horizon + Math.pow(index / FLOOR_LINES, 1.7) * (height - horizon);
        context.strokeStyle = `rgba(${BLUE}, ${0.07 - index * 0.008})`;
        context.beginPath();
        context.moveTo(0, y);
        context.lineTo(width, y);
        context.stroke();
      }

      // 4. The band the rail will sit in.
      const haze = context.createLinearGradient(0, horizon - 90, 0, horizon + 54);
      haze.addColorStop(0, `rgba(${BLUE}, 0)`);
      haze.addColorStop(0.6, `rgba(${BLUE}, ${0.17 * awake + 0.03})`);
      haze.addColorStop(0.74, `rgba(${BLUE}, ${0.22 * awake + 0.04})`);
      haze.addColorStop(1, `rgba(${BLUE}, 0)`);
      context.fillStyle = haze;
      context.fillRect(0, horizon - 90, width, 144);

      // 5. Dust: the only thing that moves on its own.
      for (let index = 0; index < dust.length; index += 1) {
        const mote = dust[index];
        if (!calm) {
          mote.y -= 0.000045 * mote.drift * dt;
          if (mote.y < -0.04) mote.y = 1.04;
        }
        const x = width * (mote.x + leanX * 0.012 * mote.depth);
        const y = height * (mote.y + leanY * 0.008 * mote.depth);
        const twinkle = 0.4 + 0.6 * Math.sin(seconds * 0.7 + mote.phase);
        context.fillStyle = `rgba(${BLUE}, ${0.07 + 0.3 * mote.depth * twinkle})`;
        context.beginPath();
        context.arc(x, y, mote.radius, 0, Math.PI * 2);
        context.fill();
      }

      // 6. One slow sweep of pale light along the horizon.
      if (!calm) {
        const phase = (seconds % SWEEP_SECONDS) / SWEEP_SECONDS;
        const sweepX = width * (-0.25 + phase * 1.5);
        const streak = context.createLinearGradient(sweepX - 170, 0, sweepX + 170, 0);
        streak.addColorStop(0, `rgba(${PAPER}, 0)`);
        streak.addColorStop(0.5, `rgba(${PAPER}, ${0.16 * awake + 0.04})`);
        streak.addColorStop(1, `rgba(${PAPER}, 0)`);
        context.fillStyle = streak;
        context.fillRect(sweepX - 170, horizon - 1.5, 340, 3);
      }

      // 7. The page is leaving the day; let the field go quiet with it.
      context.globalCompositeOperation = 'source-over';
      const dusk = Math.max(0, Math.min(1, (pageProgress - 0.82) / 0.18)) * 0.25;
      if (dusk > 0.001) {
        context.fillStyle = `rgba(5, 7, 15, ${dusk})`;
        context.fillRect(0, 0, width, height);
      }
    };

    const tick = (time: number) => {
      if (time < stillUntil) {
        last = time;
      } else {
        // 30fps on a phone, 60 elsewhere: the sweep and the dust are slow enough
        // that half the frames look the same.
        const step = window.innerWidth <= 860 ? 32 : 15;
        if (!lastDraw || time - lastDraw >= step) {
          draw(time);
          lastDraw = time;
        }
      }
      if (running && onScreen && !reduced.matches) frame = window.requestAnimationFrame(tick);
      else frame = 0;
    };

    const start = () => {
      if (frame || reduced.matches) return;
      last = performance.now();
      frame = window.requestAnimationFrame(tick);
    };

    const stop = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
    };

    const onResize = () => {
      resize();
      draw(performance.now());
    };
    const onMove = (event: PointerEvent) => {
      pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    const onScroll = () => {
      stillUntil = performance.now() + 180;
    };
    const gate = () => {
      if (running && onScreen && !reduced.matches) start();
      else stop();
    };
    const onVisibility = () => {
      running = !document.hidden;
      gate();
    };
    const onMotion = () => {
      if (reduced.matches) {
        stop();
        draw(performance.now());
      } else {
        gate();
      }
    };

    const resizeObserver =
      typeof ResizeObserver === 'undefined'
        ? null
        : new ResizeObserver(() => {
            resize();
            draw(performance.now());
          });

    // Nothing to draw while the field is off screen or covered.
    const screenObserver =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(
            (entries) => {
              onScreen = entries.some((entry) => entry.isIntersecting);
              gate();
            },
            { rootMargin: '120px' }
          );

    resize();
    started = performance.now();
    last = started;
    draw(started);
    if (!reduced.matches) start();

    resizeObserver?.observe(canvas);
    screenObserver?.observe(canvas);
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    reduced.addEventListener('change', onMotion);

    return () => {
      running = false;
      stop();
      resizeObserver?.disconnect();
      screenObserver?.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('visibilitychange', onVisibility);
      reduced.removeEventListener('change', onMotion);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="day-field"
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        display: 'block',
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
    />
  );
}
