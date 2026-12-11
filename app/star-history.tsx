import Ionicons from '@expo/vector-icons/Ionicons';
import { useFocusEffect } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Screen } from '@/components/Screen';
import { STAR_PACKAGES, type StarPackageId } from '@/constants/star-packages';
import { colors } from '@/constants/theme';
import { useAuth } from '@/features/auth/AuthProvider';
import { useIAP } from '@/features/iap';
import { getStarsBalance } from '@/features/questions/api';
import {
  getStarTransactions,
  type StarTransactionItem,
  type StarTransactionType,
} from '@/features/stars/api';
import { useLocale, usePalette } from '@/localization';

const STAR_PACKAGE_ORDER: readonly StarPackageId[] = [
  'stars_50',
  'stars_150',
  'stars_500',
  'stars_1000_bonus_50',
  'stars_3000_bonus_100',
  'stars_5000_bonus_200',
];
const SOURCE_LABELS_TR: Record<string, string> = {
  purchase: 'Yıldız Satın Alımı',
  ask_question: 'Safir’e Sor',
  sky_answer: 'Gökyüzü Yanıtı',
  premium_monthly_reward: 'Premium Aylık Hediyesi',
  daily_mood: 'Günlük Ruh Hali',
  task_reward: 'Görev Ödülü',
  referral_reward: 'Davet Ödülü',
  manual_admin_adjustment: 'Bakiye Düzenlemesi',
  refund: 'İade',
};

const TASK_LABELS_TR: Record<string, string> = {
  daily_transit_read: 'Günlük Transit',
  astro_calendar_check: 'Kişisel Astroloji Takvimi',
  moon_center_explore: 'Ay Takvimi',
  profile_complete: 'Profilini Tamamla',
};

const TASK_LABELS_EN: Record<string, string> = {
  daily_transit_read: 'Daily Transit',
  astro_calendar_check: 'Personal Astrology Calendar',
  moon_center_explore: 'Moon Calendar',
  profile_complete: 'Complete Your Profile',
};

const SOURCE_LABELS_EN: Record<string, string> = {
  purchase: 'Star Purchase',
  ask_question: 'Ask Safir',
  sky_answer: 'Sky Answer',
  premium_monthly_reward: 'Premium Monthly Reward',
  daily_mood: 'Daily Mood',
  task_reward: 'Task Reward',
  referral_reward: 'Referral Reward',
  manual_admin_adjustment: 'Balance Adjustment',
  refund: 'Refund',
};

function transactionLabel(
  type: StarTransactionType,
  isTr: boolean,
) {
  const tr: Record<StarTransactionType, string> = {
    credit: 'Yıldız eklendi',
    debit: 'Yıldız kullanıldı',
    reservation: 'Yıldız ayrıldı',
    capture: 'İşlem tamamlandı',
    release: 'Ayrılan yıldız iade edildi',
    refund: 'Yıldız iade edildi',
    adjustment: 'Bakiye düzenlendi',
  };

  const en: Record<StarTransactionType, string> = {
    credit: 'Stars added',
    debit: 'Stars used',
    reservation: 'Stars reserved',
    capture: 'Transaction completed',
    release: 'Reserved stars returned',
    refund: 'Stars refunded',
    adjustment: 'Balance adjusted',
  };

  return isTr ? tr[type] : en[type];
}

function sourceLabel(source: string, isTr: boolean) {
  const labels = isTr ? SOURCE_LABELS_TR : SOURCE_LABELS_EN;

  if (labels[source]) {
    return labels[source];
  }

  const readable = source
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

  return readable || (isTr ? 'Yıldız İşlemi' : 'Star Transaction');
}

function historySourceLabel(
  item: StarTransactionItem,
  isTr: boolean,
) {
  if (
    item.rewardKind === 'astrology_education_level' &&
    item.educationLevel
  ) {
    return isTr
      ? `Astroloji E\u011fitimi \u00b7 Seviye ${item.educationLevel}`
      : `Astrology Course \u00b7 Level ${item.educationLevel}`;
  }

  if (
    item.rewardKind ===
    'astrology_education_completion'
  ) {
    return isTr
      ? 'G\u00f6ky\u00fcz\u00fc \u00c7\u0131ra\u011f\u0131 Final Bonusu'
      : 'Sky Apprentice Final Bonus';
  }
  if (
    item.source === 'task_reward' &&
    item.taskCode
  ) {
    const labels = isTr
      ? TASK_LABELS_TR
      : TASK_LABELS_EN;

    const label = labels[item.taskCode];

    if (label) {
      return label;
    }
  }

  return sourceLabel(item.source, isTr);
}

function formatDate(value: string, isTr: boolean) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return '';
  }

  return date.toLocaleString(isTr ? 'tr-TR' : 'en-US', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function amountText(item: StarTransactionItem, isTr: boolean) {
  if (item.amount > 0) {
    return `+${item.amount} ✦`;
  }

  if (item.amount < 0) {
    return `${item.amount} ✦`;
  }

  return isTr ? 'Tamamlandı' : 'Completed';
}

type ArchiveDay = {
  key: string;
  label: string;
  earned: number;
  spent: number;
  items: StarTransactionItem[];
};

type ArchiveMonth = {
  key: string;
  label: string;
  days: ArchiveDay[];
};

function archiveDateKey(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return '';
  }

  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Istanbul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

function archiveMonthLabel(
  value: string,
  isTr: boolean,
) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return '';
  }

  return new Intl.DateTimeFormat(
    isTr ? 'tr-TR' : 'en-US',
    {
      timeZone: 'Europe/Istanbul',
      month: 'long',
      year: 'numeric',
    },
  ).format(date);
}

function archiveDayLabel(
  value: string,
  isTr: boolean,
) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return '';
  }

  return new Intl.DateTimeFormat(
    isTr ? 'tr-TR' : 'en-US',
    {
      timeZone: 'Europe/Istanbul',
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    },
  ).format(date);
}

function archiveTime(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return '';
  }

  return new Intl.DateTimeFormat('tr-TR', {
    timeZone: 'Europe/Istanbul',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export default function StarHistoryScreen() {
  const { locale } = useLocale();
  const palette = usePalette();
  const { loading: authLoading, session } = useAuth();
  const { displayPrice, purchase, purchasing, starPurchaseVersion } = useIAP();

  const isTr = locale === 'tr';

  const [balance, setBalance] = useState<number | null>(null);
  const [items, setItems] = useState<StarTransactionItem[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(false);

  const load = useCallback(async () => {
    if (authLoading) {
      return;
    }

    if (!session?.access_token) {
      setBalance(null);
      setItems([]);
      setNextCursor(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(false);

    try {
      const [nextBalance, page] = await Promise.all([
        getStarsBalance(session.access_token),
        getStarTransactions(session.access_token, {
          limit: 20,
        }),
      ]);

      setBalance(nextBalance);
      setItems(page.items);
      setNextCursor(page.nextCursor);
    } catch (cause) {
      console.warn('[star-history-load]', cause);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [authLoading, session?.access_token]);

  useFocusEffect(
    useCallback(() => {
      void load();
    }, [load, starPurchaseVersion]),
  );

  const loadMore = async () => {
    if (
      loadingMore ||
      !nextCursor ||
      !session?.access_token
    ) {
      return;
    }

    setLoadingMore(true);

    try {
      const page = await getStarTransactions(
        session.access_token,
        {
          cursor: nextCursor,
          limit: 20,
        },
      );

      setItems((current) => {
        const knownIds = new Set(current.map((item) => item.id));

        return [
          ...current,
          ...page.items.filter(
            (item) => !knownIds.has(item.id),
          ),
        ];
      });

      setNextCursor(page.nextCursor);
    } catch (cause) {
      console.warn('[star-history-more]', cause);
    } finally {
      setLoadingMore(false);
    }
  };

  const handlePurchase = async (productId: StarPackageId) => {
    const result = await purchase(productId);

    if (!result.ok) {
      Alert.alert(
        isTr ? 'Satın Alma' : 'Purchase',
        result.message,
      );
    }
  };
  const archive =
    useMemo<ArchiveMonth[]>(() => {
      const months: ArchiveMonth[] = [];
      const monthMap =
        new Map<string, ArchiveMonth>();
      const dayMap =
        new Map<string, ArchiveDay>();

      for (const item of items) {
        const dayKey =
          archiveDateKey(item.createdAt);

        if (!dayKey) {
          continue;
        }

        const monthKey =
          dayKey.slice(0, 7);

        let month =
          monthMap.get(monthKey);

        if (!month) {
          month = {
            key: monthKey,
            label: archiveMonthLabel(
              item.createdAt,
              isTr,
            ),
            days: [],
          };

          monthMap.set(
            monthKey,
            month,
          );

          months.push(month);
        }

        let day =
          dayMap.get(dayKey);

        if (!day) {
          day = {
            key: dayKey,
            label: archiveDayLabel(
              item.createdAt,
              isTr,
            ),
            earned: 0,
            spent: 0,
            items: [],
          };

          dayMap.set(dayKey, day);
          month.days.push(day);
        }

        if (item.amount > 0) {
          day.earned += item.amount;
        }

        if (item.amount < 0) {
          day.spent +=
            Math.abs(item.amount);
        }

        day.items.push(item);
      }

      return months;
    }, [isTr, items]);

  if (authLoading || loading) {
    return (
      <Screen>
        <View style={styles.center}>
          <ActivityIndicator
            color={palette.sapphire}
            size="large"
          />
          <Text style={[styles.muted, { color: palette.muted }]}>
            {isTr
              ? 'Yıldız geçmişin yükleniyor...'
              : 'Loading your star history...'}
          </Text>
        </View>
      </Screen>
    );
  }

  if (!session) {
    return (
      <Screen>
        <View
          style={[
            styles.stateCard,
            {
              backgroundColor: palette.surface,
              borderColor: palette.border,
            },
          ]}>
          <Ionicons
            color={palette.sapphire}
            name="person-circle-outline"
            size={34}
          />

          <Text
            style={[
              styles.stateTitle,
              { color: palette.navy },
            ]}>
            {isTr
              ? 'Yıldız geçmişini görmek için giriş yapmalısın.'
              : 'Sign in to see your star history.'}
          </Text>
        </View>
      </Screen>
    );
  }

  if (error) {
    return (
      <Screen>
        <View
          style={[
            styles.stateCard,
            {
              backgroundColor: palette.surface,
              borderColor: palette.border,
            },
          ]}>
          <Ionicons
            color={palette.sapphire}
            name="cloud-offline-outline"
            size={34}
          />

          <Text
            style={[
              styles.stateTitle,
              { color: palette.navy },
            ]}>
            {isTr
              ? 'Yıldız geçmişin şu anda yüklenemedi.'
              : 'Your star history could not be loaded.'}
          </Text>

          <Pressable
            accessibilityRole="button"
            onPress={() => void load()}
            style={styles.retryButton}>
            <Text style={styles.retryText}>
              {isTr ? 'Tekrar Dene' : 'Try Again'}
            </Text>
          </Pressable>
        </View>
      </Screen>
    );
  }

  return (
    <Screen bottomPadding={80}>
      <View
        style={[
          styles.balanceCard,
          {
            backgroundColor: '#173B68',
            borderColor: '#2D5D92',
          },
        ]}>
        <View style={styles.balanceIcon}>
          <Ionicons
            color={colors.gold}
            name="star"
            size={26}
          />
        </View>

        <View style={styles.balanceCopy}>
          <Text style={styles.balanceLabel}>
            {isTr ? 'Mevcut Yıldız Bakiyen' : 'Current Star Balance'}
          </Text>

          <Text style={styles.balanceValue}>
            {balance ?? 0} ✦
          </Text>
        </View>
      </View>

      <View style={styles.storeSection}>
        <View style={styles.storeHeader}>
          <Text
            style={[
              styles.storeTitle,
              { color: palette.navy },
            ]}>
            {isTr ? 'Yıldız Satın Al' : 'Buy Stars'}
          </Text>

          <Text
            style={[
              styles.storeDescription,
              { color: palette.muted },
            ]}>
            {isTr
              ? 'İhtiyacın olan Yıldız paketini seç. Satın alma Apple üzerinden güvenli şekilde tamamlanır.'
              : 'Choose the Star package you need. Purchases are securely completed through Apple.'}
          </Text>
        </View>

        <View style={styles.packageGrid}>
          {STAR_PACKAGE_ORDER.map((productId) => {
            const product = STAR_PACKAGES[productId];
            const isPurchasing = purchasing === productId;
            const hasBonus = product.bonusStars > 0;
            const price =
              displayPrice(productId) ??
              product.prototypePrice;

            return (
              <View
                key={productId}
                style={[
                  styles.packageCard,
                  {
                    backgroundColor: palette.surface,
                    borderColor: hasBonus
                      ? colors.gold
                      : palette.border,
                  },
                ]}>
                {hasBonus ? (
                  <View style={styles.bonusBadge}>
                    <Text style={styles.bonusBadgeText}>
                      +{product.bonusStars} {isTr ? 'HEDİYE' : 'BONUS'}
                    </Text>
                  </View>
                ) : null}

                <View style={styles.packageStarsRow}>
                  <Ionicons
                    color={colors.gold}
                    name="star"
                    size={20}
                  />

                  <Text
                    style={[
                      styles.packageStars,
                      { color: palette.navy },
                    ]}>
                    {product.totalStars.toLocaleString(
                      isTr ? 'tr-TR' : 'en-US',
                    )}
                  </Text>
                </View>

                <Text
                  style={[
                    styles.packageLabel,
                    { color: palette.muted },
                  ]}>
                  {isTr ? 'Yıldız' : 'Stars'}
                </Text>

                <Text
                  style={[
                    styles.packagePrice,
                    { color: palette.navy },
                  ]}>
                  {price}
                </Text>

                <Pressable
                  accessibilityRole="button"
                  disabled={Boolean(purchasing)}
                  onPress={() =>
                    void handlePurchase(productId)
                  }
                  style={({ pressed }) => [
                    styles.buyButton,
                    {
                      opacity:
                        Boolean(purchasing) && !isPurchasing
                          ? 0.45
                          : pressed
                            ? 0.82
                            : 1,
                    },
                  ]}>
                  {isPurchasing ? (
                    <ActivityIndicator
                      color={colors.white}
                      size="small"
                    />
                  ) : (
                    <Text style={styles.buyButtonText}>
                      {isTr ? 'SATIN AL' : 'BUY'}
                    </Text>
                  )}
                </Pressable>
              </View>
            );
          })}
        </View>
      </View>
      <View style={styles.sectionHeader}>
        <View style={styles.sectionCopy}>
          <Text
            style={[
              styles.sectionTitle,
              { color: palette.navy },
            ]}>
            {isTr ? 'Yıldız Arşivi' : 'Star Archive'}
          </Text>

          <Text
            style={[
              styles.sectionDescription,
              { color: palette.muted },
            ]}>
            {isTr
              ? 'Yıldız hareketlerini gün gün arşivlenmiş şekilde görebilirsin.'
              : 'See your star earnings, spending and refunds here.'}
          </Text>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => void load()}
          style={[
            styles.refreshButton,
            {
              borderColor: palette.border,
              backgroundColor: palette.surface,
            },
          ]}>
          <Ionicons
            color={palette.sapphire}
            name="refresh"
            size={19}
          />
        </Pressable>
      </View>

      {!items.length ? (
        <View
          style={[
            styles.emptyCard,
            {
              backgroundColor: palette.surface,
              borderColor: palette.border,
            },
          ]}>
          <Ionicons
            color={palette.sapphire}
            name="sparkles-outline"
            size={34}
          />

          <Text
            style={[
              styles.emptyTitle,
              { color: palette.navy },
            ]}>
            {isTr
              ? 'Henüz bir Yıldız hareketin yok.'
              : 'No star activity yet.'}
          </Text>

          <Text
            style={[
              styles.emptyText,
              { color: palette.muted },
            ]}>
            {isTr
              ? 'Yıldız kazandığında veya kullandığında işlemlerin burada görünecek.'
              : 'Your transactions will appear here when you earn or use stars.'}
          </Text>
        </View>
      ) : (
        <View style={styles.archive}>
          {archive.map((month) => (
            <View
              key={month.key}
              style={styles.archiveMonth}>
              <Text
                style={[
                  styles.archiveMonthTitle,
                  { color: palette.navy },
                ]}>
                {month.label}
              </Text>

              <View style={styles.archiveDays}>
                {month.days.map((day) => (
                  <View
                    key={day.key}
                    style={[
                      styles.archiveDayCard,
                      {
                        backgroundColor:
                          palette.surface,
                        borderColor:
                          palette.border,
                      },
                    ]}>
                    <View
                      style={
                        styles.archiveDayHeader
                      }>
                      <View
                        style={
                          styles.archiveDayCopy
                        }>
                        <Text
                          style={[
                            styles.archiveDayTitle,
                            {
                              color:
                                palette.navy,
                            },
                          ]}>
                          {day.label}
                        </Text>

                        <View
                          style={
                            styles.archiveDayTotals
                          }>
                          {day.earned > 0 ? (
                            <Text
                              style={[
                                styles.archiveEarned,
                                {
                                  color:
                                    palette.sapphire,
                                },
                              ]}>
                              +{day.earned} ✦{' '}
                              {isTr
                                ? 'kazanıldı'
                                : 'earned'}
                            </Text>
                          ) : null}

                          {day.spent > 0 ? (
                            <Text
                              style={[
                                styles.archiveSpent,
                                {
                                  color:
                                    colors.danger,
                                },
                              ]}>
                              -{day.spent} ✦{' '}
                              {isTr
                                ? 'kullanıldı'
                                : 'used'}
                            </Text>
                          ) : null}
                        </View>
                      </View>
                    </View>

                    <View
                      style={
                        styles.archiveTransactions
                      }>
                      {day.items.map(
                        (item, index) => {
                          const positive =
                            item.amount > 0;

                          const negative =
                            item.amount < 0;

                          return (
                            <View
                              key={item.id}
                              style={[
                                styles.archiveTransaction,
                                index > 0 && {
                                  borderTopColor:
                                    palette.border,
                                  borderTopWidth:
                                    StyleSheet.hairlineWidth,
                                },
                              ]}>
                              <View
                                style={[
                                  styles.transactionIcon,
                                  {
                                    backgroundColor:
                                      palette.sapphireSoft,
                                  },
                                ]}>
                                <Ionicons
                                  color={
                                    negative
                                      ? colors.danger
                                      : positive
                                        ? palette.sapphire
                                        : colors.gold
                                  }
                                  name={
                                    negative
                                      ? 'arrow-down'
                                      : positive
                                        ? 'arrow-up'
                                        : 'checkmark'
                                  }
                                  size={19}
                                />
                              </View>

                              <View
                                style={
                                  styles.transactionCopy
                                }>
                                <Text
                                  style={[
                                    styles.transactionTitle,
                                    {
                                      color:
                                        palette.navy,
                                    },
                                  ]}>
                                  {historySourceLabel(item, isTr)}
                                </Text>

                                <Text
                                  style={[
                                    styles.transactionSubtitle,
                                    {
                                      color:
                                        palette.muted,
                                    },
                                  ]}>
                                  {transactionLabel(
                                    item.transactionType,
                                    isTr,
                                  )}
                                </Text>

                                <Text
                                  style={[
                                    styles.transactionDate,
                                    {
                                      color:
                                        palette.muted,
                                    },
                                  ]}>
                                  {archiveTime(
                                    item.createdAt,
                                  )}
                                </Text>
                              </View>

                              <View
                                style={
                                  styles.amountColumn
                                }>
                                <Text
                                  style={[
                                    styles.amount,
                                    {
                                      color:
                                        negative
                                          ? colors.danger
                                          : positive
                                            ? palette.sapphire
                                            : palette.muted,
                                    },
                                  ]}>
                                  {amountText(
                                    item,
                                    isTr,
                                  )}
                                </Text>

                                <Text
                                  style={[
                                    styles.balanceAfter,
                                    {
                                      color:
                                        palette.muted,
                                    },
                                  ]}>
                                  {isTr
                                    ? 'Bakiye'
                                    : 'Balance'}
                                  :{' '}
                                  {
                                    item.balanceAfter
                                  }{' '}
                                  ✦
                                </Text>
                              </View>
                            </View>
                          );
                        },
                      )}
                    </View>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </View>
      )}
      {nextCursor ? (
        <Pressable
          accessibilityRole="button"
          disabled={loadingMore}
          onPress={() => void loadMore()}
          style={[
            styles.moreButton,
            {
              backgroundColor: palette.surface,
              borderColor: palette.sapphire,
            },
            loadingMore && styles.disabled,
          ]}>
          {loadingMore ? (
            <ActivityIndicator
              color={palette.sapphire}
              size="small"
            />
          ) : (
            <>
              <Text
                style={[
                  styles.moreText,
                  { color: palette.sapphire },
                ]}>
                {isTr ? 'Daha Fazla Göster' : 'Show More'}
              </Text>

              <Ionicons
                color={palette.sapphire}
                name="chevron-down"
                size={18}
              />
            </>
          )}
        </Pressable>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    flex: 1,
    gap: 12,
    justifyContent: 'center',
    minHeight: 320,
  },

  muted: {
    fontSize: 15,
  },

  stateCard: {
    alignItems: 'center',
    borderRadius: 20,
    borderWidth: 1,
    gap: 14,
    marginTop: 30,
    padding: 24,
  },

  stateTitle: {
    fontSize: 17,
    fontWeight: '800',
    lineHeight: 24,
    textAlign: 'center',
  },

  retryButton: {
    alignItems: 'center',
    backgroundColor: colors.sapphire,
    borderRadius: 13,
    justifyContent: 'center',
    minHeight: 46,
    paddingHorizontal: 20,
  },

  retryText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '900',
  },

  storeSection: {
    marginTop: 22,
  },

  storeHeader: {
    gap: 6,
    marginBottom: 14,
  },

  storeTitle: {
    fontSize: 20,
    fontWeight: '900',
  },

  storeDescription: {
    fontSize: 13,
    lineHeight: 19,
  },

  packageGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },

  packageCard: {
    borderRadius: 18,
    borderWidth: 1,
    minWidth: '47%',
    padding: 16,
    width: '47%',
  },

  bonusBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.gold,
    borderRadius: 999,
    marginBottom: 10,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },

  bonusBadgeText: {
    color: '#173B68',
    fontSize: 10,
    fontWeight: '900',
  },

  packageStarsRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 7,
  },

  packageStars: {
    fontSize: 22,
    fontWeight: '900',
  },

  packageLabel: {
    fontSize: 12,
    fontWeight: '700',
    marginTop: 2,
  },

  packagePrice: {
    fontSize: 16,
    fontWeight: '900',
    marginTop: 12,
  },

  buyButton: {
    alignItems: 'center',
    backgroundColor: colors.sapphire,
    borderRadius: 12,
    justifyContent: 'center',
    marginTop: 13,
    minHeight: 42,
    paddingHorizontal: 10,
  },

  buyButtonText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '900',
  },
  balanceCard: {
    alignItems: 'center',
    borderRadius: 22,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 14,
    padding: 19,
  },

  balanceIcon: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 18,
    height: 54,
    justifyContent: 'center',
    width: 54,
  },

  balanceCopy: {
    flex: 1,
  },

  balanceLabel: {
    color: 'rgba(255,255,255,0.72)',
    fontSize: 13,
    fontWeight: '700',
  },

  balanceValue: {
    color: colors.white,
    fontSize: 29,
    fontWeight: '900',
    marginTop: 2,
  },

  sectionHeader: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: 12,
  },

  sectionCopy: {
    flex: 1,
    gap: 4,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: '900',
  },

  sectionDescription: {
    fontSize: 14,
    lineHeight: 20,
  },

  refreshButton: {
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    height: 42,
    justifyContent: 'center',
    width: 42,
  },

  emptyCard: {
    alignItems: 'center',
    borderRadius: 20,
    borderWidth: 1,
    gap: 7,
    padding: 26,
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: '900',
    textAlign: 'center',
  },

  emptyText: {
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
  },

  archive: {
    gap: 22,
  },

  archiveMonth: {
    gap: 10,
  },

  archiveMonthTitle: {
    fontSize: 19,
    fontWeight: '900',
    textTransform: 'capitalize',
  },

  archiveDays: {
    gap: 12,
  },

  archiveDayCard: {
    borderRadius: 19,
    borderWidth: 1,
    overflow: 'hidden',
  },

  archiveDayHeader: {
    paddingHorizontal: 15,
    paddingBottom: 12,
    paddingTop: 14,
  },

  archiveDayCopy: {
    gap: 7,
  },

  archiveDayTitle: {
    fontSize: 16,
    fontWeight: '900',
    textTransform: 'capitalize',
  },

  archiveDayTotals: {
    alignItems: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },

  archiveEarned: {
    fontSize: 13,
    fontWeight: '900',
  },

  archiveSpent: {
    fontSize: 13,
    fontWeight: '900',
  },

  archiveTransactions: {
    paddingHorizontal: 13,
  },

  archiveTransaction: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 11,
    paddingVertical: 13,
  },

  list: {
    gap: 10,
  },

  transactionCard: {
    alignItems: 'center',
    borderRadius: 17,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 11,
    padding: 13,
  },

  transactionIcon: {
    alignItems: 'center',
    borderRadius: 14,
    height: 43,
    justifyContent: 'center',
    width: 43,
  },

  transactionCopy: {
    flex: 1,
    gap: 2,
  },

  transactionTitle: {
    fontSize: 15,
    fontWeight: '900',
  },

  transactionSubtitle: {
    fontSize: 13,
    fontWeight: '600',
  },

  transactionDate: {
    fontSize: 11,
    marginTop: 2,
  },

  amountColumn: {
    alignItems: 'flex-end',
    gap: 4,
    maxWidth: 105,
  },

  amount: {
    fontSize: 15,
    fontWeight: '900',
    textAlign: 'right',
  },

  balanceAfter: {
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'right',
  },

  moreButton: {
    alignItems: 'center',
    borderRadius: 15,
    borderWidth: 1.5,
    flexDirection: 'row',
    gap: 7,
    justifyContent: 'center',
    minHeight: 52,
  },

  moreText: {
    fontSize: 15,
    fontWeight: '900',
  },

  disabled: {
    opacity: 0.55,
  },
});