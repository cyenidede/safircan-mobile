import {
  router,
  type Href,
  useFocusEffect,
} from 'expo-router';
import {
  useCallback,
  useState,
} from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Screen } from '@/components/Screen';
import { colors } from '@/constants/theme';
import { useAuth } from '@/features/auth/AuthProvider';
import {
  getSafirTasks,
  type SafirTaskCode,
  type SafirTasksState,
} from '@/features/tasks/api';
import {
  useLocale,
  usePalette,
} from '@/localization';

const TASK_ROUTES:
  Record<SafirTaskCode, Href> = {
    daily_transit_read:
      '/daily-transits' as Href,
    daily_mood:
      '/mood' as Href,
    profile_complete:
      '/profile-edit' as Href,
    astro_calendar_check:
      '/astro-calendar' as Href,
    moon_center_explore:
      '/moon-calendar' as Href,
  };

const TASK_ICONS:
  Record<SafirTaskCode, string> = {
    daily_transit_read: '✦',
    daily_mood: '🌙',
    profile_complete: '◉',
    astro_calendar_check: '📅',
    moon_center_explore: '☾',
  };

function streakCycleProgress(currentStreak: number) {
  if (currentStreak <= 0) return 0;
  const remainder = currentStreak % 7;
  return remainder === 0 ? 7 : remainder;
}

export default function SafirTasksScreen() {
  const { locale } = useLocale();
  const palette = usePalette();
  const { session } = useAuth();

  const isTr = locale === 'tr';

  const [state, setState] =
    useState<SafirTasksState | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState(false);

  const load = useCallback(
    async () => {
      const token =
        session?.access_token;

      if (!token) {
        setState(null);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(false);

      try {
        setState(
          await getSafirTasks(token),
        );
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    },
    [session?.access_token],
  );

  useFocusEffect(
    useCallback(() => {
      void load();
    }, [load]),
  );

  if (!session?.access_token) {
    return (
      <Screen>
        <View
          style={[
            styles.stateCard,
            {
              backgroundColor:
                palette.surface,
              borderColor:
                palette.border,
            },
          ]}>
          <Text
            style={[
              styles.stateTitle,
              { color: palette.navy },
            ]}>
            {isTr
              ? 'Safir Görevleri için giriş yapmalısın.'
              : 'Sign in to use Safir Tasks.'}
          </Text>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>
          SAFİR GÖREVLERİ
        </Text>

        <Text
          style={[
            styles.title,
            { color: palette.navy },
          ]}>
          {isTr
            ? 'Her gün küçük bir adım'
            : 'One small step every day'}
        </Text>

        <Text
          style={[
            styles.description,
            { color: palette.muted },
          ]}>
          {isTr
            ? 'Görevlerini tamamla, serini koru ve Yıldızlarını kazan.'
            : 'Complete tasks, keep your streak and earn Stars.'}
        </Text>
      </View>

      {loading ? (
        <View
          style={[
            styles.stateCard,
            {
              backgroundColor:
                palette.surface,
              borderColor:
                palette.border,
            },
          ]}>
          <ActivityIndicator
            color={colors.sapphire}
            size="large"
          />
          <Text
            style={[
              styles.stateText,
              { color: palette.muted },
            ]}>
            {isTr
              ? 'Görevlerin hazırlanıyor…'
              : 'Loading your tasks…'}
          </Text>
        </View>
      ) : null}

      {!loading && error ? (
        <View
          style={[
            styles.stateCard,
            {
              backgroundColor:
                palette.surface,
              borderColor:
                palette.border,
            },
          ]}>
          <Text
            style={[
              styles.stateTitle,
              { color: palette.navy },
            ]}>
            {isTr
              ? 'Görevler şu anda yüklenemedi.'
              : 'Tasks could not be loaded.'}
          </Text>

          <Pressable
            accessibilityRole="button"
            onPress={() => void load()}
            style={styles.retryButton}>
            <Text style={styles.retryText}>
              {isTr
                ? 'TEKRAR DENE'
                : 'TRY AGAIN'}
            </Text>
          </Pressable>
        </View>
      ) : null}

      {!loading && !error && state ? (
        <>
          <View
            style={styles.progressCard}>
            <Text
              style={styles.progressEyebrow}>
              {isTr
                ? 'BUGÜNKÜ İLERLEME'
                : "TODAY'S PROGRESS"}
            </Text>

            <Text
              style={styles.progressValue}>
              {state.completedCount}
              {' / '}
              {state.totalCount}
            </Text>

            <View
              style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width:
                      state.totalCount > 0
                        ? `${Math.min(
                            100,
                            Math.round(
                              (state.completedCount /
                                state.totalCount) *
                                100,
                            ),
                          )}%`
                        : '0%',
                  },
                ]}
              />
            </View>
          </View>

          <View style={styles.list}>
            {state.tasks.map(
              (task) => (
                <View
                  key={task.code}
                  style={[
                    styles.taskCard,
                    {
                      backgroundColor:
                        palette.surface,
                      borderColor:
                        task.completed
                          ? '#9BC9A0'
                          : palette.border,
                    },
                  ]}>
                  <View
                    style={
                      styles.taskTop
                    }>
                    <View
                      style={[
                        styles.icon,
                        {
                          backgroundColor:
                            palette.sapphireSoft,
                        },
                      ]}>
                      <Text
                        style={
                          styles.iconText
                        }>
                        {
                          TASK_ICONS[
                            task.code
                          ]
                        }
                      </Text>
                    </View>

                    <View
                      style={
                        styles.taskCopy
                      }>
                      <Text
                        style={[
                          styles.taskTitle,
                          {
                            color:
                              palette.navy,
                          },
                        ]}>
                        {task.title}
                      </Text>

                      {task.description ? (
                        <Text
                          style={[
                            styles.taskDescription,
                            {
                              color:
                                palette.muted,
                            },
                          ]}>
                          {
                            task.description
                          }
                        </Text>
                      ) : null}
                    </View>

                    <Text
                      style={[
                        styles.status,
                        task.completed &&
                          styles.statusDone,
                      ]}>
                      {task.completed
                        ? '✓'
                        : '○'}
                    </Text>
                  </View>

                  {task.recurrence ===
                    'daily' &&
                  task.currentStreak >
                    0 ? (
                    <Text
                      style={
                        styles.streak
                      }>
                      🔥{' '}
                      {task.currentStreak}{' '}
                      {isTr
                        ? 'günlük seri'
                        : 'day streak'}
                    </Text>
                  ) : null}
                  {task.recurrence === 'daily' ? (
                    <Text style={styles.streakBonus}>
                      {isTr
                        ? `7 günlük bonus: ${streakCycleProgress(task.currentStreak)}/7 • +10 Yıldız`
                        : `7-day bonus: ${streakCycleProgress(task.currentStreak)}/7 • +10 Stars`}
                    </Text>
                  ) : null}

                  {task.rewardAmount > 0 ? (
                    <Text
                      style={
                        styles.reward
                      }>
                      ✦{' '}
                      {task.rewardAmount}{' '}
                      {isTr
                        ? 'Yıldız'
                        : 'Stars'}
                    </Text>
                  ) : null}

                  <Pressable
                    accessibilityRole="button"
                    onPress={() =>
                      router.push(
                        TASK_ROUTES[
                          task.code
                        ],
                      )
                    }
                    style={({
                      pressed,
                    }) => [
                      styles.taskButton,
                      task.completed &&
                        styles.taskButtonDone,
                      pressed &&
                        styles.pressed,
                    ]}>
                    <Text
                      style={[
                        styles.taskButtonText,
                        task.completed &&
                          styles.taskButtonTextDone,
                      ]}>
                      {task.completed
                        ? isTr
                          ? 'TEKRAR AÇ'
                          : 'OPEN AGAIN'
                        : isTr
                          ? 'GÖREVE GİT'
                          : 'GO TO TASK'}
                    </Text>
                  </Pressable>
                </View>
              ),
            )}
          </View>
        </>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    alignItems: 'center',
    gap: 8,
    paddingTop: 4,
  },
  eyebrow: {
    color: colors.sapphire,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1.1,
  },
  title: {
    fontSize: 29,
    fontWeight: '800',
    lineHeight: 35,
    textAlign: 'center',
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    maxWidth: 390,
    textAlign: 'center',
  },
  progressCard: {
    backgroundColor: colors.sapphire,
    borderRadius: 22,
    gap: 9,
    padding: 20,
  },
  progressEyebrow: {
    color: '#DCEAF8',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
  },
  progressValue: {
    color: colors.white,
    fontSize: 30,
    fontWeight: '900',
  },
  progressTrack: {
    backgroundColor:
      'rgba(255,255,255,0.24)',
    borderRadius: 999,
    height: 8,
    overflow: 'hidden',
  },
  progressFill: {
    backgroundColor: colors.white,
    borderRadius: 999,
    height: 8,
  },
  list: {
    gap: 12,
  },
  taskCard: {
    borderRadius: 19,
    borderWidth: 1,
    gap: 12,
    padding: 16,
  },
  taskTop: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: 12,
  },
  icon: {
    alignItems: 'center',
    borderRadius: 14,
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  iconText: {
    fontSize: 21,
  },
  taskCopy: {
    flex: 1,
    gap: 4,
  },
  taskTitle: {
    fontSize: 17,
    fontWeight: '800',
    lineHeight: 22,
  },
  taskDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  status: {
    color: colors.sapphire,
    fontSize: 24,
    fontWeight: '900',
  },
  statusDone: {
    color: '#3C8745',
  },
  streak: {
    color: '#B06720',
    fontSize: 13,
    fontWeight: '800',
  },
  streakBonus: {
    color: colors.gold,
    fontSize: 13,
    fontWeight: '800',
  },
  reward: {
    color: colors.gold,
    fontSize: 13,
    fontWeight: '900',
  },
  taskButton: {
    alignItems: 'center',
    backgroundColor: colors.sapphire,
    borderRadius: 13,
    minHeight: 45,
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  taskButtonDone: {
    backgroundColor: '#E7F3E8',
  },
  taskButtonText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '900',
  },
  taskButtonTextDone: {
    color: '#39733C',
  },
  stateCard: {
    alignItems: 'center',
    borderRadius: 20,
    borderWidth: 1,
    gap: 13,
    padding: 22,
  },
  stateTitle: {
    fontSize: 18,
    fontWeight: '800',
    lineHeight: 24,
    textAlign: 'center',
  },
  stateText: {
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: colors.sapphire,
    borderRadius: 13,
    minHeight: 46,
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  retryText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '900',
  },
  pressed: {
    opacity: 0.68,
  },
});