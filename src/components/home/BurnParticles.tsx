"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  opacity: number;
}

interface BurnParticlesProps {
  active: boolean;
  durationMs: number;
}

export function BurnParticles({ active, durationMs }: BurnParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef<number>(0);
  const startRef = useRef<number>(0);

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const particles: Particle[] = [];
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const { width, height } = parent.getBoundingClientRect();
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);
    startRef.current = performance.now();

    const spawn = (width: number, height: number) => {
      const count = 2 + Math.floor(Math.random() * 2);
      for (let i = 0; i < count; i++) {
        particles.push({
          x: width * (0.25 + Math.random() * 0.5),
          y: height * (0.55 + Math.random() * 0.35),
          vx: (Math.random() - 0.5) * 0.35,
          vy: -0.25 - Math.random() * 0.55,
          size: 1.5 + Math.random() * 3,
          life: 0,
          maxLife: 90 + Math.random() * 70,
          opacity: 0.08 + Math.random() * 0.14,
        });
      }
    };

    const draw = (time: number) => {
      const elapsed = time - startRef.current;
      if (elapsed > durationMs) return;

      const width = canvas.width / dpr;
      const height = canvas.height / dpr;

      ctx.clearRect(0, 0, width, height);

      if (Math.random() < 0.45) spawn(width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.995;
        p.vy -= 0.002;

        const progress = p.life / p.maxLife;
        const alpha = p.opacity * (1 - progress);

        if (progress >= 1) {
          particles.splice(i, 1);
          continue;
        }

        const gradient = ctx.createRadialGradient(
          p.x,
          p.y,
          0,
          p.x,
          p.y,
          p.size * 2,
        );
        gradient.addColorStop(0, `rgba(196, 168, 130, ${alpha})`);
        gradient.addColorStop(1, `rgba(120, 110, 100, 0)`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 2, 0, Math.PI * 2);
        ctx.fill();
      }

      frameRef.current = requestAnimationFrame(draw);
    };

    frameRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frameRef.current);
    };
  }, [active, durationMs]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-20 rounded-2xl"
      aria-hidden
    />
  );
}
