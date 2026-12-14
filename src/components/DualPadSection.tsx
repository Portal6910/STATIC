import { useState } from 'react';
import { Layers, Check, ArrowRight } from 'lucide-react';
import { PAD_SPECS, PadOptionId, formatTry } from '../utils/powerLogic';
import { ResilientImage, ScrollReveal, SpotlightTiltCard } from './ReactiveEffects';

interface DualPadSectionProps {
  selectedPad: PadOptionId;
  onSelectPadAndScroll: (pad: 'flex-pad' | 'base-platform') => void;
}

type PadModelTab = 'flex-pad' | 'base-platform';
type TopSurfaceType = 'control' | 'speed' | 'glass';

const SURFACE_OPTIONS: Record<
  TopSurfaceType,
  { label: string; thickness: string; efficiency: string; desc: string }
> = {
  control: {
    label: 'Kontrol Kumaş (4 mm)',
    thickness: '4.0 mm',
    efficiency: '%91.4 Aktarım',
    desc: 'Klasik kalın dokuma kontrol padleri altında dahi tam endüktif kilit.',
  },
  speed: {
    label: 'Hız Mikro-Dokuma (3 mm)',
    thickness: '3.0 mm',
    efficiency: '%93.8 Aktarım',
    desc: 'Düşük sürtünmeli espor yüzeyleriyle maksimum bobin verimliliği.',
  },
  glass: {
    label: 'Temperli Cam Pad (3.5 mm)',
    thickness: '3.5 mm',
    efficiency: '%92.6 Aktarım',
    desc: 'Alüminyum içermeyen cam yüzeyler üzerinden kayıpsız enerji geçişi.',
  },
};

export function DualPadSection({ selectedPad, onSelectPadAndScroll }: DualPadSectionProps) {
  const [activeTab, setActiveTab] = useState<PadModelTab>(
    selectedPad === 'base-platform' ? 'base-platform' : 'flex-pad',
  );
  const [peelPercent, setPeelPercent] = useState(48);
  const [surfaceType, setSurfaceType] = useState<TopSurfaceType>('control');

  const activeSpec = PAD_SPECS[activeTab];
  const surfaceInfo = SURFACE_OPTIONS[surfaceType];

  return (
    <section
      id="pad-secenekleri"
      className="scroll-mt-20 border-b border-white/10 bg-[#07080B] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-[#EF233C]">
              02 · İki Farklı Mouse Pad Mimarisi
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              İster katlanan esnek PCB pad, ister kendi pad’inin altına koy
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-zinc-300 lg:col-span-5">
            Kullanıcıları tek bir sert plastik yüzeye mahkum etmiyoruz. Kumaş hissini sevenler için
            katlanabilen FlexPad, favori mouse pad’inden vazgeçemeyenler içinse ultra ince alt
            platform geliştirdik.
          </p>
        </div>

        {/* Two-Model Tab Selector */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {(['flex-pad', 'base-platform'] as const).map((tabKey) => {
            const spec = PAD_SPECS[tabKey];
            const isActive = activeTab === tabKey;
            return (
              <button
                key={tabKey}
                type="button"
                onClick={() => setActiveTab(tabKey)}
                aria-pressed={isActive}
                className={`group rounded-2xl border p-5 text-left transition-all duration-150 cursor-pointer ${
                  isActive
                    ? 'border-[#EF233C] bg-[#12141C]'
                    : 'border-white/10 bg-[#0C0E14] hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs font-semibold text-amber-400">
                    {spec.badgeText}
                  </span>
                  <span className="font-mono text-sm font-bold text-white">
                    {`+${formatTry(spec.priceDeltaTry)}`}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-white">{spec.title}</h3>
                <p className="mt-1.5 text-sm text-zinc-300">{spec.subtitle}</p>
              </button>
            );
          })}
        </div>

        {/* Deep Interactive Visual & Layer Peel Inspector */}
        <ScrollReveal className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Interactive Layer Cross-Section & Photo Preview (7 cols) */}
          <SpotlightTiltCard beam tiltStrength={0} className="p-5 sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-zinc-200">
                <Layers className="h-4 w-4 text-[#EF233C]" aria-hidden="true" />
                <span>Katman Kesit İnceleyici (Yüzeyi Soy &amp; Bobini Gör)</span>
              </div>
              <span className="font-mono text-xs text-amber-400">{`Kesit: %${peelPercent}`}</span>
            </div>

            {/* Layered Visual Box */}
            <div className="relative h-72 overflow-hidden rounded-xl border border-white/10 bg-[#07080B] sm:h-88">
              {/* Base Photo */}
              <ResilientImage
                src={activeSpec.imagePath}
                alt={activeSpec.title}
                fallbackTitle={activeSpec.title}
                className="h-full w-full object-cover"
              />
              <div aria-hidden="true" className="scan-sweep-line" />

              {/* Interactive X-Ray / Copper Coil Overlay controlled by Peel Slider */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 overflow-hidden border-l border-amber-400/70 bg-[#090B11]/88 backdrop-blur-[2px]"
                style={{ width: `${peelPercent}%` }}
              >
                <div className="relative h-full w-full p-5">
                  {/* Procedural SVG Resonant Coil Matrix */}
                  <svg
                    viewBox="0 0 420 260"
                    className="h-full w-full opacity-90"
                    preserveAspectRatio="xMidYMid slice"
                  >
                    <defs>
                      <pattern
                        id="coilGrid"
                        width="70"
                        height="70"
                        patternUnits="userSpaceOnUse"
                      >
                        <rect
                          x="6"
                          y="6"
                          width="58"
                          height="58"
                          rx="10"
                          fill="none"
                          stroke="#D97706"
                          strokeWidth="1.2"
                          strokeOpacity="0.65"
                        />
                        <rect
                          x="14"
                          y="14"
                          width="42"
                          height="42"
                          rx="7"
                          fill="none"
                          stroke="#F59E0B"
                          strokeWidth="1.1"
                          strokeOpacity="0.8"
                        />
                        <rect
                          x="22"
                          y="22"
                          width="26"
                          height="26"
                          rx="4"
                          fill="none"
                          stroke="#EF233C"
                          strokeWidth="1.1"
                          strokeOpacity="0.85"
                        />
                      </pattern>
                    </defs>
                    <rect width="420" height="260" fill="url(#coilGrid)" />
                  </svg>
                  <div className="absolute right-4 bottom-4 rounded-lg border border-amber-500/30 bg-[#07080B]/90 px-3 py-2 text-right">
                    <p className="font-mono text-[11px] font-semibold text-amber-400">
                      {activeTab === 'flex-pad'
                        ? 'ESNEK POLYIMIDE FLEX-PCB'
                        : '2.0 MM ANODİZE TX PLATFORM'}
                    </p>
                    <p className="mt-0.5 text-[11px] text-zinc-300">
                      {activeTab === 'flex-pad'
                        ? '18 mikro-bölge rezonans bobin ağı'
                        : 'Mevcut padinizin altından %92+ verim'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Peel Range Slider */}
            <div className="mt-4">
              <label
                htmlFor="pad-peel-slider"
                className="flex items-center justify-between text-xs text-zinc-400"
              >
                <span>Kumaş Yüzey</span>
                <span>İç Bobin Mimarisi</span>
              </label>
              <input
                id="pad-peel-slider"
                type="range"
                min={0}
                max={100}
                value={peelPercent}
                onChange={(e) => setPeelPercent(Number(e.target.value))}
                className="static-slider mt-2 w-full"
              />
            </div>
          </SpotlightTiltCard>

          {/* Right: Engineering Specs & Interactive Surface Compatibility (5 cols) */}
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-[#0F1117] p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-2xl font-bold text-white">{activeSpec.title}</h3>
                <span className="font-mono text-xs text-zinc-400">{activeSpec.thicknessMm}</span>
              </div>

              <div className="mt-5 space-y-3">
                {activeSpec.highlights.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#EF233C]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 h-[1px] bg-white/10" />

              {/* Model-specific Interactive Detail */}
              {activeTab === 'base-platform' ? (
                <div className="mt-5">
                  <p className="text-xs font-semibold text-zinc-300">
                    Mevcut Pad Uyumluluk Testi (Üst Yüzeyi Seçin)
                  </p>
                  <div className="mt-2.5 grid grid-cols-3 gap-2">
                    {(Object.keys(SURFACE_OPTIONS) as TopSurfaceType[]).map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setSurfaceType(key)}
                        className={`rounded-lg border px-2 py-2 text-[11px] font-medium transition-colors duration-75 cursor-pointer ${
                          surfaceType === key
                            ? 'border-amber-400 bg-amber-500/15 text-amber-300'
                            : 'border-white/10 bg-white/[0.02] text-zinc-400 hover:text-white'
                        }`}
                      >
                        {key === 'control'
                          ? 'Kontrol'
                          : key === 'speed'
                            ? 'Hız Kumaş'
                            : 'Cam Pad'}
                      </button>
                    ))}
                  </div>
                  <div className="mt-3 rounded-xl border border-white/10 bg-[#07080B] p-3.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-white">{surfaceInfo.label}</span>
                      <span className="font-mono font-bold text-amber-400">
                        {surfaceInfo.efficiency}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-zinc-400">{surfaceInfo.desc}</p>
                  </div>
                </div>
              ) : (
                <div className="mt-5 rounded-xl border border-white/10 bg-[#07080B] p-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-white">Katlanabilirlik &amp; Taşıma</span>
                    <span className="font-mono font-bold text-amber-400">10.000+ Bükülme</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    Polyimide tabanlı esnek bakır hatlar sayesinde FlexPad’i klasik bir kumaş mouse
                    pad gibi rulo yapıp sırt çantanıza koyabilirsiniz; kırılma veya kalıcı iz
                    oluşturmaz.
                  </p>
                </div>
              )}
            </div>

            <div className="space-y-3 pt-2">
              <dl className="grid grid-cols-2 gap-3 rounded-xl border border-white/10 bg-[#07080B] p-3.5 text-xs">
                <div>
                  <dt className="text-zinc-400">Boyutlar</dt>
                  <dd className="mt-0.5 font-mono font-semibold text-white">
                    {activeSpec.dimensions}
                  </dd>
                </div>
                <div>
                  <dt className="text-zinc-400">Set Fiyat Farkı</dt>
                  <dd className="mt-0.5 font-mono font-semibold text-[#EF233C]">
                    {`+${formatTry(activeSpec.priceDeltaTry)}`}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => onSelectPadAndScroll(activeTab)}
                className="btn-shimmer inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-zinc-950 transition-colors duration-150 hover:bg-zinc-200 cursor-pointer"
              >
                <span>{`${activeSpec.shortLabel} ile Konfigüre Et`}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
