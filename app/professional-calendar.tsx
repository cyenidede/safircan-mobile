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
  getProfessionalAstrologyCalendar,
  currentProfessionalAstrologyYear,
  type ProfessionalAstrologyCalendar,
  type ProfessionalAstrologyCalendarEvent,
} from '@/features/professional-astrology/api';
import { ApiRequestError } from '@/lib/api';
import { useLocale, usePalette } from '@/localization';

function eventIcon(type: ProfessionalAstrologyCalendarEvent['type']) {
  if (type === 'moon_phase') return 'moon-outline' as const;
  if (type === 'eclipse') return 'contrast-outline' as const;
  if (type === 'retrograde_start' || type === 'direct_start') return 'repeat-outline' as const;
  return 'sparkles-outline' as const;
}

export default function ProfessionalCalendarScreen() {
  const { locale, messages } = useLocale();
  const palette = usePalette();
  const { session } = useAuth();
  const m = messages.professionalAstrology;

  const currentYear = currentProfessionalAstrologyYear();
  const [yearText, setYearText] = useState(String(currentYear));
  const [calendar, setCalendar] =
    useState<ProfessionalAstrologyCalendar | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(
    async (requestedYear?: number) => {
      if (!session?.access_token) {
        setError(m.error);
        setLoading(false);
        return;
      }

      const year = requestedYear ?? Number(yearText);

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
          await getProfessionalAstrologyCalendar(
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

  const eventTypeLabel = (type: ProfessionalAstrologyCalendarEvent['type']) => {
    if (locale === 'tr') {
      if (type === 'moon_phase') return 'Ay Fazı';
      if (type === 'retrograde_start') return 'Retro Başlangıcı';
      if (type === 'direct_start') return 'Direkt Dönüş';
      if (type === 'eclipse') return 'Tutulma';
      if (type === 'void_moon_start') return 'Ay Boşlukta Başlangıcı';
      return 'Ay Boşlukta Bitişi';
    }

    if (type === 'moon_phase') return 'Moon Phase';
    if (type === 'retrograde_start') return 'Retrograde Start';
    if (type === 'direct_start') return 'Direct Station';
    if (type === 'eclipse') return 'Eclipse';
    if (type === 'void_moon_start') return 'Void Moon Start';
    return 'Void Moon End';
  };

  return (
    <Screen bottomPadding={90}>
      <SectionHeader
        eyebrow={m.eyebrow}
        title={m.calendar}
        description={m.calendarCopy}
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
              {calendar.events.map((event, index) => (
                <View
                  key={`${event.type}-${event.instant}-${index}`}
                  style={[
                    styles.eventCard,
                    {
                      backgroundColor: palette.surface,
                      borderColor: palette.border,
                    },
                  ]}
                >
                  <View style={styles.eventHeader}>
                    <View
                      style={[
                        styles.iconWrap,
                        { backgroundColor: palette.sapphireSoft },
                      ]}
                    >
                      <Ionicons
                        color={palette.sapphire}
                        name={eventIcon(event.type)}
                        size={22}
                      />
                    </View>

                    <View style={styles.copy}>
                      <Text style={[styles.typeLabel, { color: palette.sapphire }]}>
                        {eventTypeLabel(event.type)}
                      </Text>

                      <Text style={[styles.eventTitle, { color: palette.navy }]}>
                        {event.title}
                      </Text>
                    </View>
                  </View>

                  <Text style={[styles.dateText, { color: palette.navy }]}>
                    {formatDateTime(event.instant)}
                  </Text>

                  {event.subtitle ? (
                    <Text style={[styles.subtitle, { color: palette.muted }]}>
                      {event.subtitle}
                    </Text>
                  ) : null}

                  {event.sign ? (
                    <Text style={[styles.positionText, { color: palette.muted }]}>
                      {event.degree !== null ? `${event.degree}° ` : ''}
                      {event.minute !== null ? `${event.minute}' ` : ''}
                      {event.sign}
                    </Text>
                  ) : null}
                </View>
              ))}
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
    gap: 8,
    padding: 14,
  },
  eventHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  iconWrap: {
    alignItems: 'center',
    borderRadius: 14,
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  copy: {
    flex: 1,
    gap: 2,
  },
  typeLabel: {
    fontSize: 11,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: '900',
  },
  dateText: {
    fontSize: 14,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 19,
  },
  positionText: {
    fontSize: 13,
    lineHeight: 19,
  },
  pressed: {
    opacity: 0.76,
  },
});