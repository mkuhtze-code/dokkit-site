'use client';

import { useEffect, useRef } from 'react';
import { useDay, type PeriodId } from './DayContext';

/**
 * The day, in space.
 *
 * A single canvas sits behind the hero and draws the day that the console is
 * planning: fixed commitments hold the horizon, flexible work floats above it,
 * work that cannot fit sinks below. The pointer leans the field, the clock
 * moves the marker, and the console writes straight into it.
 *
 * Everything is drawn with the 2D canvas API: no 3D library, no network, and
 * no work at all when the reader asks for reduced motion or the canvas is
 * off screen.
 */

type Kind = 'fixed' | 'flex' | 'carry';

type Entry = {
  id: string;
  kind: Kind;
  /** 0..1 position along the horizon. */
  slot: number;
  /** Stable per-item variation, so a row keeps its own place. */
  seed: number;
};

type Node = Entry & {
  x: number;
  y: number;
  alpha: number;
  targetX: number;
  targetY: number;
  targetAlpha: number;
  born: number;
  leaving: boolean;
};

const PERIOD_INDEX: Record<PeriodId, number> = {
  morning: 0,
  midday: 1,
  afternoon: 2,
  evening: 3,
};

const HORIZON_FROM = 9 * 60;
const HORIZON_TO = 18 * 60;
const DUST_COUNT = 72;
const BLUE = '143, 169, 255';
const STEEL = '36, 81, 212';
const PAPER = '241, 239, 230';
const HAZARD = '201, 106, 43';

function hash(id: string) {
  let value = 2166136261;
  for (let index = 0; index < id.length; index += 1) {
    value ^= id.charCodeAt(index);
    value = Math.imul(value, 16777619);
  }
  return ((value >>> 0) % 1000) / 1000;
}

function entriesFrom(
  placed: { id: string; period: PeriodId; fixed?: boolean }[],
  carrying: { id: string }[]
): Entry[] {
  const counts: Record<number, number> = {};
  const entries: Entry[] = [];

  placed.forEach((item) => {
    const period = PERIOD_INDEX[item.period] ?? 0;
    const index = counts[period] ?? 0;
    counts[period] = index + 1;
    const seed = hash(item.id);
    entries.push({
      id: item.id,
      kind: item.fixed ? 'fixed' : 'flex',
      slot: 0.12 + ((period + 0.5) / 4) * 0.76 + (index - 0.5) * 0.045 + (seed - 0.5) * 0.02,
      seed,
    });
  });

  carrying.forEach((item, index) => {
    entries.push({
      id: item.id,
      kind: 'carry',
      slot: 0.2 + hash(item.id) * 0.6 + index * 0.01,
      seed: hash(item.id),
    });
  });

  return entries;
}

export default function DayScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { plan, now } = useDay();

  const dataRef = useRef({ entries: [] as Entry[], now });

  useEffect(() => {
    dataRef.current = { entries: entriesFrom(plan.placed, plan.carrying), now };
  }, [plan, now]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d', { alpha: true });
    if (!context) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const nodes = new Map<string, Node>();
    const dust = Array.from({ length: DUST_COUNT }, (_, index) => ({
      x: hash(`dust-x-${index}`),
      y: hash(`dust-y-${index}`),
      depth: 0.25 + hash(`dust-depth-${index}`) * 0.75,
      drift: 0.2 + hash(`dust-drift-${index}`) * 0.7,
      phase: hash(`dust-phase-${index}`) * Math.PI * 2,
    }));

    let width = 0;
    let height = 0;
    let heroTop = 0;
    let viewportHeight = window.innerHeight;
    let frame = 0;
    let running = true;
    let visible = true;
    let pointerX = 0;
    let pointerY = 0;
    let leanX = 0;
    let leanY = 0;
    let started = performance.now();
    let last = started;

    const resize = () => {
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      heroTop = rect.top;
      viewportHeight = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const syncNodes = (time: number, horizon: number) => {
      const { entries } = dataRef.current;
      const live = new Set(entries.map((entry) => entry.id));

      entries.forEach((entry) => {
        const existing = nodes.get(entry.id);
        if (existing) {
          existing.kind = entry.kind;
          existing.slot = entry.slot;
          existing.leaving = false;
          existing.targetAlpha = 1;
          return;
        }
        const offset = entry.kind === 'carry' ? 64 : entry.kind === 'flex' ? -(52 + entry.seed * 90) : 0;
        nodes.set(entry.id, {
          ...entry,
          x: entry.slot,
          y: horizon + offset,
          alpha: 0,
          targetX: entry.slot,
          targetY: horizon + offset,
          targetAlpha: 1,
          born: time,
          leaving: false,
        });
      });

      nodes.forEach((node) => {
        if (!live.has(node.id)) {
          node.leaving = true;
          node.targetAlpha = 0;
        }
      });
    };

    const draw = (time: number) => {
      if (!running) return;
      const dt = Math.min(64, time - last);
      last = time;
      const seconds = (time - started) / 1000;
      const calm = reduced.matches;
      // A phone has no room beside the type: keep the light, drop the rail so
      // no line ever lands across a sentence.
      const narrow = width < 720;

      context.clearRect(0, 0, width, height);

      leanX += (pointerX - leanX) * 0.045;
      leanY += (pointerY - leanY) * 0.045;

      // Keep the rail in the first screenful, in the open band above the
      // headline, then let it travel with the page as the reader scrolls.
      // Narrow screens have no room beside the type, so the rail sits higher.
      const anchored = viewportHeight * (width < 720 ? 0.44 : 0.56) - heroTop;
      const horizon = Math.max(height * 0.2, Math.min(height * 0.62, anchored)) + leanY * 10;
      const sweep = (Math.sin(seconds * 0.16) * 0.5 + 0.5) * width;

      // Atmosphere: two slow fields of blue behind everything.
      context.globalCompositeOperation = 'lighter';
      // The console covers the right of the hero, so the light is built to
      // bloom in the open left column and spill under the console edge.
      const aurora = context.createRadialGradient(
        width * (0.3 + leanX * 0.02),
        horizon - height * 0.1,
        0,
        width * 0.3,
        horizon - height * 0.1,
        Math.max(width, height) * 0.52
      );
      aurora.addColorStop(0, `rgba(${STEEL}, .55)`);
      aurora.addColorStop(0.4, `rgba(${BLUE}, .18)`);
      aurora.addColorStop(1, `rgba(${BLUE}, 0)`);
      context.fillStyle = aurora;
      context.fillRect(0, 0, width, height);

      const haze = context.createRadialGradient(
        width * (0.74 - leanX * 0.02),
        horizon - height * 0.02,
        0,
        width * 0.74,
        horizon - height * 0.02,
        Math.max(width, height) * 0.4
      );
      haze.addColorStop(0, `rgba(${PAPER}, .09)`);
      haze.addColorStop(1, `rgba(${PAPER}, 0)`);
      context.fillStyle = haze;
      context.fillRect(0, 0, width, height);

      // The working day, laid out in space: a floor, a glowing rail and its
      // hours. A phone drops this furniture so no line lands across a sentence.
      if (!narrow) {
        const vanishX = width * 0.5 + leanX * 26;
        for (let index = 0; index < 9; index += 1) {
          const spread = (index - 4) * 0.28;
          context.strokeStyle = `rgba(${BLUE}, .055)`;
          context.beginPath();
          context.moveTo(vanishX, horizon);
          context.lineTo(width * (0.5 + spread), height + 40);
          context.stroke();
        }
        for (let index = 1; index <= 5; index += 1) {
          const y = horizon + Math.pow(index / 5, 1.7) * (height - horizon);
          context.strokeStyle = `rgba(${BLUE}, ${0.07 - index * 0.008})`;
          context.beginPath();
          context.moveTo(0, y);
          context.lineTo(width, y);
          context.stroke();
        }

        const band = context.createLinearGradient(0, horizon - 90, 0, horizon + 50);
        band.addColorStop(0, `rgba(${BLUE}, 0)`);
        band.addColorStop(0.62, `rgba(${BLUE}, .2)`);
        band.addColorStop(0.73, `rgba(${BLUE}, .42)`);
        band.addColorStop(1, `rgba(${BLUE}, 0)`);
        context.fillStyle = band;
        context.fillRect(0, horizon - 90, width, 140);
      }

      context.globalCompositeOperation = 'source-over';

      if (!narrow) {
        // The rail: a hairline from edge to edge, bright where the day is now.
        const rail = context.createLinearGradient(0, 0, width, 0);
        rail.addColorStop(0, `rgba(${BLUE}, 0)`);
        rail.addColorStop(0.18, `rgba(${BLUE}, .5)`);
        rail.addColorStop(0.5, `rgba(${PAPER}, .5)`);
        rail.addColorStop(0.82, `rgba(${BLUE}, .5)`);
        rail.addColorStop(1, `rgba(${BLUE}, 0)`);
        context.strokeStyle = rail;
        context.lineWidth = 1;
        context.beginPath();
        context.moveTo(0, horizon + 0.5);
        context.lineTo(width, horizon + 0.5);
        context.stroke();

        // Hour ticks. The rail only spans the working day, 09:00 to 18:00.
        context.font = '9px "Space Mono", ui-monospace, monospace';
        context.textAlign = 'center';
        context.textBaseline = 'top';
        for (let hour = 9; hour <= 18; hour += 1) {
          const x = width * (0.12 + ((hour - 9) / 9) * 0.76);
          const major = hour % 3 === 0;
          context.fillStyle = major ? `rgba(${PAPER}, .45)` : `rgba(${PAPER}, .2)`;
          context.fillRect(x, horizon + 5, 1, major ? 8 : 4);
          if (major) {
            context.fillStyle = `rgba(${PAPER}, .42)`;
            context.fillText(String(hour).padStart(2, '0'), x, horizon + 17);
          }
        }
      }

      if (!calm && !narrow) {
        // A slow light passing along the rail keeps the field from freezing.
        const streak = context.createLinearGradient(sweep - 120, 0, sweep + 120, 0);
        streak.addColorStop(0, `rgba(${PAPER}, 0)`);
        streak.addColorStop(0.5, `rgba(${PAPER}, .22)`);
        streak.addColorStop(1, `rgba(${PAPER}, 0)`);
        context.fillStyle = streak;
        context.fillRect(sweep - 120, horizon - 1, 240, 2);
      }

      // Dust: depth without decoration.
      dust.forEach((mote) => {
        if (!calm) {
          mote.y -= 0.000045 * mote.drift * dt;
          if (mote.y < -0.04) mote.y = 1.04;
        }
        const x = width * (mote.x + leanX * 0.012 * mote.depth);
        const y = height * (mote.y + leanY * 0.008 * mote.depth);
        const twinkle = 0.4 + 0.6 * Math.sin(seconds * 0.7 + mote.phase);
        context.beginPath();
        context.fillStyle = `rgba(${BLUE}, ${0.08 + 0.32 * mote.depth * twinkle})`;
        context.arc(x, y, 0.6 + mote.depth * 1.3, 0, Math.PI * 2);
        context.fill();
      });

      // The marker: where the console says the day has reached.
      const minutes = dataRef.current.now;
      const progress = Math.max(0, Math.min(1, (minutes - HORIZON_FROM) / (HORIZON_TO - HORIZON_FROM)));
      const markerX = width * (0.12 + progress * 0.76);
      if (!narrow) {
        const marker = context.createLinearGradient(0, horizon - 54, 0, horizon + 14);
        marker.addColorStop(0, `rgba(${PAPER}, 0)`);
        marker.addColorStop(0.7, `rgba(${PAPER}, .55)`);
        marker.addColorStop(1, `rgba(${PAPER}, .05)`);
        context.strokeStyle = marker;
        context.beginPath();
        context.moveTo(markerX + 0.5, horizon - 54);
        context.lineTo(markerX + 0.5, horizon + 14);
        context.stroke();
        context.beginPath();
        context.fillStyle = `rgba(${PAPER}, .9)`;
        context.arc(markerX, horizon, 2.2, 0, Math.PI * 2);
        context.fill();
      }

      // Work.
      syncNodes(time, horizon);
      const ease = 1 - Math.pow(0.0016, dt / 16.667);

      nodes.forEach((node, id) => {
        const float = node.kind === 'flex' && !calm
          ? Math.sin(seconds * 0.5 + node.seed * 6) * 7
          : 0;
        const offset =
          node.kind === 'fixed'
            ? 0
            : node.kind === 'flex'
              ? -(52 + node.seed * 90) + float
              : 64 + node.seed * 20;
        node.targetX = node.slot;
        node.targetY = horizon + offset;
        node.x += (node.targetX - node.x) * ease;
        node.y += (node.targetY - node.y) * ease;
        node.alpha += (node.targetAlpha - node.alpha) * Math.min(1, dt / 260);

        if (node.leaving && node.alpha < 0.01) {
          nodes.delete(id);
          return;
        }

        const x = width * (0.12 + node.x * 0.76) + leanX * (node.kind === 'carry' ? 6 : 16);
        const y = node.y + leanY * (node.kind === 'carry' ? 4 : 12);
        const alpha = Math.max(0, Math.min(1, node.alpha));
        if (alpha <= 0.01) return;

        const tone = node.kind === 'carry' ? HAZARD : node.kind === 'fixed' ? PAPER : BLUE;

        // Tether back to the rail, so a floating item still belongs to a time.
        if (!narrow) {
          context.strokeStyle = `rgba(${tone}, ${0.16 * alpha})`;
          context.beginPath();
          context.moveTo(x, y);
          context.lineTo(x, horizon);
          context.stroke();
        }

        // Glow, then the body.
        // A low reflection under the rail gives the field a floor.
        if (!narrow) {
          const mirrorY = horizon + (horizon - y) * 0.36;
          const mirror = context.createRadialGradient(x, mirrorY, 0, x, mirrorY, 18);
          mirror.addColorStop(0, `rgba(${tone}, ${0.12 * alpha})`);
          mirror.addColorStop(1, `rgba(${tone}, 0)`);
          context.fillStyle = mirror;
          context.fillRect(x - 20, mirrorY - 20, 40, 40);
        }

        const glow = context.createRadialGradient(x, y, 0, x, y, node.kind === 'fixed' ? 34 : 26);
        glow.addColorStop(0, `rgba(${tone}, ${0.5 * alpha})`);
        glow.addColorStop(1, `rgba(${tone}, 0)`);
        context.fillStyle = glow;
        context.fillRect(x - 38, y - 38, 76, 76);

        if (node.kind === 'fixed') {
          context.beginPath();
          context.strokeStyle = `rgba(${tone}, ${0.95 * alpha})`;
          context.lineWidth = 1.2;
          context.arc(x, y, 6.2, 0, Math.PI * 2);
          context.stroke();
          context.beginPath();
          context.fillStyle = `rgba(${tone}, ${0.9 * alpha})`;
          context.arc(x, y, 1.7, 0, Math.PI * 2);
          context.fill();
        } else if (node.kind === 'flex') {
          context.beginPath();
          context.fillStyle = `rgba(${tone}, ${0.92 * alpha})`;
          context.arc(x, y, 3.4 + node.seed * 1.8, 0, Math.PI * 2);
          context.fill();
        } else {
          context.beginPath();
          context.strokeStyle = `rgba(${tone}, ${0.5 * alpha})`;
          context.lineWidth = 1;
          context.moveTo(x - 3, y + 3);
          context.lineTo(x, y - 2);
          context.lineTo(x + 3, y + 3);
          context.stroke();
        }
        context.lineWidth = 1;
      });

      if (!calm) frame = window.requestAnimationFrame(draw);
    };

    const start = () => {
      if (frame) return;
      last = performance.now();
      frame = window.requestAnimationFrame(draw);
    };

    const stop = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
    };

    resize();
    started = performance.now();
    draw(started);
    if (!reduced.matches) start();

    const onResize = () => {
      resize();
      draw(performance.now());
    };
    const onScroll = () => {
      heroTop = canvas.getBoundingClientRect().top;
    };
    const onMove = (event: PointerEvent) => {
      pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    const onMotion = () => {
      if (reduced.matches) {
        stop();
        draw(performance.now());
      } else if (running && visible) {
        start();
      }
    };
    const onVisibility = () => {
      running = !document.hidden;
      if (running && visible && !reduced.matches) start();
      else stop();
    };
    const observer =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(
            ([entry]) => {
              visible = entry.isIntersecting;
              if (visible && running && !reduced.matches) start();
              else stop();
            },
            { rootMargin: '120px' }
          );

    const resizeObserver =
      typeof ResizeObserver === 'undefined'
        ? null
        : new ResizeObserver(() => {
            resize();
            draw(performance.now());
          });

    observer?.observe(canvas);
    resizeObserver?.observe(canvas);
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    reduced.addEventListener('change', onMotion);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      running = false;
      stop();
      observer?.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onMove);
      reduced.removeEventListener('change', onMotion);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="day-scene" aria-hidden="true" />;
}
