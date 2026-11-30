import Ionicons from '@expo/vector-icons/Ionicons';
import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { Screen } from '@/components/Screen';
import { SectionHeader } from '@/components/SectionHeader';
import { colors } from '@/constants/theme';
import { useAuth } from '@/features/auth/AuthProvider';
import {
  getProfessionalRetrogradeCalendar,
  currentProfessionalAstrologyYear,
  type ProfessionalRetrogradeCalendar,
} from '@/features/professional-astrology/api';
import { ApiRequestError } from '@/lib/api';
import { useLocale, usePalette } from '@/localization';

export default function ProfessionalRetroScreen() {
  const { locale, messages } = useLocale();
  const palette = usePalette();
  const { session } = useAuth();
  const m = messages.professionalAstrology;

  const currentYear = currentProfessionalAstrologyYear();
  const [yearText, setYearText] = useState(String(currentYear));
  const [calendar, setCalendar] =
    useState<ProfessionalRetrogradeCalendar | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(
    async (requestedYear?: number) => {
      if (!session?.access_token) {
        setError(m.error);
        setLoading(false);
        return;
      }

      const year =
        requestedYear ??
        Number(yearText);

      if (!Number.isInteger(year) || year < 1900 || year > 2100) {
        setError(
          locale === 'tr'
            ? '1900 ile 2100 arasında geçerli bir yıl girmelisin.'
            : 'Enter a valid year between 1900 and 2100.',
        );
        setLoading(false);
        return;
      }

      setLoading(true);
      setError('');

      try {
        setCalendar(
          await getProfessionalRetrogradeCalendar(
            session.access_token,
            year,
          ),
        );
      } catch (cause) {
        if (cause instanceof ApiRequestError && cause.kind === 'unauthorized') {
          setError(m.signInRequired);
        } else if (cause instanceof ApiRequestError && cause.kind === 'forbidden') {
          setError(m.premiumError);
        } else {
          setError(m.error);
        }
      } finally {
        setLoading(false);
      }
    },
    [locale, m.error, m.premiumError, m.signInRequired, session?.access_token, yearText],
  );

  useEffect(() => {
    void load(currentYear);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const formatDateTime = (value: string) =>
    new Intl.DateTimeFormat(locale === 'tr' ? 'tr-TR' : 'en-US', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: calendar?.timezone || 'Europe/Istanbul',
    }).format(new Date(value));

  return (
    <Screen bottomPadding={90}>
      <SectionHeader
        eyebrow={m.eyebrow}
        title={m.retro}
        description={m.retroCopy}
      />

      <View
        style={[
          styles.filterCard,
          {
            backgroundColor: palette.surface,
            borderColor: palette.border,
          },
        ]}
      >
        <Text style={[styles.label, { color: palette.navy }]}>
          {m.year}
        </Text>

        <TextInput
          keyboardType="number-pad"
          maxLength={4}
          onChangeText={setYearText}
          value={yearText}
          style={[
            styles.input,
            {
              borderColor: palette.border,
              color: palette.navy,
            },
          ]}
        />

        <Pressable
          accessibilityRole="button"
          onPress={() => void load()}
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.primaryButtonText}>{m.load}</Text>
        </Pressable>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator color={palette.sapphire} size="large" />
          <Text style={[styles.muted, { color: palette.muted }]}>
            {messages.common.loading}
          </Text>
        </View>
      ) : null}

      {!loading && error ? (
        <View
          style={[
            styles.messageCard,
            {
              backgroundColor: palette.surface,
              borderColor: palette.border,
            },
          ]}
        >
          <Ionicons
            color={palette.sapphire}
            name="cloud-offline-outline"
            size={30}
          />
          <Text style={[styles.messageText, { color: palette.navy }]}>
            {error}
          </Text>
        </View>
      ) : null}

      {!loading && calendar ? (
        <>
          <View
            style={[
              styles.summaryCard,
              {
                backgroundColor: palette.surface,
                borderColor: palette.border,
              },
            ]}
          >
            <Text style={[styles.summaryTitle, { color: palette.navy }]}>
              {calendar.year}
            </Text>

            <Text style={[styles.metaText, { color: palette.muted }]}>
              {calendar.timezone} · {calendar.calculationVersion}
            </Text>
          </View>

          {calendar.events.length ? (
            <View style={styles.list}>
              {calendar.events.map((event, index) => {
                const isRetro = event.type === 'retrograde_start';

                return (
                  <View
                    key={`${event.planet}-${event.instant}-${index}`}
                    style={[
                      styles.eventCard,
                      {
                        backgroundColor: palette.surface,
                        borderColor: palette.border,
                      },
                    ]}
                  >
                    <View style={styles.eventHeader}>
                      <View style={styles.planetIdentity}>
                        <Text style={[styles.symbol, { color: palette.gold }]}>
                          {event.symbol}
                        </Text>

                        <Text style={[styles.planetName, { color: palette.navy }]}>
                          {event.planet}
                        </Text>
                      </View>

                      <View
                        style={[
                          styles.badge,
                          {
                            backgroundColor: isRetro
                              ? palette.sapphireSoft
                              : palette.surface,
                            borderColor: palette.border,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.badgeText,
                            {
                              color: isRetro
                                ? palette.sapphire
                                : palette.muted,
                            },
                          ]}
                        >
                          {isRetro
                            ? locale === 'tr'
                              ? 'Retro Başlıyor'
                              : 'Retrograde Starts'
                            : locale === 'tr'
                              ? 'Direkt Dönüş'
                              : 'Direct Station'}
                        </Text>
                      </View>
                    </View>

                    <Text style={[styles.dateText, { color: palette.navy }]}>
                      {formatDateTime(event.instant)}
                    </Text>

                    <Text style={[styles.positionText, { color: palette.muted }]}>
                      {event.degree}° {event.minute}' {event.sign}
                    </Text>
                  </View>
                );
              })}
            </View>
          ) : (
            <Text style={[styles.muted, { color: palette.muted }]}>
              {m.noData}
            </Text>
          )}
        </>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  filterCard: {
    borderRadius: 18,
    borderWidth: 1,
    gap: 10,
    padding: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: '900',
  },
  input: {
    borderRadius: 13,
    borderWidth: 1,
    fontSize: 16,
    minHeight: 48,
    paddingHorizontal: 14,
  },
  primaryButton: {
    alignItems: 'center',
    backgroundColor: colors.sapphire,
    borderRadius: 14,
    justifyContent: 'center',
    minHeight: 50,
  },
  primaryButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '900',
  },
  center: {
    alignItems: 'center',
    gap: 12,
    justifyContent: 'center',
    minHeight: 220,
  },
  muted: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
  messageCard: {
    alignItems: 'center',
    borderRadius: 20,
    borderWidth: 1,
    gap: 12,
    padding: 22,
  },
  messageText: {
    fontSize: 16,
    fontWeight: '800',
    lineHeight: 23,
    textAlign: 'center',
  },
  summaryCard: {
    borderRadius: 18,
    borderWidth: 1,
    gap: 4,
    padding: 15,
  },
  summaryTitle: {
    fontSize: 23,
    fontWeight: '900',
  },
  metaText: {
    fontSize: 12,
    lineHeight: 18,
  },
  list: {
    gap: 9,
  },
  eventCard: {
    borderRadius: 17,
    borderWidth: 1,
    gap: 7,
    padding: 14,
  },
  eventHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'space-between',
  },
  planetIdentity: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 9,
  },
  symbol: {
    fontSize: 25,
    fontWeight: '800',
  },
  planetName: {
    fontSize: 16,
    fontWeight: '900',
  },
  badge: {
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '900',
  },
  dateText: {
    fontSize: 16,
    fontWeight: '800',
  },
  positionText: {
    fontSize: 13,
    lineHeight: 19,
  },
  pressed: {
    opacity: 0.76,
  },
});