import React, { useEffect, useRef } from 'react';
import type { GraphicsQuality } from '../game/types';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
  kind: 'firefly' | 'leaf' | 'mote';
  hue: string;
}

interface AtmosphericCanvasProps {
  quality: GraphicsQuality;
  tintColor?: string;
}

export function AtmosphericCanvas({
  quality,
  tintColor = '#2DD4BF',
}: AtmosphericCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const targetCount =
      prefersReduced || quality === 'Low'
        ? 10
        : quality === 'Medium'
        ? 22
        : quality === 'High'
        ? 36
        : 52;

    const pool: Particle[] = [];
    const resize = () => {
      const parent = canvas.parentElement;
      const w = parent ? parent.clientWidth : window.innerWidth;
      const h = parent ? parent.clientHeight : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const w0 = canvas.parentElement?.clientWidth || 420;
    const h0 = canvas.parentElement?.clientHeight || 840;

    for (let i = 0; i < targetCount; i += 1) {
      const kind: Particle['kind'] =
        i % 4 === 0 ? 'leaf' : i % 3 === 0 ? 'mote' : 'firefly';
      pool.push({
        x: (i * 73) % w0,
        y: (i * 137) % h0,
        vx: kind === 'leaf' ? 12 + (i % 5) * 4 : ((i % 7) - 3) * 4,
        vy: kind === 'leaf' ? 18 + (i % 4) * 5 : -8 - (i % 5) * 3,
        size: kind === 'leaf' ? 4 + (i % 3) : 1.6 + (i % 3) * 0.9,
        phase: i * 0.9,
        kind,
        hue: kind === 'mote' ? tintColor : kind === 'firefly' ? '#F5D37A' : '#4ADE80',
      });
    }

    let rafId = 0;
    let lastTs = performance.now();

    const frame = (ts: number) => {
      const dt = Math.min((ts - lastTs) / 1000, 0.05);
      lastTs = ts;

      const width = canvas.parentElement?.clientWidth || window.innerWidth;
      const height = canvas.parentElement?.clientHeight || window.innerHeight;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < pool.length; i += 1) {
        const p = pool[i];
        if (!prefersReduced) {
          p.phase += dt * 2.1;
          p.x += (p.vx + Math.sin(p.phase) * 9) * dt;
          p.y += p.vy * dt;

          if (p.y < -16) p.y = height + 14;
          if (p.y > height + 16) p.y = -14;
          if (p.x < -16) p.x = width + 14;
          if (p.x > width + 16) p.x = -14;
        }

        const pulse = 0.45 + 0.55 * Math.abs(Math.sin(p.phase));
        ctx.save();
        if (p.kind === 'leaf') {
          ctx.translate(p.x, p.y);
          ctx.rotate(Math.sin(p.phase * 0.7) * 0.8);
          ctx.globalAlpha = 0.55;
          ctx.fillStyle = i % 2 === 0 ? '#65A30D' : '#D4A843';
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 1.4, p.size * 0.65, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.globalAlpha = pulse * 0.82;
          ctx.fillStyle = p.hue;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();

          ctx.globalAlpha = pulse * 0.24;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 3.1, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(frame);
      }
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [quality, tintColor]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
