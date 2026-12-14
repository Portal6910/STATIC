import { useState } from 'react';
import { BatteryCharging, Cpu, Laptop, ShieldAlert, Zap } from 'lucide-react';
import {
  ConnectionMode,
  POLLING_PROFILES,
  PollingRateHz,
  calculateBatteryHealthCurve,
  computePowerState,
} from '../utils/powerLogic';
import { ResilientImage, ScrollReveal, SpotlightTiltCard } from './ReactiveEffects';

const POLLING_OPTIONS: PollingRateHz[] = [1000, 2000, 4000, 8000];
const HEALTH_DAY_SAMPLES = [0, 200, 400, 600, 800, 1000];

export function SmartBypassSection() {
  const [onPad, setOnPad] = useState(true);
  const [batteryPct, setBatteryPct] = useState(100);
  const [pollingHz, setPollingHz] = useState<PollingRateHz>(8000);
  const [connectionMode, setConnectionMode] = useState<ConnectionMode>('wireless-8k');

  const sim = computePowerState(batteryPct, onPad, pollingHz, connectionMode);
  const isBypass = sim.mode === 'BYPASS_DIRECT';
  const isCharging = sim.mode === 'CHARGING_AND_ACTIVE';

  const bypassYear3 = calculateBatteryHealthCurve(1000, true);
  const trickleYear3 = calculateBatteryHealthCurve(1000, false);

  // Build SVG polyline coordinates for 1000-day battery health comparison
  const toSvgPoints = (useBypass: boolean) =>
    HEALTH_DAY_SAMPLES.map((day, idx) => {
      const x = 36 + (idx / (HEALTH_DAY_SAMPLES.length - 1)) * 284;
      const pct = calculateBatteryHealthCurve(day, useBypass);
      // Map 55%..100% to y=130..18
      const y = 130 - ((pct - 55) / 45) * 112;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');

  return (
    <section
      id="guc-mimarisi"
      className="scroll-mt-20 border-b border-white/10 bg-[#090B10] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Section Editorial Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-[#EF233C]">
              01 · Akıllı Güç Yönetimi (Asıl Farkımız)
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Bataryayı %100’de devreden çıkaran akıllı bypass mimarisi
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-zinc-300 lg:col-span-5">
            8 yıl önce 250 dolar bandında denenen sistemler pili sürekli dolu tutmaya çalışarak
            hücre ömrünü tüketiyordu. STATIC ST-01, pil %100’e ulaştığı an MOSFET geçişi ile bataryayı
            izole eder ve mouse’u doğrudan pad enerjisiyle çalıştırır.
          </p>
        </div>

        {/* Interactive Simulator Grid */}
        <ScrollReveal className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Controls & Live Schematic (7 cols) */}
          <SpotlightTiltCard beam tiltStrength={0} className="p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <h3 className="font-display text-lg font-semibold text-white">
                  Canlı Güç Akışı Simülatörü
                </h3>
                <p className="mt-0.5 text-xs text-zinc-400">
                  Fareyi pad üzerine koyun veya kaldırın, pil seviyesini değiştirerek bypass geçişini
                  izleyin.
                </p>
              </div>

              {/* Pad On/Off Segmented Control */}
              <div
                role="group"
                aria-label="Mouse konumu"
                className="inline-flex rounded-xl border border-white/10 bg-[#07080B] p-1"
              >
                <button
                  type="button"
                  onClick={() => setOnPad(true)}
                  aria-pressed={onPad}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    onPad ? 'bg-[#EF233C] text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Pad Üzerinde
                </button>
                <button
                  type="button"
                  onClick={() => setOnPad(false)}
                  aria-pressed={!onPad}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    !onPad ? 'bg-zinc-200 text-zinc-950' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Masadan Kaldır (Mobil)
                </button>
              </div>
            </div>

            {/* Interactive Controls Row */}
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="battery-slider" className="font-medium text-zinc-300">
                    Batarya Doluluk Seviyesi
                  </label>
                  <span className="font-mono text-sm font-bold text-white">%{batteryPct}</span>
                </div>
                <input
                  id="battery-slider"
                  type="range"
                  min={10}
                  max={100}
                  step={1}
                  value={batteryPct}
                  onChange={(e) => setBatteryPct(Number(e.target.value))}
                  className="static-slider mt-3 w-full"
                />
                <div className="mt-2.5 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setBatteryPct(62)}
                    className="rounded-md border border-white/10 px-2.5 py-1 text-[11px] font-medium text-zinc-300 hover:border-white/30 hover:text-white cursor-pointer"
                  >
                    %62 Şarj Testi
                  </button>
                  <button
                    type="button"
                    onClick={() => setBatteryPct(100)}
                    className="rounded-md border border-amber-500/40 bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-300 hover:bg-amber-500/20 cursor-pointer"
                  >
                    %100 Bypass Tetikle
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-zinc-300">Bağlantı &amp; Yoklama Modu</span>
                  <span className="font-mono text-zinc-400">
                    {connectionMode === 'bluetooth' ? 'BLE 5.3' : `${pollingHz} Hz`}
                  </span>
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setConnectionMode('wireless-8k')}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      connectionMode === 'wireless-8k'
                        ? 'border-white/30 bg-white/10 text-white'
                        : 'border-white/10 text-zinc-400 hover:text-white'
                    }`}
                  >
                    2.4 GHz (8K)
                  </button>
                  <button
                    type="button"
                    onClick={() => setConnectionMode('bluetooth')}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      connectionMode === 'bluetooth'
                        ? 'border-white/30 bg-white/10 text-white'
                        : 'border-white/10 text-zinc-400 hover:text-white'
                    }`}
                  >
                    Bluetooth (Mobil)
                  </button>
                </div>
                <div className="mt-2 grid grid-cols-4 gap-1">
                  {POLLING_OPTIONS.map((hz) => (
                    <button
                      key={hz}
                      type="button"
                      disabled={connectionMode === 'bluetooth'}
                      onClick={() => setPollingHz(hz)}
                      className={`rounded py-1 font-mono text-[11px] transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                        pollingHz === hz && connectionMode === 'wireless-8k'
                          ? 'bg-[#EF233C] font-bold text-white'
                          : 'bg-white/[0.04] text-zinc-400 hover:text-white'
                      }`}
                    >
                      {hz === 1000 ? '1K' : hz === 2000 ? '2K' : hz === 4000 ? '4K' : '8K'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Live Energy Routing SVG Schematic */}
            <div
              data-testid="power-routing-diagram"
              className="mt-5 rounded-xl border border-white/10 bg-[#07080B] p-4 sm:p-5"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {isBypass ? (
                    <Zap className="h-4 w-4 text-amber-400" aria-hidden="true" />
                  ) : isCharging ? (
                    <BatteryCharging className="h-4 w-4 text-[#EF233C]" aria-hidden="true" />
                  ) : (
                    <Laptop className="h-4 w-4 text-zinc-300" aria-hidden="true" />
                  )}
                  <span className="font-display text-sm font-semibold text-white">
                    {sim.modeLabel}
                  </span>
                </div>
                <span
                  className={`font-mono text-xs font-semibold ${
                    isBypass
                      ? 'text-amber-400'
                      : isCharging
                        ? 'text-[#EF233C]'
                        : 'text-zinc-300'
                  }`}
                >
                  {isBypass
                    ? 'BATARYA İZOLE EDİLDİ'
                    : isCharging
                      ? `BOBİN AKTARIMI: ${sim.coilWatts} W`
                      : `TAHMİNİ SÜRE: ${sim.estimatedOffPadDaysText}`}
                </span>
              </div>

              <svg
                viewBox="0 0 640 175"
                role="img"
                aria-label={`Akıllı güç yönlendirme diyagramı: ${sim.modeLabel}`}
                className="w-full h-auto"
              >
                {/* Node 1: Pad Coil */}
                <rect
                  x="12"
                  y="45"
                  width="136"
                  height="84"
                  rx="12"
                  fill="#11131A"
                  stroke={onPad ? '#EF233C' : '#27272A'}
                  strokeWidth="1.5"
                />
                <text x="80" y="76" textAnchor="middle" fill="#F4F4F5" fontSize="12" fontWeight="600">
                  Pad Bobini (Tx/Rx)
                </text>
                <text
                  x="80"
                  y="96"
                  textAnchor="middle"
                  fill={onPad ? '#F59E0B' : '#71717A'}
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {onPad ? `${sim.coilWatts} W Aktif` : '0.00 W (Uzak)'}
                </text>
                <text x="80" y="114" textAnchor="middle" fill="#A1A1AA" fontSize="10">
                  {onPad ? 'Endüktif Kilitli' : 'Masadan Kaldırıldı'}
                </text>

                {/* Line 1: Pad -> Bypass PMIC */}
                <path
                  d="M 148 87 L 235 87"
                  fill="none"
                  stroke={onPad ? (isBypass ? '#F59E0B' : '#EF233C') : '#27272A'}
                  strokeWidth="2.5"
                  className={onPad ? 'power-flow-line' : ''}
                />

                {/* Node 2: Smart Bypass PMIC */}
                <rect
                  x="235"
                  y="38"
                  width="156"
                  height="98"
                  rx="12"
                  fill="#141720"
                  stroke={isBypass ? '#F59E0B' : '#3F3F46'}
                  strokeWidth="1.5"
                />
                <text x="313" y="68" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
                  Akıllı Bypass PMIC
                </text>
                <text
                  x="313"
                  y="88"
                  textAnchor="middle"
                  fill={isBypass ? '#FBBF24' : '#E4E4E7'}
                  fontSize="10.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {isBypass
                    ? 'MOD: DOĞRUDAN GEÇİŞ'
                    : isCharging
                      ? 'MOD: ÇİFT YÖNLÜ ŞARJ'
                      : 'MOD: HÜCRE BESLEMESİ'}
                </text>
                <text x="313" y="114" textAnchor="middle" fill="#A1A1AA" fontSize="10">
                  {isBypass ? 'MOSFET Bataryayı Kesti' : 'Gerilim Regülasyonu 3.3V'}
                </text>

                {/* Branch Top: PMIC -> 8K Sensor & MCU */}
                <path
                  d="M 391 66 C 435 66, 445 46, 488 46"
                  fill="none"
                  stroke={isBypass ? '#F59E0B' : '#EF233C'}
                  strokeWidth="2.5"
                  className="power-flow-line"
                />

                {/* Branch Bottom: PMIC <-> 500 mAh Battery */}
                <path
                  d="M 391 108 C 435 108, 445 128, 488 128"
                  fill="none"
                  stroke={
                    isBypass ? '#3F3F46' : isCharging ? '#EF233C' : '#E4E4E7'
                  }
                  strokeWidth={isBypass ? '1.5' : '2.5'}
                  strokeDasharray={isBypass ? '4 4' : undefined}
                  className={!isBypass ? 'power-flow-line-slow' : ''}
                />

                {/* Node 3A: 8K MCU & Sensor */}
                <rect
                  x="488"
                  y="14"
                  width="140"
                  height="64"
                  rx="10"
                  fill="#11131A"
                  stroke="#3F3F46"
                  strokeWidth="1.5"
                />
                <text x="558" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600">
                  8K MCU &amp; Sensör
                </text>
                <text
                  x="558"
                  y="60"
                  textAnchor="middle"
                  fill="#F59E0B"
                  fontSize="10.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {`${sim.systemDirectWatts} W · ${
                    connectionMode === 'bluetooth'
                      ? 'BLE'
                      : `${POLLING_PROFILES[pollingHz].intervalMs} ms`
                  }`}
                </text>

                {/* Node 3B: 500 mAh LiPo Battery */}
                <rect
                  x="488"
                  y="96"
                  width="140"
                  height="66"
                  rx="10"
                  fill={isBypass ? '#0C0D12' : '#11131A'}
                  stroke={isBypass ? '#52525B' : isCharging ? '#EF233C' : '#E4E4E7'}
                  strokeWidth="1.5"
                  strokeDasharray={isBypass ? '4 3' : undefined}
                />
                <text x="558" y="121" textAnchor="middle" fill="#F4F4F5" fontSize="11.5" fontWeight="600">
                  {`500 mAh Pil (%${batteryPct})`}
                </text>
                <text
                  x="558"
                  y="142"
                  textAnchor="middle"
                  fill={isBypass ? '#FBBF24' : isCharging ? '#FB7185' : '#D4D4D8'}
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {isBypass
                    ? 'DEVRE DIŞI (0.00 W)'
                    : isCharging
                      ? `+${sim.batteryChargeWatts} W Doluyor`
                      : `Deşarj · ${sim.estimatedOffPadDaysText}`}
                </text>
              </svg>

              <p className="mt-3 text-xs leading-relaxed text-zinc-300">{sim.modeSummary}</p>
            </div>
          </SpotlightTiltCard>

          {/* Right: 1000-Day Battery Health Proof + Travel Portability (5 cols) */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Battery Longevity Chart Card */}
            <div className="rounded-2xl border border-white/10 bg-[#0F1117] p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-zinc-400">3 Yıllık Hücre Sağlığı Projeksiyonu</p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-white">
                    Sürekli şarja son, %95+ kapasite koruma
                  </h3>
                </div>
                <ShieldAlert className="h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
              </div>

              <div className="mt-4 rounded-xl border border-white/10 bg-[#07080B] p-3.5">
                <svg viewBox="0 0 340 155" className="w-full h-auto" role="img" aria-label="1000 günlük batarya sağlığı karşılaştırma grafiği">
                  {/* Horizontal Grid Lines */}
                  {[18, 55, 92, 130].map((y) => (
                    <line
                      key={y}
                      x1="36"
                      y1={y}
                      x2="320"
                      y2={y}
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth="1"
                    />
                  ))}
                  <text x="6" y="22" fill="#A1A1AA" fontSize="9" fontFamily="JetBrains Mono, monospace">
                    100%
                  </text>
                  <text x="10" y="96" fill="#A1A1AA" fontSize="9" fontFamily="JetBrains Mono, monospace">
                    70%
                  </text>
                  <text x="10" y="133" fill="#A1A1AA" fontSize="9" fontFamily="JetBrains Mono, monospace">
                    55%
                  </text>

                  {/* Traditional Trickle Curve */}
                  <polyline
                    fill="none"
                    stroke="#71717A"
                    strokeWidth="2"
                    strokeDasharray="5 4"
                    points={toSvgPoints(false)}
                  />
                  {/* Smart Bypass Curve */}
                  <polyline
                    fill="none"
                    stroke="#F59E0B"
                    strokeWidth="2.5"
                    points={toSvgPoints(true)}
                  />

                  <text x="36" y="148" fill="#71717A" fontSize="9" fontFamily="JetBrains Mono, monospace">
                    0. Gün
                  </text>
                  <text x="165" y="148" fill="#71717A" fontSize="9" fontFamily="JetBrains Mono, monospace">
                    500. Gün
                  </text>
                  <text x="276" y="148" fill="#71717A" fontSize="9" fontFamily="JetBrains Mono, monospace">
                    1000. Gün
                  </text>
                </svg>

                <div className="mt-2 grid grid-cols-2 gap-3 border-t border-white/10 pt-3 text-xs">
                  <div>
                    <span className="font-medium text-amber-400">STATIC Akıllı Bypass</span>
                    <p className="font-mono text-base font-bold text-white">{`%${bypassYear3}`}</p>
                    <p className="text-[11px] text-zinc-400">1000. gün kalan kapasite</p>
                  </div>
                  <div>
                    <span className="font-medium text-zinc-400">Geleneksel Sürekli Şarj</span>
                    <p className="font-mono text-base font-bold text-zinc-300">{`%${trickleYear3}`}</p>
                    <p className="text-[11px] text-zinc-400">Sürekli 4.2V gerilim yıpranması</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Off-Desk Travel Mode Card */}
            <div className="relative flex-1 overflow-hidden rounded-2xl border border-white/10 bg-[#0F1117]">
              <ResilientImage
                src="/src/assets/images/zener_travel_mode_1797266834663.jpg"
                alt="Masadan bağımsız laptop ve seyahat kullanımında STATIC ST-01 kablosuz mouse"
                fallbackTitle="2–3 Hafta Masadan Bağımsız Kullanım"
                className="h-48 w-full object-cover sm:h-52"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090B10] via-[#090B10]/55 to-transparent"
              />
              <div className="relative p-5 -mt-12">
                <div className="flex items-center gap-2 text-xs font-medium text-amber-400">
                  <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Her Kalkışta %100 Dolu Çıkış</span>
                </div>
                <h3 className="mt-1 font-display text-lg font-semibold text-white">
                  Çantana at, 2–3 hafta şarj kablosu arama
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                  Masanızdayken pad zaten bataryayı tam dolu ve sağlıklı tutar. Toplantıya,
                  kafeye veya turnuvaya giderken Bluetooth veya 2.4 GHz ile tek şarjda haftalarca
                  kesintisiz çalışır.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
