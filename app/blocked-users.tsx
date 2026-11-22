import Ionicons from '@expo/vector-icons/Ionicons';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Screen } from '@/components/Screen';
import { colors } from '@/constants/theme';
import { useAuth } from '@/features/auth/AuthProvider';
import {
  getBlockedUsers,
  moderateUser,
  type BlockedSocialUser,
} from '@/features/social/api';
import { useLocale, usePalette } from '@/localization';

export default function BlockedUsersScreen() {
  const { locale } = useLocale();
  const palette = usePalette();
  const { loading: authLoading, session } = useAuth();

  const isTr = locale === 'tr';

  const [users, setUsers] = useState<BlockedSocialUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [unblockingId, setUnblockingId] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (authLoading) return;

    if (!session?.access_token) {
      setUsers([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(false);

    try {
      const result = await getBlockedUsers(session.access_token);
      setUsers(Array.isArray(result.users) ? result.users : []);
    } catch (cause) {
      console.warn('[blocked-users-load]', cause);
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

  const unblock = async (item: BlockedSocialUser) => {
    if (!session?.access_token || unblockingId) return;

    setUnblockingId(item.userId);

    try {
      await moderateUser(session.access_token, {
        action: 'unblock',
        targetUserId: item.userId,
      });

      setUsers((current) =>
        current.filter((user) => user.userId !== item.userId),
      );
    } catch (cause) {
      console.warn('[blocked-users-unblock]', cause);

      Alert.alert(
        isTr ? 'İşlem Başarısız' : 'Action Failed',
        isTr
          ? 'Engel şu anda kaldırılamadı. Lütfen tekrar dene.'
          : 'The user could not be unblocked. Please try again.',
      );
    } finally {
      setUnblockingId(null);
    }
  };

  const confirmUnblock = (item: BlockedSocialUser) => {
    Alert.alert(
      isTr ? 'Engeli Kaldır' : 'Unblock User',
      isTr
        ? `@${item.handle ?? 'kullanıcı'} kullanıcısının engelini kaldırmak istiyor musun?`
        : `Do you want to unblock @${item.handle ?? 'user'}?`,
      [
        {
          text: isTr ? 'Vazgeç' : 'Cancel',
          style: 'cancel',
        },
        {
          text: isTr ? 'Engeli Kaldır' : 'Unblock',
          onPress: () => void unblock(item),
        },
      ],
    );
  };

  return (
    <Screen bottomPadding={30}>
      <View style={styles.intro}>
        <Text style={[styles.description, { color: palette.muted }]}>
          {isTr
            ? 'Engellediğin kullanıcıları buradan yönetebilirsin.'
            : 'Manage the users you have blocked.'}
        </Text>
      </View>

      {authLoading || loading ? (
        <View style={styles.center}>
          <ActivityIndicator color={palette.sapphire} size="large" />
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
            size={28}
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
              ? 'Liste yüklenemedi'
              : 'Could not load blocked users'}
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
      ) : users.length === 0 ? (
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
              name="ban-outline"
              size={27}
            />
          </View>

          <Text style={[styles.emptyTitle, { color: palette.navy }]}>
            {isTr
              ? 'Engellenen kullanıcı yok'
              : 'No blocked users'}
          </Text>

          <Text style={[styles.emptyText, { color: palette.muted }]}>
            {isTr
              ? 'Henüz engellediğin bir kullanıcı yok.'
              : 'You have not blocked anyone yet.'}
          </Text>
        </View>
      ) : (
        <View style={styles.list}>
          {users.map((item) => {
            const busy = unblockingId === item.userId;

            return (
              <View
                key={item.userId}
                style={[
                  styles.row,
                  {
                    backgroundColor: palette.surface,
                    borderColor: palette.border,
                  },
                ]}>
                {item.photoUrl ? (
                  <Image
                    source={{ uri: item.photoUrl }}
                    style={styles.avatar}
                  />
                ) : (
                  <View
                    style={[
                      styles.avatarPlaceholder,
                      { backgroundColor: palette.sapphireSoft },
                    ]}>
                    <Ionicons
                      color={palette.sapphire}
                      name="person-outline"
                      size={24}
                    />
                  </View>
                )}

                <View style={styles.userCopy}>
                  <Text
                    numberOfLines={1}
                    style={[
                      styles.handle,
                      { color: palette.navy },
                    ]}>
                    @{item.handle ?? (isTr ? 'kullanıcı' : 'user')}
                  </Text>

                  <Text
                    style={[
                      styles.status,
                      { color: palette.muted },
                    ]}>
                    {isTr ? 'Engellendi' : 'Blocked'}
                  </Text>
                </View>

                <Pressable
                  accessibilityRole="button"
                  disabled={busy}
                  onPress={() => confirmUnblock(item)}
                  style={({ pressed }) => [
                    styles.unblockButton,
                    { borderColor: palette.danger },
                    (pressed || busy) && styles.pressed,
                  ]}>
                  {busy ? (
                    <ActivityIndicator
                      color={palette.danger}
                      size="small"
                    />
                  ) : (
                    <Text
                      style={[
                        styles.unblockText,
                        { color: palette.danger },
                      ]}>
                      {isTr ? 'Engeli Kaldır' : 'Unblock'}
                    </Text>
                  )}
                </Pressable>
              </View>
            );
          })}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  intro: {
    paddingBottom: 4,
  },

  description: {
    fontSize: 14,
    lineHeight: 20,
  },

  center: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 220,
  },

  list: {
    gap: 10,
  },

  row: {
    alignItems: 'center',
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 12,
    padding: 13,
  },

  avatar: {
    borderRadius: 26,
    height: 52,
    width: 52,
  },

  avatarPlaceholder: {
    alignItems: 'center',
    borderRadius: 26,
    height: 52,
    justifyContent: 'center',
    width: 52,
  },

  userCopy: {
    flex: 1,
    gap: 3,
  },

  handle: {
    fontSize: 15,
    fontWeight: '800',
  },

  status: {
    fontSize: 12,
  },

  unblockButton: {
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: 38,
    minWidth: 104,
    paddingHorizontal: 10,
  },

  unblockText: {
    fontSize: 12,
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
    opacity: 0.6,
  },
});