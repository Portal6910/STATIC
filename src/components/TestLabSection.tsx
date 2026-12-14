import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw, Crosshair } from 'lucide-react';
import { GripType, evaluateErgonomics } from '../utils/powerLogic';
import { ScrollReveal } from './ReactiveEffects';

interface TestLabSectionProps {
  onApplyRecommendedSetup: () => void;
}

interface TrailPoint {
  x: number;
  y: number;
  life: number;
}

const GRIP_OPTIONS: { id: GripType; title: string; subtitle: string }[] = [
  { id: 'claw', title: 'Pençe (Claw)', subtitle: 'Kavisli parmaklar, arka avuç desteği' },
  { id: 'palm', title: 'Avuç İçi (Palm)', subtitle: 'Tam avuç teması, rahat bilek açısı' },
  { id: 'fingertip', title: 'Parmak Ucu', subtitle: 'Avuç temasız, hızlı mikro kontrol' },
];

export function TestLabSection({ onApplyRecommendedSetup }: TestLabSectionProps) {
  const [gripType, setGripType] = useState<GripType>('claw');
  const [handLengthCm, setHandLengthCm] = useState(18.5);
  const ergonomics = evaluateErgonomics(gripType, handLengthCm);

  // Live click & speed telemetry state
  const [clickCount, setClickCount] = useState(0);
  const [lastIntervalMs, setLastIntervalMs] = useState<number | null>(null);
  const [peakSpeedPx, setPeakSpeedPx] = useState<number>(0);
  const [doubleClickAlert, setDoubleClickAlert] = useState(false);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  const lastClickTsRef = useRef<number | null>(null);
  const lastMoveRef = useRef<{ x: number; y: number; t: number } | null>(null);
  const padCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const trailRef = useRef<TrailPoint[]>([]);
  const pointerPosRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  useEffect(() => {
    const canvas = padCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    observer.observe(canvas);

    window.addEventListener('resize', resize);

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw subtle inductive grid points
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      for (let gx = 24; gx < width; gx += 32) {
        for (let gy = 24; gy < height; gy += 32) {
          ctx.fillRect(gx, gy, 1.5, 1.5);
        }
      }

      // Draw fading magnetic cursor trail
      const pts = trailRef.current;
      for (let i = pts.length - 1; i >= 0; i--) {
        pts[i].life -= 0.035;
        if (pts[i].life <= 0) {
          pts.splice(i, 1);
        }
      }

      if (pts.length > 1) {
        for (let i = 1; i < pts.length; i++) {
          const prev = pts[i - 1];
          const curr = pts[i];
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.strokeStyle = `rgba(239, 35, 60, ${curr.life * 0.75})`;
          ctx.lineWidth = 2.5 * curr.life;
          ctx.stroke();
        }
      }

      // Draw inductive coil lock rings under active pointer
      if (pointerPosRef.current.active) {
        const { x, y } = pointerPosRef.current;
        ctx.beginPath();
        ctx.arc(x, y, 24, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.55)';
        ctx.lineWidth = 1.25;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(x, y, 42, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(239, 35, 60, 0.28)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      if (isVisible) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = window.setTimeout(() => {
          rafId = window.requestAnimationFrame(tick);
        }, 250) as unknown as number;
      }
    };

    tick();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);

  const handlePadPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    pointerPosRef.current = { x, y, active: true };
    trailRef.current.push({ x, y, life: 1 });
    if (trailRef.current.length > 60) {
      trailRef.current.shift();
    }

    const now = performance.now();
    if (lastMoveRef.current) {
      const dt = (now - lastMoveRef.current.t) / 1000;
      if (dt > 0.002) {
        const dist = Math.hypot(x - lastMoveRef.current.x, y - lastMoveRef.current.y);
        const speed = Math.round(dist / dt);
        if (speed > peakSpeedPx && speed < 40000) {
          setPeakSpeedPx(speed);
        }
      }
    }
    lastMoveRef.current = { x, y, t: now };
  };

  const handlePadClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const now = performance.now();
    if (lastClickTsRef.current !== null) {
      const interval = Math.round(now - lastClickTsRef.current);
      setLastIntervalMs(interval);
      if (interval < 25) {
        setDoubleClickAlert(true);
      }
    }
    lastClickTsRef.current = now;
    setClickCount((c) => c + 1);

    const rect = e.currentTarget.getBoundingClientRect();
    const rx = rect.width > 0 ? e.clientX - rect.left || rect.width / 2 : 120;
    const ry = rect.height > 0 ? e.clientY - rect.top || rect.height / 2 : 100;
    const id = Math.round(now * 1000) + Math.random();
    setRipples((prev) => [...prev.slice(-5), { id, x: rx, y: ry }]);
  };

  const handleReset = () => {
    setClickCount(0);
    setLastIntervalMs(null);
    setPeakSpeedPx(0);
    setDoubleClickAlert(false);
    setRipples([]);
    lastClickTsRef.current = null;
    lastMoveRef.current = null;
    trailRef.current = [];
  };

  return (
    <section
      id="test-alani"
      className="scroll-mt-20 border-b border-white/10 bg-[#07080B] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-[#EF233C]">
              04 · Ergonomi &amp; Gerçek Zamanlı Test Alanı
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              El uyumunu hesapla, mevcut farenin tepkisini test et
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-zinc-300 lg:col-span-5">
            Sağdaki endüktif pad yüzeyinde kendi farenizin tıklama aralığını ve hızını ölçün;
            soldaki araçla ST-01 geometrisinin el ölçünüze uyumunu kontrol edin.
          </p>
        </div>

        <ScrollReveal className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Ergonomics Calculator (5 cols) */}
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-[#0F1117] p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-white">
                  Tutuş ve El Boyutu Hesaplayıcı
                </h3>
                <span className="font-mono text-xs font-bold text-amber-400">
                  {`%${ergonomics.fitScore} · ${ergonomics.fitLabel}`}
                </span>
              </div>

              <div
                role="radiogroup"
                aria-label="Tutuş tipi seçimi"
                className="mt-4 space-y-2"
              >
                {GRIP_OPTIONS.map((opt) => {
                  const active = opt.id === gripType;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setGripType(opt.id)}
                      className={`w-full rounded-xl border px-4 py-3 text-left transition-colors duration-150 cursor-pointer ${
                        active
                          ? 'border-[#EF233C] bg-[#EF233C]/12 text-white'
                          : 'border-white/10 bg-[#07080B] text-zinc-300 hover:border-white/25'
                      }`}
                    >
                      <p className="text-sm font-semibold">{opt.title}</p>
                      <p className="mt-0.5 text-xs text-zinc-400">{opt.subtitle}</p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="hand-length-slider" className="text-zinc-300">
                    El Uzunluğu (Bilekten orta parmak ucuna)
                  </label>
                  <span className="font-mono font-bold text-white">{`${handLengthCm.toFixed(1)} cm`}</span>
                </div>
                <input
                  id="hand-length-slider"
                  type="range"
                  min={15.5}
                  max={21.5}
                  step={0.5}
                  value={handLengthCm}
                  onChange={(e) => setHandLengthCm(Number(e.target.value))}
                  className="static-slider mt-3 w-full"
                />
                <div className="mt-1.5 flex justify-between font-mono text-[11px] text-zinc-500">
                  <span>15.5 cm</span>
                  <span>18.5 cm</span>
                  <span>21.5 cm</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#07080B] p-4">
              <p className="text-xs font-semibold text-white">
                {`Temas Bölgesi: ${ergonomics.contactZone}`}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                {ergonomics.guidance}
              </p>
              <button
                type="button"
                onClick={onApplyRecommendedSetup}
                className="btn-shimmer mt-4 w-full rounded-lg border border-white/15 bg-white/[0.04] py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#EF233C] hover:bg-[#EF233C] cursor-pointer"
              >
                ST-01 Önerilen Kuruluma Geç
              </button>
            </div>
          </div>

          {/* Right: Live GPU Inductive Trail & Debounce Click Tester (7 cols) */}
          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-[#0F1117] p-6 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-semibold text-white">
                  Canlı Tıklama ve Endüktif Takip Test Alanı
                </h3>
                <p className="mt-1 text-xs text-zinc-400">
                  Aşağıdaki yüzeye tıklayarak çift tıklama (debounce) hatasını ve imleç hızını
                  ölçün. ST-01 optik anahtarları 25 ms altı mekanik sıçramaları engeller.
                </p>
              </div>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Test verilerini sıfırla"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-white/30 hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sıfırla</span>
              </button>
            </div>

            {/* Interactive Canvas Test Surface */}
            <button
              type="button"
              onClick={handlePadClick}
              onPointerMove={handlePadPointerMove}
              onPointerLeave={() => {
                pointerPosRef.current.active = false;
              }}
              aria-label="Test için bu alana tıklayın ve imleci gezdirin"
              className="relative h-60 w-full overflow-hidden rounded-xl border border-dashed border-white/20 bg-[#07080B] text-center transition-colors hover:border-[#EF233C]/60 cursor-crosshair focus-visible:outline-2 focus-visible:outline-rose-500"
            >
              <canvas
                ref={padCanvasRef}
                data-testid="live-test-canvas"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full"
              />
              {ripples.map((r) => (
                <span
                  key={r.id}
                  aria-hidden="true"
                  className="click-shockwave"
                  style={{ left: `${r.x}px`, top: `${r.y}px` }}
                />
              ))}
              <div className="pointer-events-none relative z-10 flex h-full flex-col items-center justify-center gap-2 px-4">
                <Crosshair className="h-5 w-5 text-[#EF233C]" aria-hidden="true" />
                <span className="font-display text-sm font-semibold text-white">
                  Test için bu alana tıklayın ve imleci gezdirin
                </span>
                <span className="text-xs text-zinc-400">
                  Her tıklama aralığı milisaniye hassasiyetinde ölçülür
                </span>
              </div>
            </button>

            {/* Telemetry Output Readouts */}
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-white/10 bg-[#07080B] p-3.5">
                <span className="block text-[11px] text-zinc-400">Toplam Tık</span>
                <span data-testid="test-click-count" className="mt-1 block font-mono text-xl font-bold text-white">
                  {clickCount}
                </span>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#07080B] p-3.5">
                <span className="block text-[11px] text-zinc-400">Son Aralık</span>
                <span className="mt-1 block font-mono text-xl font-bold text-white">
                  {lastIntervalMs !== null ? `${lastIntervalMs} ms` : '—'}
                </span>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#07080B] p-3.5">
                <span className="block text-[11px] text-zinc-400">Tepe Hız</span>
                <span className="mt-1 block font-mono text-xl font-bold text-amber-400">
                  {peakSpeedPx > 0 ? `${peakSpeedPx} px/sn` : '—'}
                </span>
              </div>
            </div>

            <p className="text-xs text-zinc-400">
              {doubleClickAlert
                ? 'Durum: 25 ms altında çift tıklama sıçraması algılandı! ST-01 optik anahtarları bu hatayı kalıcı olarak engeller.'
                : 'Durum: İstenmeyen çift tıklama sıçraması tespit edilmedi.'}
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
