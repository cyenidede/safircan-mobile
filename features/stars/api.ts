import { API_BASE_URL } from '@/lib/api';

export type StarTransactionType =
  | 'credit'
  | 'debit'
  | 'reservation'
  | 'capture'
  | 'release'
  | 'refund'
  | 'adjustment';

export type StarTaskCode =
  | 'daily_transit_read'
  | 'astro_calendar_check'
  | 'moon_center_explore'
  | 'profile_complete';

export type StarTransactionItem = {
  id: string;
  amount: number;
  transactionType: StarTransactionType;
  source: string;
  createdAt: string;
  balanceAfter: number;
  taskCode: StarTaskCode | null;
  rewardKind: string | null;
  educationLevel: number | null;
};

export type StarTransactionsPage = {
  items: StarTransactionItem[];
  nextCursor: string | null;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isTransactionType(value: unknown): value is StarTransactionType {
  return (
    value === 'credit' ||
    value === 'debit' ||
    value === 'reservation' ||
    value === 'capture' ||
    value === 'release' ||
    value === 'refund' ||
    value === 'adjustment'
  );
}

function isStarTaskCode(
  value: unknown,
): value is StarTaskCode {
  return (
    value === 'daily_transit_read' ||
    value === 'astro_calendar_check' ||
    value === 'moon_center_explore' ||
    value === 'profile_complete'
  );
}

function normalizeTransaction(value: unknown): StarTransactionItem | null {
  if (!isRecord(value)) return null;

  const id = typeof value.id === 'string' ? value.id : '';
  const amount =
    typeof value.amount === 'number' && Number.isFinite(value.amount)
      ? Math.trunc(value.amount)
      : null;
  const transactionType = value.transactionType;
  const source = typeof value.source === 'string' ? value.source : '';
  const createdAt =
    typeof value.createdAt === 'string' ? value.createdAt : '';
  const balanceAfter =
    typeof value.balanceAfter === 'number' &&
    Number.isFinite(value.balanceAfter)
      ? Math.trunc(value.balanceAfter)
      : null;

  const taskCode =
    isStarTaskCode(value.taskCode)
      ? value.taskCode
      : null;

  const rewardKind =
    value.rewardKind === 'astrology_education_level' ||
    value.rewardKind === 'astrology_education_completion'
      ? value.rewardKind
      : null;

  const educationLevel =
    typeof value.educationLevel === 'number' &&
    Number.isInteger(value.educationLevel) &&
    value.educationLevel >= 1 &&
    value.educationLevel <= 6
      ? value.educationLevel
      : null;

  if (
    !id ||
    amount === null ||
    !isTransactionType(transactionType) ||
    !source ||
    !createdAt ||
    balanceAfter === null
  ) {
    return null;
  }

  return {
    id,
    amount,
    transactionType,
    source,
    createdAt,
    balanceAfter,
    taskCode,
    rewardKind,
    educationLevel,
  };
}

export async function getStarTransactions(
  token: string,
  options?: {
    cursor?: string | null;
    limit?: number;
  },
): Promise<StarTransactionsPage> {
  const params = new URLSearchParams();

  params.set(
    'limit',
    String(
      Math.max(
        1,
        Math.min(50, Math.trunc(options?.limit ?? 20)),
      ),
    ),
  );

  if (options?.cursor) {
    params.set('cursor', options.cursor);
  }

  const response = await fetch(
    `${API_BASE_URL}/api/stars/transactions?${params.toString()}`,
    {
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
      },
    },
  );

  const data = (await response.json().catch(() => ({}))) as unknown;

  if (!response.ok || !isRecord(data) || data.success !== true) {
    throw new Error('star-history-load');
  }

  const rawItems = Array.isArray(data.items) ? data.items : [];

  return {
    items: rawItems.flatMap((item) => {
      const normalized = normalizeTransaction(item);
      return normalized ? [normalized] : [];
    }),
    nextCursor:
      typeof data.nextCursor === 'string' && data.nextCursor
        ? data.nextCursor
        : null,
  };
}