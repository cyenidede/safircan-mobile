import Ionicons from '@expo/vector-icons/Ionicons';
import { useFocusEffect } from 'expo-router';
import {
  useCallback,
  useState,
} from 'react';
import {
  ActivityIndicator,
  Pressable,
  Share,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { Screen } from '@/components/Screen';
import { useAuth } from '@/features/auth/AuthProvider';
import {
  getReferralOverview,
  redeemReferralCode,
  ReferralApiError,
  type ReferralOverview,
} from '@/features/referrals/api';
import {
  useLocale,
  usePalette,
} from '@/localization';

function referralErrorMessage(
  error: unknown,
  isTr: boolean,
) {
  if (!(error instanceof ReferralApiError)) {
    return isTr
      ? 'İşlem şu anda tamamlanamadı.'
      : 'The request could not be completed.';
  }

  if (error.code === 'invalid_referral_code') {
    return isTr
      ? 'Bu davet kodu geçerli değil.'
      : 'This referral code is not valid.';
  }

  if (error.code === 'self_referral_not_allowed') {
    return isTr
      ? 'Kendi davet kodunu kullanamazsın.'
      : 'You cannot use your own referral code.';
  }

  if (error.code === 'referral_already_used') {
    return isTr
      ? 'Bu hesap daha önce bir davet kodu kullandı.'
      : 'This account has already used a referral code.';
  }

  if (error.code === 'account_inactive') {
    return isTr
      ? 'Bu işlem için hesabının aktif olması gerekiyor.'
      : 'Your account must be active to use this feature.';
  }

  return isTr
    ? 'İşlem şu anda tamamlanamadı.'
    : 'The request could not be completed.';
}

export default function InviteFriendsScreen() {
  const { locale } = useLocale();
  const palette = usePalette();
  const {
    loading: authLoading,
    session,
  } = useAuth();

  const isTr = locale === 'tr';

  const [overview, setOverview] =
    useState<ReferralOverview | null>(null);
  const [loading, setLoading] =
    useState(true);
  const [loadError, setLoadError] =
    useState(false);

  const [code, setCode] =
    useState('');
  const [redeeming, setRedeeming] =
    useState(false);
  const [redeemMessage, setRedeemMessage] =
    useState<string | null>(null);
  const [redeemError, setRedeemError] =
    useState<string | null>(null);

  const load = useCallback(async () => {
    if (authLoading) return;

    if (!session?.access_token) {
      setOverview(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    setLoadError(false);

    try {
      const next = await getReferralOverview(
        session.access_token,
      );

      setOverview(next);
    } catch (error) {
      console.warn(
        '[referral-overview-load]',
        error,
      );
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  }, [
    authLoading,
    session?.access_token,
  ]);

  useFocusEffect(
    useCallback(() => {
      void load();
    }, [load]),
  );

  const shareCode = useCallback(async () => {
    if (!overview?.code) return;

    const message = isTr
      ? [
          'Safir Can’a seni de bekliyorum ✨',
          '',
          `Benim davet kodum: ${overview.code}`,
          '',
          `Safir Can’a katıldığında bu kodu kullanırsan hesabına ${overview.rewards.invitee} ✦ Yıldız geliyor. Belki sen de seversin diye seninle paylaşmak istedim. 💙`,
        ].join('\n')
      : [
          'Join me on SafirCan.',
          '',
          `My referral code: ${overview.code}`,
          '',
          `Use it to receive ${overview.rewards.invitee} ✦ Stars.`,
        ].join('\n');

    try {
      await Share.share({
        message,
      });
    } catch (error) {
      console.warn(
        '[referral-share]',
        error,
      );
    }
  }, [
    isTr,
    overview,
  ]);

  const redeem = useCallback(async () => {
    const normalized =
      code.trim().toUpperCase();

    if (
      !session?.access_token ||
      !normalized ||
      redeeming
    ) {
      return;
    }

    setRedeeming(true);
    setRedeemMessage(null);
    setRedeemError(null);

    try {
      const result =
        await redeemReferralCode(
          session.access_token,
          normalized,
        );

      setCode('');
      setRedeemMessage(
        isTr
          ? `${result.inviteeReward} ✦ Yıldız hesabına eklendi. Davet eden arkadaşın da ${result.inviterReward} ✦ kazandı.`
          : `${result.inviteeReward} ✦ Stars were added to your account. Your friend also received ${result.inviterReward} ✦.`,
      );

      await load();
    } catch (error) {
      setRedeemError(
        referralErrorMessage(
          error,
          isTr,
        ),
      );
    } finally {
      setRedeeming(false);
    }
  }, [
    code,
    isTr,
    load,
    redeeming,
    session?.access_token,
  ]);

  return (
    <Screen bottomPadding={36}>
      <Text
        style={[
          styles.description,
          { color: palette.muted },
        ]}>
        {isTr
          ? 'Arkadaşlarını SafirCan’a davet et, birlikte Yıldız kazanın.'
          : 'Invite your friends to SafirCan and earn Stars together.'}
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
            styles.stateCard,
            {
              backgroundColor:
                palette.surface,
              borderColor:
                palette.border,
            },
          ]}>
          <Ionicons
            color={palette.muted}
            name="lock-closed-outline"
            size={30}
          />

          <Text
            style={[
              styles.stateTitle,
              { color: palette.navy },
            ]}>
            {isTr
              ? 'Oturum gerekli'
              : 'Sign in required'}
          </Text>
        </View>
      ) : loadError || !overview ? (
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
            color={palette.muted}
            name="alert-circle-outline"
            size={30}
          />

          <Text
            style={[
              styles.stateTitle,
              { color: palette.navy },
            ]}>
            {isTr
              ? 'Davet bilgileri yüklenemedi'
              : 'Referral details could not be loaded'}
          </Text>

          <Pressable
            accessibilityRole="button"
            onPress={() => void load()}
            style={({ pressed }) => [
              styles.outlineButton,
              {
                borderColor:
                  palette.sapphire,
              },
              pressed &&
                styles.pressed,
            ]}>
            <Text
              style={[
                styles.outlineButtonText,
                {
                  color:
                    palette.sapphire,
                },
              ]}>
              {isTr
                ? 'Tekrar Dene'
                : 'Try Again'}
            </Text>
          </Pressable>
        </View>
      ) : (
        <View style={styles.content}>
          <View
            style={[
              styles.hero,
              {
                backgroundColor:
                  '#173B68',
              },
            ]}>
            <View style={styles.heroIcon}>
              <Ionicons
                color="#FFFFFF"
                name="people-outline"
                size={28}
              />
            </View>

            <Text style={styles.heroEyebrow}>
              {isTr
                ? 'SENİN DAVET KODUN'
                : 'YOUR REFERRAL CODE'}
            </Text>

            <Text style={styles.code}>
              {overview.code}
            </Text>

            <Text style={styles.heroText}>
              {isTr
                ? `Her başarılı davette sen ${overview.rewards.inviter} ✦, arkadaşın ${overview.rewards.invitee} ✦ kazanır.`
                : `For every successful referral, you receive ${overview.rewards.inviter} ✦ and your friend receives ${overview.rewards.invitee} ✦.`}
            </Text>

            <Pressable
              accessibilityRole="button"
              onPress={() =>
                void shareCode()
              }
              style={({ pressed }) => [
                styles.shareButton,
                pressed &&
                  styles.pressed,
              ]}>
              <Ionicons
                color="#173B68"
                name="share-social-outline"
                size={19}
              />

              <Text
                style={
                  styles.shareButtonText
                }>
                {isTr
                  ? 'Davet Kodunu Paylaş'
                  : 'Share Referral Code'}
              </Text>
            </Pressable>
          </View>

          <View
            style={[
              styles.rewardRow,
              {
                backgroundColor:
                  palette.surface,
                borderColor:
                  palette.border,
              },
            ]}>
            <View style={styles.rewardItem}>
              <Text
                style={[
                  styles.rewardValue,
                  {
                    color:
                      palette.sapphire,
                  },
                ]}>
                +{overview.rewards.inviter} ✦
              </Text>

              <Text
                style={[
                  styles.rewardLabel,
                  {
                    color:
                      palette.muted,
                  },
                ]}>
                {isTr
                  ? 'Sen kazanırsın'
                  : 'You earn'}
              </Text>
            </View>

            <View
              style={[
                styles.rewardDivider,
                {
                  backgroundColor:
                    palette.border,
                },
              ]}
            />

            <View style={styles.rewardItem}>
              <Text
                style={[
                  styles.rewardValue,
                  {
                    color:
                      palette.sapphire,
                  },
                ]}>
                +{overview.rewards.invitee} ✦
              </Text>

              <Text
                style={[
                  styles.rewardLabel,
                  {
                    color:
                      palette.muted,
                  },
                ]}>
                {isTr
                  ? 'Arkadaşın kazanır'
                  : 'Your friend earns'}
              </Text>
            </View>
          </View>

          <View
            style={[
              styles.card,
              {
                backgroundColor:
                  palette.surface,
                borderColor:
                  palette.border,
              },
            ]}>
            <View style={styles.cardHeading}>
              <Ionicons
                color={palette.sapphire}
                name="ticket-outline"
                size={22}
              />

              <Text
                style={[
                  styles.cardTitle,
                  { color: palette.navy },
                ]}>
                {isTr
                  ? 'Davet kodun var mı?'
                  : 'Have a referral code?'}
              </Text>
            </View>

            <Text
              style={[
                styles.cardText,
                { color: palette.muted },
              ]}>
              {isTr
                ? 'Bir arkadaşından aldığın kodu buraya gir. Bir hesap yalnızca bir davet kodu kullanabilir.'
                : 'Enter a code you received from a friend. Each account can use only one referral code.'}
            </Text>

            <View
              style={[
                styles.inputWrap,
                {
                  backgroundColor:
                    palette.background,
                  borderColor:
                    palette.border,
                },
              ]}>
              <TextInput
                autoCapitalize="characters"
                autoCorrect={false}
                editable={!redeeming}
                maxLength={16}
                onChangeText={(value) =>
                  setCode(
                    value
                      .toUpperCase()
                      .replace(
                        /[^A-Z0-9]/g,
                        '',
                      ),
                  )
                }
                placeholder={
                  isTr
                    ? 'DAVET KODU'
                    : 'REFERRAL CODE'
                }
                placeholderTextColor={
                  palette.muted
                }
                style={[
                  styles.input,
                  {
                    color:
                      palette.navy,
                  },
                ]}
                value={code}
              />
            </View>

            {redeemError ? (
              <Text
                style={[
                  styles.feedback,
                  styles.errorText,
                ]}>
                {redeemError}
              </Text>
            ) : null}

            {redeemMessage ? (
              <Text
                style={[
                  styles.feedback,
                  {
                    color:
                      palette.sapphire,
                  },
                ]}>
                {redeemMessage}
              </Text>
            ) : null}

            <Pressable
              accessibilityRole="button"
              disabled={
                redeeming ||
                code.trim().length < 6
              }
              onPress={() =>
                void redeem()
              }
              style={({ pressed }) => [
                styles.primaryButton,
                {
                  backgroundColor:
                    palette.sapphire,
                },
                (redeeming ||
                  code.trim().length < 6) &&
                  styles.disabled,
                pressed &&
                  styles.pressed,
              ]}>
              {redeeming ? (
                <ActivityIndicator
                  color="#FFFFFF"
                  size="small"
                />
              ) : (
                <Text
                  style={
                    styles.primaryButtonText
                  }>
                  {isTr
                    ? 'Kodu Kullan'
                    : 'Use Code'}
                </Text>
              )}
            </Pressable>
          </View>

          <View
            style={[
              styles.card,
              {
                backgroundColor:
                  palette.surface,
                borderColor:
                  palette.border,
              },
            ]}>
            <View style={styles.cardHeading}>
              <Ionicons
                color={palette.sapphire}
                name="stats-chart-outline"
                size={22}
              />

              <Text
                style={[
                  styles.cardTitle,
                  { color: palette.navy },
                ]}>
                {isTr
                  ? 'Davetlerin'
                  : 'Your Referrals'}
              </Text>
            </View>

            <View style={styles.statsRow}>
              <View style={styles.stat}>
                <Text
                  style={[
                    styles.statValue,
                    {
                      color:
                        palette.navy,
                    },
                  ]}>
                  {overview.stats.total}
                </Text>

                <Text
                  style={[
                    styles.statLabel,
                    {
                      color:
                        palette.muted,
                    },
                  ]}>
                  {isTr
                    ? 'Toplam'
                    : 'Total'}
                </Text>
              </View>

              <View style={styles.stat}>
                <Text
                  style={[
                    styles.statValue,
                    {
                      color:
                        palette.sapphire,
                    },
                  ]}>
                  {overview.stats.rewarded}
                </Text>

                <Text
                  style={[
                    styles.statLabel,
                    {
                      color:
                        palette.muted,
                    },
                  ]}>
                  {isTr
                    ? 'Ödüllendirildi'
                    : 'Rewarded'}
                </Text>
              </View>

              <View style={styles.stat}>
                <Text
                  style={[
                    styles.statValue,
                    {
                      color:
                        palette.navy,
                    },
                  ]}>
                  {overview.stats.pending +
                    overview.stats.qualified}
                </Text>

                <Text
                  style={[
                    styles.statLabel,
                    {
                      color:
                        palette.muted,
                    },
                  ]}>
                  {isTr
                    ? 'Bekliyor'
                    : 'Pending'}
                </Text>
              </View>
            </View>
          </View>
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
    minHeight: 240,
  },

  content: {
    gap: 14,
  },

  hero: {
    alignItems: 'center',
    borderRadius: 24,
    gap: 9,
    paddingHorizontal: 22,
    paddingVertical: 25,
  },

  heroIcon: {
    alignItems: 'center',
    borderColor:
      'rgba(255,255,255,0.24)',
    borderRadius: 28,
    borderWidth: 1,
    height: 56,
    justifyContent: 'center',
    marginBottom: 2,
    width: 56,
  },

  heroEyebrow: {
    color:
      'rgba(255,255,255,0.72)',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
  },

  code: {
    color: '#FFFFFF',
    fontSize: 31,
    fontWeight: '900',
    letterSpacing: 4,
  },

  heroText: {
    color:
      'rgba(255,255,255,0.84)',
    fontSize: 13,
    lineHeight: 19,
    maxWidth: 310,
    textAlign: 'center',
  },

  shareButton: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    marginTop: 6,
    minHeight: 46,
    paddingHorizontal: 20,
  },

  shareButtonText: {
    color: '#173B68',
    fontSize: 14,
    fontWeight: '900',
  },

  rewardRow: {
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: 'row',
    paddingVertical: 16,
  },

  rewardItem: {
    alignItems: 'center',
    flex: 1,
    gap: 3,
  },

  rewardDivider: {
    width: 1,
  },

  rewardValue: {
    fontSize: 20,
    fontWeight: '900',
  },

  rewardLabel: {
    fontSize: 12,
    fontWeight: '700',
  },

  card: {
    borderRadius: 20,
    borderWidth: 1,
    gap: 12,
    padding: 17,
  },

  cardHeading: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 9,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: '900',
  },

  cardText: {
    fontSize: 13,
    lineHeight: 19,
  },

  inputWrap: {
    borderRadius: 14,
    borderWidth: 1,
    minHeight: 50,
    paddingHorizontal: 14,
  },

  input: {
    flex: 1,
    fontSize: 17,
    fontWeight: '900',
    letterSpacing: 2,
    minHeight: 48,
  },

  primaryButton: {
    alignItems: 'center',
    borderRadius: 14,
    justifyContent: 'center',
    minHeight: 48,
  },

  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
  },

  outlineButton: {
    borderRadius: 12,
    borderWidth: 1,
    marginTop: 6,
    paddingHorizontal: 18,
    paddingVertical: 9,
  },

  outlineButtonText: {
    fontSize: 13,
    fontWeight: '800',
  },

  feedback: {
    fontSize: 13,
    fontWeight: '700',
    lineHeight: 19,
  },

  errorText: {
    color: '#B42318',
  },

  statsRow: {
    flexDirection: 'row',
    paddingTop: 3,
  },

  stat: {
    alignItems: 'center',
    flex: 1,
    gap: 4,
  },

  statValue: {
    fontSize: 22,
    fontWeight: '900',
  },

  statLabel: {
    fontSize: 11,
    fontWeight: '700',
  },

  stateCard: {
    alignItems: 'center',
    borderRadius: 20,
    borderWidth: 1,
    gap: 8,
    marginTop: 10,
    paddingHorizontal: 24,
    paddingVertical: 34,
  },

  stateTitle: {
    fontSize: 17,
    fontWeight: '900',
    textAlign: 'center',
  },

  disabled: {
    opacity: 0.45,
  },

  pressed: {
    opacity: 0.7,
  },
});