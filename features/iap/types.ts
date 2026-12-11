import type { PremiumProductId } from '@/constants/products';
import type { StarPackageId } from '@/constants/star-packages';

export type StoreProductId = PremiumProductId | StarPackageId;
export type StoreProduct = { productId: StoreProductId; appStoreProductId: string; displayPrice: string };
export type StorePurchase = { transactionId: string; productId: string; purchaseToken?: string | null };
export type PurchaseResult = { ok: true } | { ok: false; message: string };
export type IAPContextValue = {
  available: boolean;
  loading: boolean;
  purchasing: StoreProductId | null;
  restoring: boolean;
  starPurchaseVersion: number;
  products: Partial<Record<StoreProductId, StoreProduct>>;
  displayPrice: (productId: StoreProductId) => string | null;
  purchase: (productId: StoreProductId) => Promise<PurchaseResult>;
  restorePurchases: () => Promise<PurchaseResult>;
};
