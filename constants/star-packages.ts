export type StarPackageId =
  | 'stars_50'
  | 'stars_150'
  | 'stars_500'
  | 'stars_1000_bonus_50'
  | 'stars_3000_bonus_100'
  | 'stars_5000_bonus_200';

export type StarPackage = {
  id: StarPackageId;
  appStoreProductId: string;
  baseStars: number;
  bonusStars: number;
  totalStars: number;
  prototypePrice: string;
  title: string;
  productType: 'consumable';
};

export const STAR_PACKAGES: Record<StarPackageId, StarPackage> = {
  stars_50: {
    id: 'stars_50',
    appStoreProductId: 'com.safircan.app.stars.50',
    baseStars: 50,
    bonusStars: 0,
    totalStars: 50,
    prototypePrice: '50 TL',
    title: '50 Yıldız',
    productType: 'consumable',
  },
  stars_150: {
    id: 'stars_150',
    appStoreProductId: 'com.safircan.app.stars.150',
    baseStars: 150,
    bonusStars: 0,
    totalStars: 150,
    prototypePrice: '150 TL',
    title: '150 Yıldız',
    productType: 'consumable',
  },
  stars_500: {
    id: 'stars_500',
    appStoreProductId: 'com.safircan.app.stars.500',
    baseStars: 500,
    bonusStars: 0,
    totalStars: 500,
    prototypePrice: '500 TL',
    title: '500 Yıldız',
    productType: 'consumable',
  },
  stars_1000_bonus_50: {
    id: 'stars_1000_bonus_50',
    appStoreProductId: 'com.safircan.app.stars.1000_bonus_50',
    baseStars: 1000,
    bonusStars: 50,
    totalStars: 1050,
    prototypePrice: '1.000 TL',
    title: '1.000 Yıldız + 50 Hediye',
    productType: 'consumable',
  },
  stars_3000_bonus_100: {
    id: 'stars_3000_bonus_100',
    appStoreProductId: 'com.safircan.app.stars.3000_bonus_100',
    baseStars: 3000,
    bonusStars: 100,
    totalStars: 3100,
    prototypePrice: '1.000 TL',
    title: '3.000 Yıldız + 100 Hediye',
    productType: 'consumable',
  },
  stars_5000_bonus_200: {
    id: 'stars_5000_bonus_200',
    appStoreProductId: 'com.safircan.app.stars.5000_bonus_200',
    baseStars: 5000,
    bonusStars: 200,
    totalStars: 5200,
    prototypePrice: '3.000 TL',
    title: '5.000 Yıldız + 200 Hediye',
    productType: 'consumable',
  },
};

export const STAR_PACKAGE_APP_STORE_IDS = Object.values(STAR_PACKAGES)
  .map((item) => item.appStoreProductId);

export function starPackageFromAppStoreId(appStoreProductId: string) {
  return Object.values(STAR_PACKAGES).find(
    (item) => item.appStoreProductId === appStoreProductId,
  ) ?? null;
}