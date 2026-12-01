import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Screen } from '@/components/Screen';
import { colors } from '@/constants/theme';
import { useAuth } from '@/features/auth/AuthProvider';
import { completeAstrologyEducationLevel } from '@/features/education/api';
import {
  LEVEL_ONE_LESSONS,
  LEVEL_ONE_QUIZ,
} from '@/features/education/levelOne';
import { useLocale, usePalette } from '@/localization';

export default function AstrologyLessonScreen() {
  const { locale } = useLocale();
  const palette = usePalette();
  const { session } = useAuth();
  const params = useLocalSearchParams<{ level?: string }>();
  const level = Number(params.level ?? '1');
  const isTr = locale === 'tr';

  const [quizStarted, setQuizStarted] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] =
    useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [answers, setAnswers] = useState<Array<number | null>>(
    () => Array(LEVEL_ONE_QUIZ.length).fill(null),
  );
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [rewardGranted, setRewardGranted] = useState(false);

  const question = LEVEL_ONE_QUIZ[questionIndex];

  const resetQuiz = () => {
    setQuestionIndex(0);
    setSelectedIndex(null);
    setChecked(false);
    setScore(0);
    setAnswers(Array(LEVEL_ONE_QUIZ.length).fill(null));
    setSubmitError(false);
    setRewardGranted(false);
    setFinished(false);
    setQuizStarted(true);
  };

  const checkAnswer = () => {
    if (selectedIndex === null || checked) {
      return;
    }

    setAnswers((current) => {
      const next = [...current];
      next[questionIndex] = selectedIndex;
      return next;
    });

    if (selectedIndex === question.correctIndex) {
      setScore((current) => current + 1);
    }

    setChecked(true);
  };

  const nextQuestion = async () => {
    if (!checked || submitting) return;

    if (questionIndex >= LEVEL_ONE_QUIZ.length - 1) {
      if (score !== LEVEL_ONE_QUIZ.length) {
        setFinished(true);
        return;
      }

      const token = session?.access_token;

      if (!token) {
        setSubmitError(true);
        return;
      }

      const completeAnswers = answers.flatMap(
        (answer) => answer === null ? [] : [answer],
      );

      if (completeAnswers.length !== LEVEL_ONE_QUIZ.length) {
        setSubmitError(true);
        return;
      }

      setSubmitting(true);
      setSubmitError(false);

      try {
        const result =
          await completeAstrologyEducationLevel(
            token,
            1,
            completeAnswers,
          );

        if (!result.completed) {
          setFinished(true);
          return;
        }

        setRewardGranted(result.levelReward?.idempotent === false);
        setFinished(true);
      } catch {
        setSubmitError(true);
      } finally {
        setSubmitting(false);
      }

      return;
    }

    setQuestionIndex((current) => current + 1);
    setSelectedIndex(null);
    setChecked(false);
  };

  if (level !== 1) {
    return (
      <Screen bottomPadding={100}>
        <View
          style={[
            styles.resultCard,
            {
              backgroundColor: palette.surface,
              borderColor: palette.sapphire,
            },
          ]}>
          <Ionicons
            color={palette.sapphire}
            name="lock-open-outline"
            size={54}
          />

          <Text
            style={[
              styles.resultTitle,
              { color: palette.navy },
            ]}>
            {isTr
              ? `${level}. Seviye Açıldı`
              : `Level ${level} Unlocked`}
          </Text>

          <Text
            style={[
              styles.resultDescription,
              { color: palette.muted },
            ]}>
            {isTr
              ? 'Bu seviyenin kilidi başarıyla açıldı. Ders ve soru içeriğini sıradaki adımda ekleyeceğiz.'
              : 'This level has been unlocked successfully. Its lessons and quiz will be added next.'}
          </Text>

          <Pressable
            accessibilityRole="button"
            onPress={() => router.back()}
            style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>
              {isTr
                ? 'EĞİTİME DÖN'
                : 'BACK TO COURSE'}
            </Text>
          </Pressable>
        </View>
      </Screen>
    );
  }

  if (finished) {
    const passed = score === LEVEL_ONE_QUIZ.length;

    return (
      <Screen bottomPadding={100}>
        <View
          style={[
            styles.resultCard,
            {
              backgroundColor: palette.surface,
              borderColor: passed ? '#75A97C' : palette.border,
            },
          ]}>
          <Ionicons
            color={passed ? '#3C8745' : palette.sapphire}
            name={passed ? 'ribbon-outline' : 'refresh-circle-outline'}
            size={54}
          />

          <Text
            style={[
              styles.resultTitle,
              { color: palette.navy },
            ]}>
            {passed
              ? isTr
                ? '1. Seviye Tamamland\u0131'
                : 'Level 1 Completed'
              : isTr
                ? 'Bir Kez Daha Deneyelim'
                : 'Try Once More'}
          </Text>

          <Text style={styles.resultScore}>
            {score} / {LEVEL_ONE_QUIZ.length}
          </Text>

          <Text
            style={[
              styles.resultDescription,
              { color: palette.muted },
            ]}>
            {passed
              ? isTr
                ? rewardGranted
                  ? 'T\u00fcm sorular\u0131 do\u011fru yan\u0131tlad\u0131n. 1. seviye hesab\u0131na kaydedildi, +20 Y\u0131ld\u0131z kazand\u0131n ve 2. seviyenin kilidi a\u00e7\u0131ld\u0131.'
                  : 'T\u00fcm sorular\u0131 do\u011fru yan\u0131tlad\u0131n. Bu seviye daha \u00f6nce tamamland\u0131\u011f\u0131 i\u00e7in yeni Y\u0131ld\u0131z \u00f6d\u00fcl\u00fc eklenmedi.'
                : rewardGranted
                  ? 'Level 1 was saved to your account, 20 Stars were awarded and Level 2 was unlocked.'
                  : 'You answered every question correctly.'
              : isTr
                ? 'Bir sonraki seviyeye ge\u00e7ebilmek i\u00e7in 10 sorunun 10\u2019unu da do\u011fru yan\u0131tlaman gerekiyor.'
                : 'You need all 10 answers correct to unlock the next level.'}
          </Text>

          <Pressable
            accessibilityRole="button"
            onPress={passed ? () => router.back() : resetQuiz}
            style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>
              {passed
                ? isTr
                  ? 'E\u011e\u0130T\u0130ME D\u00d6N'
                  : 'BACK TO COURSE'
                : isTr
                  ? 'TEST\u0130 TEKRARLA'
                  : 'RETAKE TEST'}
            </Text>
          </Pressable>
        </View>
      </Screen>
    );
  }

  if (quizStarted) {
    const options = isTr
      ? question.optionsTr
      : question.optionsEn;

    return (
      <Screen bottomPadding={100}>
        <View style={styles.quizHeader}>
          <Text style={styles.eyebrow}>
            {isTr ? 'SEV\u0130YE 1 TEST\u0130' : 'LEVEL 1 QUIZ'}
          </Text>

          <Text
            style={[
              styles.quizProgress,
              { color: palette.navy },
            ]}>
            {questionIndex + 1} / {LEVEL_ONE_QUIZ.length}
          </Text>

          <View
            style={[
              styles.track,
              { backgroundColor: palette.border },
            ]}>
            <View
              style={[
                styles.fill,
                {
                  width: `${
                    ((questionIndex + 1) /
                      LEVEL_ONE_QUIZ.length) *
                    100
                  }%`,
                },
              ]}
            />
          </View>
        </View>

        <View
          style={[
            styles.questionCard,
            {
              backgroundColor: palette.surface,
              borderColor: palette.border,
            },
          ]}>
          <Text
            style={[
              styles.question,
              { color: palette.navy },
            ]}>
            {isTr ? question.questionTr : question.questionEn}
          </Text>

          <View style={styles.options}>
            {options.map((option, index) => {
              const selected = selectedIndex === index;
              const correct =
                checked && index === question.correctIndex;
              const wrong =
                checked &&
                selected &&
                index !== question.correctIndex;

              return (
                <Pressable
                  accessibilityRole="button"
                  disabled={checked}
                  key={`${question.id}-${index}`}
                  onPress={() => setSelectedIndex(index)}
                  style={[
                    styles.option,
                    {
                      backgroundColor: selected
                        ? palette.sapphireSoft
                        : palette.background,
                      borderColor: selected
                        ? palette.sapphire
                        : palette.border,
                    },
                    correct && styles.correctOption,
                    wrong && styles.wrongOption,
                  ]}>
                  <View
                    style={[
                      styles.optionLetter,
                      {
                        backgroundColor: selected
                          ? palette.sapphire
                          : palette.surface,
                      },
                    ]}>
                    <Text
                      style={[
                        styles.optionLetterText,
                        {
                          color: selected
                            ? colors.white
                            : palette.navy,
                        },
                      ]}>
                      {String.fromCharCode(65 + index)}
                    </Text>
                  </View>

                  <Text
                    style={[
                      styles.optionText,
                      { color: palette.navy },
                    ]}>
                    {option}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {checked ? (
          <View
            style={[
              styles.explanation,
              {
                backgroundColor:
                  selectedIndex === question.correctIndex
                    ? '#EAF6EC'
                    : '#FFF4E7',
                borderColor:
                  selectedIndex === question.correctIndex
                    ? '#A9D2AE'
                    : '#E8C89D',
              },
            ]}>
            <Text
              style={[
                styles.explanationTitle,
                {
                  color:
                    selectedIndex === question.correctIndex
                      ? '#39733C'
                      : '#9A6323',
                },
              ]}>
              {selectedIndex === question.correctIndex
                ? isTr
                  ? 'Do\u011fru!'
                  : 'Correct!'
                : isTr
                  ? 'Do\u011fru cevap: ' +
                    String.fromCharCode(
                      65 + question.correctIndex,
                    )
                  : 'Correct answer: ' +
                    String.fromCharCode(
                      65 + question.correctIndex,
                    )}
            </Text>

            <Text
              style={[
                styles.explanationText,
                { color: palette.navy },
              ]}>
              {isTr
                ? question.explanationTr
                : question.explanationEn}
            </Text>
          </View>
        ) : null}

        {submitError ? (
          <View
            style={[
              styles.explanation,
              {
                backgroundColor: '#FCEAEA',
                borderColor: '#D98C8C',
              },
            ]}>
            <Text
              style={[
                styles.explanationTitle,
                { color: '#9A3E3E' },
              ]}>
              {isTr
                ? 'Sonu\u00e7 kaydedilemedi'
                : 'Result could not be saved'}
            </Text>

            <Text
              style={[
                styles.explanationText,
                { color: palette.navy },
              ]}>
              {isTr
                ? '\u0130nternet ba\u011flant\u0131n\u0131 kontrol edip SONUCU G\u00d6R d\u00fc\u011fmesine yeniden bas.'
                : 'Check your connection and tap SEE RESULT again.'}
            </Text>
          </View>
        ) : null}

        <Pressable
          accessibilityRole="button"
          disabled={selectedIndex === null || submitting}
          onPress={checked ? selectedIndex !== question.correctIndex ? resetQuiz : () => { void nextQuestion(); } : checkAnswer}
          style={[
            styles.primaryButton,
            (selectedIndex === null || submitting) && styles.disabled,
          ]}>
          <Text style={styles.primaryButtonText}>
            {submitting
              ? isTr
                ? 'KAYDED\u0130L\u0130YOR...'
                : 'SAVING...'
              : checked && selectedIndex !== question.correctIndex
                ? isTr
                  ? 'TESTE BA\u015eTAN BA\u015eLA'
                  : 'RESTART QUIZ'
                : checked
                  ? questionIndex === LEVEL_ONE_QUIZ.length - 1
                ? isTr
                  ? 'SONUCU G\u00d6R'
                  : 'SEE RESULT'
                : isTr
                  ? 'SONRAK\u0130 SORU'
                  : 'NEXT QUESTION'
              : isTr
                ? 'CEVABI KONTROL ET'
                : 'CHECK ANSWER'}
          </Text>
        </Pressable>
      </Screen>
    );
  }

  return (
    <Screen bottomPadding={100}>
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>
          {isTr ? 'SEV\u0130YE 1' : 'LEVEL 1'}
        </Text>

        <Text
          style={[
            styles.title,
            { color: palette.navy },
          ]}>
          {isTr
            ? 'Astrolojinin Temelleri'
            : 'Foundations of Astrology'}
        </Text>

        <Text
          style={[
            styles.description,
            { color: palette.muted },
          ]}>
          {isTr
            ? 'Temel kavramlar\u0131 \u00f6\u011fren. Derslerin sonunda 10 soruluk testi 10/10 tamamlayarak seviyeyi ge\u00e7.'
            : 'Learn the core concepts, then complete the 10-question quiz with a perfect score.'}
        </Text>
      </View>

      <View style={styles.lessonList}>
        {LEVEL_ONE_LESSONS.map((lesson, index) => (
          <View
            key={lesson.id}
            style={[
              styles.lessonCard,
              {
                backgroundColor: palette.surface,
                borderColor: palette.border,
              },
            ]}>
            <View
              style={[
                styles.lessonNumber,
                { backgroundColor: palette.sapphireSoft },
              ]}>
              <Text
                style={[
                  styles.lessonNumberText,
                  { color: palette.sapphire },
                ]}>
                {index + 1}
              </Text>
            </View>

            <View style={styles.lessonCopy}>
              <Text
                style={[
                  styles.lessonTitle,
                  { color: palette.navy },
                ]}>
                {isTr ? lesson.titleTr : lesson.titleEn}
              </Text>

              <Text
                style={[
                  styles.lessonBody,
                  { color: palette.muted },
                ]}>
                {isTr ? lesson.bodyTr : lesson.bodyEn}
              </Text>
            </View>
          </View>
        ))}
      </View>

      <View
        style={[
          styles.testCard,
          {
            backgroundColor: palette.navy,
          },
        ]}>
        <Ionicons
          color={colors.gold}
          name="help-circle-outline"
          size={31}
        />

        <View style={styles.testCopy}>
          <Text style={styles.testTitle}>
            {isTr ? 'Seviye Testi' : 'Level Quiz'}
          </Text>

          <Text style={styles.testDescription}>
            {isTr
              ? '10 soru \u00b7 4 se\u00e7enek \u00b7 Ge\u00e7mek i\u00e7in 10/10'
              : '10 questions \u00b7 4 choices \u00b7 10/10 required'}
          </Text>

          <Text style={styles.reward}>
            {'\u2726'} 20 {isTr ? 'Y\u0131ld\u0131z' : 'Stars'}
          </Text>
        </View>
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={() => setQuizStarted(true)}
        style={styles.primaryButton}>
        <Text style={styles.primaryButtonText}>
          {isTr ? 'TESTE BA\u015eLA' : 'START QUIZ'}
        </Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    gap: 7,
  },
  eyebrow: {
    color: colors.sapphire,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
  },
  title: {
    fontSize: 27,
    fontWeight: '900',
    lineHeight: 33,
  },
  description: {
    fontSize: 14,
    lineHeight: 21,
  },
  lessonList: {
    gap: 11,
  },
  lessonCard: {
    alignItems: 'flex-start',
    borderRadius: 19,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 12,
    padding: 16,
  },
  lessonNumber: {
    alignItems: 'center',
    borderRadius: 14,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
  lessonNumberText: {
    fontSize: 17,
    fontWeight: '900',
  },
  lessonCopy: {
    flex: 1,
    gap: 5,
  },
  lessonTitle: {
    fontSize: 16,
    fontWeight: '900',
    lineHeight: 21,
  },
  lessonBody: {
    fontSize: 14,
    lineHeight: 21,
  },
  testCard: {
    alignItems: 'center',
    borderRadius: 20,
    flexDirection: 'row',
    gap: 14,
    padding: 18,
  },
  testCopy: {
    flex: 1,
    gap: 3,
  },
  testTitle: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '900',
  },
  testDescription: {
    color: '#DCEAF8',
    fontSize: 13,
    lineHeight: 19,
  },
  reward: {
    color: colors.gold,
    fontSize: 13,
    fontWeight: '900',
  },
  primaryButton: {
    alignItems: 'center',
    backgroundColor: colors.sapphire,
    borderRadius: 15,
    justifyContent: 'center',
    minHeight: 52,
    paddingHorizontal: 16,
  },
  primaryButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '900',
  },
  disabled: {
    opacity: 0.45,
  },
  quizHeader: {
    gap: 8,
  },
  quizProgress: {
    fontSize: 26,
    fontWeight: '900',
  },
  track: {
    borderRadius: 999,
    height: 7,
    overflow: 'hidden',
  },
  fill: {
    backgroundColor: colors.sapphire,
    borderRadius: 999,
    height: 7,
  },
  questionCard: {
    borderRadius: 20,
    borderWidth: 1,
    gap: 17,
    padding: 18,
  },
  question: {
    fontSize: 20,
    fontWeight: '900',
    lineHeight: 27,
  },
  options: {
    gap: 10,
  },
  option: {
    alignItems: 'center',
    borderRadius: 15,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 11,
    minHeight: 58,
    padding: 11,
  },
  correctOption: {
    backgroundColor: '#EAF6EC',
    borderColor: '#75A97C',
  },
  wrongOption: {
    backgroundColor: '#FCEAEA',
    borderColor: '#D98C8C',
  },
  optionLetter: {
    alignItems: 'center',
    borderRadius: 12,
    height: 34,
    justifyContent: 'center',
    width: 34,
  },
  optionLetterText: {
    fontSize: 14,
    fontWeight: '900',
  },
  optionText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 20,
  },
  explanation: {
    borderRadius: 16,
    borderWidth: 1,
    gap: 5,
    padding: 15,
  },
  explanationTitle: {
    fontSize: 15,
    fontWeight: '900',
  },
  explanationText: {
    fontSize: 14,
    lineHeight: 20,
  },
  resultCard: {
    alignItems: 'center',
    borderRadius: 24,
    borderWidth: 1,
    gap: 12,
    marginTop: 30,
    padding: 24,
  },
  resultTitle: {
    fontSize: 24,
    fontWeight: '900',
    textAlign: 'center',
  },
  resultScore: {
    color: colors.sapphire,
    fontSize: 40,
    fontWeight: '900',
  },
  resultDescription: {
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
  },
});
