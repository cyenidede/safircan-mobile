import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Screen } from '@/components/Screen';
import { colors } from '@/constants/theme';
import { useAuth } from '@/features/auth/AuthProvider';
import {
  getDailyMood,
  setDailyMood,
  type DailyMoodCode,
  type DailyMoodItem,
} from '@/features/mood/api';
import { useLocale, usePalette } from '@/localization';

const MOODS: Array<{
  code: DailyMoodCode;
  emoji: string;
  tr: string;
  en: string;
}> = [
  { code: 'happy', emoji: '😄', tr: 'Mutlu', en: 'Happy' },
  { code: 'in_love', emoji: '🥰', tr: 'Aşık', en: 'In Love' },
  { code: 'cheerful', emoji: '😎', tr: 'Keyifli', en: 'Cheerful' },
  { code: 'excited', emoji: '🤩', tr: 'Heyecanlı', en: 'Excited' },
  { code: 'peaceful', emoji: '😊', tr: 'Huzurlu', en: 'Peaceful' },
  { code: 'good', emoji: '🙂', tr: 'İyi', en: 'Good' },
  { code: 'calm', emoji: '😌', tr: 'Sakin', en: 'Calm' },
  { code: 'loving', emoji: '🤗', tr: 'Sevgi dolu', en: 'Loving' },
  { code: 'strong', emoji: '💪', tr: 'Güçlü', en: 'Strong' },
  { code: 'energetic', emoji: '🔥', tr: 'Enerjik', en: 'Energetic' },
  { code: 'thoughtful', emoji: '🤔', tr: 'Düşünceli', en: 'Thoughtful' },
  { code: 'tired', emoji: '😴', tr: 'Yorgun', en: 'Tired' },
  { code: 'neutral', emoji: '😐', tr: 'Nötr', en: 'Neutral' },
  { code: 'sad', emoji: '😔', tr: 'Üzgün', en: 'Sad' },
  { code: 'sensitive', emoji: '🥺', tr: 'Hassas', en: 'Sensitive' },
  { code: 'hurt', emoji: '😢', tr: 'Kırgın', en: 'Hurt' },
  { code: 'tense', emoji: '😤', tr: 'Gergin', en: 'Tense' },
  { code: 'angry', emoji: '😡', tr: 'Sinirli', en: 'Angry' },
  { code: 'anxious', emoji: '😰', tr: 'Kaygılı', en: 'Anxious' },
  { code: 'confused', emoji: '🤯', tr: 'Kafam karışık', en: 'Confused' },
];


function moodForCode(code: DailyMoodCode) {
  return MOODS.find(
    (item) => item.code === code,
  );
}

function formatRemaining(
  expiresAt: string,
  nowMs: number,
  isTr: boolean,
) {
  const remaining = Math.max(
    0,
    new Date(expiresAt).getTime() - nowMs,
  );

  if (remaining <= 0) {
    return isTr
      ? 'Süresi doldu'
      : 'Expired';
  }

  const hours = Math.floor(
    remaining / 3_600_000,
  );

  const minutes = Math.floor(
    (remaining % 3_600_000) / 60_000,
  );

  return isTr
    ? `${hours} sa ${minutes} dk kaldı`
    : `${hours}h ${minutes}m left`;
}

function formatMoodDate(
  selectedAt: string,
  isTr: boolean,
) {
  return new Date(selectedAt)
    .toLocaleDateString(
      isTr ? 'tr-TR' : 'en-US',
      {
        day: 'numeric',
        month: 'short',
      },
    );
}
export default function MoodScreen() {
  const palette = usePalette();
  const { locale } = useLocale();
  const { session } = useAuth();

  const isTr = locale === 'tr';

  const [activeMood, setActiveMood] =
    useState<DailyMoodCode | null>(null);

  const [activeMoodItem, setActiveMoodItem] =
    useState<DailyMoodItem | null>(null);

  const [moodHistory, setMoodHistory] =
    useState<DailyMoodItem[]>([]);

  const [nowMs, setNowMs] =
    useState(() => Date.now());

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState<DailyMoodCode | null>(null);

  useEffect(() => {
    let active = true;

    const load = async () => {
      const token = session?.access_token;

      if (!token) {
        if (active) setLoading(false);
        return;
      }

      try {
        const result = await getDailyMood(token);

        if (active) {
          setActiveMood(
            result.active?.moodCode ?? null,
          );

          setActiveMoodItem(
            result.active,
          );

          setMoodHistory(
            result.history,
          );
        }
      } catch {
        // Selector still remains usable.
      } finally {
        if (active) setLoading(false);
      }
    };

    void load();

    return () => {
      active = false;
    };
  }, [session?.access_token]);


  useEffect(() => {
    const timer = setInterval(() => {
      setNowMs(Date.now());
    }, 60_000);

    return () => {
      clearInterval(timer);
    };
  }, []);
  const selectMood = async (
    moodCode: DailyMoodCode,
  ) => {
    const token = session?.access_token;

    if (!token || saving) return;

    setSaving(moodCode);

    try {
      const result = await setDailyMood(
        token,
        moodCode,
      );

      setActiveMood(result.moodCode);

      const mood = MOODS.find(
        (item) => item.code === result.moodCode,
      );

      if (result.rewardGranted) {
        Alert.alert(
          isTr
            ? `${mood?.emoji ?? '✦'} Modun kaydedildi`
            : `${mood?.emoji ?? '✦'} Mood saved`,
          isTr
            ? `+${result.rewardAmount} Yıldız kazandın ✦`
            : `You earned +${result.rewardAmount} Stars ✦`,
          [
            {
              text: isTr ? 'Tamam' : 'OK',
              onPress: () => router.back(),
            },
          ],
        );
        return;
      }

      Alert.alert(
        isTr
          ? `${mood?.emoji ?? '✦'} Modun güncellendi`
          : `${mood?.emoji ?? '✦'} Mood updated`,
        isTr
          ? 'Bu 24 saatlik dönem için Yıldız ödülünü daha önce aldın.'
          : 'You already received the Star reward for this 24-hour period.',
        [
          {
            text: isTr ? 'Tamam' : 'OK',
            onPress: () => router.back(),
          },
        ],
      );
    } catch {
      Alert.alert(
        isTr
          ? 'Mod Kaydedilemedi'
          : 'Mood Could Not Be Saved',
        isTr
          ? 'Şu anda modun kaydedilemedi. Tekrar deneyebilirsin.'
          : 'Your mood could not be saved right now. Please try again.',
      );
    } finally {
      setSaving(null);
    }
  };

  return (
    <Screen bottomPadding={8}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={
            isTr ? 'Geri' : 'Back'
          }
          onPress={() => router.back()}
          style={[
            styles.backButton,
            {
              backgroundColor: palette.surface,
              borderColor: palette.border,
            },
          ]}>
          <Ionicons
            color={palette.navy}
            name="chevron-back"
            size={24}
          />
        </Pressable>

        <View style={styles.headerCopy}>
          <Text
            style={[
              styles.title,
              { color: palette.navy },
            ]}>
            {isTr
              ? 'Bugünkü Modun Ne?'
              : 'What’s Your Mood Today?'}
          </Text>

          <Text
            style={[
              styles.subtitle,
              { color: palette.muted },
            ]}>
            {isTr
              ? 'Nasıl hissettiğini seç.'
              : 'Choose how you feel.'}
          </Text>
        </View>
      </View>

      <View
        style={[
          styles.rewardInfo,
          {
            backgroundColor: palette.sapphireSoft,
            borderColor: palette.border,
          },
        ]}>
        <Text
          style={[
            styles.rewardTitle,
            { color: palette.sapphire },
          ]}>
          ✦ {isTr ? 'Günlük Yıldız' : 'Daily Stars'}
        </Text>

        <Text
          style={[
            styles.rewardText,
            { color: palette.muted },
          ]}>
          {isTr
            ? 'İlk modun +10 ✦, sonraki geçerli 24 saatlik seçimlerin +5 ✦ kazandırır.'
            : 'Your first mood earns +10 ✦, then each valid 24-hour selection earns +5 ✦.'}
        </Text>
      </View>

      {loading ? (
        <View style={styles.loading}>
          <ActivityIndicator
            color={palette.sapphire}
            size="large"
          />
        </View>
      ) : (
        <>
        <View style={styles.grid}>
          {MOODS.map((mood) => {
            const selected =
              activeMood === mood.code;

            const isSaving =
              saving === mood.code;

            return (
              <Pressable
                key={mood.code}
                accessibilityRole="button"
                disabled={Boolean(saving)}
                onPress={() =>
                  void selectMood(mood.code)
                }
                style={({ pressed }) => [
                  styles.moodCard,
                  {
                    backgroundColor:
                      selected
                        ? palette.sapphireSoft
                        : palette.surface,
                    borderColor:
                      selected
                        ? palette.sapphire
                        : palette.border,
                  },
                  pressed && styles.pressed,
                ]}>
                {isSaving ? (
                  <ActivityIndicator
                    color={palette.sapphire}
                    size="small"
                  />
                ) : (
                  <Text style={styles.emoji}>
                    {mood.emoji}
                  </Text>
                )}

                <Text
                  numberOfLines={2}
                  style={[
                    styles.moodLabel,
                    {
                      color: selected
                        ? palette.sapphire
                        : palette.navy,
                    },
                  ]}>
                  {isTr ? mood.tr : mood.en}
                </Text>

                {selected ? (
                  <Ionicons
                    color={palette.sapphire}
                    name="checkmark-circle"
                    size={13}
                    style={styles.selectedCheck}
                  />
                ) : null}
              </Pressable>
            );
          })}
        </View>

        {activeMoodItem ? (
          <View
            style={[
              styles.currentMoodCard,
              {
                backgroundColor:
                  palette.sapphireSoft,
                borderColor:
                  palette.border,
              },
            ]}>
            <Text style={styles.currentMoodEmoji}>
              {moodForCode(
                activeMoodItem.moodCode,
              )?.emoji ?? '✦'}
            </Text>

            <View style={styles.currentMoodCopy}>
              <Text
                style={[
                  styles.currentMoodTitle,
                  { color: palette.navy },
                ]}>
                {isTr
                  ? `Bugünkü modun: ${
                      moodForCode(
                        activeMoodItem.moodCode,
                      )?.tr ?? ''
                    }`
                  : `Today's mood: ${
                      moodForCode(
                        activeMoodItem.moodCode,
                      )?.en ?? ''
                    }`}
              </Text>

              <Text
                style={[
                  styles.currentMoodTime,
                  { color: palette.muted },
                ]}>
                {formatRemaining(
                  activeMoodItem.expiresAt,
                  nowMs,
                  isTr,
                )}
              </Text>
            </View>
          </View>
        ) : null}

        <View style={styles.historySection}>
          <Text
            style={[
              styles.historyTitle,
              { color: palette.navy },
            ]}>
            {isTr
              ? 'Son Modların'
              : 'Recent Moods'}
          </Text>

          {moodHistory.length > 0 ? (
            <View style={styles.historyRow}>
              {moodHistory
                .slice(0, 4)
                .map((item) => {
                  const mood =
                    moodForCode(
                      item.moodCode,
                    );

                  return (
                    <View
                      key={item.id}
                      style={[
                        styles.historyItem,
                        {
                          backgroundColor:
                            palette.surface,
                          borderColor:
                            palette.border,
                        },
                      ]}>
                      <Text
                        style={
                          styles.historyEmoji
                        }>
                        {mood?.emoji ?? '✦'}
                      </Text>

                      <Text
                        numberOfLines={1}
                        style={[
                          styles.historyMood,
                          {
                            color:
                              palette.navy,
                          },
                        ]}>
                        {isTr
                          ? mood?.tr
                          : mood?.en}
                      </Text>

                      <Text
                        style={[
                          styles.historyDate,
                          {
                            color:
                              palette.muted,
                          },
                        ]}>
                        {formatMoodDate(
                          item.selectedAt,
                          isTr,
                        )}
                      </Text>
                    </View>
                  );
                })}
            </View>
          ) : (
            <Text
              style={[
                styles.emptyHistory,
                { color: palette.muted },
              ]}>
              {isTr
                ? 'Henüz geçmiş modun yok.'
                : 'No mood history yet.'}
            </Text>
          )}
        </View>
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },

  backButton: {
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1,
    height: 38,
    justifyContent: 'center',
    width: 38,
  },

  headerCopy: {
    flex: 1,
  },

  title: {
    fontSize: 19,
    fontWeight: '900',
    lineHeight: 23,
  },

  subtitle: {
    fontSize: 11,
    lineHeight: 14,
    marginTop: 1,
  },

  rewardInfo: {
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 8,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },

  rewardTitle: {
    fontSize: 12,
    fontWeight: '900',
  },

  rewardText: {
    fontSize: 10,
    lineHeight: 13,
    marginTop: 2,
  },

  loading: {
    alignItems: 'center',
    paddingVertical: 50,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 6,
  },

  moodCard: {
    alignItems: 'center',
    borderRadius: 13,
    borderWidth: 1,
    height: 62,
    justifyContent: 'center',
    paddingHorizontal: 2,
    paddingVertical: 4,
    position: 'relative',
    width: '23.5%',
  },

  emoji: {
    fontSize: 21,
    lineHeight: 25,
  },

  moodLabel: {
    fontSize: 9,
    fontWeight: '800',
    lineHeight: 11,
    marginTop: 2,
    textAlign: 'center',
  },

  selectedCheck: {
    position: 'absolute',
    right: 3,
    top: 3,
  },

  currentMoodCard: {
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    marginTop: 12,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },

  currentMoodEmoji: {
    fontSize: 26,
  },

  currentMoodCopy: {
    flex: 1,
    marginLeft: 10,
  },

  currentMoodTitle: {
    fontSize: 12,
    fontWeight: '900',
  },

  currentMoodTime: {
    fontSize: 10,
    marginTop: 2,
  },

  historySection: {
    marginTop: 10,
  },

  historyTitle: {
    fontSize: 13,
    fontWeight: '900',
    marginBottom: 7,
  },

  historyRow: {
    flexDirection: 'row',
    gap: 6,
  },

  historyItem: {
    alignItems: 'center',
    borderRadius: 13,
    borderWidth: 1,
    flex: 1,
    justifyContent: 'center',
    minHeight: 64,
    paddingHorizontal: 3,
    paddingVertical: 5,
  },

  historyEmoji: {
    fontSize: 20,
  },

  historyMood: {
    fontSize: 9,
    fontWeight: '800',
    marginTop: 2,
    textAlign: 'center',
  },

  historyDate: {
    fontSize: 8,
    marginTop: 1,
  },

  emptyHistory: {
    fontSize: 11,
    paddingVertical: 8,
  },

  pressed: {
    opacity: 0.72,
  },
});