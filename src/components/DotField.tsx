'use client';

import { useEffect, useRef } from 'react';

/**
 * A quiet field of dots behind the whole site.
 * Near the cursor, dots grow and darken, and faint lines fan out from the cursor to each
 * of them ("connecting the dots"), then everything settles back when the cursor leaves.
 *
 * Performance: the field is drawn once; after that only the small square around the
 * cursor is redrawn, and the animation loop stops completely when nothing is moving.
 * Touch screens and reduced-motion users get the static field only.
 */

const SPACING = 46; // px between dots
const JITTER = 0; // px of fixed per-dot irregularity (0 = a clean grid)
const RADIUS = 200; // cursor influence radius, px
const BASE_R = 1.35; // dot radius at rest
const BASE_A = 0.13; // dot opacity at rest

// deterministic hash in [0,1) so the field looks identical on every redraw
function hash(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

export default function DotField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    // dot color follows the theme (--ink); re-read whenever the theme changes
    let ink = '28,27,25';
    let dim = 1; // light dots on a dark page read brighter, so tone them down
    const readInk = () => {
      dim = document.documentElement.dataset.theme === 'dark' ? 0.7 : 1;
      ink = getComputedStyle(document.documentElement).getPropertyValue('--ink').trim().split(/\s+/).join(',') || ink;
    };
    readInk();
    const interactive =
      window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0, h = 0, dpr = 1, cols = 0, rows = 0;
    let px: Float32Array, py: Float32Array; // dot positions

    // pointer state: target (raw) and eased (what we draw)
    const target = { x: -9999, y: -9999 };
    const eased = { x: -9999, y: -9999 };
    let energy = 0, energyTarget = 0, lastMove = 0;
    let raf = 0;
    let dirty: { x0: number; y0: number; x1: number; y1: number } | null = null;

    function build() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas!.width = Math.round(w * dpr);
      canvas!.height = Math.round(h * dpr);
      canvas!.style.width = w + 'px';
      canvas!.style.height = h + 'px';
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(w / SPACING) + 1;
      rows = Math.ceil(h / SPACING) + 1;
      px = new Float32Array(cols * rows);
      py = new Float32Array(cols * rows);
      const ox = (w - (cols - 1) * SPACING) / 2;
      const oy = (h - (rows - 1) * SPACING) / 2;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const k = j * cols + i;
          px[k] = ox + i * SPACING + (hash(i, j) - 0.5) * 2 * JITTER;
          py[k] = oy + j * SPACING + (hash(j + 91, i + 17) - 0.5) * 2 * JITTER;
        }
      }
      drawRegion(0, 0, w, h);
    }

    // influence of the cursor on dot k, eased with smoothstep, scaled by energy
    function influence(k: number) {
      if (energy < 0.001) return 0;
      const dx = px[k] - eased.x, dy = py[k] - eased.y;
      const d2 = dx * dx + dy * dy;
      if (d2 > RADIUS * RADIUS) return 0;
      const t = 1 - Math.sqrt(d2) / RADIUS;
      return t * t * (3 - 2 * t) * energy;
    }

    function pos(k: number, f: number): [number, number] {
      if (f === 0) return [px[k], py[k]];
      const dx = px[k] - eased.x, dy = py[k] - eased.y;
      const d = Math.hypot(dx, dy) || 1;
      const push = -4 * f; // drawn gently toward the cursor
      return [px[k] + (dx / d) * push, py[k] + (dy / d) * push];
    }

    function drawRegion(x0: number, y0: number, x1: number, y1: number) {
      const c = ctx!;
      c.clearRect(x0, y0, x1 - x0, y1 - y0);
      c.save();
      c.beginPath();
      c.rect(x0, y0, x1 - x0, y1 - y0);
      c.clip();

      const i0 = Math.max(0, Math.floor(x0 / SPACING) - 1), i1 = Math.min(cols - 1, Math.ceil(x1 / SPACING) + 1);
      const j0 = Math.max(0, Math.floor(y0 / SPACING) - 1), j1 = Math.min(rows - 1, Math.ceil(y1 / SPACING) + 1);

      // lines from the cursor out to each nearby dot, drawn first so dots sit on top
      if (energy > 0.001) {
        c.lineWidth = 0.6;
        for (let j = j0; j <= j1; j++) {
          for (let i = i0; i <= i1; i++) {
            const k = j * cols + i;
            const f = influence(k);
            if (f < 0.04) continue;
            const [x, y] = pos(k, f);
            c.strokeStyle = `rgba(${ink},${(f * 0.16 * dim).toFixed(3)})`;
            c.beginPath();
            c.moveTo(eased.x, eased.y);
            c.lineTo(x, y);
            c.stroke();
          }
        }
      }

      for (let j = j0; j <= j1; j++) {
        for (let i = i0; i <= i1; i++) {
          const k = j * cols + i;
          const f = influence(k);
          const [x, y] = pos(k, f);
          c.fillStyle = `rgba(${ink},${((BASE_A + f * 0.32) * dim).toFixed(3)})`;
          c.beginPath();
          c.arc(x, y, BASE_R + f * 1.6, 0, Math.PI * 2);
          c.fill();
        }
      }
      c.restore();
    }

    function box() {
      const pad = RADIUS + SPACING;
      return { x0: eased.x - pad, y0: eased.y - pad, x1: eased.x + pad, y1: eased.y + pad };
    }

    function frame(now: number) {
      // after the cursor rests for a while, let the field relax
      // slow, relaxed response: fade in gently, settle back even more gently
      if (energyTarget > 0 && now - lastMove > 2400) energyTarget = 0;
      const k = energy < energyTarget ? 0.035 : 0.012;
      energy += (energyTarget - energy) * k;
      eased.x += (target.x - eased.x) * 0.06;
      eased.y += (target.y - eased.y) * 0.06;

      const b = box();
      const r = dirty
        ? { x0: Math.min(dirty.x0, b.x0), y0: Math.min(dirty.y0, b.y0), x1: Math.max(dirty.x1, b.x1), y1: Math.max(dirty.y1, b.y1) }
        : b;
      drawRegion(Math.max(0, r.x0), Math.max(0, r.y0), Math.min(w, r.x1), Math.min(h, r.y1));
      dirty = b;

      const still = Math.abs(target.x - eased.x) < 0.3 && Math.abs(target.y - eased.y) < 0.3;
      if (energy < 0.002 && energyTarget === 0 && still) {
        energy = 0;
        drawRegion(Math.max(0, b.x0), Math.max(0, b.y0), Math.min(w, b.x1), Math.min(h, b.y1));
        dirty = null;
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(frame);
    }

    function wake() {
      if (!raf) raf = requestAnimationFrame(frame);
    }

    function onMove(e: PointerEvent) {
      if (e.pointerType !== 'mouse') return;
      if (eased.x < -1000) {
        eased.x = e.clientX;
        eased.y = e.clientY;
      }
      target.x = e.clientX;
      target.y = e.clientY;
      energyTarget = 1;
      lastMove = performance.now();
      wake();
    }
    function onLeave(e: MouseEvent) {
      if (!e.relatedTarget) {
        energyTarget = 0;
        wake();
      }
    }

    let resizeT: ReturnType<typeof setTimeout>;
    function onResize() {
      clearTimeout(resizeT);
      resizeT = setTimeout(() => {
        dirty = null;
        build();
      }, 120);
    }

    build();
    window.addEventListener('resize', onResize);
    const themeWatch = new MutationObserver(() => {
      readInk();
      dirty = null;
      drawRegion(0, 0, w, h);
    });
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    if (interactive) {
      window.addEventListener('pointermove', onMove, { passive: true });
      document.addEventListener('mouseout', onLeave);
    }
    return () => {
      cancelAnimationFrame(raf);
      themeWatch.disconnect();
      clearTimeout(resizeT);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseout', onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 h-full w-full" />;
}
