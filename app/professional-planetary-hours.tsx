import Ionicons from '@expo/vector-icons/Ionicons';
import * as Location from 'expo-location';
import { useState } from 'react';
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
  getProfessionalPlanetaryHours,
  type ProfessionalPlanetaryHours,
} from '@/features/professional-astrology/api';
import { ApiRequestError } from '@/lib/api';
import { useLocale, usePalette } from '@/localization';

function localDateText() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function deviceTimeZone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Europe/Istanbul';
  } catch {
    return 'Europe/Istanbul';
  }
}

export default function ProfessionalPlanetaryHoursScreen() {
  const { locale, messages } = useLocale();
  const palette = usePalette();
  const { session } = useAuth();
  const m = messages.professionalAstrology;

  const [date, setDate] = useState(localDateText());
  const [latitudeText, setLatitudeText] = useState('');
  const [longitudeText, setLongitudeText] = useState('');
  const [timeZone, setTimeZone] = useState(deviceTimeZone());
  const [result, setResult] = useState<ProfessionalPlanetaryHours | null>(null);
  const [loading, setLoading] = useState(false);
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState('');

  const useCurrentLocation = async () => {
    setError('');
    setLocating(true);

    try {
      const permission = await Location.requestForegroundPermissionsAsync();

      if (permission.status !== 'granted') {
        setError(
          locale === 'tr'
            ? 'Konum izni verilmedi. Enlem ve boylamı elle girebilir veya konum izni verebilirsin.'
            : 'Location permission was not granted. Enter latitude and longitude manually or allow location access.',
        );
        return;
      }

      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      setLatitudeText(position.coords.latitude.toFixed(6));
      setLongitudeText(position.coords.longitude.toFixed(6));
      setTimeZone(deviceTimeZone());
      setResult(null);
    } catch {
      setError(
        locale === 'tr'
          ? 'Konum alınamadı. Konum servisinin açık olduğundan emin olup tekrar dene.'
          : 'Location could not be determined. Make sure location services are enabled and try again.',
      );
    } finally {
      setLocating(false);
    }
  };
  const load = async () => {
    if (!session?.access_token) {
      setError(m.error);
      return;
    }

    const latitude = Number(latitudeText.replace(',', '.'));
    const longitude = Number(longitudeText.replace(',', '.'));

    if (
      !date ||
      !timeZone.trim() ||
      !latitudeText.trim() ||
      !longitudeText.trim() ||
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude) ||
      latitude < -90 ||
      latitude > 90 ||
      longitude < -180 ||
      longitude > 180
    ) {
      setError(
        locale === 'tr'
          ? 'Geçerli tarih, enlem, boylam ve zaman dilimi bilgilerini girmelisin.'
          : 'Enter a valid date, latitude, longitude and time zone.',
      );
      return;
    }

    setLoading(true);
    setError('');

    try {
      setResult(
        await getProfessionalPlanetaryHours(session.access_token, {
          date,
          latitude,
          longitude,
          timeZone: timeZone.trim(),
        }),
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
  };

  const formatTime = (value: string) =>
    new Intl.DateTimeFormat(locale === 'tr' ? 'tr-TR' : 'en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: result?.timezone || timeZone,
    }).format(new Date(value));

  return (
    <Screen bottomPadding={90}>
      <SectionHeader
        eyebrow={m.eyebrow}
        title={m.planetaryHours}
        description={m.planetaryHoursCopy}
      />

      <View
        style={[
          styles.formCard,
          {
            backgroundColor: palette.surface,
            borderColor: palette.border,
          },
        ]}
      >
        <Field
          label={locale === 'tr' ? 'Tarih' : 'Date'}
          value={date}
          onChangeText={setDate}
          placeholder="YYYY-MM-DD"
        />

        <View style={styles.coordinateRow}>
          <View style={styles.coordinateField}>
            <Field
              label={locale === 'tr' ? 'Enlem' : 'Latitude'}
              value={latitudeText}
              onChangeText={setLatitudeText}
              placeholder="37.77"
              keyboardType="decimal-pad"
            />
          </View>

          <View style={styles.coordinateField}>
            <Field
              label={locale === 'tr' ? 'Boylam' : 'Longitude'}
              value={longitudeText}
              onChangeText={setLongitudeText}
              placeholder="29.09"
              keyboardType="decimal-pad"
            />
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          disabled={loading || locating}
          onPress={() => void useCurrentLocation()}
          style={({ pressed }) => [
            styles.secondaryButton,
            { borderColor: palette.sapphire },
            pressed && styles.pressed,
            (loading || locating) && styles.disabled,
          ]}
        >
          {locating ? (
            <ActivityIndicator color={palette.sapphire} size="small" />
          ) : (
            <Ionicons
              color={palette.sapphire}
              name="location-outline"
              size={19}
            />
          )}

          <Text
            style={[
              styles.secondaryButtonText,
              { color: palette.sapphire },
            ]}
          >
            {locating
              ? locale === 'tr'
                ? 'Konum alınıyor...'
                : 'Getting location...'
              : locale === 'tr'
                ? 'Konumumu Kullan'
                : 'Use My Location'}
          </Text>
        </Pressable>
        <Field
          label={locale === 'tr' ? 'Zaman Dilimi' : 'Time Zone'}
          value={timeZone}
          onChangeText={setTimeZone}
          placeholder="Europe/Istanbul"
          autoCapitalize="none"
        />

        <Text style={[styles.helpText, { color: palette.muted }]}>
          {locale === 'tr'
            ? 'Zaman dilimi IANA biçiminde olmalıdır. Örnek: Europe/Istanbul. Enlem, boylam ve zaman dilimi aynı konuma ait olmalıdır.'
            : 'Use an IANA time zone, for example Europe/Istanbul. Latitude, longitude and time zone must refer to the same location.'}
        </Text>

        <Pressable
          accessibilityRole="button"
          disabled={loading}
          onPress={() => void load()}
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && styles.pressed,
            loading && styles.disabled,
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
            name="information-circle-outline"
            size={30}
          />
          <Text style={[styles.messageText, { color: palette.navy }]}>
            {error}
          </Text>
        </View>
      ) : null}

      {!loading && result ? (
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
              {locale === 'tr' ? 'Günün Yöneticisi' : 'Day Ruler'}: {result.dayRuler}
            </Text>

            <Text style={[styles.summaryText, { color: palette.muted }]}>
              {locale === 'tr' ? 'Gün doğumu' : 'Sunrise'}: {formatTime(result.sunrise)}
            </Text>

            <Text style={[styles.summaryText, { color: palette.muted }]}>
              {locale === 'tr' ? 'Gün batımı' : 'Sunset'}: {formatTime(result.sunset)}
            </Text>

            <Text style={[styles.summaryText, { color: palette.muted }]}>
              {locale === 'tr' ? 'Sonraki gün doğumu' : 'Next sunrise'}:{' '}
              {formatTime(result.nextSunrise)}
            </Text>

            <Text style={[styles.metaText, { color: palette.muted }]}>
              {result.latitude.toFixed(4)}, {result.longitude.toFixed(4)} ·{' '}
              {result.timezone}
            </Text>
          </View>

          <View style={styles.list}>
            {result.periods.map((period) => (
              <View
                key={period.number}
                style={[
                  styles.hourCard,
                  {
                    backgroundColor: palette.surface,
                    borderColor: palette.border,
                  },
                ]}
              >
                <View style={styles.hourHeader}>
                  <View style={styles.identity}>
                    <Text style={[styles.symbol, { color: palette.gold }]}>
                      {period.rulerSymbol}
                    </Text>

                    <View style={styles.copy}>
                      <Text style={[styles.rulerName, { color: palette.navy }]}>
                        {period.ruler}
                      </Text>

                      <Text style={[styles.phaseText, { color: palette.sapphire }]}>
                        {period.phase === 'day'
                          ? locale === 'tr'
                            ? 'Gündüz'
                            : 'Day'
                          : locale === 'tr'
                            ? 'Gece'
                            : 'Night'}{' '}
                        · {period.number}
                      </Text>
                    </View>
                  </View>

                  <Text style={[styles.timeRange, { color: palette.navy }]}>
                    {formatTime(period.startsAt)}–{formatTime(period.endsAt)}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </>
      ) : null}
    </Screen>
  );
}

function Field({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType,
  autoCapitalize,
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  keyboardType?: 'default' | 'decimal-pad';
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
}) {
  const palette = usePalette();

  return (
    <View style={styles.field}>
      <Text style={[styles.label, { color: palette.navy }]}>{label}</Text>

      <TextInput
        autoCapitalize={autoCapitalize}
        keyboardType={keyboardType}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={palette.muted}
        value={value}
        style={[
          styles.input,
          {
            borderColor: palette.border,
            color: palette.navy,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  formCard: {
    borderRadius: 18,
    borderWidth: 1,
    gap: 12,
    padding: 15,
  },
  field: {
    gap: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: '900',
  },
  input: {
    borderRadius: 13,
    borderWidth: 1,
    fontSize: 15,
    minHeight: 48,
    paddingHorizontal: 13,
  },
  coordinateRow: {
    flexDirection: 'row',
    gap: 10,
  },
  coordinateField: {
    flex: 1,
  },
  helpText: {
    fontSize: 12,
    lineHeight: 18,
  },
  secondaryButton: {
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    minHeight: 46,
  },
  secondaryButtonText: {
    fontSize: 14,
    fontWeight: '900',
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
  disabled: {
    opacity: 0.55,
  },
  center: {
    alignItems: 'center',
    gap: 12,
    justifyContent: 'center',
    minHeight: 180,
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
    gap: 5,
    padding: 15,
  },
  summaryTitle: {
    fontSize: 17,
    fontWeight: '900',
  },
  summaryText: {
    fontSize: 13,
    lineHeight: 19,
  },
  metaText: {
    fontSize: 12,
    lineHeight: 18,
  },
  list: {
    gap: 8,
  },
  hourCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 13,
  },
  hourHeader: {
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
  symbol: {
    fontSize: 24,
    fontWeight: '800',
  },
  copy: {
    gap: 2,
  },
  rulerName: {
    fontSize: 15,
    fontWeight: '900',
  },
  phaseText: {
    fontSize: 11,
    fontWeight: '800',
  },
  timeRange: {
    fontSize: 14,
    fontWeight: '900',
  },
  pressed: {
    opacity: 0.76,
  },
});