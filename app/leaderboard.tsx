import Ionicons from '@expo/vector-icons/Ionicons';
import { router, type Href } from 'expo-router';
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Screen } from '@/components/Screen';
import { useAuth } from '@/features/auth/AuthProvider';
import {
  getLeaderboard,
  type LeaderboardEntry,
  type LeaderboardSnapshot,
} from '@/features/leaderboard/api';
import { useLocale, usePalette } from '@/localization';

function monthTitle(
  monthKey: string,
  locale: string,
) {
  return new Date(
    `${monthKey}T12:00:00`,
  ).toLocaleDateString(
    locale === 'tr'
      ? 'tr-TR'
      : 'en-US',
    {
      month: 'long',
      year: 'numeric',
    },
  );
}

function initials(
  name: string,
) {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  return parts
    .slice(0, 2)
    .map((part) =>
      part.charAt(0).toUpperCase(),
    )
    .join('');
}

function Avatar({
  entry,
  size,
}: {
  entry: LeaderboardEntry;
  size: number;
}) {
  const palette = usePalette();

  if (entry.avatarUrl) {
    return (
      <Image
        source={{
          uri: entry.avatarUrl,
        }}
        style={[
          styles.avatar,
          {
            height: size,
            width: size,
          },
        ]}
      />
    );
  }

  return (
    <View
      style={[
        styles.avatarFallback,
        {
          backgroundColor:
            palette.sapphireSoft,
          borderColor:
            palette.border,
          height: size,
          width: size,
        },
      ]}>
      <Text
        style={[
          styles.avatarInitials,
          {
            color:
              palette.sapphire,
            fontSize:
              Math.max(
                14,
                Math.round(
                  size * 0.28,
                ),
              ),
          },
        ]}>
        {initials(entry.displayName)}
      </Text>
    </View>
  );
}

function podiumOrder(
  topThree: LeaderboardEntry[],
) {
  const first =
    topThree.find(
      (item) => item.rank === 1,
    );

  const second =
    topThree.find(
      (item) => item.rank === 2,
    );

  const third =
    topThree.find(
      (item) => item.rank === 3,
    );

  return [
    second,
    first,
    third,
  ].filter(
    (
      item,
    ): item is LeaderboardEntry =>
      Boolean(item),
  );
}

export default function LeaderboardScreen() {
  const palette = usePalette();
  const {
    locale,
  } = useLocale();

  const {
    session,
  } = useAuth();

  const isTr =
    locale === 'tr';

  const [
    snapshot,
    setSnapshot,
  ] =
    useState<
      LeaderboardSnapshot | null
    >(null);

  const [
    loading,
    setLoading,
  ] = useState(true);

  const [
    error,
    setError,
  ] = useState(false);

  const load = useCallback(
    async () => {
      const token =
        session?.access_token;

      if (!token) {
        setSnapshot(null);
        setLoading(false);
        setError(false);
        return;
      }

      setLoading(true);
      setError(false);

      try {
        const result =
          await getLeaderboard(
            token,
          );

        setSnapshot(
          result,
        );
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    },
    [
      session?.access_token,
    ],
  );

  useEffect(() => {
    void load();
  }, [load]);

  const topThree =
    useMemo(
      () =>
        snapshot?.top10.filter(
          (item) =>
            item.rank <= 3,
        ) ?? [],
      [snapshot],
    );

  const remaining =
    useMemo(
      () =>
        snapshot?.top10.filter(
          (item) =>
            item.rank >= 4,
        ) ?? [],
      [snapshot],
    );

  const podium =
    useMemo(
      () =>
        podiumOrder(
          topThree,
        ),
      [topThree],
    );

  return (
    <Screen bottomPadding={80}>
      <View
        style={
          styles.header
        }>
        <Pressable
          accessibilityRole="button"
          onPress={() =>
            router.back()
          }
          style={[
            styles.backButton,
            {
              backgroundColor:
                palette.surface,
              borderColor:
                palette.border,
            },
          ]}>
          <Ionicons
            color={
              palette.navy
            }
            name="chevron-back"
            size={24}
          />
        </Pressable>

        <View
          style={
            styles.headerCopy
          }>
          <Text
            style={[
              styles.title,
              {
                color:
                  palette.navy,
              },
            ]}>
            {isTr
              ? 'Liderlik Tablosu'
              : 'Leaderboard'}
          </Text>

          <Text
            style={[
              styles.subtitle,
              {
                color:
                  palette.muted,
              },
            ]}>
            {isTr
              ? 'Ayın liderleri arasında yerini al.'
              : 'Take your place among this month’s leaders.'}
          </Text>
        </View>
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
            color={
              palette.sapphire
            }
            size="large"
          />

          <Text
            style={[
              styles.stateText,
              {
                color:
                  palette.navy,
              },
            ]}>
            {isTr
              ? 'Liderlik tablosu hazırlanıyor…'
              : 'Preparing the leaderboard…'}
          </Text>
        </View>
      ) : null}

      {!loading &&
      error ? (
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
          <Ionicons
            color={
              palette.sapphire
            }
            name="trophy-outline"
            size={32}
          />

          <Text
            style={[
              styles.stateText,
              {
                color:
                  palette.navy,
              },
            ]}>
            {isTr
              ? 'Liderlik tablosu şu anda yüklenemedi.'
              : 'The leaderboard could not be loaded.'}
          </Text>

          <Pressable
            accessibilityRole="button"
            onPress={() =>
              void load()
            }
            style={[
              styles.retryButton,
              {
                borderColor:
                  palette.sapphire,
              },
            ]}>
            <Text
              style={[
                styles.retryText,
                {
                  color:
                    palette.sapphire,
                },
              ]}>
              {isTr
                ? 'TEKRAR DENE'
                : 'TRY AGAIN'}
            </Text>
          </Pressable>
        </View>
      ) : null}

      {!loading &&
      !error &&
      snapshot ? (
        <>
          <View
            style={[
              styles.heroCard,
              {
                backgroundColor:
                  palette.sapphire,
              },
            ]}>
            <Text
              style={
                styles.heroEyebrow
              }>
              {monthTitle(
                snapshot.monthKey,
                locale,
              ).toLocaleUpperCase(
                locale === 'tr'
                  ? 'tr-TR'
                  : 'en-US',
              )}
            </Text>

            <Text
              style={
                styles.heroTitle
              }>
              {isTr
                ? 'Ayın Liderleri 🏆'
                : 'Leaders of the Month 🏆'}
            </Text>

            <Text
              style={
                styles.heroDescription
              }>
              {isTr
                ? 'Günlük astroloji aktivitelerini tamamla, puanını artır ve ilk 3’e gir.'
                : 'Complete your daily astrology activities, earn points and reach the top 3.'}
            </Text>
          </View>

          {podium.length > 0 ? (
            <View
              style={
                styles.podium
              }>
              {podium.map(
                (entry) => {
                  const isFirst =
                    entry.rank ===
                    1;

                  return (
                    <View
                      key={
                        entry.userId
                      }
                      style={[
                        styles.podiumItem,
                        isFirst &&
                          styles.firstPodium,
                      ]}>
                      <View
                        style={
                          styles.crownRow
                        }>
                        <Text
                          style={
                            styles.rankEmoji
                          }>
                          {entry.rank ===
                          1
                            ? '🥇'
                            : entry.rank ===
                                2
                              ? '🥈'
                              : '🥉'}
                        </Text>
                      </View>

                      <Avatar
                        entry={
                          entry
                        }
                        size={
                          isFirst
                            ? 84
                            : 66
                        }
                      />

                      <Text
                        numberOfLines={
                          1
                        }
                        style={[
                          styles.podiumName,
                          {
                            color:
                              palette.navy,
                          },
                        ]}>
                        {
                          entry.displayName
                        }
                      </Text>

                      <Text
                        style={[
                          styles.podiumPoints,
                          {
                            color:
                              palette.gold,
                          },
                        ]}>
                        {
                          entry.points
                        }{' '}
                        {isTr
                          ? 'puan'
                          : 'pts'}
                      </Text>
                    </View>
                  );
                },
              )}
            </View>
          ) : (
            <View
              style={[
                styles.emptyCard,
                {
                  backgroundColor:
                    palette.surface,
                  borderColor:
                    palette.border,
                },
              ]}>
              <Ionicons
                color={
                  palette.sapphire
                }
                name="trophy-outline"
                size={32}
              />

              <Text
                style={[
                  styles.emptyTitle,
                  {
                    color:
                      palette.navy,
                  },
                ]}>
                {isTr
                  ? 'Bu ay liderlik tablosu henüz boş.'
                  : 'The leaderboard is empty this month.'}
              </Text>

              <Text
                style={[
                  styles.emptyText,
                  {
                    color:
                      palette.muted,
                  },
                ]}>
                {isTr
                  ? 'İlk puanı kazananlardan biri olabilirsin.'
                  : 'You can be one of the first to earn points.'}
              </Text>
            </View>
          )}

          <View
            style={[
              styles.meCard,
              {
                backgroundColor:
                  palette.sapphireSoft,
                borderColor:
                  palette.border,
              },
            ]}>
            <View>
              <Text
                style={[
                  styles.meLabel,
                  {
                    color:
                      palette.sapphire,
                  },
                ]}>
                {isTr
                  ? 'SENİN SIRAN'
                  : 'YOUR RANK'}
              </Text>

              <Text
                style={[
                  styles.meRank,
                  {
                    color:
                      palette.navy,
                  },
                ]}>
                {
                  snapshot.me.rank
                }
                .
              </Text>
            </View>

            <View
              style={
                styles.meStats
              }>
              <Text
                style={[
                  styles.mePoints,
                  {
                    color:
                      palette.navy,
                  },
                ]}>
                {
                  snapshot.me.points
                }{' '}
                {isTr
                  ? 'puan'
                  : 'pts'}
              </Text>

              <Text
                style={[
                  styles.meDays,
                  {
                    color:
                      palette.muted,
                  },
                ]}>
                {
                  snapshot.me
                    .activityDays
                }{' '}
                {isTr
                  ? 'aktif gün'
                  : 'active days'}
              </Text>
            </View>
          </View>

          {remaining.length >
          0 ? (
            <View
              style={
                styles.list
              }>
              <Text
                style={[
                  styles.sectionTitle,
                  {
                    color:
                      palette.navy,
                  },
                ]}>
                {isTr
                  ? 'İlk 10'
                  : 'Top 10'}
              </Text>

              {remaining.map(
                (entry) => (
                  <View
                    key={
                      entry.userId
                    }
                    style={[
                      styles.row,
                      {
                        backgroundColor:
                          palette.surface,
                        borderColor:
                          palette.border,
                      },
                    ]}>
                    <Text
                      style={[
                        styles.rowRank,
                        {
                          color:
                            palette.sapphire,
                        },
                      ]}>
                      {
                        entry.rank
                      }
                      .
                    </Text>

                    <Avatar
                      entry={
                        entry
                      }
                      size={44}
                    />

                    <View
                      style={
                        styles.rowCopy
                      }>
                      <Text
                        numberOfLines={
                          1
                        }
                        style={[
                          styles.rowName,
                          {
                            color:
                              palette.navy,
                          },
                        ]}>
                        {
                          entry.displayName
                        }
                      </Text>

                      <Text
                        style={[
                          styles.rowMeta,
                          {
                            color:
                              palette.muted,
                          },
                        ]}>
                        {
                          entry.activityDays
                        }{' '}
                        {isTr
                          ? 'aktif gün'
                          : 'active days'}
                      </Text>
                    </View>

                    <Text
                      style={[
                        styles.rowPoints,
                        {
                          color:
                            palette.gold,
                        },
                      ]}>
                      {
                        entry.points
                      }
                    </Text>
                  </View>
                ),
              )}
            </View>
          ) : null}

          <View
            style={[
              styles.tasksCard,
              {
                backgroundColor:
                  palette.surface,
                borderColor:
                  palette.border,
              },
            ]}>
            <Text
              style={[
                styles.tasksTitle,
                {
                  color:
                    palette.navy,
                },
              ]}>
              {isTr
                ? 'Nasıl Puan Kazanılır?'
                : 'How to Earn Points'}
            </Text>

            <TaskLine
              text={
                isTr
                  ? 'Günün transit mesajını oku'
                  : 'Read your daily transit'
              }
              points="+5"
            />

            <TaskLine
              text={
                isTr
                  ? 'Modunu belirle'
                  : 'Set your mood'
              }
              points="+5"
            />

            <TaskLine
              text={
                isTr
                  ? 'Günlük görevlerini tamamla'
                  : 'Complete daily tasks'
              }
              points="+15"
            />

            <TaskLine
              text={
                isTr
                  ? 'Tüm günlük aktiviteleri tamamla'
                  : 'Complete all daily activities'
              }
              points="+10"
            />

            <TaskLine
              text={
                isTr
                  ? '7 günlük astroloji serisini tamamla'
                  : 'Complete a 7-day astrology streak'
              }
              points="+30"
            />

            <Pressable
              accessibilityRole="button"
              onPress={() =>
                router.push('/leaderboard-rules' as Href)
              }
              style={
                styles.rulesButton
              }>
              <Ionicons
                color={
                  palette.sapphire
                }
                name="document-text-outline"
                size={18}
              />

              <Text
                style={[
                  styles.rulesText,
                  {
                    color:
                      palette.sapphire,
                  },
                ]}>
                {isTr
                  ? 'Yarışma Kuralları'
                  : 'Competition Rules'}
              </Text>
            </Pressable>
          </View>
        </>
      ) : null}
    </Screen>
  );
}

function TaskLine({
  text,
  points,
}: {
  text: string;
  points: string;
}) {
  const palette =
    usePalette();

  return (
    <View
      style={
        styles.taskLine
      }>
      <Ionicons
        color={
          palette.sapphire
        }
        name="checkmark-circle-outline"
        size={19}
      />

      <Text
        style={[
          styles.taskText,
          {
            color:
              palette.navy,
          },
        ]}>
        {text}
      </Text>

      <Text
        style={[
          styles.taskPoints,
          {
            color:
              palette.gold,
          },
        ]}>
        {points}
      </Text>
    </View>
  );
}

const styles =
  StyleSheet.create({
    header: {
      alignItems: 'center',
      flexDirection: 'row',
      gap: 10,
    },

    backButton: {
      alignItems: 'center',
      borderRadius: 14,
      borderWidth: 1,
      height: 40,
      justifyContent: 'center',
      width: 40,
    },

    headerCopy: {
      flex: 1,
    },

    title: {
      fontSize: 22,
      fontWeight: '800',
    },

    subtitle: {
      fontSize: 12,
      lineHeight: 17,
      marginTop: 2,
    },

    stateCard: {
      alignItems: 'center',
      borderRadius: 20,
      borderWidth: 1,
      gap: 13,
      padding: 24,
    },

    stateText: {
      fontSize: 14,
      fontWeight: '800',
      lineHeight: 21,
      textAlign: 'center',
    },

    retryButton: {
      borderRadius: 14,
      borderWidth: 1,
      paddingHorizontal: 18,
      paddingVertical: 11,
    },

    retryText: {
      fontSize: 12,
      fontWeight: '800',
    },

    heroCard: {
      borderRadius: 22,
      gap: 7,
      padding: 20,
    },

    heroEyebrow: {
      color: '#DCEAF8',
      fontSize: 11,
      fontWeight: '800',
      letterSpacing: 0.9,
      textAlign: 'center',
    },

    heroTitle: {
      color: '#FFFFFF',
      fontSize: 25,
      fontWeight: '800',
      textAlign: 'center',
    },

    heroDescription: {
      color: '#E7EFF9',
      fontSize: 13,
      lineHeight: 19,
      textAlign: 'center',
    },

    podium: {
      alignItems: 'flex-end',
      flexDirection: 'row',
      gap: 8,
      justifyContent: 'center',
      minHeight: 180,
    },

    podiumItem: {
      alignItems: 'center',
      flex: 1,
      maxWidth: 120,
    },

    firstPodium: {
      paddingBottom: 20,
    },

    crownRow: {
      height: 32,
      justifyContent: 'center',
    },

    rankEmoji: {
      fontSize: 25,
    },

    avatar: {
      borderRadius: 999,
    },

    avatarFallback: {
      alignItems: 'center',
      borderRadius: 999,
      borderWidth: 1,
      justifyContent: 'center',
    },

    avatarInitials: {
      fontWeight: '800',
    },

    podiumName: {
      fontSize: 12,
      fontWeight: '800',
      marginTop: 7,
      maxWidth: 105,
      textAlign: 'center',
    },

    podiumPoints: {
      fontSize: 11,
      fontWeight: '800',
      marginTop: 3,
    },

    meCard: {
      alignItems: 'center',
      borderRadius: 18,
      borderWidth: 1,
      flexDirection: 'row',
      justifyContent: 'space-between',
      padding: 16,
    },

    meLabel: {
      fontSize: 10,
      fontWeight: '800',
      letterSpacing: 0.8,
    },

    meRank: {
      fontSize: 30,
      fontWeight: '800',
      marginTop: 2,
    },

    meStats: {
      alignItems: 'flex-end',
    },

    mePoints: {
      fontSize: 18,
      fontWeight: '800',
    },

    meDays: {
      fontSize: 11,
      marginTop: 3,
    },

    list: {
      gap: 8,
    },

    sectionTitle: {
      fontSize: 19,
      fontWeight: '800',
      marginBottom: 2,
    },

    row: {
      alignItems: 'center',
      borderRadius: 16,
      borderWidth: 1,
      flexDirection: 'row',
      gap: 10,
      minHeight: 66,
      paddingHorizontal: 13,
    },

    rowRank: {
      fontSize: 16,
      fontWeight: '800',
      width: 28,
    },

    rowCopy: {
      flex: 1,
    },

    rowName: {
      fontSize: 13,
      fontWeight: '800',
    },

    rowMeta: {
      fontSize: 10,
      marginTop: 3,
    },

    rowPoints: {
      fontSize: 16,
      fontWeight: '800',
    },

    tasksCard: {
      borderRadius: 20,
      borderWidth: 1,
      gap: 11,
      padding: 16,
    },

    tasksTitle: {
      fontSize: 17,
      fontWeight: '800',
    },

    taskLine: {
      alignItems: 'center',
      flexDirection: 'row',
      gap: 8,
      minHeight: 32,
    },

    taskText: {
      flex: 1,
      fontSize: 12,
      lineHeight: 17,
    },

    taskPoints: {
      fontSize: 12,
      fontWeight: '800',
    },

    rulesButton: {
      alignItems: 'center',
      flexDirection: 'row',
      gap: 7,
      marginTop: 5,
      paddingVertical: 7,
    },

    rulesText: {
      fontSize: 12,
      fontWeight: '800',
    },

    emptyCard: {
      alignItems: 'center',
      borderRadius: 18,
      borderWidth: 1,
      gap: 7,
      padding: 22,
    },

    emptyTitle: {
      fontSize: 14,
      fontWeight: '800',
      textAlign: 'center',
    },

    emptyText: {
      fontSize: 11,
      lineHeight: 17,
      textAlign: 'center',
    },
  });
