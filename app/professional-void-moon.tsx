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
  getProfessionalVoidMoonCalendar,
  currentProfessionalAstrologyYear,
  type ProfessionalVoidMoonCalendar,
} from '@/features/professional-astrology/api';
import { ApiRequestError } from '@/lib/api';
import { useLocale, usePalette } from '@/localization';

export default function ProfessionalVoidMoonScreen() {
  const { locale, messages } = useLocale();
  const palette = usePalette();
  const { session } = useAuth();
  const m = messages.professionalAstrology;

  const currentYear = currentProfessionalAstrologyYear();
  const [yearText, setYearText] = useState(String(currentYear));
  const [calendar, setCalendar] =
    useState<ProfessionalVoidMoonCalendar | null>(null);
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
          await getProfessionalVoidMoonCalendar(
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

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const remaining = minutes % 60;

    if (locale === 'tr') {
      return `${hours} sa ${remaining} dk`;
    }

    return `${hours}h ${remaining}m`;
  };

  return (
    <Screen bottomPadding={90}>
      <SectionHeader
        eyebrow={m.eyebrow}
        title={m.voidMoon}
        description={m.voidMoonCopy}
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
              styles.methodCard,
              {
                backgroundColor: palette.sapphireSoft,
                borderColor: palette.border,
              },
            ]}
          >
            <Ionicons
              color={palette.sapphire}
              name="information-circle-outline"
              size={22}
            />
            <View style={styles.methodCopy}>
              <Text style={[styles.methodTitle, { color: palette.navy }]}>
                {calendar.year} · {calendar.timezone}
              </Text>

              <Text style={[styles.methodText, { color: palette.muted }]}>
                {calendar.methodology}
              </Text>
            </View>
          </View>

          {calendar.periods.length ? (
            <View style={styles.list}>
              {calendar.periods.map((period, index) => (
                <View
                  key={`${period.startsAt}-${period.endsAt}-${index}`}
                  style={[
                    styles.periodCard,
                    {
                      backgroundColor: palette.surface,
                      borderColor: palette.border,
                    },
                  ]}
                >
                  <View style={styles.periodHeader}>
                    <View style={styles.identity}>
                      <Ionicons
                        color={palette.gold}
                        name="moon-outline"
                        size={24}
                      />

                      <Text style={[styles.signTitle, { color: palette.navy }]}>
                        {period.moonSign} → {period.ingressSign}
                      </Text>
                    </View>

                    <View
                      style={[
                        styles.durationBadge,
                        { backgroundColor: palette.sapphireSoft },
                      ]}
                    >
                      <Text
                        style={[
                          styles.durationText,
                          { color: palette.sapphire },
                        ]}
                      >
                        {formatDuration(period.durationMinutes)}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.timeBlock}>
                    <Text style={[styles.timeLabel, { color: palette.muted }]}>
                      {locale === 'tr' ? 'Başlangıç' : 'Starts'}
                    </Text>
                    <Text style={[styles.timeValue, { color: palette.navy }]}>
                      {formatDateTime(period.startsAt)}
                    </Text>
                  </View>

                  <View style={styles.timeBlock}>
                    <Text style={[styles.timeLabel, { color: palette.muted }]}>
                      {locale === 'tr' ? 'Bitiş' : 'Ends'}
                    </Text>
                    <Text style={[styles.timeValue, { color: palette.navy }]}>
                      {formatDateTime(period.endsAt)}
                    </Text>
                  </View>

                  {period.lastAspect ? (
                    <View
                      style={[
                        styles.aspectBox,
                        { borderColor: palette.border },
                      ]}
                    >
                      <Text style={[styles.aspectLabel, { color: palette.muted }]}>
                        {locale === 'tr' ? 'Son majör açı' : 'Final major aspect'}
                      </Text>

                      <Text style={[styles.aspectText, { color: palette.navy }]}>
                        ☽ {period.lastAspect.aspectSymbol}{' '}
                        {period.lastAspect.planetSymbol}{' '}
                        {period.lastAspect.planet} · {period.lastAspect.type}
                      </Text>

                      <Text style={[styles.metaText, { color: palette.muted }]}>
                        {formatDateTime(period.lastAspect.exactAt)}
                      </Text>
                    </View>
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
  methodCard: {
    alignItems: 'flex-start',
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 10,
    padding: 15,
  },
  methodCopy: {
    flex: 1,
    gap: 4,
  },
  methodTitle: {
    fontSize: 15,
    fontWeight: '900',
  },
  methodText: {
    fontSize: 12,
    lineHeight: 18,
  },
  list: {
    gap: 9,
  },
  periodCard: {
    borderRadius: 17,
    borderWidth: 1,
    gap: 10,
    padding: 14,
  },
  periodHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'space-between',
  },
  identity: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 9,
  },
  signTitle: {
    fontSize: 16,
    fontWeight: '900',
  },
  durationBadge: {
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  durationText: {
    fontSize: 11,
    fontWeight: '900',
  },
  timeBlock: {
    gap: 2,
  },
  timeLabel: {
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  timeValue: {
    fontSize: 14,
    fontWeight: '800',
  },
  aspectBox: {
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: 4,
    paddingTop: 9,
  },
  aspectLabel: {
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  aspectText: {
    fontSize: 14,
    fontWeight: '900',
  },
  metaText: {
    fontSize: 12,
    lineHeight: 18,
  },
  pressed: {
    opacity: 0.76,
  },
});