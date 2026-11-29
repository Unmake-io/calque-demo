'use client';
import { useEffect, useRef } from 'react';

// The ledger field: a grid of dots, one per invoice. A sweep lights them as Acme sends them (periwinkle), then most
// turn mint as they get paid, a few stay amber (late, reminded). Plays once; with reduced motion it shows the end.
export function Ledger() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext('2d'); if (!ctx) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let w = 0, h = 0, raf = 0, cur = 0;
    const cols = 34, rows = 30;
    // deterministic noise so every visit draws the same ledger
    let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const cells = Array.from({ length: cols * rows }, (_, i) => {
      const x = i % cols, y = Math.floor(i / cols);
      // a rising band: more invoices toward the right, like a growing month
      const band = Math.abs(y / rows - (0.72 - (x / cols) * 0.42));
      const on = rnd() > band * 1.7 + 0.08;
      const r = rnd();
      return { x, y, on, sent: x / cols * 0.7 + rnd() * 0.12, paid: r < 0.82 ? x / cols * 0.7 + 0.25 + rnd() * 0.2 : 9, late: r >= 0.82 && r < 0.9 };
    });
    const size = () => { const b = c.getBoundingClientRect(); w = b.width; h = b.height; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const draw = (t: number) => {
      cur = t;
      ctx.clearRect(0, 0, w, h);
      const gx = w / (cols + 1), gy = h / (rows + 1);
      for (const k of cells) {
        const px = gx * (k.x + 1), py = gy * (k.y + 1);
        let col = 'rgba(255,255,255,0.07)', r = 1.3;
        if (k.on && t >= k.sent) { col = 'rgba(142,140,255,0.9)'; r = 2; }
        if (k.on && t >= k.paid) { col = 'rgba(91,227,161,0.95)'; r = 2.2; }
        if (k.on && k.late && t >= k.sent + 0.3) { col = 'rgba(245,177,76,0.95)'; r = 2.2; }
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fill();
      }
    };
    size();
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still) draw(2);
    else { const t0 = performance.now(); const loop = (now: number) => { const t = (now - t0) / 2600; draw(t); if (t < 1.4) raf = requestAnimationFrame(loop); }; raf = requestAnimationFrame(loop); }
    const ro = new ResizeObserver(() => { size(); draw(cur); }); ro.observe(c);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" />;
}
