import { API_BASE_URL } from '@/lib/api';

export type PurchaseStatus = 'active' | 'expired' | 'revoked';

export type PurchaseHistoryItem = {
  productId: string;
  status: PurchaseStatus;
  purchasedAt: string;
  updatedAt: string;
  transactionId?: string | null;
  originalTransactionId?: string | null;
  appStoreProductId?: string | null;
  expiresAt?: string | null;
  revokedAt?: string | null;
};

export async function getPurchaseHistory(
  token: string,
): Promise<PurchaseHistoryItem[]> {
  const response = await fetch(
    `${API_BASE_URL}/api/purchases/history`,
    {
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
      },
    },
  );

  const data = (await response.json().catch(() => ({}))) as {
    success?: boolean;
    purchases?: PurchaseHistoryItem[];
  };

  if (!response.ok || data.success !== true) {
    throw new Error('purchase-history-load');
  }

  return Array.isArray(data.purchases)
    ? data.purchases
    : [];
}