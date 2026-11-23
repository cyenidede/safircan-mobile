import { API_BASE_URL } from '@/lib/api';

export const DAILY_MOOD_CODES = [
  'happy',
  'in_love',
  'cheerful',
  'excited',
  'peaceful',
  'good',
  'calm',
  'loving',
  'strong',
  'energetic',
  'thoughtful',
  'tired',
  'neutral',
  'sad',
  'sensitive',
  'hurt',
  'tense',
  'angry',
  'anxious',
  'confused',
] as const;

export type DailyMoodCode =
  (typeof DAILY_MOOD_CODES)[number];

export type DailyMoodItem = {
  id: string;
  moodCode: DailyMoodCode;
  selectedAt: string;
  expiresAt: string;
  rewardAmount: number;
};

export type DailyMoodState = {
  active: DailyMoodItem | null;
  history: DailyMoodItem[];
};

export type SetDailyMoodResult = {
  moodId: string;
  moodCode: DailyMoodCode;
  selectedAt: string;
  expiresAt: string;
  rewardAmount: number;
  rewardGranted: boolean;
  firstMood: boolean | null;
  transactionId: string | null;
  balance: number;
};

function isRecord(
  value: unknown,
): value is Record<string, unknown> {
  return Boolean(
    value &&
      typeof value === 'object' &&
      !Array.isArray(value),
  );
}

function isMoodCode(
  value: unknown,
): value is DailyMoodCode {
  return (
    typeof value === 'string' &&
    DAILY_MOOD_CODES.includes(
      value as DailyMoodCode,
    )
  );
}

function normalizeMood(
  value: unknown,
): DailyMoodItem | null {
  if (!isRecord(value)) return null;

  if (
    typeof value.id !== 'string' ||
    !isMoodCode(value.moodCode) ||
    typeof value.selectedAt !== 'string' ||
    typeof value.expiresAt !== 'string' ||
    typeof value.rewardAmount !== 'number'
  ) {
    return null;
  }

  return {
    id: value.id,
    moodCode: value.moodCode,
    selectedAt: value.selectedAt,
    expiresAt: value.expiresAt,
    rewardAmount: value.rewardAmount,
  };
}

export async function getDailyMood(
  token: string,
): Promise<DailyMoodState> {
  const response = await fetch(
    `${API_BASE_URL}/api/profile/mood?limit=30`,
    {
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
      },
    },
  );

  const data = await response
    .json()
    .catch(() => null) as unknown;

  if (
    !response.ok ||
    !isRecord(data) ||
    data.success !== true
  ) {
    throw new Error('daily-mood-load');
  }

  const active = normalizeMood(data.active);

  const history = Array.isArray(data.history)
    ? data.history.flatMap((item) => {
        const normalized = normalizeMood(item);
        return normalized ? [normalized] : [];
      })
    : [];

  return {
    active,
    history,
  };
}

export async function setDailyMood(
  token: string,
  moodCode: DailyMoodCode,
): Promise<SetDailyMoodResult> {
  const response = await fetch(
    `${API_BASE_URL}/api/profile/mood`,
    {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        moodCode,
      }),
    },
  );

  const data = await response
    .json()
    .catch(() => null) as unknown;

  if (
    !response.ok ||
    !isRecord(data) ||
    data.success !== true ||
    typeof data.moodId !== 'string' ||
    !isMoodCode(data.moodCode) ||
    typeof data.selectedAt !== 'string' ||
    typeof data.expiresAt !== 'string' ||
    typeof data.rewardAmount !== 'number' ||
    typeof data.rewardGranted !== 'boolean' ||
    typeof data.balance !== 'number'
  ) {
    throw new Error('daily-mood-save');
  }

  return {
    moodId: data.moodId,
    moodCode: data.moodCode,
    selectedAt: data.selectedAt,
    expiresAt: data.expiresAt,
    rewardAmount: data.rewardAmount,
    rewardGranted: data.rewardGranted,
    firstMood:
      typeof data.firstMood === 'boolean'
        ? data.firstMood
        : null,
    transactionId:
      typeof data.transactionId === 'string'
        ? data.transactionId
        : null,
    balance: data.balance,
  };
}