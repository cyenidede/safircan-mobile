import { API_BASE_URL } from '@/lib/api';

export type LeaderboardEntry = {
  rank: number;
  userId: string;
  displayName: string;
  avatarUrl: string | null;
  points: number;
  activityDays: number;
};

export type LeaderboardMe = {
  rank: number;
  points: number;
  activityDays: number;
};

export type LeaderboardSnapshot = {
  monthKey: string;
  seasonId: string;
  top10: LeaderboardEntry[];
  me: LeaderboardMe;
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

function safeInteger(
  value: unknown,
) {
  const parsed = Number(value);

  if (
    !Number.isSafeInteger(parsed) ||
    parsed < 0
  ) {
    throw new Error(
      'invalid_leaderboard_integer',
    );
  }

  return parsed;
}

function normalizeEntry(
  value: unknown,
): LeaderboardEntry {
  if (!isRecord(value)) {
    throw new Error(
      'invalid_leaderboard_entry',
    );
  }

  if (
    typeof value.userId !== 'string' ||
    typeof value.displayName !== 'string'
  ) {
    throw new Error(
      'invalid_leaderboard_entry',
    );
  }

  const rank = safeInteger(value.rank);

  if (rank < 1 || rank > 10) {
    throw new Error(
      'invalid_leaderboard_rank',
    );
  }

  return {
    rank,
    userId: value.userId,
    displayName: value.displayName,
    avatarUrl:
      typeof value.avatarUrl === 'string'
        ? value.avatarUrl
        : null,
    points: safeInteger(value.points),
    activityDays:
      safeInteger(value.activityDays),
  };
}

function normalizeMe(
  value: unknown,
): LeaderboardMe {
  if (!isRecord(value)) {
    throw new Error(
      'invalid_leaderboard_me',
    );
  }

  const rank = safeInteger(value.rank);

  if (rank < 1) {
    throw new Error(
      'invalid_leaderboard_rank',
    );
  }

  return {
    rank,
    points: safeInteger(value.points),
    activityDays:
      safeInteger(value.activityDays),
  };
}

export async function getLeaderboard(
  token: string,
): Promise<LeaderboardSnapshot> {
  const response = await fetch(
    `${API_BASE_URL}/api/leaderboard`,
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
    data.success !== true ||
    typeof data.monthKey !== 'string' ||
    typeof data.seasonId !== 'string' ||
    !Array.isArray(data.top10)
  ) {
    throw new Error(
      'leaderboard_load_failed',
    );
  }

  return {
    monthKey: data.monthKey,
    seasonId: data.seasonId,
    top10:
      data.top10.map(
        normalizeEntry,
      ),
    me: normalizeMe(data.me),
  };
}