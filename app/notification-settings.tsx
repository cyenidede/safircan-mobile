import Ionicons from '@expo/vector-icons/Ionicons';
import {
  router,
  Stack,
  useFocusEffect,
} from 'expo-router';
import {
  useCallback,
  useEffect,
  useState,
} from 'react';
import {
  ActivityIndicator,
  Linking,
  Pressable,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';

import { Screen } from '@/components/Screen';
import {
  colors,
  darkColors,
} from '@/constants/theme';
import { useAuth } from '@/features/auth/AuthProvider';
import type { NotificationPreferenceKey } from '@/features/settings/domain';
import { remotePushAvailable } from '@/features/social/notificationRuntime';
import { useSocialNotifications } from '@/features/social/SocialNotificationProvider';
import { useLocale } from '@/localization';

export default function NotificationSettingsScreen() {
  const {
    loading: authLoading,
    session,
  } = useAuth();

  const {
    enablePush,
    pushPermissionBlocked,
    refreshPushPermission,
    shouldPrompt,
  } = useSocialNotifications();

  const [enablingPush, setEnablingPush] =
    useState(false);

  const preferences = useLocale();

  const palette =
    preferences.colorScheme === 'dark'
      ? darkColors
      : colors;

  const isTr = preferences.locale === 'tr';

  const disabled =
    preferences.preferencesLoading ||
    preferences.preferencesSaving;

  useEffect(() => {
    if (!authLoading && !session) {
      router.replace('/sign-in');
    }
  }, [
    authLoading,
    session,
  ]);

  useFocusEffect(
    useCallback(() => {
      if (session?.access_token) {
        void preferences.reloadPreferences();
        void refreshPushPermission();
      }
    }, [
      preferences.reloadPreferences,
      refreshPushPermission,
      session?.access_token,
    ]),
  );

  const setPreference = (
    key: NotificationPreferenceKey,
    value: boolean,
  ) => {
    void preferences.setNotificationPreference(
      key,
      value,
    );
  };

  const turnOnPush = useCallback(async () => {
    if (enablingPush) return;

    setEnablingPush(true);

    try {
      await enablePush();
    } finally {
      setEnablingPush(false);
    }
  }, [
    enablePush,
    enablingPush,
  ]);

  const openNotificationSettings = useCallback(async () => {
    try {
      await Linking.openSettings();
    } catch {
      // System settings may be unavailable on unsupported environments.
    }
  }, []);

  if (
    authLoading ||
    !session ||
    preferences.preferencesLoading
  ) {
    return (
      <>
        <Stack.Screen
          options={{
            headerShown: false,
          }}
        />

        <Screen scroll={false}>
          <View style={styles.center}>
            <ActivityIndicator
              color={palette.sapphire}
              size="large"
            />

            <Text
              style={[
                styles.helper,
                {
                  color: palette.muted,
                },
              ]}>
              {isTr
                ? 'Bildirim ayarların yükleniyor…'
                : 'Loading notification settings…'}
            </Text>
          </View>
        </Screen>
      </>
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: false,
        }}
      />

      <Screen bottomPadding={28}>
        <View style={styles.header}>
          <Pressable
            accessibilityLabel={
              isTr ? 'Geri' : 'Back'
            }
            accessibilityRole="button"
            hitSlop={8}
            onPress={() => router.back()}
            style={({ pressed }) => [
              styles.backButton,
              {
                backgroundColor:
                  palette.surface,
                borderColor:
                  palette.border,
              },
              pressed && styles.pressed,
            ]}>
            <Ionicons
              color={palette.navy}
              name="chevron-back"
              size={23}
            />
          </Pressable>

          <View style={styles.headerCopy}>
            <Text
              style={[
                styles.title,
                {
                  color: palette.navy,
                },
              ]}>
              {isTr
                ? 'Bildirim Ayarları'
                : 'Notification Settings'}
            </Text>

            <Text
              style={[
                styles.subtitle,
                {
                  color: palette.muted,
                },
              ]}>
              {isTr
                ? 'Hangi bildirimleri almak istediğini seç.'
                : 'Choose which notifications you want to receive.'}
            </Text>
          </View>
        </View>

        {(shouldPrompt || pushPermissionBlocked) && remotePushAvailable ? (
          <Pressable
            accessibilityLabel={
              pushPermissionBlocked
                ? isTr
                  ? 'Telefon bildirimleri kapalı'
                  : 'Phone notifications are disabled'
                : isTr
                  ? 'Telefon bildirimlerini aç'
                  : 'Enable phone notifications'
            }
            accessibilityRole="button"
            disabled={!pushPermissionBlocked && enablingPush}
            onPress={() => {
              if (pushPermissionBlocked) {
                void openNotificationSettings();
              } else {
                void turnOnPush();
              }
            }}
            style={({ pressed }) => [
              styles.card,
              {
                backgroundColor:
                  palette.surface,
                borderColor:
                  palette.border,
              },
              pressed && styles.pressed,
              !pushPermissionBlocked && enablingPush && styles.disabled,
            ]}>
            <View style={styles.row}>
              <Ionicons
                color={palette.sapphire}
                name={pushPermissionBlocked ? 'settings-outline' : 'notifications-outline'}
                size={21}
              />

              <Text
                style={[
                  styles.rowLabel,
                  {
                    color: palette.navy,
                  },
                ]}>
                {pushPermissionBlocked
                  ? isTr
                    ? 'Telefon bildirimleri kapalı'
                    : 'Phone notifications are disabled'
                  : isTr
                    ? 'Telefon bildirimlerini aç'
                    : 'Enable phone notifications'}
              </Text>

              {!pushPermissionBlocked && enablingPush ? (
                <ActivityIndicator
                  color={palette.sapphire}
                  size="small"
                />
              ) : (
                <Text
                  style={[
                    styles.retryText,
                    {
                      color:
                        palette.sapphire,
                    },
                  ]}>
                  {pushPermissionBlocked
                    ? isTr
                      ? 'Ayarlardan Aç'
                      : 'Open Settings'
                    : isTr
                      ? 'Aç'
                      : 'Enable'}
                </Text>
              )}
            </View>
          </Pressable>
        ) : null}

        {preferences.preferencesError ? (
          <View
            accessibilityRole="alert"
            style={[
              styles.errorBanner,
              {
                backgroundColor:
                  palette.surface,
                borderColor:
                  palette.border,
              },
            ]}>
            <Ionicons
              color={colors.danger}
              name="alert-circle-outline"
              size={19}
            />

            <Text
              style={[
                styles.errorText,
                {
                  color: colors.danger,
                },
              ]}>
              {preferences.preferencesError ===
              'load'
                ? isTr
                  ? 'Bildirim ayarların yüklenemedi.'
                  : 'Notification settings could not be loaded.'
                : isTr
                  ? 'Tercihin kaydedilemedi. Önceki ayarın korundu.'
                  : 'Your preference could not be saved. Your previous setting was kept.'}
            </Text>

            <Pressable
              accessibilityRole="button"
              disabled={disabled}
              hitSlop={8}
              onPress={() =>
                void preferences.reloadPreferences()
              }>
              <Text
                style={[
                  styles.retryText,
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
        ) : null}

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
          <NotificationToggle
            disabled={disabled}
            label={
              isTr
                ? 'Tüm Bildirimler'
                : 'All Notifications'
            }
            onChange={(value) =>
              setPreference(
                'notificationAll',
                value,
              )
            }
            palette={palette}
            value={
              preferences.notificationAll
            }
          />

          <Divider palette={palette} />

          <NotificationToggle
            disabled={
              disabled ||
              !preferences.notificationAll
            }
            label={
              isTr
                ? 'Mesajlar'
                : 'Messages'
            }
            onChange={(value) =>
              setPreference(
                'notificationMessages',
                value,
              )
            }
            palette={palette}
            value={
              preferences.notificationAll &&
              preferences.notificationMessages
            }
          />

          <Divider palette={palette} />

          <NotificationToggle
            disabled={
              disabled ||
              !preferences.notificationAll
            }
            label={
              isTr
                ? 'Ruh Eşi'
                : 'Soulmate'
            }
            onChange={(value) =>
              setPreference(
                'notificationSoulmate',
                value,
              )
            }
            palette={palette}
            value={
              preferences.notificationAll &&
              preferences.notificationSoulmate
            }
          />

          <Divider palette={palette} />

          <NotificationToggle
            disabled={
              disabled ||
              !preferences.notificationAll
            }
            label={
              isTr
                ? 'Gökyüzü'
                : 'Sky'
            }
            onChange={(value) =>
              setPreference(
                'notificationSky',
                value,
              )
            }
            palette={palette}
            value={
              preferences.notificationAll &&
              preferences.notificationSky
            }
          />

          <Divider palette={palette} />

          <NotificationToggle
            disabled={
              disabled ||
              !preferences.notificationAll
            }
            label={
              isTr
                ? 'Görevler ve Yıldız'
                : 'Tasks and Stars'
            }
            onChange={(value) =>
              setPreference(
                'notificationTasksStars',
                value,
              )
            }
            palette={palette}
            value={
              preferences.notificationAll &&
              preferences.notificationTasksStars
            }
          />

          <Divider palette={palette} />

          <NotificationToggle
            disabled={
              disabled ||
              !preferences.notificationAll
            }
            label={
              isTr
                ? 'Liderlik Sıralaması'
                : 'Leaderboard'
            }
            onChange={(value) =>
              setPreference(
                'notificationLeaderboard',
                value,
              )
            }
            palette={palette}
            value={
              preferences.notificationAll &&
              preferences.notificationLeaderboard
            }
          />

          <Divider palette={palette} />

          <NotificationToggle
            disabled={
              disabled ||
              !preferences.notificationAll
            }
            label={
              isTr
                ? 'Hesap ve Premium'
                : 'Account and Premium'
            }
            onChange={(value) =>
              setPreference(
                'notificationAccountPremium',
                value,
              )
            }
            palette={palette}
            value={
              preferences.notificationAll &&
              preferences.notificationAccountPremium
            }
          />
        </View>

        {preferences.preferencesSaving ? (
          <View style={styles.saving}>
            <ActivityIndicator
              color={palette.sapphire}
              size="small"
            />

            <Text
              style={[
                styles.helper,
                {
                  color: palette.muted,
                },
              ]}>
              {isTr
                ? 'Tercihin kaydediliyor…'
                : 'Saving your preference…'}
            </Text>
          </View>
        ) : null}
      </Screen>
    </>
  );
}

function NotificationToggle({
  disabled,
  label,
  onChange,
  palette,
  value,
}: {
  disabled: boolean;
  label: string;
  onChange: (value: boolean) => void;
  palette:
    | typeof colors
    | typeof darkColors;
  value: boolean;
}) {
  return (
    <View
      style={[
        styles.row,
        disabled && styles.disabled,
      ]}>
      <Text
        style={[
          styles.rowLabel,
          {
            color: palette.navy,
          },
        ]}>
        {label}
      </Text>

      <Switch
        accessibilityLabel={label}
        disabled={disabled}
        onValueChange={onChange}
        thumbColor={
          value
            ? palette.sapphire
            : '#F4F4F4'
        }
        trackColor={{
          false: palette.border,
          true: palette.sapphireSoft,
        }}
        value={value}
      />
    </View>
  );
}

function Divider({
  palette,
}: {
  palette:
    | typeof colors
    | typeof darkColors;
}) {
  return (
    <View
      style={[
        styles.divider,
        {
          backgroundColor:
            palette.border,
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  backButton: {
    alignItems: 'center',
    borderRadius: 18,
    borderWidth: 1,
    height: 38,
    justifyContent: 'center',
    width: 38,
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
    paddingHorizontal: 14,
  },
  center: {
    alignItems: 'center',
    flex: 1,
    gap: 10,
    justifyContent: 'center',
  },
  disabled: {
    opacity: 0.48,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
  },
  errorBanner: {
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 8,
    minHeight: 44,
    paddingHorizontal: 11,
    paddingVertical: 7,
  },
  errorText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 17,
  },
  header: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: 11,
  },
  headerCopy: {
    flex: 1,
    gap: 2,
    paddingTop: 1,
  },
  helper: {
    fontSize: 13.5,
    lineHeight: 18,
  },
  pressed: {
    opacity: 0.65,
  },
  retryText: {
    fontSize: 13,
    fontWeight: '800',
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
    minHeight: 58,
  },
  rowLabel: {
    flex: 1,
    fontSize: 15.5,
    fontWeight: '600',
    lineHeight: 21,
  },
  saving: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    minHeight: 36,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 19,
  },
  title: {
    fontSize: 25,
    fontWeight: '900',
    lineHeight: 30,
  },
});