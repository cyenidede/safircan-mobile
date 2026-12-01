import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useState } from 'react';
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
import { completeAstrologyEducationLevel } from '@/features/education/api';
import {
  LEVEL_SIX_LESSONS,
  LEVEL_SIX_QUIZ,
} from '@/features/education/levelSix';
import { useLocale, usePalette } from '@/localization';

export default function AstrologyLevelSixScreen() {
  const { locale } = useLocale();
  const palette = usePalette();
  const { session } = useAuth();
  const isTr = locale === 'tr';

  const [quizStarted, setQuizStarted] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] =
    useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [answers, setAnswers] =
    useState<Array<number | null>>(
      () => Array(LEVEL_SIX_QUIZ.length).fill(null),
    );
  const [finished, setFinished] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [rewardGranted, setRewardGranted] = useState(false);

  const question = LEVEL_SIX_QUIZ[questionIndex];

  const wrongAnswer =
    checked &&
    selectedIndex !== null &&
    selectedIndex !== question.correctIndex;

  const score = answers.reduce<number>(
    (total, answer, index) =>
      answer === LEVEL_SIX_QUIZ[index].correctIndex
        ? total + 1
        : total,
    0,
  );

  const resetQuiz = () => {
    setQuestionIndex(0);
    setSelectedIndex(null);
    setChecked(false);
    setAnswers(Array(LEVEL_SIX_QUIZ.length).fill(null));
    setFinished(false);
    setSubmitting(false);
    setSubmitError(false);
    setRewardGranted(false);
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

    setChecked(true);
    setSubmitError(false);
  };

  const nextQuestion = async () => {
    if (!checked || submitting) return;

    if (questionIndex < LEVEL_SIX_QUIZ.length - 1) {
      setQuestionIndex((current) => current + 1);
      setSelectedIndex(null);
      setChecked(false);
      return;
    }

    const finalAnswers = answers.flatMap(
      (answer) => answer === null ? [] : [answer],
    );

    const finalScore = answers.reduce<number>(
      (total, answer, index) =>
        answer === LEVEL_SIX_QUIZ[index].correctIndex
          ? total + 1
          : total,
      0,
    );

    if (finalScore !== LEVEL_SIX_QUIZ.length) {
      setFinished(true);
      return;
    }

    const token = session?.access_token;

    if (!token || finalAnswers.length !== LEVEL_SIX_QUIZ.length) {
      setSubmitError(true);
      return;
    }

    setSubmitting(true);
    setSubmitError(false);

    try {
      const result =
        await completeAstrologyEducationLevel(
          token,
          6,
          finalAnswers,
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
  };

  if (finished) {
    const passed =
      score === LEVEL_SIX_QUIZ.length;

    return (
      <Screen bottomPadding={100}>
        <View
          style={[
            styles.resultCard,
            {
              backgroundColor: palette.surface,
              borderColor: passed
                ? '#75A97C'
                : palette.border,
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
                ? 'E\u011fitimi Tamamlad\u0131n!'
                : 'Course Completed!'
              : isTr
                ? 'Bir Kez Daha Deneyelim'
                : 'Try Once More'}
          </Text>

          <Text style={styles.resultScore}>
            {score} / {LEVEL_SIX_QUIZ.length}
          </Text>

          <Text
            style={[
              styles.resultDescription,
              { color: palette.muted },
            ]}>
            {passed
              ? rewardGranted
                ? isTr
                  ? '6. seviyeyi tamamlad\u0131n. +20 Y\u0131ld\u0131z seviye \u00f6d\u00fcl\u00fc ve +100 Y\u0131ld\u0131z final bonusu kazand\u0131n. G\u00f6ky\u00fcz\u00fc \u00c7\u0131ra\u011f\u0131 rozetini a\u00e7t\u0131n.'
                  : 'You completed Level 6, earned 20 Stars plus the 100-Star completion bonus, and unlocked the Sky Apprentice badge.'
                : isTr
                  ? 'T\u00fcm sorular\u0131 do\u011fru yan\u0131tlad\u0131n. E\u011fitim daha \u00f6nce tamamland\u0131\u011f\u0131 i\u00e7in yeni seviye \u00f6d\u00fcl\u00fc veya final bonusu eklenmedi. G\u00f6ky\u00fcz\u00fc \u00c7\u0131ra\u011f\u0131 rozetin profilinde kalmaya devam ediyor.'
                  : 'You answered every question correctly.'
              : isTr
                ? 'E\u011fitimi tamamlamak i\u00e7in 10 sorunun 10\u2019unu da do\u011fru yan\u0131tlaman gerekiyor.'
                : 'You need all 10 answers correct to complete the course.'}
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
    const options =
      isTr
        ? question.optionsTr
        : question.optionsEn;

    return (
      <Screen bottomPadding={100}>
        <View style={styles.quizHeader}>
          <Text style={styles.eyebrow}>
            {isTr
              ? 'SEV\u0130YE 6 TEST\u0130'
              : 'LEVEL 6 QUIZ'}
          </Text>

          <Text
            style={[
              styles.quizProgress,
              { color: palette.navy },
            ]}>
            {questionIndex + 1} / {LEVEL_SIX_QUIZ.length}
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
                      LEVEL_SIX_QUIZ.length) *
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
            {isTr
              ? question.questionTr
              : question.questionEn}
          </Text>

          <View style={styles.options}>
            {options.map((option, index) => {
              const selected =
                selectedIndex === index;

              const correct =
                checked &&
                index === question.correctIndex;

              const wrong =
                checked &&
                selected &&
                index !== question.correctIndex;

              return (
                <Pressable
                  accessibilityRole="button"
                  disabled={checked}
                  key={`${question.id}-${index}`}
                  onPress={() =>
                    setSelectedIndex(index)
                  }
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
                    correct &&
                      styles.correctOption,
                    wrong &&
                      styles.wrongOption,
                  ]}>
                  <View
                    style={[
                      styles.optionLetter,
                      selected && {
                        backgroundColor:
                          palette.sapphire,
                      },
                      correct &&
                        styles.correctLetter,
                      wrong &&
                        styles.wrongLetter,
                    ]}>
                    <Text
                      style={[
                        styles.optionLetterText,
                        selected && {
                          color: colors.white,
                        },
                      ]}>
                      {String.fromCharCode(
                        65 + index,
                      )}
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
                    : '#FCEAEA',
                borderColor:
                  selectedIndex === question.correctIndex
                    ? '#8ABD91'
                    : '#D98C8C',
              },
            ]}>
            <Text
              style={[
                styles.explanationTitle,
                {
                  color:
                    selectedIndex === question.correctIndex
                      ? '#3C8745'
                      : '#9A3E3E',
                },
              ]}>
              {selectedIndex === question.correctIndex
                ? isTr
                  ? 'Do\u011fru!'
                  : 'Correct!'
                : isTr
                  ? 'Do\u011fru cevap:'
                  : 'Correct answer:'}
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
                ? '\u0130nternet ba\u011flant\u0131n\u0131 kontrol edip yeniden dene.'
                : 'Check your connection and try again.'}
            </Text>
          </View>
        ) : null}

        <Pressable
          accessibilityRole="button"
          disabled={
            selectedIndex === null ||
            submitting
          }
          onPress={
            checked
              ? wrongAnswer
                ? resetQuiz
                : () => {
                    void nextQuestion();
                  }
              : checkAnswer
          }
          style={[
            styles.primaryButton,
            (selectedIndex === null ||
              submitting) &&
              styles.disabled,
          ]}>
          {submitting ? (
            <ActivityIndicator
              color={colors.white}
            />
          ) : (
            <Text style={styles.primaryButtonText}>
              {wrongAnswer
                ? isTr
                  ? 'TESTE BA\u015eTAN BA\u015eLA'
                  : 'RESTART QUIZ'
                : checked
                  ? questionIndex ===
                    LEVEL_SIX_QUIZ.length - 1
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
          )}
        </Pressable>
      </Screen>
    );
  }

  return (
    <Screen bottomPadding={100}>
      <View style={styles.lessonHero}>
        <Text style={styles.eyebrow}>
          {isTr ? 'SEV\u0130YE 6' : 'LEVEL 3'}
        </Text>

        <Text
          style={[
            styles.lessonTitle,
            { color: palette.navy },
          ]}>
          {isTr
            ? 'Gezegen D\u00f6ng\u00fcleri'
            : 'Planetary Cycles'}
        </Text>

        <Text
          style={[
            styles.lessonIntro,
            { color: palette.muted },
          ]}>
          {isTr
            ? 'J\u00fcpiter, Sat\u00fcrn, Ay D\u00fc\u011f\u00fcmleri ve \u00f6nemli ya\u015fam d\u00f6ng\u00fclerinin temel mant\u0131\u011f\u0131n\u0131 \u00f6\u011fren.'
            : 'Learn the basic logic of Jupiter, Saturn, lunar node and other important life cycles.'}
        </Text>
      </View>

      <View style={styles.lessonList}>
        {LEVEL_SIX_LESSONS.map(
          (lesson, index) => (
            <View
              key={lesson.id}
              style={[
                styles.lessonCard,
                {
                  backgroundColor:
                    palette.surface,
                  borderColor:
                    palette.border,
                },
              ]}>
              <View
                style={[
                  styles.lessonNumber,
                  {
                    backgroundColor:
                      palette.sapphireSoft,
                  },
                ]}>
                <Text
                  style={[
                    styles.lessonNumberText,
                    {
                      color:
                        palette.sapphire,
                    },
                  ]}>
                  {index + 1}
                </Text>
              </View>

              <View style={styles.lessonCopy}>
                <Text
                  style={[
                    styles.lessonCardTitle,
                    { color: palette.navy },
                  ]}>
                  {isTr
                    ? lesson.titleTr
                    : lesson.titleEn}
                </Text>

                <Text
                  style={[
                    styles.lessonBody,
                    { color: palette.muted },
                  ]}>
                  {isTr
                    ? lesson.bodyTr
                    : lesson.bodyEn}
                </Text>
              </View>
            </View>
          ),
        )}
      </View>

      <View
        style={[
          styles.testCard,
          {
            backgroundColor:
              palette.sapphireSoft,
            borderColor:
              palette.border,
          },
        ]}>
        <Ionicons
          color={palette.sapphire}
          name="school-outline"
          size={28}
        />

        <View style={styles.testCopy}>
          <Text
            style={[
              styles.testTitle,
              { color: palette.navy },
            ]}>
            {isTr
              ? 'Seviye 6 Testi'
              : 'Level 6 Quiz'}
          </Text>

          <Text
            style={[
              styles.testDescription,
              { color: palette.muted },
            ]}>
            {isTr
              ? '10 sorunun 10\u2019unu do\u011fru yan\u0131tla; +20 Y\u0131ld\u0131z seviye \u00f6d\u00fcl\u00fcn\u00fc, +100 final bonusunu ve G\u00f6ky\u00fcz\u00fc \u00c7\u0131ra\u011f\u0131 rozetini kazan.'
              : 'Answer all 10 correctly to earn 20 Stars, the 100-Star completion bonus and the Sky Apprentice badge.'}
          </Text>
        </View>
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={resetQuiz}
        style={styles.primaryButton}>
        <Text style={styles.primaryButtonText}>
          {isTr
            ? 'TESTE BA\u015eLA'
            : 'START QUIZ'}
        </Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  lessonHero: {
    gap: 8,
  },
  eyebrow: {
    color: colors.sapphire,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1,
  },
  lessonTitle: {
    fontSize: 28,
    fontWeight: '900',
    lineHeight: 34,
  },
  lessonIntro: {
    fontSize: 15,
    lineHeight: 23,
  },
  lessonList: {
    gap: 12,
  },
  lessonCard: {
    alignItems: 'flex-start',
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 12,
    padding: 15,
  },
  lessonNumber: {
    alignItems: 'center',
    borderRadius: 14,
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  lessonNumberText: {
    fontSize: 18,
    fontWeight: '900',
  },
  lessonCopy: {
    flex: 1,
    gap: 5,
  },
  lessonCardTitle: {
    fontSize: 17,
    fontWeight: '900',
  },
  lessonBody: {
    fontSize: 14,
    lineHeight: 22,
  },
  testCard: {
    alignItems: 'center',
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 13,
    padding: 16,
  },
  testCopy: {
    flex: 1,
    gap: 3,
  },
  testTitle: {
    fontSize: 17,
    fontWeight: '900',
  },
  testDescription: {
    fontSize: 13,
    lineHeight: 19,
  },
  quizHeader: {
    gap: 8,
  },
  quizProgress: {
    fontSize: 20,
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
    gap: 16,
    padding: 17,
  },
  question: {
    fontSize: 21,
    fontWeight: '900',
    lineHeight: 29,
  },
  options: {
    gap: 10,
  },
  option: {
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 12,
    padding: 13,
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
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    height: 38,
    justifyContent: 'center',
    width: 38,
  },
  correctLetter: {
    backgroundColor: '#3C8745',
  },
  wrongLetter: {
    backgroundColor: '#A84646',
  },
  optionLetterText: {
    color: '#0C1D3D',
    fontSize: 16,
    fontWeight: '900',
  },
  optionText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '800',
    lineHeight: 21,
  },
  explanation: {
    borderRadius: 17,
    borderWidth: 1,
    gap: 5,
    padding: 15,
  },
  explanationTitle: {
    fontSize: 16,
    fontWeight: '900',
  },
  explanationText: {
    fontSize: 14,
    lineHeight: 21,
  },
  primaryButton: {
    alignItems: 'center',
    backgroundColor: colors.sapphire,
    borderRadius: 17,
    justifyContent: 'center',
    minHeight: 55,
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  primaryButtonText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '900',
  },
  disabled: {
    opacity: 0.45,
  },
  resultCard: {
    alignItems: 'center',
    borderRadius: 22,
    borderWidth: 1,
    gap: 16,
    padding: 24,
  },
  resultTitle: {
    fontSize: 25,
    fontWeight: '900',
    textAlign: 'center',
  },
  resultScore: {
    color: colors.sapphire,
    fontSize: 42,
    fontWeight: '900',
  },
  resultDescription: {
    fontSize: 15,
    lineHeight: 23,
    textAlign: 'center',
  },
});
