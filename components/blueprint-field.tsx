'use client';

import { useEffect, useRef } from 'react';

const COLOURS = ['#FF5468', '#38BDF8', '#38BDF8', '#F1F5F9'];
const LINK = 150;
const REACH = 190;

/** The drifting node mesh behind every page. Joints near the cursor tie themselves to it. */
export function BlueprintField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cursor = { x: -1e4, y: -1e4 };
    let width = 0;
    let height = 0;
    let frame = 0;
    let nodes: { x: number; y: number; vx: number; vy: number; r: number; colour: string }[] = [];

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1;
      nodes.forEach((a, i) => {
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance > LINK) continue;
          ctx.globalAlpha = (1 - distance / LINK) * 0.4;
          ctx.strokeStyle = a.colour;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
        const toCursor = Math.hypot(a.x - cursor.x, a.y - cursor.y);
        if (toCursor < REACH) {
          ctx.globalAlpha = (1 - toCursor / REACH) * 0.7;
          ctx.strokeStyle = '#FF5468';
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(cursor.x, cursor.y);
          ctx.stroke();
        }
        ctx.globalAlpha = 0.75;
        ctx.fillStyle = a.colour;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const tick = () => {
      for (const node of nodes) {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;
      }
      draw();
      frame = requestAnimationFrame(tick);
    };

    const resize = () => {
      if (window.innerWidth === width && Math.abs(window.innerHeight - height) < 120) return; // phone address bar
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      nodes = Array.from({ length: Math.min(Math.round((width * height) / 22000), 60) }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: 1.2 + Math.random() * 1.6,
        colour: COLOURS[i % COLOURS.length],
      }));
      draw();
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      cursor.x = event.clientX;
      cursor.y = event.clientY;
    };
    const onLeave = () => {
      cursor.x = cursor.y = -1e4;
    };

    resize();
    window.addEventListener('resize', resize);
    if (!still) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.documentElement.addEventListener('pointerleave', onLeave);
      frame = requestAnimationFrame(tick);
    }
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div aria-hidden="true" className="blueprint-grid pointer-events-none fixed inset-0 -z-10">
      <canvas ref={ref} className="h-full w-full" />
    </div>
  );
}
