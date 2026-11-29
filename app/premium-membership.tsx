import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useFocusEffect, type Href } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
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
  getActiveMembershipEntitlements,
  type MembershipEntitlement,
} from '@/features/premium/api/membership-status';
import { useLocale, usePalette } from '@/localization';

const MEMBERSHIP_IDS: readonly MembershipEntitlement[] = [
  'safircan_premium',
  'sky_membership',
  'messaging_subscription',
];

const LABELS_TR: Record<MembershipEntitlement, string> = {
  safircan_premium: 'SafirCan Premium',
  sky_membership: 'Gökyüzü Üyeliği',
  messaging_subscription: 'Mesajlaşma Üyeliği',
  annual_forecast: '12 Aylık Yıllık Öngörü',
  full_chart: 'Tüm Doğum Haritası',
  birth_time_rectification: 'Doğum Saati Hesaplama',
  synastry: 'Profesyonel Sinastri',
};

const LABELS_EN: Record<MembershipEntitlement, string> = {
  safircan_premium: 'SafirCan Premium',
  sky_membership: 'Sky Membership',
  messaging_subscription: 'Messaging Membership',
  annual_forecast: '12-Month Forecast',
  full_chart: 'Full Birth Chart',
  birth_time_rectification: 'Birth Time Rectification',
  synastry: 'Professional Synastry',
};

const DESCRIPTIONS_TR: Record<MembershipEntitlement, string> = {
  safircan_premium:
    'SafirCan Premium üyelik hakkın aktif.',
  sky_membership:
    'Haftalık ve aylık kişisel gökyüzü içerikleri ile Gökyüzü Yanıtı erişimin aktif.',
  messaging_subscription:
    'Ruh Eşi ve Burç Grupları alanlarında mesajlaşma üyeliğin aktif.',
  annual_forecast:
    '12 aylık kişisel astrolojik öngörü erişimin aktif.',
  full_chart:
    'Detaylı doğum haritası erişimin aktif.',
  birth_time_rectification:
    'Doğum saati hesaplama hakkın aktif.',
  synastry:
    'Profesyonel sinastri erişimin aktif.',
};

const DESCRIPTIONS_EN: Record<MembershipEntitlement, string> = {
  safircan_premium:
    'Your SafirCan Premium entitlement is active.',
  sky_membership:
    'Your weekly and monthly personalized sky content and Sky Answer access are active.',
  messaging_subscription:
    'Your messaging membership is active.',
  annual_forecast:
    'Your 12-month personalized forecast access is active.',
  full_chart:
    'Your detailed birth chart access is active.',
  birth_time_rectification:
    'Your birth time rectification access is active.',
  synastry:
    'Your professional synastry access is active.',
};

export default function PremiumMembershipScreen() {
  const { locale } = useLocale();
  const palette = usePalette();
  const { loading: authLoading, session } = useAuth();

  const isTr = locale === 'tr';

  const [entitlements, setEntitlements] = useState<
    MembershipEntitlement[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const load = useCallback(async () => {
    if (authLoading) return;

    if (!session?.access_token) {
      setEntitlements([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(false);

    try {
      setEntitlements(
        await getActiveMembershipEntitlements(
          session.access_token,
        ),
      );
    } catch (cause) {
      console.warn('[premium-membership-load]', cause);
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

  const memberships = useMemo(
    () =>
      entitlements.filter((item) =>
        MEMBERSHIP_IDS.includes(item),
      ),
    [entitlements],
  );

  const otherRights = useMemo(
    () =>
      entitlements.filter(
        (item) => !MEMBERSHIP_IDS.includes(item),
      ),
    [entitlements],
  );

  const statusTitle =
    memberships.length > 0
      ? isTr
        ? 'Aktif Üyelik'
        : 'Active Membership'
      : otherRights.length > 0
        ? isTr
          ? 'Aktif Hakların Var'
          : 'Active Entitlements'
        : isTr
          ? 'Ücretsiz Plan'
          : 'Free Plan';

  const statusText =
    memberships.length > 0
      ? isTr
        ? `${memberships.length} aktif üyelik hakkın bulunuyor.`
        : `You have ${memberships.length} active membership entitlement(s).`
      : otherRights.length > 0
        ? isTr
          ? `${otherRights.length} aktif satın alma hakkın bulunuyor.`
          : `You have ${otherRights.length} active purchased entitlement(s).`
        : isTr
          ? 'Şu anda aktif bir Premium üyeliğin bulunmuyor.'
          : 'You do not currently have an active Premium membership.';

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
              ? 'Üyelik bilgilerin yükleniyor...'
              : 'Loading membership information...'}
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
            styles.emptyCard,
            {
              backgroundColor: palette.surface,
              borderColor: palette.border,
            },
          ]}>
          <Ionicons
            color={palette.sapphire}
            name="person-circle-outline"
            size={36}
          />
          <Text
            style={[
              styles.emptyTitle,
              { color: palette.navy },
            ]}>
            {isTr
              ? 'Üyelik bilgilerini görmek için giriş yapmalısın.'
              : 'Sign in to view your membership information.'}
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
            styles.emptyCard,
            {
              backgroundColor: palette.surface,
              borderColor: palette.border,
            },
          ]}>
          <Ionicons
            color={palette.sapphire}
            name="cloud-offline-outline"
            size={36}
          />

          <Text
            style={[
              styles.emptyTitle,
              { color: palette.navy },
            ]}>
            {isTr
              ? 'Üyelik bilgilerin şu anda alınamadı.'
              : 'Membership information could not be loaded.'}
          </Text>

          <Pressable
            onPress={() => void load()}
            style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>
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
          styles.hero,
          { backgroundColor: '#173B68' },
        ]}>
        <View style={styles.heroIcon}>
          <Ionicons
            color={colors.gold}
            name="diamond"
            size={27}
          />
        </View>

        <View style={styles.heroCopy}>
          <Text style={styles.heroEyebrow}>
            {isTr ? 'ÜYELİK DURUMUN' : 'MEMBERSHIP STATUS'}
          </Text>

          <Text style={styles.heroTitle}>
            {statusTitle}
          </Text>

          <Text style={styles.heroDescription}>
            {statusText}
          </Text>
        </View>
      </View>

      {memberships.length > 0 ? (
        <View style={styles.section}>
          <Text
            style={[
              styles.sectionTitle,
              { color: palette.navy },
            ]}>
            {isTr ? 'Üyeliklerin' : 'Your Memberships'}
          </Text>

          <View style={styles.list}>
            {memberships.map((item) => (
              <EntitlementCard
                key={item}
                item={item}
                isTr={isTr}
              />
            ))}
          </View>
        </View>
      ) : null}

      {otherRights.length > 0 ? (
        <View style={styles.section}>
          <Text
            style={[
              styles.sectionTitle,
              { color: palette.navy },
            ]}>
            {isTr
              ? 'Diğer Aktif Hakların'
              : 'Other Active Entitlements'}
          </Text>

          <View style={styles.list}>
            {otherRights.map((item) => (
              <EntitlementCard
                key={item}
                item={item}
                isTr={isTr}
              />
            ))}
          </View>
        </View>
      ) : null}

      {!entitlements.length ? (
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
              ? 'Henüz aktif bir üyeliğin yok.'
              : 'You do not have an active membership yet.'}
          </Text>

          <Text
            style={[
              styles.emptyText,
              { color: palette.muted },
            ]}>
            {isTr
              ? 'Premium seçeneklerini inceleyerek sana uygun olan erişimi seçebilirsin.'
              : 'Explore Premium options to choose the access that suits you.'}
          </Text>
        </View>
      ) : null}

      <Pressable
        accessibilityRole="button"
        onPress={() => router.push('/premium?from=profile' as Href)}
        style={styles.primaryButton}>
        <Ionicons
          color={colors.white}
          name="diamond-outline"
          size={18}
        />
        <Text style={styles.primaryButtonText}>
          {isTr
            ? 'Premium Seçeneklerini Gör'
            : 'View Premium Options'}
        </Text>
      </Pressable>

      <Text
        style={[
          styles.note,
          { color: palette.muted },
        ]}>
        {isTr
          ? 'Not: Bu ekranda yalnızca hesabında şu anda aktif görünen haklar gösterilir. App Store satın alma ve dönem ayrıntılarını Satın Alma Geçmişi ekranından görebilirsin.'
          : 'Note: This screen shows only entitlements currently active on your account. App Store purchase and billing-period details are available in Purchase History.'}
      </Text>
    </Screen>
  );
}

function EntitlementCard({
  item,
  isTr,
}: {
  item: MembershipEntitlement;
  isTr: boolean;
}) {
  const palette = usePalette();

  const label = isTr ? LABELS_TR[item] : LABELS_EN[item];
  const description = isTr
    ? DESCRIPTIONS_TR[item]
    : DESCRIPTIONS_EN[item];

  return (
    <View
      style={[
        styles.entitlementCard,
        {
          backgroundColor: palette.surface,
          borderColor: palette.border,
        },
      ]}>
      <View
        style={[
          styles.entitlementIcon,
          { backgroundColor: palette.sapphireSoft },
        ]}>
        <Ionicons
          color={palette.sapphire}
          name="checkmark-circle"
          size={23}
        />
      </View>

      <View style={styles.entitlementCopy}>
        <View style={styles.entitlementHeader}>
          <Text
            style={[
              styles.entitlementTitle,
              { color: palette.navy },
            ]}>
            {label}
          </Text>

          <View style={styles.activeBadge}>
            <Text style={styles.activeBadgeText}>
              {isTr ? 'Aktif' : 'Active'}
            </Text>
          </View>
        </View>

        <Text
          style={[
            styles.entitlementDescription,
            { color: palette.muted },
          ]}>
          {description}
        </Text>
      </View>
    </View>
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

  hero: {
    alignItems: 'center',
    borderRadius: 22,
    flexDirection: 'row',
    gap: 14,
    padding: 19,
  },

  heroIcon: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 18,
    height: 56,
    justifyContent: 'center',
    width: 56,
  },

  heroCopy: {
    flex: 1,
    gap: 3,
  },

  heroEyebrow: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.1,
  },

  heroTitle: {
    color: colors.white,
    fontSize: 24,
    fontWeight: '900',
  },

  heroDescription: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 13,
    lineHeight: 19,
  },

  section: {
    gap: 10,
  },

  sectionTitle: {
    fontSize: 21,
    fontWeight: '900',
  },

  list: {
    gap: 9,
  },

  entitlementCard: {
    alignItems: 'flex-start',
    borderRadius: 17,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 11,
    padding: 13,
  },

  entitlementIcon: {
    alignItems: 'center',
    borderRadius: 14,
    height: 44,
    justifyContent: 'center',
    width: 44,
  },

  entitlementCopy: {
    flex: 1,
    gap: 5,
  },

  entitlementHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },

  entitlementTitle: {
    flex: 1,
    fontSize: 15,
    fontWeight: '900',
  },

  entitlementDescription: {
    fontSize: 13,
    lineHeight: 19,
  },

  activeBadge: {
    backgroundColor: '#E8F7EE',
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },

  activeBadgeText: {
    color: '#187A45',
    fontSize: 11,
    fontWeight: '900',
  },

  emptyCard: {
    alignItems: 'center',
    borderRadius: 20,
    borderWidth: 1,
    gap: 8,
    padding: 24,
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

  primaryButton: {
    alignItems: 'center',
    backgroundColor: colors.sapphire,
    borderRadius: 15,
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    minHeight: 52,
    paddingHorizontal: 18,
  },

  primaryButtonText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '900',
  },

  note: {
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
  },
});