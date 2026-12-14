import React, { useEffect, useRef, useState } from 'react';
import { Cpu } from 'lucide-react';

interface GpuInductiveFieldCanvasProps {
  className?: string;
  accentMode?: 'crimson' | 'amber';
  density?: number;
}

interface FluxNode {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
}

/**
 * Hardware-accelerated Canvas 2D electromagnetic induction field.
 * Tracks pointer proximity to visualize resonant inductive coil coupling,
 * pausing automatically when offscreen or under prefers-reduced-motion.
 */
export function GpuInductiveFieldCanvas({
  className = '',
  accentMode = 'crimson',
  density = 46,
}: GpuInductiveFieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.65,
    y: 0.45,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let nodes: FluxNode[] = [];
    let rafId = 0;
    let isVisible = true;
    let frameTick = 0;

    const initNodes = () => {
      nodes = [];
      for (let i = 0; i < density; i++) {
        const bx = Math.random() * width;
        const by = Math.random() * height;
        nodes.push({
          x: bx,
          y: by,
          baseX: bx,
          baseY: by,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          radius: 1.2 + Math.random() * 1.8,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    };

    resize();

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointerRef.current = {
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
        active: true,
      };
    };

    const onPointerLeave = () => {
      pointerRef.current.active = false;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 },
    );
    observer.observe(canvas);

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    const drawFrame = () => {
      frameTick += 0.018;
      ctx.clearRect(0, 0, width, height);

      const px = pointerRef.current.x * width;
      const py = pointerRef.current.y * height;
      const primaryRgb = accentMode === 'amber' ? '245, 158, 11' : '239, 35, 60';
      const secondaryRgb = '245, 158, 11';

      // Subtle concentric inductive field rings around pointer or focal anchor
      const ringAlpha = pointerRef.current.active ? 0.14 : 0.07;
      for (let r = 1; r <= 3; r++) {
        const radius = 58 * r + Math.sin(frameTick * 1.6 + r) * 8;
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${primaryRgb}, ${ringAlpha / r})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Update and render flux nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReduced) {
          n.baseX += n.vx;
          n.baseY += n.vy;
          if (n.baseX < 0 || n.baseX > width) n.vx *= -1;
          if (n.baseY < 0 || n.baseY > height) n.vy *= -1;
        }

        const dx = px - n.baseX;
        const dy = py - n.baseY;
        const dist = Math.hypot(dx, dy);
        const influenceRadius = 210;

        if (dist < influenceRadius && dist > 1) {
          const pull = (1 - dist / influenceRadius) * 28;
          n.x = n.baseX + (dx / dist) * pull;
          n.y = n.baseY + (dy / dist) * pull;
        } else {
          n.x += (n.baseX - n.x) * 0.12;
          n.y += (n.baseY - n.y) * 0.12;
        }

        const pulse = 0.45 + 0.35 * Math.sin(frameTick * 2 + n.phase);
        const isNearPointer = dist < 170;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = isNearPointer
          ? `rgba(${secondaryRgb}, ${0.42 + pulse * 0.35})`
          : `rgba(${primaryRgb}, ${0.18 + pulse * 0.25})`;
        ctx.fill();

        // Connect adjacent nodes within magnetic threshold
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const linkDist = Math.hypot(n.x - m.x, n.y - m.y);
          if (linkDist < 120) {
            const alpha = (1 - linkDist / 120) * (isNearPointer ? 0.24 : 0.09);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(${primaryRgb}, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      if (!prefersReduced && isVisible) {
        rafId = window.requestAnimationFrame(drawFrame);
      } else if (!prefersReduced && !isVisible) {
        // Lightweight visibility poll when scrolled out of view
        rafId = window.setTimeout(() => {
          rafId = window.requestAnimationFrame(drawFrame);
        }, 250) as unknown as number;
      }
    };

    drawFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, [accentMode, density]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="gpu-inductive-field"
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
}

interface SpotlightTiltCardProps {
  children: React.ReactNode;
  className?: string;
  beam?: boolean;
  tiltStrength?: number;
}

/**
 * ReactBits-inspired cursor-tracking spotlight + subtle 3D CSS perspective tilt card.
 */
export function SpotlightTiltCard({
  children,
  className = '',
  beam = false,
  tiltStrength = 4,
}: SpotlightTiltCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, opacity: 0, rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const ry = tiltStrength > 0 ? ((px - 50) / 50) * tiltStrength : 0;
    const rx = tiltStrength > 0 ? -((py - 50) / 50) * tiltStrength : 0;
    setSpot({ x: px, y: py, opacity: 1, rx, ry });
  };

  const handleMouseLeave = () => {
    setSpot((prev) => ({ ...prev, opacity: 0, rx: 0, ry: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        tiltStrength > 0
          ? {
              transform: `perspective(1200px) rotateX(${spot.rx}deg) rotateY(${spot.ry}deg)`,
              transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
            }
          : undefined
      }
      className={`relative overflow-hidden rounded-2xl border border-white/10 bg-[#0F1117]/90 ${
        beam ? 'border-beam-card' : ''
      } ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: spot.opacity,
          background: `radial-gradient(360px circle at ${spot.x}% ${spot.y}%, rgba(239, 35, 60, 0.14), rgba(245, 158, 11, 0.05) 45%, transparent 72%)`,
        }}
      />
      <div className="relative z-10 flex h-full flex-col justify-between">{children}</div>
    </div>
  );
}

interface KineticSplitTextProps {
  text: string;
  accentWord?: string;
  className?: string;
}

export function KineticSplitText({ text, accentWord, className = '' }: KineticSplitTextProps) {
  const words = text.split(' ');
  return (
    <span className={`inline-block [text-wrap:balance] ${className}`}>
      {words.map((word, idx) => {
        const isAccent = accentWord && word.toLowerCase().includes(accentWord.toLowerCase());
        return (
          <span
            key={`${word}-${idx}`}
            style={{ animationDelay: `${idx * 55}ms` }}
            className={`kinetic-word mr-[0.26em] inline-block ${isAccent ? 'shiny-accent-text' : ''}`}
          >
            {word}
          </span>
        );
      })}
    </span>
  );
}

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'STATIC ST-01 Donanım Görseli',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#141720] via-[#0B0D13] to-[#1A1016] p-8 text-center ${className}`}
      >
        <Cpu className="h-9 w-9 text-rose-500/80" aria-hidden="true" />
        <p className="font-display text-sm font-semibold text-zinc-200">{fallbackTitle}</p>
        <p className="max-w-xs text-xs text-zinc-400">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

interface ScrollRevealProps {
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}

export function ScrollReveal({ children, delayMs = 0, className = '' }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '80px 0px', threshold: 0.02 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`scroll-reveal ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

export function InductiveOrbitOverlay() {
  return (
    <svg
      viewBox="0 0 240 240"
      aria-hidden="true"
      className="pointer-events-none absolute top-4 right-4 h-28 w-28 opacity-55"
    >
      <circle
        cx="120"
        cy="120"
        r="96"
        fill="none"
        stroke="rgba(239,35,60,0.42)"
        strokeWidth="1"
        strokeDasharray="10 8"
        className="coil-orbit-ring"
      />
      <circle
        cx="120"
        cy="120"
        r="70"
        fill="none"
        stroke="rgba(245,158,11,0.48)"
        strokeWidth="1"
        strokeDasharray="6 10"
        className="coil-orbit-ring-reverse"
      />
      <circle cx="120" cy="120" r="3.5" fill="#F59E0B" />
    </svg>
  );
}
