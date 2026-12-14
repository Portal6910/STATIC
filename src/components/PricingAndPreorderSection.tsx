import React, { useState } from 'react';
import { Check, CheckCircle2 } from 'lucide-react';
import {
  MouseFinishId,
  PAD_SPECS,
  PadOptionId,
  calculateBundlePricing,
  formatTry,
} from '../utils/powerLogic';
import { SpotlightTiltCard, ScrollReveal } from './ReactiveEffects';

interface PricingAndPreorderSectionProps {
  selectedFinish: MouseFinishId;
  onAddToCart: (finish: MouseFinishId, pad: PadOptionId) => void;
}

const PACKAGE_CARDS: {
  padId: PadOptionId;
  title: string;
  tagline: string;
  featured: boolean;
  specs: { label: string; value: string }[];
  ctaLabel: string;
}[] = [
  {
    padId: 'mouse-only',
    title: 'ST-01 Mouse',
    tagline: 'Endüktif alıcı tabanlı 8000 Hz kablosuz performans',
    featured: false,
    specs: [
      { label: 'Yoklama Hızı', value: '8000 Hz / BLE 5.3' },
      { label: 'Batarya', value: '500 mAh (2–3 Hafta)' },
      { label: 'Güç Mimarisi', value: 'Akıllı Bypass PMIC' },
      { label: 'Ağırlık', value: '54 g Dengeli Gövde' },
      { label: 'Sensör', value: 'PAW3950 (30.000 DPI)' },
      { label: 'Kutu İçeriği', value: '8K Alıcı + Örgü Kablo' },
    ],
    ctaLabel: 'Sadece Mouse Ekle',
  },
  {
    padId: 'flex-pad',
    title: 'ST-01 + FlexPad Seti',
    tagline: 'Katlanabilir esnek PCB pad ile kesintisiz masaüstü gücü',
    featured: true,
    specs: [
      { label: 'Pad Teknolojisi', value: 'Esnek Polyimide Flex-PCB' },
      { label: 'Taşınabilirlik', value: 'Rulo Yapılabilir Kumaş' },
      { label: 'Güç Yönetimi', value: '%100’de Pili Devre Dışı Bırakır' },
      { label: 'Pad Ölçüsü', value: '450 × 400 × 3.2 mm' },
      { label: 'Kablosuz Hız', value: '8000 Hz (0.125 ms)' },
      { label: 'Garanti', value: '2 Yıl Birebir Değişim' },
    ],
    ctaLabel: 'FlexPad Setini Seç',
  },
  {
    padId: 'base-platform',
    title: 'ST-01 + BaseDock Seti',
    tagline: 'Kendi mouse pad’inin altına yerleşen 2 mm şarj platformu',
    featured: false,
    specs: [
      { label: 'Platform Kalınlığı', value: '2.0 mm Anodize Alüminyum' },
      { label: 'Yüzey Özgürlüğü', value: 'Kumaş / Cam Tüm Padler' },
      { label: 'Güç Yönetimi', value: '%100’de Pili Devre Dışı Bırakır' },
      { label: 'Platform Ölçüsü', value: '380 × 320 mm' },
      { label: 'Aktarım Verimi', value: '%92+ Rezonans Eşleşme' },
      { label: 'Garanti', value: '2 Yıl Birebir Değişim' },
    ],
    ctaLabel: 'BaseDock Setini Seç',
  },
];

export function PricingAndPreorderSection({
  selectedFinish,
  onAddToCart,
}: PricingAndPreorderSectionProps) {
  const [email, setEmail] = useState('');
  const [preferredPad, setPreferredPad] = useState<'flex-pad' | 'base-platform'>('flex-pad');
  const [note, setNote] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleEarlyAccessSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setFormError('Lütfen geçerli bir e-posta adresi girin.');
      return;
    }
    setFormError('');
    setSubmitted(true);
  };

  return (
    <>
      <section
        id="paketler"
        className="scroll-mt-20 border-b border-white/10 bg-[#090B10] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wider text-[#EF233C]">
                05 · Erişilebilir Donanım Stratejisi &amp; Paketler
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
                250 dolarlık eski teknolojiyi 4.000 TL bandında yeniden tanımladık
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-zinc-300 lg:col-span-5">
              Optimize edilmiş BOM maliyeti ve yerli mühendislik sayesinde amiral gemisi 8000 Hz
              donanımı erişilebilir fiyattan sunuyoruz. Tüm paketler ücretsiz kargo ile gönderilir.
            </p>
          </div>

          {/* 3-Column Package Comparison */}
          <ScrollReveal className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PACKAGE_CARDS.map((card) => {
              const bundle = calculateBundlePricing(selectedFinish, card.padId, 1);
              return (
                <SpotlightTiltCard
                  key={card.padId}
                  beam={card.featured}
                  tiltStrength={2}
                  className={`flex flex-col justify-between p-6 ${
                    card.featured ? 'border-[#EF233C]/60 bg-[#12151F]' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-xl font-bold text-white">{card.title}</h3>
                      {card.featured && (
                        <span className="font-mono text-[11px] font-semibold text-amber-400">
                          ÖNERİLEN SET
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{card.tagline}</p>

                    <div className="mt-5 flex items-baseline gap-3">
                      <span className="font-mono text-3xl font-bold text-white">
                        {formatTry(bundle.unitPriceTry)}
                      </span>
                      <span className="font-mono text-xs text-zinc-500 line-through">
                        {formatTry(bundle.legacyEquivalentTry)}
                      </span>
                    </div>

                    <dl className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-xs">
                      {card.specs.map((spec) => (
                        <div key={spec.label} className="flex items-center justify-between gap-3">
                          <dt className="text-zinc-400">{spec.label}</dt>
                          <dd className="font-mono font-medium text-zinc-100 text-right">
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <button
                    type="button"
                    onClick={() => onAddToCart(selectedFinish, card.padId)}
                    className={`btn-shimmer mt-7 w-full rounded-xl py-3 text-sm font-semibold transition-all duration-150 cursor-pointer ${
                      card.featured
                        ? 'bg-[#EF233C] text-white hover:bg-[#D91E36]'
                        : 'border border-white/15 bg-white/[0.04] text-white hover:border-white/35 hover:bg-white/[0.08]'
                    }`}
                  >
                    {card.ctaLabel}
                  </button>
                </SpotlightTiltCard>
              );
            })}
          </ScrollReveal>

          {/* Real-World Scenario Proof Adjacent to Pricing */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <figure className="rounded-2xl border border-white/10 bg-[#07080B] p-6">
              <blockquote className="text-sm leading-relaxed text-zinc-200">
                “Turnuva antrenmanlarında 8000 Hz açıkken normal farelerin pili 1 günde eriyor.
                Masada pad üzerinden doğrudan enerji alıp pilin %100’de korunması hem kablo derdini
                hem batarya şişme korkusunu bitiriyor.”
              </blockquote>
              <figcaption className="mt-4 flex items-center gap-2 text-xs text-zinc-400">
                <span className="font-semibold text-white">Kaan Yılmaz</span>
                <span aria-hidden="true">·</span>
                <span>Rekabetçi FPS Oyuncusu &amp; Test Kullanıcısı</span>
              </figcaption>
            </figure>

            <figure className="rounded-2xl border border-white/10 bg-[#07080B] p-6">
              <blockquote className="text-sm leading-relaxed text-zinc-200">
                “En sevdiğim kalın kontrol mouse padimi değiştirmek zorunda kalmadan altına 2 mm
                BaseDock koyabilmek muazzam fikir. Ofisten laptopu alıp çıktığımda da Bluetooth ile
                haftalarca şarj aramıyorum.”
              </blockquote>
              <figcaption className="mt-4 flex items-center gap-2 text-xs text-zinc-400">
                <span className="font-semibold text-white">Defne Aksoy</span>
                <span aria-hidden="true">·</span>
                <span>Gömülü Sistem Mühendisi &amp; Prototip Danışmanı</span>
              </figcaption>
            </figure>
          </div>

          {/* Early Access & Engineering Feedback Form */}
          <div className="mt-12 rounded-2xl border border-white/10 bg-[#0F1117] p-6 sm:p-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <h3 className="font-display text-2xl font-bold text-white">
                  İlk Seri Üretim &amp; Test Programına Katılın
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  İlk parti üretim açıldığında bildirim almak veya hangi mouse pad modelini tercih
                  ettiğinizi paylaşmak için listeye kaydolun.
                </p>
                <ul className="mt-4 space-y-2 text-xs text-zinc-300">
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-[#EF233C]" aria-hidden="true" />
                    <span>İlk 500 adet ön siparişte lansman fiyatı garantisi (₺4.000)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-[#EF233C]" aria-hidden="true" />
                    <span>FlexPad &amp; BaseDock prototip test raporlarına erken erişim</span>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-7">
                {submitted ? (
                  <div
                    role="status"
                    className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-6 text-left"
                  >
                    <div className="flex items-center gap-2.5 text-amber-300">
                      <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                      <span className="font-display text-base font-semibold text-white">
                        Erken Erişim Kaydınız Alındı
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-200">
                      {`${email} adresiniz ${PAD_SPECS[preferredPad].shortLabel} tercihinizle kaydedildi. İlk parti seri üretim tarihi netleştiğinde sizinle iletişime geçeceğiz.`}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setEmail('');
                        setNote('');
                      }}
                      className="mt-4 text-xs font-semibold text-amber-300 underline hover:text-white cursor-pointer"
                    >
                      Farklı bir kayıt ekle
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleEarlyAccessSubmit} noValidate className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="early-email"
                          className="block text-xs font-medium text-zinc-300"
                        >
                          E-posta Adresiniz
                        </label>
                        <input
                          id="early-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="ornek@alanadi.com"
                          className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#07080B] px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#EF233C] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="preferred-pad"
                          className="block text-xs font-medium text-zinc-300"
                        >
                          Tercih Ettiğiniz Pad Modeli
                        </label>
                        <select
                          id="preferred-pad"
                          value={preferredPad}
                          onChange={(e) =>
                            setPreferredPad(e.target.value as 'flex-pad' | 'base-platform')
                          }
                          className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#07080B] px-4 py-2.5 text-sm text-white focus:border-[#EF233C] focus:outline-none"
                        >
                          <option value="flex-pad">Model 01 · FlexPad (Esnek PCB)</option>
                          <option value="base-platform">Model 02 · BaseDock (Pad Altı)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="early-note" className="block text-xs font-medium text-zinc-300">
                        Görüş veya Teknik Öneriniz (İsteğe Bağlı)
                      </label>
                      <input
                        id="early-note"
                        type="text"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="Örn: Pad boyutu 500x500 mm olursa harika olur"
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#07080B] px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#EF233C] focus:outline-none"
                      />
                    </div>

                    {formError && (
                      <p role="alert" className="text-xs font-medium text-rose-400">
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="btn-shimmer rounded-xl bg-[#EF233C] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#D91E36] cursor-pointer"
                    >
                      Erken Erişim Listesine Kaydol
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="bg-[#07080B] py-10">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
          <div>
            <span className="font-display text-lg font-bold text-white">STATIC</span>
            <p className="mt-1 text-xs text-zinc-400">
              Akıllı Güç Yönetimi · 8000 Hz Kablosuz Donanım Mühendisliği · 2 Yıl Birebir Garanti
            </p>
          </div>
          <nav
            aria-label="Alt bilgi bağlantıları"
            className="flex flex-wrap items-center gap-6 text-xs text-zinc-400"
          >
            <a href="#tasarim" className="hover:text-white transition-colors">
              Tasarım
            </a>
            <a href="#guc-mimarisi" className="hover:text-white transition-colors">
              Güç Mimarisi
            </a>
            <a href="#pad-secenekleri" className="hover:text-white transition-colors">
              Pad Seçenekleri
            </a>
            <a href="#muhendislik" className="hover:text-white transition-colors">
              Mühendislik
            </a>
            <a href="#paketler" className="hover:text-white transition-colors">
              Paketler
            </a>
            <span className="text-zinc-500">© 2026 STATIC Donanım</span>
          </nav>
        </div>
      </footer>
    </>
  );
}
