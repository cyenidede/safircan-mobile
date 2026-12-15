import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import ts from 'typescript';

const tasksApiSource = readFileSync(
  new URL('./tasks/api.ts', import.meta.url),
  'utf8',
);

const starsApiSource = readFileSync(
  new URL('./stars/api.ts', import.meta.url),
  'utf8',
);

const tasksScreen = readFileSync(
  new URL('../app/tasks.tsx', import.meta.url),
  'utf8',
);

const starHistoryScreen = readFileSync(
  new URL('../app/star-history.tsx', import.meta.url),
  'utf8',
);

function loadApi(source, fetchImpl) {
  const output = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText;

  const module = {
    exports: {},
  };

  vm.runInNewContext(output, {
    module,
    exports: module.exports,

    require(name) {
      if (name === '@/lib/api') {
        return {
          API_BASE_URL: 'https://api.test',
        };
      }

      throw new Error(
        `unexpected require: ${name}`,
      );
    },

    fetch: fetchImpl,
    URLSearchParams,

    Math,
    Number,
    String,
    Boolean,
    JSON,
    Object,
    Array,
    Error,
  });

  return module.exports;
}

test(
  'only server-verifiable navigation tasks are directly completable',
  () => {
    const match = tasksApiSource.match(
      /export type DirectSafirTaskCode =([\s\S]*?);/,
    );

    assert.ok(
      match,
      'DirectSafirTaskCode must exist',
    );

    const directType = match[1];

    for (const code of [
      'daily_transit_read',
      'astro_calendar_check',
      'moon_center_explore',
    ]) {
      assert.match(
        directType,
        new RegExp(`'${code}'`),
      );
    }

    assert.doesNotMatch(
      directType,
      /daily_mood|profile_complete/,
    );

    assert.doesNotMatch(
      tasksScreen,
      /completeDirectSafirTask/,
    );
  },
);

test(
  'task state uses canonical endpoint bearer auth and safely normalizes server rows',
  async () => {
    let call;

    const api = loadApi(
      tasksApiSource,
      async (url, init = {}) => {
        call = {
          url: String(url),
          init,
        };

        return {
          ok: true,
          json: async () => ({
            success: true,
            timeZone: 'Europe/Istanbul',
            periodKey: '2026-11-28',
            completedCount: -2.9,
            totalCount: 5.9,

            tasks: [
              {
                code: 'daily_transit_read',
                title: 'Günlük Transit',
                description: 'Transitini oku.',
                recurrence: 'daily',
                rewardMode: 'task',
                rewardAmount: 3,
                actionRoute: '/daily-transits',
                completed: true,
                completedAt:
                  '2026-11-28T08:00:00.000Z',
                currentStreak: 2.9,
                bestStreak: 4.9,
              },

              {
                code: 'not_a_real_task',
                title: 'Invalid',
                description: '',
                recurrence: 'daily',
                rewardMode: 'task',
                rewardAmount: 999,
                completed: false,
                currentStreak: 0,
                bestStreak: 0,
              },
            ],
          }),
        };
      },
    );

    const result =
      await api.getSafirTasks(
        'token-123',
      );

    assert.equal(
      call.url,
      'https://api.test/api/tasks',
    );

    assert.equal(
      call.init.headers.Authorization,
      'Bearer token-123',
    );

    assert.equal(
      result.timeZone,
      'Europe/Istanbul',
    );

    assert.equal(
      result.periodKey,
      '2026-11-28',
    );

    assert.equal(
      result.completedCount,
      0,
    );

    assert.equal(
      result.totalCount,
      5,
    );

    assert.equal(
      result.tasks.length,
      1,
    );

    assert.equal(
      result.tasks[0].code,
      'daily_transit_read',
    );

    assert.equal(
      result.tasks[0].currentStreak,
      2,
    );

    assert.equal(
      result.tasks[0].bestStreak,
      4,
    );
  },
);

test(
  'direct task completion sends only taskCode with bearer authentication',
  async () => {
    let call;

    const api = loadApi(
      tasksApiSource,
      async (url, init = {}) => {
        call = {
          url: String(url),
          init,
        };

        return {
          ok: true,
          json: async () => ({
            success: true,
            result: {
              completed: true,
            },
          }),
        };
      },
    );

    await api.completeDirectSafirTask(
      'task-token',
      'astro_calendar_check',
    );

    assert.equal(
      call.url,
      'https://api.test/api/tasks',
    );

    assert.equal(
      call.init.method,
      'POST',
    );

    assert.equal(
      call.init.headers.Authorization,
      'Bearer task-token',
    );

    assert.equal(
      call.init.headers['Content-Type'],
      'application/json',
    );

    assert.equal(
      call.init.body,
      JSON.stringify({
        taskCode:
          'astro_calendar_check',
      }),
    );

    assert.doesNotMatch(
      call.init.body,
      /user|reward|amount|period|event/i,
    );
  },
);

test(
  'star transaction history clamps pagination and normalizes only safe public fields',
  async () => {
    let call;

    const api = loadApi(
      starsApiSource,
      async (url, init = {}) => {
        call = {
          url: String(url),
          init,
        };

        return {
          ok: true,
          json: async () => ({
            success: true,

            items: [
              {
                id: 'tx-1',
                amount: 4.8,
                transactionType: 'credit',
                source: 'task_reward',
                createdAt:
                  '2026-11-28T12:00:00.000Z',
                balanceAfter: 14.9,
                taskCode:
                  'daily_transit_read',
              },

              {
                id: 'tx-2',
                amount: 2,
                transactionType: 'credit',
                source: 'daily_mood',
                createdAt:
                  '2026-11-28T13:00:00.000Z',
                balanceAfter: 16,
                taskCode: 'daily_mood',
              },

              {
                amount: 999,
                transactionType: 'credit',
                source: 'invalid',
                createdAt:
                  '2026-11-28T14:00:00.000Z',
                balanceAfter: 999,
              },
            ],

            nextCursor: 'next-page',
          }),
        };
      },
    );

    const result =
      await api.getStarTransactions(
        'stars-token',
        {
          cursor: 'abc+123',
          limit: 500,
        },
      );

    assert.match(
      call.url,
      /^https:\/\/api\.test\/api\/stars\/transactions\?/,
    );

    assert.match(
      call.url,
      /limit=50/,
    );

    assert.match(
      call.url,
      /cursor=abc%2B123/,
    );

    assert.equal(
      call.init.headers.Authorization,
      'Bearer stars-token',
    );

    assert.equal(
      result.items.length,
      2,
    );

    assert.equal(
      result.items[0].amount,
      4,
    );

    assert.equal(
      result.items[0].balanceAfter,
      14,
    );

    assert.equal(
      result.items[0].taskCode,
      'daily_transit_read',
    );

    assert.equal(
      result.items[1].taskCode,
      null,
    );

    assert.equal(
      result.nextCursor,
      'next-page',
    );
  },
);

test(
  'task screen is navigation-only and refreshes state when returning from a task',
  () => {
    assert.match(
      tasksScreen,
      /useFocusEffect/,
    );

    assert.match(
      tasksScreen,
      /getSafirTasks\(token\)/,
    );

    assert.match(
      tasksScreen,
      /router\.push\([\s\S]*?TASK_ROUTES/,
    );

    assert.match(
      tasksScreen,
      /daily_mood:[\s\S]*?'\/mood'/,
    );

    assert.match(
      tasksScreen,
      /profile_complete:[\s\S]*?'\/profile-edit'/,
    );

    assert.match(
      tasksScreen,
      /function streakCycleProgress\(currentStreak: number\)/,
    );

    assert.match(
      tasksScreen,
      /7 günlük bonus:[\s\S]*?\/7[\s\S]*?\+10 Yıldız/,
    );

    assert.doesNotMatch(
      tasksScreen,
      /fetch\(/,
    );

    assert.doesNotMatch(
      tasksScreen,
      /rewardGranted|credit_stars|task_reward/,
    );
  },
);

test(
  'star history uses safe labels, cursor pagination and duplicate protection',
  () => {
    for (const source of [
      'purchase',
      'ask_question',
      'sky_answer',
      'premium_monthly_reward',
      'daily_mood',
      'task_reward',
      'referral_reward',
      'manual_admin_adjustment',
      'refund',
    ]) {
      assert.match(
        starHistoryScreen,
        new RegExp(`${source}:`),
      );
    }

    for (const taskCode of [
      'daily_transit_read',
      'astro_calendar_check',
      'moon_center_explore',
      'profile_complete',
    ]) {
      assert.match(
        starHistoryScreen,
        new RegExp(`${taskCode}:`),
      );
    }

    assert.match(
      starHistoryScreen,
      /historySourceLabel\(/,
    );

    assert.match(
      starHistoryScreen,
      /cursor:\s*nextCursor/,
    );

    assert.match(
      starHistoryScreen,
      /new Set\(current\.map\(\(item\) => item\.id\)\)/,
    );

    assert.match(
      starHistoryScreen,
      /!knownIds\.has\(item\.id\)/,
    );
  },
);