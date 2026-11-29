import Ionicons from '@expo/vector-icons/Ionicons';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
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
  getPurchaseHistory,
  type PurchaseHistoryItem,
} from '@/features/purchases/api';
import { useLocale, usePalette } from '@/localization';

const LABELS_TR: Record<string, string> = {
  safircan_premium: 'SafirCan Premium',
  sky_membership: 'Gökyüzü Üyeliği',
  messaging_subscription: 'Mesajlaşma Üyeliği',
  annual_forecast: '12 Aylık Yıllık Öngörü',
  full_chart: 'Tüm Doğum Haritası',
  birth_time_rectification: 'Doğum Saati Hesaplama',
  synastry: 'Profesyonel Sinastri',
};

const LABELS_EN: Record<string, string> = {
  safircan_premium: 'SafirCan Premium',
  sky_membership: 'Sky Membership',
  messaging_subscription: 'Messaging Membership',
  annual_forecast: '12-Month Forecast',
  full_chart: 'Full Birth Chart',
  birth_time_rectification: 'Birth Time Rectification',
  synastry: 'Professional Synastry',
};

function productLabel(productId: string, isTr: boolean) {
  return (isTr ? LABELS_TR : LABELS_EN)[productId] ?? productId;
}

function statusLabel(status: PurchaseHistoryItem['status'], isTr: boolean) {
  if (status === 'active') return isTr ? 'Aktif' : 'Active';
  if (status === 'expired') return isTr ? 'Süresi Doldu' : 'Expired';
  return isTr ? 'İptal Edildi' : 'Revoked';
}

function formatDate(value: string, isTr: boolean) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat(
    isTr ? 'tr-TR' : 'en-US',
    {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    },
  ).format(date);
}

function lifecycleDateLabel(
  item: PurchaseHistoryItem,
  isTr: boolean,
) {
  if (item.status === 'revoked' && item.revokedAt) {
    return isTr
      ? `İptal: ${formatDate(item.revokedAt, isTr)}`
      : `Revoked: ${formatDate(item.revokedAt, isTr)}`;
  }

  if (item.expiresAt) {
    return item.status === 'active'
      ? isTr
        ? `Mevcut dönem sonu: ${formatDate(item.expiresAt, isTr)}`
        : `Current period ends: ${formatDate(item.expiresAt, isTr)}`
      : isTr
        ? `Bitiş: ${formatDate(item.expiresAt, isTr)}`
        : `Ended: ${formatDate(item.expiresAt, isTr)}`;
  }

  return null;
}

export default function PurchaseHistoryScreen() {
  const { locale } = useLocale();
  const palette = usePalette();
  const { loading: authLoading, session } = useAuth();

  const isTr = locale === 'tr';

  const [items, setItems] = useState<PurchaseHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const load = useCallback(async () => {
    if (authLoading) return;

    if (!session?.access_token) {
      setItems([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(false);

    try {
      const purchases = await getPurchaseHistory(
        session.access_token,
      );

      setItems(purchases);
    } catch (cause) {
      console.warn('[purchase-history-load]', cause);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [authLoading, session?.access_token]);

  useFocusEffect(
    useCallback(() => {
      void load();
    }, [load]),
  );

  return (
    <Screen bottomPadding={30}>
      <Text style={[styles.description, { color: palette.muted }]}>
        {isTr
          ? 'Satın alımlarını buradan görebilirsin.'
          : 'View your verified App Store purchases here.'}
      </Text>

      {authLoading || loading ? (
        <View style={styles.center}>
          <ActivityIndicator
            color={palette.sapphire}
            size="large"
          />
        </View>
      ) : !session ? (
        <View
          style={[
            styles.emptyCard,
            {
              backgroundColor: palette.surface,
              borderColor: palette.border,
            },
          ]}>
          <Ionicons
            color={palette.muted}
            name="lock-closed-outline"
            size={30}
          />

          <Text style={[styles.emptyTitle, { color: palette.navy }]}>
            {isTr ? 'Oturum gerekli' : 'Sign in required'}
          </Text>
        </View>
      ) : error ? (
        <View
          style={[
            styles.emptyCard,
            {
              backgroundColor: palette.surface,
              borderColor: palette.border,
            },
          ]}>
          <Ionicons
            color={palette.muted}
            name="alert-circle-outline"
            size={30}
          />

          <Text style={[styles.emptyTitle, { color: palette.navy }]}>
            {isTr
              ? 'Satın alma geçmişi yüklenemedi'
              : 'Purchase history could not be loaded'}
          </Text>

          <Pressable
            accessibilityRole="button"
            onPress={() => void load()}
            style={({ pressed }) => [
              styles.retryButton,
              { borderColor: palette.sapphire },
              pressed && styles.pressed,
            ]}>
            <Text
              style={[
                styles.retryText,
                { color: palette.sapphire },
              ]}>
              {isTr ? 'Tekrar Dene' : 'Try Again'}
            </Text>
          </Pressable>
        </View>
      ) : items.length === 0 ? (
        <View
          style={[
            styles.emptyCard,
            {
              backgroundColor: palette.surface,
              borderColor: palette.border,
            },
          ]}>
          <View
            style={[
              styles.emptyIcon,
              { backgroundColor: palette.sapphireSoft },
            ]}>
            <Ionicons
              color={palette.sapphire}
              name="receipt-outline"
              size={27}
            />
          </View>

          <Text style={[styles.emptyTitle, { color: palette.navy }]}>
            {isTr
              ? 'Satın alma kaydı yok'
              : 'No purchases yet'}
          </Text>

          <Text style={[styles.emptyText, { color: palette.muted }]}>
            {isTr
              ? 'Henüz doğrulanmış bir mağaza satın alımın bulunmuyor.'
              : 'You do not have any verified store purchases yet.'}
          </Text>
        </View>
      ) : (
        <View style={styles.list}>
          {items.map((item) => (
            <View
              key={`${item.productId}-${item.purchasedAt}`}
              style={[
                styles.card,
                {
                  backgroundColor: palette.surface,
                  borderColor: palette.border,
                },
              ]}>
              <View
                style={[
                  styles.icon,
                  { backgroundColor: palette.sapphireSoft },
                ]}>
                <Ionicons
                  color={palette.sapphire}
                  name="receipt-outline"
                  size={23}
                />
              </View>

              <View style={styles.copy}>
                <Text
                  style={[
                    styles.productName,
                    { color: palette.navy },
                  ]}>
                  {productLabel(item.productId, isTr)}
                </Text>

                <Text
                  style={[
                    styles.date,
                    { color: palette.muted },
                  ]}>
                  {formatDate(item.purchasedAt, isTr)}
                </Text>

                {lifecycleDateLabel(item, isTr) ? (
                  <Text
                    style={[
                      styles.lifecycleDate,
                      { color: palette.muted },
                    ]}>
                    {lifecycleDateLabel(item, isTr)}
                  </Text>
                ) : null}
              </View>

              <View
                style={[
                  styles.statusBadge,
                  {
                    backgroundColor:
                      item.status === 'active'
                        ? palette.sapphireSoft
                        : palette.background,
                    borderColor: palette.border,
                  },
                ]}>
                <Text
                  style={[
                    styles.statusText,
                    {
                      color:
                        item.status === 'active'
                          ? palette.sapphire
                          : palette.muted,
                    },
                  ]}>
                  {statusLabel(item.status, isTr)}
                </Text>
              </View>
            </View>
          ))}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  description: {
    fontSize: 14,
    lineHeight: 20,
    paddingBottom: 4,
  },

  center: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 220,
  },

  list: {
    gap: 10,
  },

  card: {
    alignItems: 'center',
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 12,
    padding: 14,
  },

  icon: {
    alignItems: 'center',
    borderRadius: 23,
    height: 46,
    justifyContent: 'center',
    width: 46,
  },

  copy: {
    flex: 1,
    gap: 4,
  },

  productName: {
    fontSize: 15,
    fontWeight: '800',
    lineHeight: 20,
  },

  date: {
    fontSize: 12,
  },

  lifecycleDate: {
    fontSize: 11,
    lineHeight: 16,
  },

  statusBadge: {
    borderRadius: 99,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },

  statusText: {
    fontSize: 11,
    fontWeight: '800',
  },

  emptyCard: {
    alignItems: 'center',
    borderRadius: 20,
    borderWidth: 1,
    gap: 8,
    marginTop: 10,
    paddingHorizontal: 24,
    paddingVertical: 34,
  },

  emptyIcon: {
    alignItems: 'center',
    borderRadius: 24,
    height: 48,
    justifyContent: 'center',
    marginBottom: 3,
    width: 48,
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: '900',
    textAlign: 'center',
  },

  emptyText: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },

  retryButton: {
    borderRadius: 12,
    borderWidth: 1,
    marginTop: 6,
    paddingHorizontal: 18,
    paddingVertical: 9,
  },

  retryText: {
    fontSize: 13,
    fontWeight: '800',
  },

  pressed: {
    opacity: 0.65,
  },
});
