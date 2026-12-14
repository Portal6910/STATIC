import { useState } from 'react';
import { POLLING_PROFILES, PollingRateHz } from '../utils/powerLogic';
import { ResilientImage, ScrollReveal } from './ReactiveEffects';

interface HardwareLayer {
  id: string;
  index: string;
  name: string;
  title: string;
  summary: string;
  hotspotTop: string;
  hotspotLeft: string;
  specs: { label: string; value: string }[];
}

const HARDWARE_LAYERS: HardwareLayer[] = [
  {
    id: 'shell',
    index: '01',
    name: 'Karbon & Magnezyum Gövde',
    title: '54 gramda sıfır esneme sunan rijit şasi',
    summary:
      'İnce duvarlı karbon takviyeli dış kabuk, endüktif bobin ve 500 mAh batarya barındırmasına rağmen fareyi 54 gram seviyesinde tutarak en sert flick hareketlerinde bilek yükünü sıfırlar.',
    hotspotTop: '18%',
    hotspotLeft: '44%',
    specs: [
      { label: 'Toplam Ağırlık', value: '54 g' },
      { label: 'Duvar Kalınlığı', value: '0.75 mm' },
      { label: 'Kaplama', value: 'Mat Mikro-Doku' },
    ],
  },
  {
    id: 'switches',
    index: '02',
    name: 'Optik Anahtarlar & PAW3950',
    title: '0.2 ms optik tetik ve 30.000 DPI hassasiyet',
    summary:
      'Kızılötesi ışık bariyerli optik mikro anahtarlar mekanik çift tıklama sıçramasını ortadan kaldırır. PAW3950 sensör ise cam padler dahil 750 IPS hızda piksel kilidini korur.',
    hotspotTop: '43%',
    hotspotLeft: '49%',
    specs: [
      { label: 'Optik Sensör', value: 'PAW3950 (30K DPI)' },
      { label: 'Anahtar Tepkisi', value: '0.20 ms (90M Ömür)' },
      { label: 'Kablosuz MCU', value: '8000 Hz Çift Çekirdek' },
    ],
  },
  {
    id: 'bypass',
    index: '03',
    name: '500 mAh Hücre & Bypass PMIC',
    title: 'Tek şarjda 3 hafta güç, dolunca tam izolasyon',
    summary:
      'Yüksek enerji yoğunluklu 500 mAh LiPo hücre, entegre Akıllı Bypass PMIC ile yönetilir. %100 doluluk algılandığı an batarya hattı kesilir; mouse gücü doğrudan bobinden alır.',
    hotspotTop: '65%',
    hotspotLeft: '51%',
    specs: [
      { label: 'Batarya Kapasitesi', value: '500 mAh LiPo' },
      { label: 'Dışarıda Kullanım', value: '2–3 Hafta (BLE/1K)' },
      { label: 'Bypass Geçişi', value: '< 10 µs MOSFET' },
    ],
  },
  {
    id: 'coil',
    index: '04',
    name: 'Endüktif Alıcı Bobin & PTFE',
    title: 'Pad ile temassız kesintisiz rezonans',
    summary:
      'Mouse tabanına sıfır çıkıntıyla gömülen düz spiral bakır alıcı bobin, hem FlexPad hem de mevcut padinizin altındaki BaseDock üzerinden yüksek verimle enerji çeker.',
    hotspotTop: '84%',
    hotspotLeft: '48%',
    specs: [
      { label: 'Bobin Tipi', value: 'Düz Spiral Litz Bakır' },
      { label: 'Aktarım Mesafesi', value: '1.5 – 6.0 mm' },
      { label: 'Ayaklar', value: '%100 Saf PTFE' },
    ],
  },
];

const POLLING_LIST: PollingRateHz[] = [1000, 2000, 4000, 8000];

const MARQUEE_SPECS = [
  '8000 Hz Kablosuz Yoklama',
  '0.125 ms Gecikme',
  '500 mAh Yüksek Kapasite',
  '%100 Bypass Batarya Koruması',
  'Esnek Flex-PCB Mouse Pad',
  '2 mm Pad Altı Şarj Platformu',
  '2–3 Hafta Mobil Kullanım',
  '₺4.000 Rekabetçi Fiyat',
];

export function EngineeringExplodedSection() {
  const [activeLayerId, setActiveLayerId] = useState<string>('bypass');
  const [pollingHz, setPollingHz] = useState<PollingRateHz>(8000);

  const activeLayer =
    HARDWARE_LAYERS.find((l) => l.id === activeLayerId) ?? HARDWARE_LAYERS[0];
  const pollingProfile = POLLING_PROFILES[pollingHz];
  const estimatedOffPadHours = Math.round(500 / pollingProfile.activeDrawMa);

  return (
    <section
      id="muhendislik"
      className="scroll-mt-20 border-b border-white/10 bg-[#090B10] py-20 lg:py-28"
    >
      {/* Engineering Marquee Ticker */}
      <div className="mb-16 overflow-hidden border-y border-white/10 bg-[#07080B] py-3.5">
        <div className="marquee-track flex items-center gap-8">
          {[...MARQUEE_SPECS, ...MARQUEE_SPECS].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-8 shrink-0">
              <span className="font-mono text-xs font-medium tracking-wide text-zinc-300 whitespace-nowrap">
                {item}
              </span>
              <span aria-hidden="true" className="text-[#EF233C]">
                ·
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1200px] px-6">
        {/* Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-[#EF233C]">
              03 · Katmanlı Donanım &amp; 8000 Hz Mimarisi
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              250 dolarlık geçmişin hatalarından arındırılmış iç mimari
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-zinc-300 lg:col-span-5">
            Dört donanım katmanını inceleyerek akıllı güç devresi, 500 mAh batarya ve 8000 Hz
            espor sensörünün tek gövdede nasıl konumlandığını görün.
          </p>
        </div>

        {/* Exploded Hardware Interactive Grid */}
        <ScrollReveal className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Exploded Photo with Interactive Hotspot Pins (6 cols) */}
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#07080B] lg:col-span-6">
            <ResilientImage
              src="/src/assets/images/zener_exploded_stack_1797266831675.jpg"
              alt="STATIC ST-01 patlatılmış iç donanım katmanları: karbon kabuk, optik anahtar, PAW3950 PCB, 500mAh pil ve spiral bakır bobin"
              fallbackTitle="STATIC ST-01 Katmanlı Donanım Görünümü"
              className="h-full min-h-[380px] w-full object-cover"
            />
            <div aria-hidden="true" className="scan-sweep-line" />
            {HARDWARE_LAYERS.map((layer) => {
              const selected = layer.id === activeLayerId;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setActiveLayerId(layer.id)}
                  aria-label={`${layer.index}. ${layer.name} katmanını incele`}
                  aria-pressed={selected}
                  style={{ top: layer.hotspotTop, left: layer.hotspotLeft }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border font-mono text-xs font-bold transition-all duration-150 cursor-pointer ${
                    selected
                      ? 'hotspot-pulse-ring scale-110 border-white bg-[#EF233C] text-white shadow-[0_0_20px_rgba(239,35,60,0.65)]'
                      : 'border-white/40 bg-[#07080B]/85 text-zinc-200 hover:border-white hover:bg-[#181B24]'
                  }`}
                >
                  {layer.index}
                </button>
              );
            })}
          </div>

          {/* Right: Layer Tabs & Telemetry Specs (6 cols) */}
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-[#0F1117] p-6 lg:col-span-6">
            <div role="tablist" aria-label="Donanım katmanları" className="grid grid-cols-1 gap-2">
              {HARDWARE_LAYERS.map((layer) => {
                const selected = layer.id === activeLayerId;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveLayerId(layer.id)}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors duration-150 cursor-pointer ${
                      selected
                        ? 'border-[#EF233C] bg-[#EF233C]/12 text-white'
                        : 'border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/25 hover:text-zinc-200'
                    }`}
                  >
                    <span className="font-display text-sm font-semibold">
                      {`${layer.index}. ${layer.name}`}
                    </span>
                    <span className="font-mono text-xs">
                      {selected ? 'Seçili' : 'İncele'}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl border border-white/10 bg-[#07080B] p-5">
              <h3 className="font-display text-lg font-semibold text-white">
                {activeLayer.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                {activeLayer.summary}
              </p>

              <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-white/10 pt-4">
                {activeLayer.specs.map((sp) => (
                  <div key={sp.label}>
                    <dt className="text-[11px] text-zinc-400">{sp.label}</dt>
                    <dd className="mt-0.5 font-mono text-xs font-semibold text-white">
                      {sp.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </ScrollReveal>

        {/* 8000 Hz Polling Rate Interactive Simulator */}
        <div className="mt-10 rounded-2xl border border-white/10 bg-[#0F1117] p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <h3 className="font-display text-xl font-bold text-white">
                8000 Hz Kablosuz Yoklama Hızı Simülatörü
              </h3>
              <p className="mt-1.5 text-sm text-zinc-400">
                Normalde 8000 Hz yüksek güç tüketir; ancak STATIC pad üzerindeyken pil kaygısı
                olmadan sürekli 8K modunda oynayabilirsiniz.
              </p>
              <div
                role="radiogroup"
                aria-label="Yoklama hızı seçimi"
                className="mt-5 grid grid-cols-4 gap-2"
              >
                {POLLING_LIST.map((hz) => {
                  const active = hz === pollingHz;
                  return (
                    <button
                      key={hz}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setPollingHz(hz)}
                      className={`rounded-xl border py-2.5 font-mono text-xs font-semibold transition-all duration-150 cursor-pointer ${
                        active
                          ? 'border-[#EF233C] bg-[#EF233C] text-white'
                          : 'border-white/10 bg-[#07080B] text-zinc-300 hover:border-white/30'
                      }`}
                    >
                      {`${hz} Hz`}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
              <div className="rounded-xl border border-white/10 bg-[#07080B] p-4">
                <p className="text-xs text-zinc-400">Paket İletim Aralığı</p>
                <p className="mt-1.5 font-mono text-2xl font-bold text-white">
                  {`${pollingProfile.intervalMs} ms`}
                </p>
                <p className="mt-1 font-mono text-xs text-amber-400">
                  {`${pollingProfile.packetsPerSec.toLocaleString('tr-TR')} paket/sn`}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#07080B] p-4">
                <p className="text-xs text-zinc-400">Pad Dışında 500 mAh Süre</p>
                <p className="mt-1.5 font-mono text-2xl font-bold text-white">
                  {`${estimatedOffPadHours} Saat`}
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  Pad üzerinde sınırsız (Bypass)
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#07080B] p-4">
                <p className="text-xs text-zinc-400">Uyumlu Monitör Sınıfı</p>
                <p className="mt-1.5 font-display text-sm font-bold text-white">
                  {pollingProfile.monitorClass}
                </p>
                <p className="mt-1 text-xs text-zinc-400">Sıfır mikro-takılma adımı</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
