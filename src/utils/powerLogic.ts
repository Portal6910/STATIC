export type MouseFinishId = 'karbon-siyah' | 'titanyum-gumus';
export type PadOptionId = 'mouse-only' | 'flex-pad' | 'base-platform';
export type PollingRateHz = 1000 | 2000 | 4000 | 8000;
export type ConnectionMode = 'wireless-8k' | 'bluetooth';
export type GripType = 'claw' | 'palm' | 'fingertip';

export type PowerModeState = 'CHARGING_AND_ACTIVE' | 'BYPASS_DIRECT' | 'PORTABLE_BATTERY';

export interface FinishSpec {
  id: MouseFinishId;
  name: string;
  subtitle: string;
  swatchHex: string;
  imagePath: string;
  weightGrams: number;
}

export interface PadSpec {
  id: PadOptionId;
  title: string;
  shortLabel: string;
  subtitle: string;
  priceDeltaTry: number;
  thicknessMm: string;
  dimensions: string;
  imagePath: string;
  badgeText: string;
  highlights: string[];
}

export interface PowerSimulationResult {
  mode: PowerModeState;
  modeLabel: string;
  modeSummary: string;
  coilWatts: number;
  batteryChargeWatts: number;
  systemDirectWatts: number;
  batteryIsolated: boolean;
  trickleWearPerYearPct: number;
  estimatedOffPadHours: number;
  estimatedOffPadDaysText: string;
}

export interface BundleSummary {
  unitPriceTry: number;
  totalPriceTry: number;
  mousePriceTry: number;
  padPriceTry: number;
  legacyEquivalentTry: number;
  savingsVsLegacyTry: number;
  skuLabel: string;
}

export interface ErgonomicsResult {
  fitScore: number;
  fitLabel: string;
  contactZone: string;
  guidance: string;
}

export const MOUSE_BASE_PRICE_TRY = 4000;
export const BATTERY_CAPACITY_MAH = 500;
export const BATTERY_NOMINAL_WH = 1.85; // 500 mAh @ 3.7V

export const FINISH_SPECS: Record<MouseFinishId, FinishSpec> = {
  'karbon-siyah': {
    id: 'karbon-siyah',
    name: 'Karbon Siyah',
    subtitle: 'Mat karbon kompozit gövde, kızıl-kehribar endüktif hatlar',
    swatchHex: '#18181B',
    imagePath: '/src/assets/images/zener_hero_setup_1797266832318.jpg',
    weightGrams: 54,
  },
  'titanyum-gumus': {
    id: 'titanyum-gumus',
    name: 'Titanyum Gümüş',
    subtitle: 'Fırçalanmış titanyum üst plaka, kehribar tekerlek aydınlatması',
    swatchHex: '#A1A1AA',
    imagePath: '/src/assets/images/zener_mouse_titanium_1797266831373.jpg',
    weightGrams: 56,
  },
};

export const PAD_SPECS: Record<PadOptionId, PadSpec> = {
  'mouse-only': {
    id: 'mouse-only',
    title: 'ST-01 Tekli Mouse',
    shortLabel: 'Sadece Mouse',
    subtitle: '500 mAh batarya + USB-C 8K dongle + dahili endüktif alıcı modülü',
    priceDeltaTry: 0,
    thicknessMm: '—',
    dimensions: '122 × 63 × 39 mm',
    imagePath: '/src/assets/images/zener_hero_setup_1797266832318.jpg',
    badgeText: 'Rekabetçi Giriş',
    highlights: [
      'Akıllı Bypass PMIC & dahili endüktif alıcı taban',
      '8000 Hz kablosuz alıcı + Bluetooth 5.3 çift mod',
      'Tek şarjla 2–3 hafta kesintisiz mobil kullanım',
    ],
  },
  'flex-pad': {
    id: 'flex-pad',
    title: 'Model 01 · STATIC FlexPad',
    shortLabel: 'FlexPad (Katlanabilir)',
    subtitle: 'İçinde esnek (flex) PCB bulunan, normal bir mouse pad gibi katlanabilen şarj yüzeyi',
    priceDeltaTry: 1490,
    thicknessMm: '3.2 mm',
    dimensions: '450 × 400 mm',
    imagePath: '/src/assets/images/zener_flex_pad_1797266831468.jpg',
    badgeText: 'Esnek PCB Teknolojisi',
    highlights: [
      'Rulo yapıp çantaya atılabilen esnek bakır bobin matrisi',
      'Sert plastik hissi vermeyen mikro dokuma kumaş yüzey',
      'Tüm yüzeyde ölü noktasız %92 enerji aktarım verimi',
    ],
  },
  'base-platform': {
    id: 'base-platform',
    title: 'Model 02 · STATIC BaseDock',
    shortLabel: 'BaseDock (Pad Altı)',
    subtitle: 'Mevcut mouse pad’inizin altına yerleştirilen 2 mm ultra ince şarj platformu',
    priceDeltaTry: 1290,
    thicknessMm: '2.0 mm',
    dimensions: '380 × 320 mm',
    imagePath: '/src/assets/images/zener_under_platform_1797266834381.jpg',
    badgeText: 'Kendi Padini Kullan',
    highlights: [
      'Cam, kontrol veya speed fark etmeksizin mevcut padinizle çalışır',
      'Kumaş eskidikçe yalnızca üstteki padinizi değiştirme özgürlüğü',
      '2.0 mm anodize alüminyum gövde ile bilek yüksekliğini bozmaz',
    ],
  },
};

export interface PollingProfile {
  hz: PollingRateHz;
  intervalMs: number;
  packetsPerSec: number;
  activeDrawMa: number;
  monitorClass: string;
}

export const POLLING_PROFILES: Record<PollingRateHz, PollingProfile> = {
  1000: {
    hz: 1000,
    intervalMs: 1.0,
    packetsPerSec: 1000,
    activeDrawMa: 2.8,
    monitorClass: '144 – 240 Hz Espor Panelleri',
  },
  2000: {
    hz: 2000,
    intervalMs: 0.5,
    packetsPerSec: 2000,
    activeDrawMa: 4.5,
    monitorClass: '240 – 360 Hz Rekabetçi Paneller',
  },
  4000: {
    hz: 4000,
    intervalMs: 0.25,
    packetsPerSec: 4000,
    activeDrawMa: 7.4,
    monitorClass: '360 Hz Turnuva Monitörleri',
  },
  8000: {
    hz: 8000,
    intervalMs: 0.125,
    packetsPerSec: 8000,
    activeDrawMa: 11.8,
    monitorClass: '360 – 540 Hz Üst Düzey Paneller',
  },
};

export function computePowerState(
  batteryPct: number,
  onPad: boolean,
  pollingHz: PollingRateHz,
  connectionMode: ConnectionMode,
): PowerSimulationResult {
  const clampedPct = Math.max(0, Math.min(100, Math.round(batteryPct)));
  const profile = POLLING_PROFILES[pollingHz];

  // Off-pad consumption in mA (assuming typical 5.5 hours active desk/travel usage per day)
  const effectiveDrawMa = connectionMode === 'bluetooth' ? 1.55 : profile.activeDrawMa;
  const remainingMah = (clampedPct / 100) * BATTERY_CAPACITY_MAH;
  const estimatedOffPadHours = Math.max(0, Math.round(remainingMah / effectiveDrawMa));
  const dailyActiveHours = connectionMode === 'bluetooth' ? 12 : 10;
  const estimatedDays = estimatedOffPadHours / dailyActiveHours;

  const estimatedOffPadDaysText =
    estimatedOffPadHours === 0
      ? '0 Saat'
      : estimatedDays >= 14
        ? `${(estimatedDays / 7).toFixed(1)} Hafta (${estimatedOffPadHours} sa)`
        : `${estimatedDays.toFixed(1)} Gün (${estimatedOffPadHours} sa)`;

  if (!onPad) {
    return {
      mode: 'PORTABLE_BATTERY',
      modeLabel: 'Masadan Bağımsız · Batarya Modu',
      modeSummary:
        connectionMode === 'bluetooth'
          ? '500 mAh hücre Bluetooth 5.3 düşük güç profilinde dış mekan/dizüstü kullanımını besliyor.'
          : `500 mAh batarya ${pollingHz} Hz kablosuz vericiyi besliyor. Masaya döndüğünüzde otomatik şarj başlar.`,
      coilWatts: 0,
      batteryChargeWatts: 0,
      systemDirectWatts: Number(((effectiveDrawMa * 3.7) / 1000).toFixed(2)),
      batteryIsolated: false,
      trickleWearPerYearPct: 3.5,
      estimatedOffPadHours,
      estimatedOffPadDaysText,
    };
  }

  // On the charging pad: Smart Bypass triggers at 100%
  const systemPowerW = Number(((effectiveDrawMa * 3.7) / 1000 + 0.08).toFixed(2));

  if (clampedPct >= 100) {
    return {
      mode: 'BYPASS_DIRECT',
      modeLabel: 'Akıllı Bypass Aktif · Batarya Devre Dışı',
      modeSummary:
        'Pil %100 doluluğa ulaştı. MOSFET geçiş anahtarı bataryayı fiziksel olarak izole etti; sensör ve 8K MCU doğrudan pad bobininden besleniyor.',
      coilWatts: systemPowerW,
      batteryChargeWatts: 0,
      systemDirectWatts: systemPowerW,
      batteryIsolated: true,
      trickleWearPerYearPct: 1.2,
      estimatedOffPadHours,
      estimatedOffPadDaysText,
    };
  }

  // Charging + Active simultaneous mode (< 100%)
  const chargeWatts = clampedPct > 85 ? 0.95 : 1.85;
  return {
    mode: 'CHARGING_AND_ACTIVE',
    modeLabel: 'Kullanırken Hızlı Şarj Modu',
    modeSummary:
      'Endüktif bobin aynı anda hem mouse donanımını çalıştırıyor hem 500 mAh bataryayı dolduruyor. %100 olduğunda batarya devreden çıkacak.',
    coilWatts: Number((chargeWatts + systemPowerW).toFixed(2)),
    batteryChargeWatts: chargeWatts,
    systemDirectWatts: systemPowerW,
    batteryIsolated: false,
    trickleWearPerYearPct: 2.8,
    estimatedOffPadHours,
    estimatedOffPadDaysText,
  };
}

export function calculateBatteryHealthCurve(days: number, useSmartBypass: boolean): number {
  const safeDays = Math.max(0, Math.min(1200, days));
  if (useSmartBypass) {
    // Minimal natural calendar aging (~4% over 1000 days) since no continuous 4.2V trickle stress
    return Number((100 - (safeDays / 1000) * 4.1).toFixed(1));
  }
  // Traditional always-trickle-charging wireless pads hold LiPo at 4.2V thermal stress (~36% loss in 1000 days)
  const decay = 36 * (1 - Math.exp(-safeDays / 520));
  return Number(Math.max(55, 100 - decay).toFixed(1));
}

export function calculateBundlePricing(
  mouseFinish: MouseFinishId,
  padOption: PadOptionId,
  quantity = 1,
): BundleSummary {
  const safeQty = Math.max(1, Math.min(20, Math.floor(quantity)));
  const padSpec = PAD_SPECS[padOption];
  const finishSpec = FINISH_SPECS[mouseFinish];
  const mousePriceTry = MOUSE_BASE_PRICE_TRY;
  const padPriceTry = padSpec.priceDeltaTry;
  const unitPriceTry = mousePriceTry + padPriceTry;
  const totalPriceTry = unitPriceTry * safeQty;
  const legacyEquivalentTry = (padOption === 'mouse-only' ? 6800 : 9400) * safeQty;
  const savingsVsLegacyTry = Math.max(0, legacyEquivalentTry - totalPriceTry);

  return {
    unitPriceTry,
    totalPriceTry,
    mousePriceTry,
    padPriceTry,
    legacyEquivalentTry,
    savingsVsLegacyTry,
    skuLabel: `ST-01 · ${finishSpec.name} + ${padSpec.shortLabel}`,
  };
}

export function evaluateErgonomics(gripType: GripType, handLengthCm: number): ErgonomicsResult {
  const len = Math.max(15.0, Math.min(22.0, handLengthCm));
  let idealMin = 17.0;
  let idealMax = 20.0;

  if (gripType === 'palm') {
    idealMin = 16.5;
    idealMax = 19.2;
  } else if (gripType === 'fingertip') {
    idealMin = 17.5;
    idealMax = 21.5;
  }

  let fitScore = 98;
  if (len < idealMin) {
    fitScore = Math.max(76, Math.round(98 - (idealMin - len) * 11));
  } else if (len > idealMax) {
    fitScore = Math.max(76, Math.round(98 - (len - idealMax) * 10));
  }

  const fitLabel =
    fitScore >= 93 ? 'Mükemmel Uyum' : fitScore >= 85 ? 'Yüksek Uyum' : 'Uyumlu (Dengeli)';

  if (gripType === 'claw') {
    return {
      fitScore,
      fitLabel,
      contactZone: 'Arka avuç kökü ve yan başparmak kavisi',
      guidance:
        'ST-01’in orta-arka kambur geometrisi 500 mAh batarya ve alıcı bobini tam ağırlık merkezinde tutarak pençe tutuşta bilek dönmesini dengeler.',
    };
  }
  if (gripType === 'palm') {
    return {
      fitScore,
      fitLabel,
      contactZone: 'Tam avuç desteği ve kavisli tetik yüzeyi',
      guidance:
        '122 mm uzunluk ve alçaltılmış ön buton profili, avuç içi tutuşta uzun çalışma ve oyun seanslarında parmak eklemlerindeki basıncı azaltır.',
    };
  }
  return {
    fitScore,
    fitLabel,
    contactZone: 'Parmak uçları ve hafif yan tutuş kanalı',
    guidance:
      '54 gram dengeli ağırlık dağılımı sayesinde yalnızca parmak uçlarıyla yapılan mikro düzeltmelerde taban bobini pad ile sıfır sürtünme yaratır.',
  };
}

export function formatTry(amount: number): string {
  return `₺${amount.toLocaleString('tr-TR')}`;
}
