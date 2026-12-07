import Ionicons from '@expo/vector-icons/Ionicons';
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
  getAstrologyEducation,
  type AstrologyEducationState,
} from '@/features/education/api';
import {
  ASTROLOGY_EDUCATION_BADGE,
  ASTROLOGY_EDUCATION_COMPLETION_BONUS,
  ASTROLOGY_EDUCATION_LEVELS,
  ASTROLOGY_EDUCATION_TOTAL_REWARD,
} from '@/features/education/astrologyCourse';
import { useLocale, usePalette } from '@/localization';

export default function AstrologyEducationScreen() {
  const { locale } = useLocale();
  const palette = usePalette();
  const { session } = useAuth();
  const isTr = locale === 'tr';

  const [educationState, setEducationState] =
    useState<AstrologyEducationState | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [loadFailed, setLoadFailed] =
    useState(false);

  const loadEducation =
    useCallback(async () => {
      const token =
        session?.access_token;

      if (!token) {
        setEducationState(null);
        setLoading(false);
        return;
      }

      setLoading(true);
      setLoadFailed(false);

      try {
        const nextState =
          await getAstrologyEducation(
            token,
          );

        setEducationState(
          nextState,
        );
      } catch {
        setLoadFailed(true);
      } finally {
        setLoading(false);
      }
    }, [session?.access_token]);

  useFocusEffect(
    useCallback(() => {
      void loadEducation();
    }, [loadEducation]),
  );

  const completedLevelCount =
    educationState?.completedLevelCount ??
    0;

  const freeLevels = educationState?.freeLevels ?? 6;
  const premiumAccess = educationState?.premiumAccess ?? false;
  const completedFreeLevelCount =
    Math.min(completedLevelCount, freeLevels);

  const courseCompleted =
    completedFreeLevelCount >=
    freeLevels;

  const unlockedThrough =
    educationState?.unlockedThrough ??
    1;

  const completedLevels =
    new Set(
      educationState?.completedLevels.map(
        (item) => item.level,
      ) ?? [],
    );

  return (
    <Screen bottomPadding={100}>
      <View style={styles.hero}>
        <View
          style={[
            styles.heroIcon,
            {
              backgroundColor:
                palette.sapphireSoft,
            },
          ]}>
          <Ionicons
            color={palette.sapphire}
            name="school-outline"
            size={32}
          />
        </View>

        <Text style={styles.eyebrow}>
          {isTr
            ? 'SAF\u0130RCAN AKADEM\u0130'
            : 'SAFIRCAN ACADEMY'}
        </Text>

        <Text
          style={[
            styles.pageTitle,
            { color: palette.navy },
          ]}>
          {isTr
            ? 'Temel Astroloji E\u011fitimi'
            : 'Basic Astrology Course'}
        </Text>

                <Text
          style={[
            styles.pageDescription,
            { color: palette.muted },
          ]}>
          {courseCompleted
            ? isTr
              ? 'E\u011fitim tamamlanm\u0131\u015ft\u0131r. 6 seviye ve 60 sorunun tamam\u0131 ba\u015far\u0131yla tamamlanm\u0131\u015ft\u0131r.'
              : 'Course completed. All 6 levels and 60 questions were successfully completed.'
            : isTr
              ? '6 seviyeyi tamamla, 60 sorunun tamam\u0131n\u0131 do\u011fru yan\u0131tla ve G\u00f6ky\u00fcz\u00fc \u00c7\u0131ra\u011f\u0131 rozetini kazan.'
              : 'Complete 6 levels, answer all 60 questions correctly and earn the Sky Apprentice badge.'}
        </Text>

        <View style={styles.freePill}>
          <Text style={styles.freePillText}>
            {courseCompleted
              ? isTr
                ? 'TAMAMLANDI'
                : 'COMPLETED'
              : isTr
                ? '\u00dcCRETS\u0130Z'
                : 'FREE'}
          </Text>
        </View>
      </View>

      <View
        style={[
          styles.progressCard,
          {
            backgroundColor:
              palette.navy,
          },
        ]}>
        <View style={styles.progressTop}>
          <View>
            <Text style={styles.progressLabel}>
              {courseCompleted
                ? isTr
                  ? 'E\u011e\u0130T\u0130M TAMAMLANDI'
                  : 'COURSE COMPLETED'
                : isTr
                  ? 'E\u011e\u0130T\u0130M \u0130LERLEMEN'
                  : 'COURSE PROGRESS'}
            </Text>

            <View style={styles.progressValueRow}>
              <Text style={styles.progressValue}>
                {completedFreeLevelCount} /{' '}
                {freeLevels}
              </Text>

              {loading ? (
                <ActivityIndicator
                  color={colors.white}
                  size="small"
                />
              ) : null}
            </View>
          </View>

          <Ionicons
            color={colors.gold}
            name="star"
            size={28}
          />
        </View>

        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${
                  (completedFreeLevelCount /
                    freeLevels) *
                  100
                }%`,
              },
            ]}
          />
        </View>

                <Text style={styles.rewardCopy}>
          {courseCompleted
            ? isTr
              ? `Kazand\u0131\u011f\u0131n\u0131z toplam ${ASTROLOGY_EDUCATION_TOTAL_REWARD} Y\u0131ld\u0131z bakiyenize eklenmi\u015ftir.`
              : `The ${ASTROLOGY_EDUCATION_TOTAL_REWARD} Stars you earned have been added to your balance.`
            : isTr
              ? `Toplam ${ASTROLOGY_EDUCATION_TOTAL_REWARD} Y\u0131ld\u0131z kazanabilirsin`
              : `Earn up to ${ASTROLOGY_EDUCATION_TOTAL_REWARD} Stars`}
        </Text>
      </View>

      {loadFailed ? (
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            void loadEducation();
          }}
          style={[
            styles.syncWarning,
            {
              borderColor:
                palette.border,
              backgroundColor:
                palette.surface,
            },
          ]}>
          <Ionicons
            color={palette.sapphire}
            name="refresh-outline"
            size={20}
          />

          <Text
            style={[
              styles.syncWarningText,
              { color: palette.navy },
            ]}>
            {isTr
              ? '\u0130lerleme bilgisi al\u0131namad\u0131. Yeniden denemek i\u00e7in dokun.'
              : 'Progress could not be loaded. Tap to retry.'}
          </Text>
        </Pressable>
      ) : null}

      <View
        style={[
          styles.badgeCard,
          {
            backgroundColor:
              palette.surface,
            borderColor:
              colors.gold,
          },
        ]}>
        <View style={styles.badgeIcon}>
          <Ionicons
            color={colors.gold}
            name="ribbon-outline"
            size={29}
          />
        </View>

        <View style={styles.badgeCopy}>
          <Text style={styles.badgeEyebrow}>
            {isTr
              ? 'F\u0130NAL ROZET\u0130'
              : 'FINAL BADGE'}
          </Text>

          <Text
            style={[
              styles.badgeTitle,
              { color: palette.navy },
            ]}>
            {isTr
              ? ASTROLOGY_EDUCATION_BADGE.titleTr
              : ASTROLOGY_EDUCATION_BADGE.titleEn}
          </Text>

                    <Text
            style={[
              styles.badgeDescription,
              { color: palette.muted },
            ]}>
            {courseCompleted
              ? isTr
                ? `G\u00f6ky\u00fcz\u00fc \u00c7\u0131ra\u011f\u0131 rozeti profilinize eklenmi\u015ftir. +${ASTROLOGY_EDUCATION_COMPLETION_BONUS} Y\u0131ld\u0131z final bonusu bakiyenize eklenmi\u015ftir.`
                : `The Sky Apprentice badge has been added to your profile. The ${ASTROLOGY_EDUCATION_COMPLETION_BONUS}-Star final bonus has been added to your balance.`
              : isTr
                ? `6 seviyenin tamam\u0131n\u0131 bitirdi\u011finde profilinde g\u00f6r\u00fcn\u00fcr ve ayr\u0131ca +${ASTROLOGY_EDUCATION_COMPLETION_BONUS} bonus Y\u0131ld\u0131z kazan\u0131rs\u0131n.`
                : `Complete all 6 levels to display it on your profile and earn an extra ${ASTROLOGY_EDUCATION_COMPLETION_BONUS} Stars.`}
          </Text>
        </View>
      </View>

      <View style={styles.sectionHeader}>
        <Text
          style={[
            styles.sectionTitle,
            { color: palette.navy },
          ]}>
          {isTr
            ? '6 Seviye'
            : '6 Levels'}
        </Text>

        <Text
          style={[
            styles.sectionDescription,
            { color: palette.muted },
          ]}>
          {isTr
            ? 'Her seviyede dersler ve 10 soruluk d\u00f6rt se\u00e7enekli test bulunur.'
            : 'Each level includes lessons and a 10-question multiple-choice test.'}
        </Text>
      </View>

      <View style={styles.levelList}>
        {ASTROLOGY_EDUCATION_LEVELS.map(
          (level) => {
            const isPremiumLevel =
              level.id > freeLevels;

            const premiumLocked =
              isPremiumLevel &&
              !premiumAccess;

            const unlocked =
              !premiumLocked &&
              level.id <=
              unlockedThrough;

            const completed =
              completedLevels.has(
                level.id,
              );

            return (
              <Pressable
                accessibilityRole="button"
                disabled={!unlocked}
                key={level.id}
                onPress={() => {
                  if (!unlocked) {
                    return;
                  }

                  router.push(
                    (
                      level.id === 2
                        ? '/astrology-level-two'
                        : level.id === 3
                          ? '/astrology-level-three'
                          : level.id === 4
                            ? '/astrology-level-four'
                            : level.id === 5
                              ? '/astrology-level-five'
                              : level.id === 6
                                ? '/astrology-level-six'
                                : level.id === 7
                                  ? '/astrology-level-seven'
                                  : level.id === 8
                                    ? '/astrology-level-eight'
                                    : level.id === 9
                                      ? '/astrology-level-nine'
                                      : level.id === 10
                                        ? '/astrology-level-ten'
                                        : level.id === 11
                                          ? '/astrology-level-eleven'
                                          : level.id === 12
                                            ? '/astrology-level-twelve'
                                    : `/astrology-lesson?level=${level.id}`
                    ) as Href,
                  );
                }}
                style={[
                  styles.levelCard,
                  {
                    backgroundColor:
                      palette.surface,
                    borderColor:
                      completed
                        ? '#75A97C'
                        : unlocked
                          ? palette.sapphire
                          : palette.border,
                  },
                ]}>
                <View
                  style={[
                    styles.levelNumber,
                    {
                      backgroundColor:
                        completed
                          ? '#EAF6EC'
                          : unlocked
                            ? palette.sapphireSoft
                            : palette.background,
                    },
                  ]}>
                  {completed ? (
                    <Ionicons
                      color="#3C8745"
                      name="checkmark"
                      size={21}
                    />
                  ) : (
            <Text
                      style={[
                        styles.levelNumberText,
                        {
                          color:
                            unlocked
                              ? palette.sapphire
                              : palette.muted,
                        },
                      ]}>
                      {level.id}
                    </Text>
                  )}
                </View>

                <View style={styles.levelCopy}>
                  <View
                    style={
                      styles.levelTitleRow
                    }>
            <Text
                      style={[
                        styles.levelTitle,
                        {
                          color:
                            palette.navy,
                        },
                      ]}>
                      {isTr
                        ? level.titleTr
                        : level.titleEn}
                    </Text>

                    <Ionicons
                      color={
                        completed
                          ? '#3C8745'
                          : unlocked
                            ? palette.sapphire
                            : palette.muted
                      }
                      name={
                        completed
                          ? 'checkmark-circle-outline'
                          : unlocked
                            ? 'play-circle-outline'
                            : 'lock-closed-outline'
                      }
                      size={21}
                    />
                  </View>

          <Text
                    style={[
                      styles.levelDescription,
                      {
                        color:
                          palette.muted,
                      },
                    ]}>
                    {isTr
                      ? level.descriptionTr
                      : level.descriptionEn}
                  </Text>

                  <View
                    style={
                      styles.levelMeta
                    }>
            <Text
                      style={[
                        styles.questionCount,
                        {
                          color:
                            palette.sapphire,
                        },
                      ]}>
                      {isTr
                        ? '10 soru'
                        : '10 questions'}
                    </Text>

            <Text
                      style={
                        styles.levelReward
                      }>
                      {'\u2726'}{' '}
                      {level.reward}{' '}
                      {isTr
                        ? 'Y\u0131ld\u0131z'
                        : 'Stars'}
                    </Text>

            <Text
                      style={[
                        styles.levelStatus,
                        {
                          color:
                            completed
                              ? '#3C8745'
                              : unlocked
                                ? palette.sapphire
                                : palette.muted,
                        },
                      ]}>
                      {completed
                        ? isTr
                          ? 'Tamamland\u0131 \u00b7 10/10'
                          : 'Completed \u00b7 10/10'
                        : unlocked
                          ? isTr
                            ? 'A\u00e7\u0131k'
                            : 'Open'
                          : premiumLocked
                            ? isTr
                              ? 'Premium'
                              : 'Premium'
                            : isTr
                              ? 'Kilitli'
                              : 'Locked'}
                    </Text>
                  </View>

                  {completed ? (
                    <View style={styles.reviewRow}>
                      <Ionicons
                        color={palette.sapphire}
                        name="book-outline"
                        size={15}
                      />

                      <Text
                        style={[
                          styles.reviewText,
                          { color: palette.sapphire },
                        ]}>
                        {isTr
                          ? 'DERS\u0130 \u0130NCELE'
                          : 'REVIEW LESSON'}
                      </Text>
                    </View>
                  ) : null}
                </View>
              </Pressable>
            );
          },
        )}
      </View>

      <View
        style={[
          styles.ruleCard,
          {
            backgroundColor:
              palette.sapphireSoft,
            borderColor:
              palette.border,
          },
        ]}>
        <Ionicons
          color={palette.sapphire}
          name="information-circle-outline"
          size={23}
        />

                <Text
          style={[
            styles.ruleText,
            { color: palette.navy },
          ]}>
          {courseCompleted
            ? isTr
              ? 'Temel Astroloji E\u011fitimi tamamlanm\u0131\u015ft\u0131r. T\u00fcm seviye \u00f6d\u00fclleri ve final bonusu Y\u0131ld\u0131z bakiyenize eklenmi\u015ftir.'
              : 'The Basic Astrology Course is complete. All level rewards and the final bonus have been added to your Star balance.'
            : isTr
              ? 'Bir sonraki seviyenin kilidini a\u00e7mak i\u00e7in testte 10 sorunun 10\u2019unu da do\u011fru yan\u0131tlaman gerekir.'
              : 'You need all 10 answers correct to unlock the next level.'}
        </Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    alignItems: 'center',
    gap: 8,
    paddingTop: 4,
  },
  heroIcon: {
    alignItems: 'center',
    borderRadius: 24,
    height: 58,
    justifyContent: 'center',
    width: 58,
  },
  eyebrow: {
    color: colors.sapphire,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.2,
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: '900',
    lineHeight: 34,
    textAlign: 'center',
  },
  pageDescription: {
    fontSize: 14,
    lineHeight: 21,
    maxWidth: 390,
    textAlign: 'center',
  },
  freePill: {
    backgroundColor: '#E8F5EA',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  freePillText: {
    color: '#39733C',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.7,
  },
  progressCard: {
    borderRadius: 22,
    gap: 12,
    padding: 19,
  },
  progressTop: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressLabel: {
    color: '#DCEAF8',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.8,
  },
  progressValueRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  progressValue: {
    color: colors.white,
    fontSize: 29,
    fontWeight: '900',
    marginTop: 2,
  },
  progressTrack: {
    backgroundColor:
      'rgba(255,255,255,0.22)',
    borderRadius: 999,
    height: 8,
    overflow: 'hidden',
  },
  progressFill: {
    backgroundColor:
      colors.gold,
    borderRadius: 999,
    height: 8,
  },
  rewardCopy: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '800',
  },
  syncWarning: {
    alignItems: 'center',
    borderRadius: 15,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 9,
    padding: 13,
  },
  syncWarningText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
    lineHeight: 18,
  },
  badgeCard: {
    alignItems: 'center',
    borderRadius: 21,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 14,
    padding: 17,
  },
  badgeIcon: {
    alignItems: 'center',
    backgroundColor: '#FBF5E8',
    borderRadius: 18,
    height: 52,
    justifyContent: 'center',
    width: 52,
  },
  badgeCopy: {
    flex: 1,
    gap: 3,
  },
  badgeEyebrow: {
    color: colors.gold,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.8,
  },
  badgeTitle: {
    fontSize: 19,
    fontWeight: '900',
  },
  badgeDescription: {
    fontSize: 13,
    lineHeight: 19,
  },
  sectionHeader: {
    gap: 4,
  },
  sectionTitle: {
    fontSize: 21,
    fontWeight: '900',
  },
  sectionDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  levelList: {
    gap: 11,
  },
  levelCard: {
    alignItems: 'flex-start',
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 12,
    padding: 15,
  },
  levelNumber: {
    alignItems: 'center',
    borderRadius: 15,
    height: 43,
    justifyContent: 'center',
    width: 43,
  },
  levelNumberText: {
    fontSize: 18,
    fontWeight: '900',
  },
  levelCopy: {
    flex: 1,
    gap: 6,
  },
  levelTitleRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  levelTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '900',
    lineHeight: 21,
  },
  levelDescription: {
    fontSize: 13,
    lineHeight: 19,
  },
  levelMeta: {
    alignItems: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },
  questionCount: {
    fontSize: 12,
    fontWeight: '800',
  },
  levelReward: {
    color: colors.gold,
    fontSize: 12,
    fontWeight: '900',
  },
  levelStatus: {
    fontSize: 12,
    fontWeight: '900',
  },
  reviewRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 5,
    marginTop: 2,
  },
  reviewText: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  ruleCard: {
    alignItems: 'flex-start',
    borderRadius: 17,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 10,
    padding: 15,
  },
  ruleText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
    lineHeight: 19,
  },
});
