import { productFromAppStoreId, type PremiumProductId } from '@/constants/products';
import { starPackageFromAppStoreId, type StarPackageId } from '@/constants/star-packages';
import { API_BASE_URL } from '@/lib/api';
import type { StorePurchase } from './types';

const VERIFY_URL = `${API_BASE_URL}/api/purchases/verify`;
const STAR_VERIFY_URL = `${API_BASE_URL}/api/purchases/stars/verify`;

export async function verifyPurchaseOnBackend(
  accessToken: string,
  purchase: StorePurchase,
): Promise<{
  verified: true;
  productId: PremiumProductId;
}> {
  const product = productFromAppStoreId(
    purchase.productId,
  );

  if (!product || !purchase.purchaseToken) {
    throw new Error('invalid_purchase');
  }

  const controller = new AbortController();
  const timeout = setTimeout(
    () => controller.abort(),
    15_000,
  );

  try {
    const response = await fetch(
      VERIFY_URL,
      {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          Authorization:
            `Bearer ${accessToken}`,
          'Content-Type':
            'application/json',
        },
        body: JSON.stringify({
          productId: product.entitlementProductId ?? product.id,
          appStoreProductId:
            product.appStoreProductId,
          transactionId: purchase.transactionId,
          signedTransaction:
            purchase.purchaseToken,
        }),
        signal: controller.signal,
      },
    );

    const data = await response
      .json()
      .catch(() => ({})) as {
        verified?: boolean;
        productId?: PremiumProductId;
      };

    if (
      !response.ok ||
      data.verified !== true ||
      data.productId !== (product.entitlementProductId ?? product.id)
    ) {
      throw new Error(
        'verification_failed',
      );
    }

    return {
      verified: true,
      productId: product.entitlementProductId ?? product.id,
    };
  } finally {
    clearTimeout(timeout);
  }
}
export async function verifyStarPurchaseOnBackend(
  accessToken: string,
  purchase: StorePurchase,
): Promise<{
  verified: true;
  productId: StarPackageId;
  creditedStars: number;
  balance: number;
  idempotent: boolean;
}> {
  const product = starPackageFromAppStoreId(
    purchase.productId,
  );

  if (!product || !purchase.purchaseToken) {
    throw new Error('invalid_purchase');
  }

  const controller = new AbortController();
  const timeout = setTimeout(
    () => controller.abort(),
    15_000,
  );

  try {
    const response = await fetch(
      STAR_VERIFY_URL,
      {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          Authorization:
            `Bearer ${accessToken}`,
          'Content-Type':
            'application/json',
        },
        body: JSON.stringify({
          productId: product.id,
          appStoreProductId:
            product.appStoreProductId,
          transactionId:
            purchase.transactionId,
          signedTransaction:
            purchase.purchaseToken,
        }),
        signal: controller.signal,
      },
    );

    const data = await response
      .json()
      .catch(() => ({})) as {
        verified?: boolean;
        productId?: StarPackageId;
        creditedStars?: number;
        balance?: number;
        idempotent?: boolean;
      };

    if (
      !response.ok ||
      data.verified !== true ||
      data.productId !== (product.id) ||
      typeof data.creditedStars !== 'number' ||
      typeof data.balance !== 'number'
    ) {
      throw new Error(
        'verification_failed',
      );
    }

    return {
      verified: true,
      productId: product.id,
      creditedStars:
        data.creditedStars,
      balance:
        data.balance,
      idempotent:
        data.idempotent === true,
    };
  } finally {
    clearTimeout(timeout);
  }
}