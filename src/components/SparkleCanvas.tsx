import React, { useEffect, useRef } from 'react';

interface SparkleCanvasProps {
  dark?: boolean;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  alpha: number;
  baseAlpha: number;
  speedY: number;
  speedX: number;
  phase: number;
  color: string;
  isStar: boolean;
}

export const SparkleCanvas: React.FC<SparkleCanvasProps> = ({ dark = false, className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = 0;
    let height = 0;

    const palette = dark
      ? ['rgba(237,215,178,', 'rgba(205,184,238,', 'rgba(255,255,255,']
      : ['rgba(201,164,108,', 'rgba(130,96,184,', 'rgba(255,255,255,'];

    const createParticle = (w: number, h: number): Particle => {
      const baseAlpha = dark ? 0.18 + Math.random() * 0.55 : 0.14 + Math.random() * 0.42;
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        size: 1.5 + Math.random() * 3.8,
        alpha: baseAlpha,
        baseAlpha,
        speedY: -0.08 - Math.random() * 0.22,
        speedX: (Math.random() - 0.5) * 0.12,
        phase: Math.random() * Math.PI * 2,
        color: palette[Math.floor(Math.random() * palette.length)],
        isStar: Math.random() > 0.45,
      };
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const count = Math.min(36, Math.max(18, Math.floor((width * height) / 36000)));
    const particles: Particle[] = Array.from({ length: count }, () => createParticle(width, height));

    const drawStar = (x: number, y: number, r: number, color: string, alpha: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = `${color}${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(0, -r * 1.9);
      ctx.quadraticCurveTo(0.25, -0.25, r * 1.9, 0);
      ctx.quadraticCurveTo(0.25, 0.25, 0, r * 1.9);
      ctx.quadraticCurveTo(-0.25, 0.25, -r * 1.9, 0);
      ctx.quadraticCurveTo(-0.25, -0.25, 0, -r * 1.9);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    let t = 0;
    const render = () => {
      t += 0.016;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(t + p.phase) * 0.06;
        p.alpha = p.baseAlpha * (0.45 + 0.55 * Math.sin(t * 1.8 + p.phase));

        if (p.y < -12) {
          p.y = height + 12;
          p.x = Math.random() * width;
        }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        if (p.isStar) {
          drawStar(p.x, p.y, p.size, p.color, p.alpha);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.6, 0, Math.PI * 2);
          ctx.fillStyle = `${p.color}${p.alpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      animationId = requestAnimationFrame(render);
    };

    render();
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, [dark]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
};
