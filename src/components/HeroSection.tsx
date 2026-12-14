import { ArrowDownRight, ShieldCheck } from 'lucide-react';
import {
  FINISH_SPECS,
  MouseFinishId,
  PAD_SPECS,
  PadOptionId,
  calculateBundlePricing,
  formatTry,
} from '../utils/powerLogic';
import {
  GpuInductiveFieldCanvas,
  InductiveOrbitOverlay,
  KineticSplitText,
  ResilientImage,
  SpotlightTiltCard,
} from './ReactiveEffects';

interface HeroSectionProps {
  selectedFinish: MouseFinishId;
  onSelectFinish: (finish: MouseFinishId) => void;
  selectedPad: PadOptionId;
  onSelectPad: (pad: PadOptionId) => void;
  onAddToCart: (finish: MouseFinishId, pad: PadOptionId) => void;
}

const FINISH_LIST = Object.values(FINISH_SPECS);
const PAD_LIST = Object.values(PAD_SPECS);

export function HeroSection({
  selectedFinish,
  onSelectFinish,
  selectedPad,
  onSelectPad,
  onAddToCart,
}: HeroSectionProps) {
  const finishSpec = FINISH_SPECS[selectedFinish];
  const padSpec = PAD_SPECS[selectedPad];
  const bundle = calculateBundlePricing(selectedFinish, selectedPad, 1);

  const showcaseImage =
    selectedFinish === 'titanyum-gumus'
      ? finishSpec.imagePath
      : selectedPad === 'base-platform'
        ? PAD_SPECS['base-platform'].imagePath
        : finishSpec.imagePath;

  return (
    <section
      id="tasarim"
      className="relative scroll-mt-20 overflow-hidden border-b border-white/10 tech-grid-bg pt-8 pb-12 lg:pt-10 lg:pb-14"
    >
      {/* GPU Canvas Inductive Field Backdrop */}
      <div className="pointer-events-none absolute inset-0 opacity-75">
        <GpuInductiveFieldCanvas accentMode="crimson" density={42} />
      </div>
      <div
        aria-hidden="true"
        className="aurora-orb pointer-events-none absolute -top-40 left-1/3 h-[440px] w-[660px] rounded-full bg-[#EF233C]/14 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="aurora-orb pointer-events-none absolute -bottom-32 right-1/4 h-[340px] w-[480px] rounded-full bg-amber-500/8 blur-[130px]"
        style={{ animationDelay: '-5s' }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6">
        {/* Two-Column Balanced Split */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Proposition & Configurator */}
          <div className="flex flex-col justify-between gap-7 lg:col-span-6">
            <div>
              {/* Quiet unboxed metadata line */}
              <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-400">
                <span className="text-[#EF233C]">STATIC ST-01</span>
                <span aria-hidden="true">·</span>
                <span>8000 Hz Kablosuz</span>
                <span aria-hidden="true">·</span>
                <span>Akıllı Bypass Güç Mimarisi</span>
              </div>

              <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.5rem] [text-wrap:balance]">
                <KineticSplitText
                  text="Kullanırken şarj ol. Pil hiç yıpranmasın."
                  accentWord="yıpranmasın."
                />
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-300">
                Özel endüktif şarj destekli mouse pad üzerinde kesintisiz enerji. ST-01, batarya
                %100’e ulaştığı an devreden çıkar; fare doğrudan pad üzerinden beslenerek pil
                sağlığını korur, masadan kalktığınızda 500 mAh tam güçle 3 haftaya kadar yanınızda
                kalır.
              </p>
            </div>

            {/* Interactive Configurator Card */}
            <SpotlightTiltCard beam tiltStrength={0} className="p-5 sm:p-6">
              <div className="space-y-5">
                {/* Finish Selection */}
                <div>
                  <div className="mb-2.5 flex items-center justify-between text-xs">
                    <span className="font-medium text-zinc-400">Kasa Kaplaması</span>
                    <span className="font-semibold text-white">{finishSpec.name}</span>
                  </div>
                  <div
                    role="radiogroup"
                    aria-label="Kasa kaplaması seçimi"
                    className="grid grid-cols-2 gap-2.5"
                  >
                    {FINISH_LIST.map((finish) => {
                      const active = finish.id === selectedFinish;
                      return (
                        <button
                          key={finish.id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => onSelectFinish(finish.id)}
                          className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-[11px] sm:text-xs font-medium transition-colors duration-100 cursor-pointer ${
                            active
                              ? 'border-[#EF233C] bg-[#EF233C]/12 text-white'
                              : 'border-white/10 bg-white/[0.02] text-zinc-300 hover:border-white/25 hover:text-white'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className="h-3.5 w-3.5 shrink-0 rounded-full border border-white/25"
                            style={{ backgroundColor: finish.swatchHex }}
                          />
                          <span className="truncate">{finish.name}</span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-2 text-xs text-zinc-400">{finishSpec.subtitle}</p>
                </div>

                <div className="h-[1px] bg-white/10" />

                {/* Pad Option Selection */}
                <div>
                  <div className="mb-2.5 flex items-center justify-between text-xs">
                    <span className="font-medium text-zinc-400">Şarj Pad Seçeneği</span>
                    <span className="font-mono font-semibold text-amber-400">
                      {padSpec.badgeText}
                    </span>
                  </div>
                  <div
                    role="radiogroup"
                    aria-label="Şarj pad seçeneği"
                    className="grid grid-cols-1 gap-2 sm:grid-cols-3"
                  >
                    {PAD_LIST.map((pad) => {
                      const active = pad.id === selectedPad;
                      return (
                        <button
                          key={pad.id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => onSelectPad(pad.id)}
                          className={`rounded-lg border px-2.5 py-2 text-center text-xs font-semibold transition-all duration-150 whitespace-nowrap truncate cursor-pointer ${
                            active
                              ? 'border-[#EF233C] bg-[#EF233C] text-white'
                              : 'border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/25 hover:text-white'
                          }`}
                        >
                          {pad.shortLabel}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-3 flex items-baseline justify-between gap-4">
                    <span className="text-xs text-zinc-400">{padSpec.subtitle}</span>
                    <span className="font-mono text-xl font-bold text-white whitespace-nowrap shrink-0">
                      {formatTry(bundle.unitPriceTry)}
                    </span>
                  </div>
                </div>

                {/* Primary & Secondary Action */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => onAddToCart(selectedFinish, selectedPad)}
                    className="btn-shimmer flex-1 rounded-xl bg-[#EF233C] px-5 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#D91E36] active:scale-[0.99] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {`Sepete Ekle — ${formatTry(bundle.unitPriceTry)}`}
                  </button>
                  <a
                    href="#guc-mimarisi"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm font-medium text-zinc-200 transition-colors duration-150 hover:border-white/30 hover:text-white whitespace-nowrap shrink-0"
                  >
                    <span>Keşfet</span>
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                <div className="flex items-center justify-between text-xs text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                    <span>2 Yıl Birebir Değişim Garantisi</span>
                  </span>
                  <span className="font-mono text-zinc-300">
                    {`Eski nesil muadillere göre ${formatTry(bundle.savingsVsLegacyTry)} avantaj`}
                  </span>
                </div>
              </div>
            </SpotlightTiltCard>
          </div>

          {/* Right Column: Full-Bleed Stretched Studio Showcase */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[380px] overflow-hidden rounded-2xl border border-white/10 bg-[#0D0F14]">
              <ResilientImage
                src={showcaseImage}
                alt={`${finishSpec.name} STATIC ST-01 kablosuz mouse ve ${padSpec.shortLabel} stüdyo görünümü`}
                fallbackTitle={`ST-01 · ${finishSpec.name}`}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
              />
              <InductiveOrbitOverlay />
              <div aria-hidden="true" className="scan-sweep-line" />
              {/* Measured contrast scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080B]/95 via-[#07080B]/20 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                <div>
                  <p className="font-display text-base font-semibold text-white">
                    {`ST-01 · ${finishSpec.name} · ${padSpec.shortLabel}`}
                  </p>
                  <p className="mt-1 text-xs text-zinc-300">
                    Kutu içeriği: STATIC ST-01 mouse, 8K USB-C alıcı, 500 mAh hücre, Akıllı Bypass taban
                  </p>
                </div>
                <span className="font-mono text-xs font-semibold tracking-wide text-[#EF233C] whitespace-nowrap shrink-0">
                  ÖN SİPARİŞTE
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Hardware KPI Strip */}
        <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-4 lg:gap-8">
          <div>
            <p className="font-mono text-2xl font-bold text-white sm:text-3xl">8000 Hz</p>
            <p className="mt-1 text-sm font-medium text-zinc-200">Kablosuz Yoklama</p>
            <p className="mt-0.5 text-xs text-zinc-400">0.125 ms paket iletim gecikmesi</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-bold text-white sm:text-3xl">%100 Bypass</p>
            <p className="mt-1 text-sm font-medium text-zinc-200">Akıllı Güç Yönetimi</p>
            <p className="mt-0.5 text-xs text-zinc-400">Dolunca pili devreden çıkarır</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-bold text-white sm:text-3xl">500 mAh</p>
            <p className="mt-1 text-sm font-medium text-zinc-200">2–3 Hafta Mobil Güç</p>
            <p className="mt-0.5 text-xs text-zinc-400">2.4 GHz + Bluetooth çift bağlantı</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-bold text-[#EF233C] sm:text-3xl">₺4.000</p>
            <p className="mt-1 text-sm font-medium text-zinc-200">Rekabetçi Mouse Fiyatı</p>
            <p className="mt-0.5 text-xs text-zinc-400">250$’lık eski rakiplere yerli alternatif</p>
          </div>
        </div>
      </div>
    </section>
  );
}
