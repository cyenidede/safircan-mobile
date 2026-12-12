export type PremiumProductId = 'annual_forecast' | 'full_chart' | 'birth_time_rectification' | 'synastry' | 'messaging_subscription' | 'safircan_premium' | 'safircan_premium_monthly' | 'safircan_premium_six_month' | 'safircan_premium_annual';

export type PremiumProduct = {
  id: PremiumProductId;
  appStoreProductId?: string;
  title: string;
  prototypePrice: string;
  entitlementProductId?: PremiumProductId;
  originalPrice?: string;
  discountLabel?: string;
  monthlyEquivalent?: string;
  description: string;
  ctaLabel: string;
  badge?: string;
  features: readonly string[];
  productType?: 'non-consumable' | 'subscription';
};

// Prototip fiyatlarıdır. Production sürümünde fiyatlar StoreKit üzerinden
// kullanıcının mağaza bölgesine göre yerelleştirilmiş biçimde okunmalıdır.
export const PREMIUM_PRODUCTS: Record<PremiumProductId, PremiumProduct> = {
  annual_forecast: {
    id: 'annual_forecast',
    productType: 'non-consumable',
    appStoreProductId: 'com.safircan.app.annual_forecast',
    title: '12 Aylık Yıllık Öngörün',
    prototypePrice: '349 TL',
    description: 'Önündeki 12 ayın önemli temalarını ve gökyüzü döngülerini daha yakından keşfet.',
    ctaLabel: '12 AYLIK ÖNGÖRÜMÜ AÇ',
    features: [
      'Önündeki 12 ayın ana temaları',
      'Aşk ve ilişki dönemleri',
      'Kariyer ve görünürlük fırsatları',
      'Para ve kaynaklarını yönetme dönemleri',
      'Dikkat ve sabır gerektiren zamanlar',
      'Aylık astrolojik yol haritası',
    ],
  },
  full_chart: {
    id: 'full_chart',
    productType: 'non-consumable',
    appStoreProductId: 'com.safircan.app.full_chart',
    title: 'Tüm Haritamı Aç',
    prototypePrice: '699 TL',
    description: 'Doğum haritanın tüm temel analizlerini ve 12 aylık yıllık öngörünü tek pakette keşfet.',
    ctaLabel: 'TÜM HARİTAMI AÇ',
    badge: 'EN KAPSAMLI',
    features: [
      '12 Aylık Yıllık Öngörün',
      'Aşk ve İlişki Haritan',
      'Evlilik Potansiyelin',
      'Hayatına Çektiğin Partner Tipi',
      'Kariyer ve Başarı Yolun',
      'Para Kazanma Potansiyelin',
      'Doğuştan Gelen Yeteneklerin',
      'En Güçlü ve En Zorlayıcı Yönlerin',
      'Karmik Göstergelerin',
      'Chiron – En Hassas Noktan',
      'Lilith – Bastırdığın Tarafın',
      '12 Ev Analizi',
      'Gezegen Açıların',
      'MC – Kariyer Zirven',
      'Gelişmiş kişilik analizi',
    ],
  },
  birth_time_rectification: {
    id: 'birth_time_rectification',
    productType: 'non-consumable',
    appStoreProductId: 'com.safircan.app.birth_time_rectification',
    title: 'Doğum Saati Hesaplama',
    prototypePrice: '499 TL',
    description: 'Yaşamındaki önemli olayları karşılaştırarak en güçlü eşleşen doğum saatini hesapla.',
    ctaLabel: 'DOĞUM SAATİMİ HESAPLA',
    features: [],
  },
  synastry: {
    id: 'synastry',
    // App Store Product ID, App Store Connect erişimi açılınca eklenecek.
    productType: 'non-consumable',
    title: 'Profesyonel Sinastri',
    prototypePrice: '599 TL',
    description: 'İki doğum haritasının ilişki dinamiklerini ayrıntılı olarak incele.',
    ctaLabel: 'PROFESYONEL SİNASTRİYİ AÇ',
    features: [],
  },
  safircan_premium: {
    id: 'safircan_premium',
    productType: 'subscription',
    title: 'SafirCan Premium',
    prototypePrice: 'Premium',
    description: 'SafirCan Premium ortak üyelik entitlement kaydı.',
    ctaLabel: 'SAFİRCAN PREMIUM',
    features: [],
  },
  safircan_premium_monthly: {
    id: 'safircan_premium_monthly',
    entitlementProductId: 'safircan_premium',
    productType: 'subscription',
    appStoreProductId: 'com.safircan.app.premium.monthly',
    title: 'Aylık Premium',
    prototypePrice: '150 TL / ay',
    description: 'SafirCan Premium ayrıcalıklarına aylık erişim.',
    ctaLabel: 'AYLIK PREMIUM\'A GEÇ',
    features: [
      'Gezegen Saatleri',
      'Güncel Transit Gökyüzü',
      'Retro Takvimi',
      'Tutulmalar',
      'Ay Boşlukta',
      'Astrolojik Takvim',
    ],
  },
  safircan_premium_six_month: {
    id: 'safircan_premium_six_month',
    entitlementProductId: 'safircan_premium',
    productType: 'subscription',
    appStoreProductId: 'com.safircan.app.premium.six_month',
    title: '6 Aylık Premium',
    prototypePrice: '750 TL',
    originalPrice: '1500 TL',
    discountLabel: '%50 İndirim',
    monthlyEquivalent: '125 TL / ay',
    description: 'SafirCan Premium ayrıcalıklarına 6 aylık erişim.',
    ctaLabel: '6 AYLIK PREMIUM\'A GEÇ',
    features: [
      'Gezegen Saatleri',
      'Güncel Transit Gökyüzü',
      'Retro Takvimi',
      'Tutulmalar',
      'Ay Boşlukta',
      'Astrolojik Takvim',
    ],
  },
  safircan_premium_annual: {
    id: 'safircan_premium_annual',
    entitlementProductId: 'safircan_premium',
    productType: 'subscription',
    appStoreProductId: 'com.safircan.app.premium.annual',
    title: 'Yıllık Premium',
    prototypePrice: '1200 TL',
    originalPrice: '2400 TL',
    discountLabel: '%50 İndirim',
    monthlyEquivalent: '100 TL / ay',
    badge: 'EN AVANTAJLI',
    description: 'SafirCan Premium ayrıcalıklarına yıllık erişim ve yıllık üyeliğe özel ek ödüller.',
    ctaLabel: 'YILLIK PREMIUM\'A GEÇ',
    features: [
      'Gezegen Saatleri',
      'Güncel Transit Gökyüzü',
      'Retro Takvimi',
      'Tutulmalar',
      'Ay Boşlukta',
      'Astrolojik Takvim',
      'Yıllık üyeliğe özel ek ödüller',
    ],
  },
  messaging_subscription: {
    id: 'messaging_subscription',
    // App Store Product ID, App Store Connect erişimi açılınca eklenecek.
    title: 'Mesajlaşma Üyeliği',
    prototypePrice: '250 TL / ay',
    description: 'Ruh Eşi ve Burç Grupları alanlarında sınırsız mesajlaş.',
    ctaLabel: 'SINIRSIZ MESAJLAŞMAYA GEÇ',
    productType: 'subscription',
    features: ['Sınırsız özel mesajlaşma', 'Burç grubunda sınırsız mesajlaşma'],
  },
};

export const APP_STORE_PRODUCT_IDS = Object.values(PREMIUM_PRODUCTS)
  .map((product) => product.appStoreProductId)
  .filter((productId): productId is string => Boolean(productId));

export function productFromAppStoreId(appStoreProductId: string) {
  return Object.values(PREMIUM_PRODUCTS).find(
    (product) => product.appStoreProductId === appStoreProductId,
  );
}

export const PREMIUM_PRODUCT_ORDER: readonly PremiumProductId[] = [
  'safircan_premium_annual',
  'safircan_premium_six_month',
  'safircan_premium_monthly',
  'annual_forecast',
  'full_chart',
  'synastry',
  'messaging_subscription',
];
