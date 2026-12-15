import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { colors } from '@/constants/theme';
import { getMoonCalendar, type MoonCalendarResponse } from './api/moon-calendar';
import { localizeZodiacSignForLocale } from './zodiac';
import { useLocale, usePalette } from '@/localization';
import { useAuth } from '@/features/auth/AuthProvider';
import { completeDirectSafirTask } from '@/features/tasks/api';
import { useEntitlements } from '@/features/premium/EntitlementProvider';

const TIME_ZONE = 'Europe/Istanbul';

function currentMonth() {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE, year: 'numeric', month: '2-digit' }).formatToParts(new Date());
  return `${parts.find((part) => part.type === 'year')?.value}-${parts.find((part) => part.type === 'month')?.value}`;
}

function moveMonth(month: string, amount: number) {
  const [year, monthNumber] = month.split('-').map(Number);
  const date = new Date(Date.UTC(year, monthNumber - 1 + amount, 1, 12));
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}`;
}

function monthTitle(month: string, locale: string) {
  return new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric', timeZone: TIME_ZONE }).format(new Date(`${month}-15T12:00:00+03:00`));
}

function phaseDate(instant: string, locale: string) {
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: TIME_ZONE }).format(new Date(instant));
}
function localClock(instant: string, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: TIME_ZONE,
  }).format(new Date(instant));
}

export function MoonCalendarExperience() {
  const {locale,messages}=useLocale(); const palette=usePalette(); const m=messages.moonCalendar; const intlLocale=locale==='tr'?'tr-TR':'en-US';
  const { session } = useAuth();
  const router = useRouter();
  const {
    hasEntitlement,
    loading: entitlementLoading,
  } = useEntitlements();
  const hasPremium =
    hasEntitlement('safircan_premium');
  const phaseLabel=(value:string)=>{const v=value.toLocaleLowerCase('tr-TR').replaceAll(' ','');if(v.includes('yeni'))return m.newMoon;if(v.includes('büyüyenhilal'))return m.waxingCrescent;if(v.includes('ilkdördün'))return m.firstQuarter;if(v.includes('büyüyenşişkin'))return m.waxingGibbous;if(v.includes('dolu'))return m.fullMoon;if(v.includes('küçülenşişkin'))return m.waningGibbous;if(v.includes('sondördün'))return m.lastQuarter;if(v.includes('küçülenhilal'))return m.waningCrescent;return value;};
  const meaningLabel=(value:string)=>{if(locale==='tr')return value;const v=value.toLocaleLowerCase('tr-TR');if(v.includes('bırakma')||v.includes('sadeleşme'))return m.releaseMeaning;if(v.includes('yeni niyet')||v.includes('başlangıç'))return m.newMeaning;if(v.includes('harekete geç')||v.includes('somutlaştır'))return m.actionMeaning;return value;};
  const [month, setMonth] = useState(currentMonth);
  const [result, setResult] = useState<MoonCalendarResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [mode, setMode] =
    useState<'normal' | 'professional'>('normal');
  const [latitude, setLatitude] =
    useState<number | null>(null);
  const [longitude, setLongitude] =
    useState<number | null>(null);
  const [locating, setLocating] =
    useState(false);
  const [locationError, setLocationError] =
    useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError(false);

    try {
      const professional =
        mode === 'professional' &&
        hasPremium &&
        Boolean(session?.access_token);

      const nextResult =
        await getMoonCalendar(
          month,
          professional
            ? {
                professional: true,
                accessToken:
                  session?.access_token,
                ...(latitude !== null &&
                longitude !== null
                  ? {
                      latitude,
                      longitude,
                    }
                  : {}),
              }
            : undefined,
        );

      setResult(nextResult);

      if (session?.access_token) {
        void completeDirectSafirTask(
          session.access_token,
          'moon_center_explore',
        ).catch(() => undefined);
      }
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [
    hasPremium,
    latitude,
    longitude,
    mode,
    month,
    session?.access_token,
  ]);

  useEffect(() => { void load(); }, [load]);

  const selectProfessional = () => {
    if (entitlementLoading) return;

    if (!hasPremium) {
      router.push(
        '/premium?selectedFeature=Ay%20Merkezi%20Profesyonel',
      );
      return;
    }

    setMode('professional');
  };

  const useCurrentLocation = async () => {
    if (!hasPremium) {
      router.push(
        '/premium?selectedFeature=Ay%20Merkezi%20Profesyonel',
      );
      return;
    }

    setLocationError('');
    setLocating(true);

    try {
      const permission =
        await Location.requestForegroundPermissionsAsync();

      if (permission.status !== 'granted') {
        setLocationError(
          locale === 'tr'
            ? 'Konum izni verilmedi. Ay doğuş ve batış saatleri için konum izni gereklidir.'
            : 'Location permission is required for moonrise and moonset times.',
        );
        return;
      }

      const position =
        await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });

      setLatitude(
        position.coords.latitude,
      );

      setLongitude(
        position.coords.longitude,
      );
    } catch {
      setLocationError(
        locale === 'tr'
          ? 'Konum alınamadı. Konum servisinin açık olduğundan emin olup tekrar dene.'
          : 'Location could not be determined. Check location services and try again.',
      );
    } finally {
      setLocating(false);
    }
  };

  return <Screen>
    <View style={styles.hero}>
      <Text style={styles.eyebrow}>{m.eyebrow}</Text>
      <Text style={[styles.title,{color:palette.navy}]}>{m.title}</Text>
      <Text style={[styles.description,{color:palette.muted}]}>{m.description}</Text>
    </View>
    <View style={[
      styles.modeSwitch,
      {
        backgroundColor: palette.surface,
        borderColor: palette.border,
      },
    ]}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{
          selected: mode === 'normal',
        }}
        onPress={() => setMode('normal')}
        style={[
          styles.modeButton,
          mode === 'normal' &&
            styles.modeButtonActive,
        ]}
      >
        <Text style={[
          styles.modeButtonText,
          mode === 'normal' &&
            styles.modeButtonTextActive,
        ]}>
          Normal
        </Text>
      </Pressable>

      <Pressable
        accessibilityRole="button"
        accessibilityState={{
          selected: mode === 'professional',
        }}
        onPress={selectProfessional}
        style={[
          styles.modeButton,
          mode === 'professional' &&
            styles.modeButtonActive,
        ]}
      >
        <Text style={[
          styles.modeButtonText,
          mode === 'professional' &&
            styles.modeButtonTextActive,
        ]}>
          {locale === 'tr'
            ? 'Profesyonel · Premium'
            : 'Professional · Premium'}
        </Text>
      </Pressable>
    </View>

    <View style={styles.navigation}>
      <MonthButton label={`‹ ${m.previous}`} onPress={() => setMonth((value) => moveMonth(value, -1))} />
      <Text style={[styles.monthTitle,{color:palette.navy}]}>{monthTitle(month,intlLocale)}</Text>
      <MonthButton label={`${m.next} ›`} onPress={() => setMonth((value) => moveMonth(value, 1))} />
    </View>
    {loading ? <View style={[styles.stateCard,{backgroundColor:palette.surface,borderColor:palette.border}]}><ActivityIndicator color={palette.sapphire} size="large" /><Text style={[styles.stateText,{color:palette.muted}]}>{m.loading}</Text></View> : null}
    {error ? <View style={[styles.stateCard,{backgroundColor:palette.surface,borderColor:palette.border}]}><Text style={[styles.stateTitle,{color:palette.navy}]}>{m.error}</Text><Text style={[styles.stateText,{color:palette.muted}]}>{messages.common.error}</Text><Pressable accessibilityRole="button" onPress={() => void load()} style={styles.retry}><Text style={styles.retryText}>{m.retry}</Text></Pressable></View> : null}
    {!loading && !error && result ? <>
      {month === currentMonth() ? <View style={styles.todayCard}>
        <Text style={styles.todayEyebrow}>{m.today}</Text>
        <Text style={styles.todayPhase}>{phaseLabel(result.calendar.today.phase)}</Text>
        <Text style={styles.todayLine}>{m.moonSign}: {localizeZodiacSignForLocale(result.calendar.today.sign,locale)}</Text>
        <Text style={styles.todayLine}>{m.illumination}: %{result.calendar.today.illumination}</Text>
        {result.calendar.today.nextPhase ? <Text style={styles.nextPhase}>{m.nextPhase}: {phaseLabel(result.calendar.today.nextPhase.label)} · {result.calendar.today.nextPhase.daysRemaining} {m.days}</Text> : null}
      </View> : null}
      {mode === 'professional' &&
      result.professional ? (
        <View style={styles.professionalSection}>
          <View style={[
            styles.professionalHeader,
            {
              backgroundColor: palette.surface,
              borderColor: palette.border,
            },
          ]}>
            <Text style={[
              styles.professionalTitle,
              { color: palette.navy },
            ]}>
              {locale === 'tr'
                ? 'Profesyonel Ay Verileri'
                : 'Professional Moon Data'}
            </Text>

            <Text style={[
              styles.professionalDescription,
              { color: palette.muted },
            ]}>
              {locale === 'tr'
                ? 'Astronomik Ay verileri gerçek zamanlı hesaplanır.'
                : 'Astronomical Moon data is calculated in real time.'}
            </Text>
          </View>

          <View style={styles.professionalGrid}>
            <DataCard
              label={
                locale === 'tr'
                  ? 'Ay Burcu ve Derecesi'
                  : 'Moon Sign & Degree'
              }
              value={`${localizeZodiacSignForLocale(
                result.calendar.today.sign,
                locale,
              )} ${result.professional.degreeInSign.toFixed(2)}°`}
            />

            <DataCard
              label={
                locale === 'tr'
                  ? 'Ekliptik Boylam'
                  : 'Ecliptic Longitude'
              }
              value={`${result.professional.longitude.toFixed(2)}°`}
            />

            <DataCard
              label={
                locale === 'tr'
                  ? 'Ay Yaşı'
                  : 'Moon Age'
              }
              value={`${result.professional.moonAgeDays.toFixed(2)} ${
                locale === 'tr' ? 'gün' : 'days'
              }`}
            />

            <DataCard
              label={
                locale === 'tr'
                  ? 'Dünya’ya Uzaklık'
                  : 'Distance from Earth'
              }
              value={`${result.professional.distanceKm.toLocaleString(
                intlLocale,
              )} km`}
            />

            <DataCard
              label={
                locale === 'tr'
                  ? 'Hareket Hızı'
                  : 'Angular Speed'
              }
              value={`${result.professional.angularSpeedDegPerDay.toFixed(
                2,
              )}°/${locale === 'tr' ? 'gün' : 'day'}`}
            />

            <DataCard
              label={
                locale === 'tr'
                  ? 'Synodik Dönem'
                  : 'Synodic Period'
              }
              value={`${result.professional.synodicPeriodDays.toFixed(
                5,
              )} ${locale === 'tr' ? 'gün' : 'days'}`}
            />

            <DataCard
              label={
                locale === 'tr'
                  ? 'Jülyen Tarih'
                  : 'Julian Date'
              }
              value={result.professional.julianDate.toFixed(5)}
            />

            <DataCard
              label={
                locale === 'tr'
                  ? 'Lunasyon Numarası'
                  : 'Lunation Number'
              }
              value={String(
                result.professional.lunationNumber,
              )}
            />
          </View>

          <View style={[
            styles.locationCard,
            {
              backgroundColor: palette.surface,
              borderColor: palette.border,
            },
          ]}>
            <Text style={[
              styles.locationTitle,
              { color: palette.navy },
            ]}>
              {locale === 'tr'
                ? 'Ay Doğuş / Batış'
                : 'Moonrise / Moonset'}
            </Text>

            {latitude !== null &&
            longitude !== null ? (
              <>
                <View style={styles.riseSetRow}>
                  <View style={styles.riseSetItem}>
                    <Text style={[
                      styles.riseSetLabel,
                      { color: palette.muted },
                    ]}>
                      {locale === 'tr'
                        ? 'Doğuş'
                        : 'Rise'}
                    </Text>
                    <Text style={[
                      styles.riseSetValue,
                      { color: palette.navy },
                    ]}>
                      {result.professional.rise
                        ? localClock(
                            result.professional.rise,
                            intlLocale,
                          )
                        : '—'}
                    </Text>
                  </View>

                  <View style={styles.riseSetItem}>
                    <Text style={[
                      styles.riseSetLabel,
                      { color: palette.muted },
                    ]}>
                      {locale === 'tr'
                        ? 'Batış'
                        : 'Set'}
                    </Text>
                    <Text style={[
                      styles.riseSetValue,
                      { color: palette.navy },
                    ]}>
                      {result.professional.set
                        ? localClock(
                            result.professional.set,
                            intlLocale,
                          )
                        : '—'}
                    </Text>
                  </View>
                </View>

                <Text style={[
                  styles.locationHint,
                  { color: palette.muted },
                ]}>
                  {locale === 'tr'
                    ? 'Saatler mevcut konumuna göre hesaplanır. Konum kaydedilmez.'
                    : 'Times are calculated from your current location. Location is not stored.'}
                </Text>
              </>
            ) : (
              <>
                <Text style={[
                  styles.locationHint,
                  { color: palette.muted },
                ]}>
                  {locale === 'tr'
                    ? 'Ay doğuş ve batış saatleri için konum gerekir. Diğer profesyonel veriler konum gerektirmez.'
                    : 'Location is required only for moonrise and moonset. Other professional data does not require it.'}
                </Text>

                <Pressable
                  accessibilityRole="button"
                  disabled={locating}
                  onPress={() =>
                    void useCurrentLocation()
                  }
                  style={[
                    styles.locationButton,
                    locating && styles.disabled,
                  ]}
                >
                  {locating ? (
                    <ActivityIndicator
                      color={colors.white}
                    />
                  ) : (
                    <Text
                      style={styles.locationButtonText}
                    >
                      {locale === 'tr'
                        ? 'KONUMUMU KULLAN'
                        : 'USE MY LOCATION'}
                    </Text>
                  )}
                </Pressable>
              </>
            )}

            {locationError ? (
              <Text style={styles.locationError}>
                {locationError}
              </Text>
            ) : null}
          </View>
        </View>
      ) : null}

      <View style={styles.list}>
        {result.calendar.phases.map((phase) => <View key={`${phase.id}-${phase.instant}`} style={[styles.phaseCard,{backgroundColor:palette.surface,borderColor:palette.border}]}>
          <Text style={styles.phaseDate}>{phaseDate(phase.instant,intlLocale)}</Text>
          <Text style={[styles.phaseTitle,{color:palette.navy}]}>{phaseLabel(phase.label)}</Text>
          <Text style={styles.phaseSign}>{m.moonSign}: {localizeZodiacSignForLocale(phase.sign,locale)}</Text>
          <Text style={[styles.phaseMeaning,{color:palette.muted}]}>{meaningLabel(phase.meaning)}</Text>
        </View>)}
      </View>
    </> : null}
  </Screen>;
}

function DataCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  const palette = usePalette();

  return (
    <View
      style={[
        styles.dataCard,
        {
          backgroundColor: palette.surface,
          borderColor: palette.border,
        },
      ]}
    >
      <Text style={[
        styles.dataLabel,
        { color: palette.muted },
      ]}>
        {label}
      </Text>

      <Text style={[
        styles.dataValue,
        { color: palette.navy },
      ]}>
        {value}
      </Text>
    </View>
  );
}

function MonthButton({ label, onPress }: { label: string; onPress: () => void }) {
  const palette=usePalette(); return <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [styles.monthButton,{borderColor:palette.border}, pressed && styles.pressed]}><Text numberOfLines={1} style={styles.monthButtonText}>{label}</Text></Pressable>;
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center', gap: 9, paddingTop: 4 },
  modeSwitch: { borderRadius: 16, borderWidth: 1, flexDirection: 'row', padding: 4 },
  modeButton: { alignItems: 'center', borderRadius: 12, flex: 1, justifyContent: 'center', minHeight: 44, paddingHorizontal: 8 },
  modeButtonActive: { backgroundColor: colors.sapphire },
  modeButtonText: { color: colors.sapphire, fontSize: 13, fontWeight: '800', textAlign: 'center' },
  modeButtonTextActive: { color: colors.white },
  professionalSection: { gap: 12 },
  professionalHeader: { borderRadius: 18, borderWidth: 1, gap: 5, padding: 16 },
  professionalTitle: { fontSize: 21, fontWeight: '800', lineHeight: 27 },
  professionalDescription: { fontSize: 14, lineHeight: 21 },
  professionalGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  dataCard: { borderRadius: 16, borderWidth: 1, flexBasis: '47%', flexGrow: 1, gap: 5, minHeight: 88, padding: 14 },
  dataLabel: { fontSize: 12, fontWeight: '700', lineHeight: 17 },
  dataValue: { fontSize: 17, fontWeight: '800', lineHeight: 23 },
  locationCard: { borderRadius: 18, borderWidth: 1, gap: 12, padding: 16 },
  locationTitle: { fontSize: 19, fontWeight: '800', lineHeight: 25 },
  locationHint: { fontSize: 14, lineHeight: 21 },
  locationButton: { alignItems: 'center', backgroundColor: colors.sapphire, borderRadius: 14, justifyContent: 'center', minHeight: 50, paddingHorizontal: 16 },
  locationButtonText: { color: colors.white, fontSize: 14, fontWeight: '900', letterSpacing: 0.4 },
  locationError: { color: '#B42318', fontSize: 13, lineHeight: 19 },
  riseSetRow: { flexDirection: 'row', gap: 10 },
  riseSetItem: { flex: 1, gap: 3 },
  riseSetLabel: { fontSize: 12, fontWeight: '700' },
  riseSetValue: { fontSize: 22, fontWeight: '800' },
  disabled: { opacity: 0.55 },
  eyebrow: { color: colors.sapphire, fontSize: 12, fontWeight: '800', letterSpacing: 1.1 },
  title: { color: colors.navy, fontSize: 30, fontWeight: '800', lineHeight: 36, textAlign: 'center' },
  description: { color: colors.muted, fontSize: 16, lineHeight: 24, maxWidth: 390, textAlign: 'center' },
  navigation: { alignItems: 'center', flexDirection: 'row', gap: 8, justifyContent: 'space-between' },
  monthButton: { alignItems: 'center', borderColor: colors.border, borderRadius: 14, borderWidth: 1, flexShrink: 0, justifyContent: 'center', minHeight: 44, paddingHorizontal: 11 },
  monthButtonText: { color: colors.sapphire, fontSize: 13, fontWeight: '800' },
  monthTitle: { color: colors.navy, flex: 1, fontSize: 17, fontWeight: '800', lineHeight: 22, textAlign: 'center', textTransform: 'capitalize' },
  stateCard: { alignItems: 'center', backgroundColor: colors.surface, borderColor: colors.border, borderRadius: 20, borderWidth: 1, gap: 12, padding: 22 },
  stateTitle: { color: colors.navy, fontSize: 18, fontWeight: '800', lineHeight: 24, textAlign: 'center' },
  stateText: { color: colors.muted, fontSize: 15, lineHeight: 22, textAlign: 'center' },
  retry: { backgroundColor: colors.sapphire, borderRadius: 14, minHeight: 48, paddingHorizontal: 20, justifyContent: 'center' },
  retryText: { color: colors.white, fontSize: 14, fontWeight: '800' },
  todayCard: { alignItems: 'center', backgroundColor: colors.sapphire, borderRadius: 22, gap: 7, padding: 20 },
  todayEyebrow: { color: '#DCEAF8', fontSize: 12, fontWeight: '900', letterSpacing: 1 },
  todayPhase: { color: colors.white, fontSize: 24, fontWeight: '800', lineHeight: 30 },
  todayLine: { color: colors.white, fontSize: 15, fontWeight: '700', lineHeight: 21 },
  nextPhase: { color: '#E7EFF9', fontSize: 14, lineHeight: 20, marginTop: 4, textAlign: 'center' },
  list: { gap: 11 },
  phaseCard: { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: 18, borderWidth: 1, gap: 6, padding: 17 },
  phaseDate: { color: colors.sapphire, fontSize: 13, fontWeight: '800', lineHeight: 19, textTransform: 'capitalize' },
  phaseTitle: { color: colors.navy, fontSize: 21, fontWeight: '800', lineHeight: 27 },
  phaseSign: { color: colors.gold, fontSize: 15, fontWeight: '800', lineHeight: 21 },
  phaseMeaning: { color: colors.muted, fontSize: 15, lineHeight: 22 },
  pressed: { opacity: 0.65 },
});
