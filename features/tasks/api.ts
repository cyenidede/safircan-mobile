import { API_BASE_URL } from '@/lib/api';

export type SafirTaskCode =
  | 'daily_transit_read'
  | 'daily_mood'
  | 'profile_complete'
  | 'astro_calendar_check'
  | 'moon_center_explore';

export type DirectSafirTaskCode =
  | 'daily_transit_read'
  | 'astro_calendar_check'
  | 'moon_center_explore';

export type SafirTaskItem = {
  code: SafirTaskCode;
  title: string;
  description: string;
  recurrence: 'daily' | 'once';
  rewardMode: 'task' | 'external' | 'none';
  rewardAmount: number;
  actionRoute: string | null;
  completed: boolean;
  completedAt: string | null;
  currentStreak: number;
  bestStreak: number;
};

export type SafirTasksState = {
  timeZone: string;
  periodKey: string;
  completedCount: number;
  totalCount: number;
  tasks: SafirTaskItem[];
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

function isTaskCode(
  value: unknown,
): value is SafirTaskCode {
  return (
    value === 'daily_transit_read' ||
    value === 'daily_mood' ||
    value === 'profile_complete' ||
    value === 'astro_calendar_check' ||
    value === 'moon_center_explore'
  );
}

function normalizeTask(
  value: unknown,
): SafirTaskItem | null {
  if (!isRecord(value)) return null;

  if (
    !isTaskCode(value.code) ||
    typeof value.title !== 'string' ||
    typeof value.description !== 'string' ||
    (value.recurrence !== 'daily' &&
      value.recurrence !== 'once') ||
    (value.rewardMode !== 'task' &&
      value.rewardMode !== 'external' &&
      value.rewardMode !== 'none') ||
    typeof value.rewardAmount !== 'number' ||
    typeof value.completed !== 'boolean' ||
    typeof value.currentStreak !== 'number' ||
    typeof value.bestStreak !== 'number'
  ) {
    return null;
  }

  return {
    code: value.code,
    title: value.title,
    description: value.description,
    recurrence: value.recurrence,
    rewardMode: value.rewardMode,
    rewardAmount: value.rewardAmount,
    actionRoute:
      typeof value.actionRoute === 'string'
        ? value.actionRoute
        : null,
    completed: value.completed,
    completedAt:
      typeof value.completedAt === 'string'
        ? value.completedAt
        : null,
    currentStreak: Math.max(
      0,
      Math.trunc(value.currentStreak),
    ),
    bestStreak: Math.max(
      0,
      Math.trunc(value.bestStreak),
    ),
  };
}

export async function getSafirTasks(
  token: string,
): Promise<SafirTasksState> {
  const response = await fetch(
    `${API_BASE_URL}/api/tasks`,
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
    typeof data.timeZone !== 'string' ||
    typeof data.periodKey !== 'string' ||
    typeof data.completedCount !== 'number' ||
    typeof data.totalCount !== 'number' ||
    !Array.isArray(data.tasks)
  ) {
    throw new Error('safir-tasks-load');
  }

  return {
    timeZone: data.timeZone,
    periodKey: data.periodKey,
    completedCount: Math.max(
      0,
      Math.trunc(data.completedCount),
    ),
    totalCount: Math.max(
      0,
      Math.trunc(data.totalCount),
    ),
    tasks: data.tasks.flatMap((item) => {
      const normalized = normalizeTask(item);
      return normalized ? [normalized] : [];
    }),
  };
}

export async function completeDirectSafirTask(
  token: string,
  taskCode: DirectSafirTaskCode,
) {
  const response = await fetch(
    `${API_BASE_URL}/api/tasks`,
    {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        taskCode,
      }),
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
    throw new Error('safir-task-complete');
  }

  return data;
}