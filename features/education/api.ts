import { API_BASE_URL } from '@/lib/api';

export type AstrologyEducationCompletedLevel = {
  level: number;
  score: number;
  completedAt: string;
  rewardGranted: boolean;
};

export type AstrologyEducationState = {
  totalLevels: number;
  freeLevels: number;
  premiumStartLevel: number;
  premiumAccess: boolean;
  questionsPerLevel: number;
  levelReward: number;
  completionBonus: number;
  completedLevelCount: number;
  unlockedThrough: number;
  badgeEarned: boolean;
  completedLevels: AstrologyEducationCompletedLevel[];
};

export type AstrologyEducationSubmitResult = {
  completed: boolean;
  score: number;
  requiredScore: number;
  levelReward?: {
    amount: number;
    idempotent: boolean;
    balance: number;
  };
  state?: AstrologyEducationState;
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

function normalizeState(
  value: unknown,
): AstrologyEducationState {
  if (!isRecord(value)) {
    throw new Error('education-state-invalid');
  }

  const completedLevels =
    Array.isArray(value.completedLevels)
      ? value.completedLevels.flatMap((item) => {
          if (!isRecord(item)) return [];

          if (
            typeof item.level !== 'number' ||
            typeof item.score !== 'number' ||
            typeof item.completedAt !== 'string' ||
            typeof item.rewardGranted !== 'boolean'
          ) {
            return [];
          }

          return [{
            level: Math.trunc(item.level),
            score: Math.trunc(item.score),
            completedAt: item.completedAt,
            rewardGranted: item.rewardGranted,
          }];
        })
      : [];

  if (
    typeof value.totalLevels !== 'number' ||
    typeof value.questionsPerLevel !== 'number' ||
    typeof value.levelReward !== 'number' ||
    typeof value.completionBonus !== 'number' ||
    typeof value.completedLevelCount !== 'number' ||
    typeof value.unlockedThrough !== 'number' ||
    typeof value.badgeEarned !== 'boolean'
  ) {
    throw new Error('education-state-invalid');
  }

  const totalLevels = Math.trunc(value.totalLevels);
  const freeLevels = typeof value.freeLevels === 'number' ? Math.trunc(value.freeLevels) : Math.min(6, totalLevels);
  const premiumStartLevel = typeof value.premiumStartLevel === 'number' ? Math.trunc(value.premiumStartLevel) : freeLevels + 1;
  const premiumAccess = typeof value.premiumAccess === 'boolean' ? value.premiumAccess : false;

  return {
    totalLevels,
    freeLevels,
    premiumStartLevel,
    premiumAccess,
    questionsPerLevel: Math.trunc(value.questionsPerLevel),
    levelReward: Math.trunc(value.levelReward),
    completionBonus: Math.trunc(value.completionBonus),
    completedLevelCount: Math.trunc(value.completedLevelCount),
    unlockedThrough: Math.trunc(value.unlockedThrough),
    badgeEarned: value.badgeEarned,
    completedLevels,
  };
}

export async function getAstrologyEducation(
  token: string,
): Promise<AstrologyEducationState> {
  const response = await fetch(
    `${API_BASE_URL}/api/astrology-education`,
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
    throw new Error('education-load');
  }

  return normalizeState(data);
}

export async function completeAstrologyEducationLevel(
  token: string,
  level: number,
  answers: readonly number[],
): Promise<AstrologyEducationSubmitResult> {
  const response = await fetch(
    `${API_BASE_URL}/api/astrology-education`,
    {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        level,
        answers,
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
    !isRecord(data.result) ||
    typeof data.result.completed !== 'boolean' ||
    typeof data.result.score !== 'number' ||
    typeof data.result.requiredScore !== 'number'
  ) {
    throw new Error('education-complete');
  }

  return {
    completed: data.result.completed,
    score: Math.trunc(data.result.score),
    requiredScore: Math.trunc(data.result.requiredScore),
    ...(isRecord(data.result.levelReward) &&
    typeof data.result.levelReward.amount === 'number' &&
    typeof data.result.levelReward.idempotent === 'boolean' &&
    typeof data.result.levelReward.balance === 'number'
      ? {
          levelReward: {
            amount: Math.trunc(data.result.levelReward.amount),
            idempotent: data.result.levelReward.idempotent,
            balance: Math.trunc(data.result.levelReward.balance),
          },
        }
      : {}),
    ...(data.result.state
      ? {
          state: normalizeState(data.result.state),
        }
      : {}),
  };
}
