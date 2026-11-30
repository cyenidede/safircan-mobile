import Ionicons from '@expo/vector-icons/Ionicons';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { SectionHeader } from '@/components/SectionHeader';
import { colors } from '@/constants/theme';
import { useAuth } from '@/features/auth/AuthProvider';
import {
  getProfessionalTransitSky,
  type ProfessionalTransitSky,
} from '@/features/professional-astrology/api';
import { ApiRequestError } from '@/lib/api';
import { useLocale, usePalette } from '@/localization';

export default function ProfessionalTransitsScreen() {
  const { locale, messages } = useLocale();
  const palette = usePalette();
  const { session } = useAuth();
  const m = messages.professionalAstrology;

  const [sky, setSky] = useState<ProfessionalTransitSky | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    if (!session?.access_token) {
      setError(m.error);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');

    try {
      setSky(await getProfessionalTransitSky(session.access_token));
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
  }, [m.error, m.premiumError, m.signInRequired, session?.access_token]);

  useEffect(() => {
    void load();
  }, [load]);

  const formatDateTime = (value: string) =>
    new Intl.DateTimeFormat(locale === 'tr' ? 'tr-TR' : 'en-US', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: sky?.timezone || 'Europe/Istanbul',
    }).format(new Date(value));

  return (
    <Screen bottomPadding={90}>
      <SectionHeader
        eyebrow={m.eyebrow}
        title={m.transits}
        description={m.transitsCopy}
      />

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
            { backgroundColor: palette.surface, borderColor: palette.border },
          ]}
        >
          <Ionicons color={palette.sapphire} name="cloud-offline-outline" size={30} />
          <Text style={[styles.messageText, { color: palette.navy }]}>{error}</Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => void load()}
            style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
          >
            <Text style={styles.primaryButtonText}>{m.retry}</Text>
          </Pressable>
        </View>
      ) : null}

      {!loading && sky ? (
        <>
          <View
            style={[
              styles.summaryCard,
              { backgroundColor: palette.surface, borderColor: palette.border },
            ]}
          >
            <View style={styles.summaryRow}>
              <Ionicons color={palette.sapphire} name="time-outline" size={20} />
              <Text style={[styles.summaryText, { color: palette.navy }]}>
                {formatDateTime(sky.calculatedAt)}
              </Text>
            </View>

            <Text style={[styles.metaText, { color: palette.muted }]}>
              {sky.timezone} · {sky.calculationVersion}
            </Text>

            <Pressable
              accessibilityRole="button"
              onPress={() => void load()}
              style={({ pressed }) => [
                styles.refreshButton,
                { borderColor: palette.border },
                pressed && styles.pressed,
              ]}
            >
              <Ionicons color={palette.sapphire} name="refresh" size={18} />
              <Text style={[styles.refreshText, { color: palette.sapphire }]}>
                {m.refresh}
              </Text>
            </Pressable>
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: palette.navy }]}>
              {locale === 'tr' ? 'Gezegen Konumları' : 'Planetary Positions'}
            </Text>

            <View style={styles.list}>
              {sky.planets.map((planet) => {
                const motionLabel = planet.stationary
                  ? locale === 'tr'
                    ? 'Durağan'
                    : 'Stationary'
                  : planet.retrograde
                    ? locale === 'tr'
                      ? 'Retro'
                      : 'Retrograde'
                    : locale === 'tr'
                      ? 'Direkt'
                      : 'Direct';

                return (
                  <View
                    key={planet.key}
                    style={[
                      styles.planetCard,
                      {
                        backgroundColor: palette.surface,
                        borderColor: palette.border,
                      },
                    ]}
                  >
                    <View style={styles.planetHeader}>
                      <View style={styles.planetIdentity}>
                        <Text style={[styles.symbol, { color: palette.gold }]}>
                          {planet.symbol}
                        </Text>
                        <Text style={[styles.planetName, { color: palette.navy }]}>
                          {planet.name}
                        </Text>
                      </View>

                      <View
                        style={[
                          styles.motionBadge,
                          {
                            backgroundColor: planet.retrograde || planet.stationary
                              ? palette.sapphireSoft
                              : palette.surface,
                            borderColor: palette.border,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.motionText,
                            {
                              color:
                                planet.retrograde || planet.stationary
                                  ? palette.sapphire
                                  : palette.muted,
                            },
                          ]}
                        >
                          {motionLabel}
                        </Text>
                      </View>
                    </View>

                    <Text style={[styles.positionText, { color: palette.navy }]}>
                      {planet.degree}° {planet.minute}' {planet.sign}
                    </Text>

                    <Text style={[styles.metaText, { color: palette.muted }]}>
                      {locale === 'tr' ? 'Hız' : 'Speed'}:{' '}
                      {planet.speedDegreesPerDay.toFixed(3)}°/gün
                    </Text>
                  </View>
                );
              })}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: palette.navy }]}>
              {locale === 'tr' ? 'Majör Açılar' : 'Major Aspects'}
            </Text>

            {sky.aspects.length ? (
              <View style={styles.list}>
                {sky.aspects.map((aspect, index) => (
                  <View
                    key={`${aspect.from}-${aspect.to}-${aspect.type}-${index}`}
                    style={[
                      styles.aspectCard,
                      {
                        backgroundColor: palette.surface,
                        borderColor: palette.border,
                      },
                    ]}
                  >
                    <Text style={[styles.aspectTitle, { color: palette.navy }]}>
                      {aspect.fromSymbol} {aspect.from} {aspect.symbol} {aspect.toSymbol}{' '}
                      {aspect.to}
                    </Text>

                    <Text style={[styles.aspectType, { color: palette.sapphire }]}>
                      {aspect.type} · orb {aspect.orb.toFixed(2)}°
                    </Text>

                    <Text style={[styles.metaText, { color: palette.muted }]}>
                      {aspect.applying
                        ? locale === 'tr'
                          ? 'Yaklaşan açı'
                          : 'Applying'
                        : locale === 'tr'
                          ? 'Ayrılan açı'
                          : 'Separating'}
                    </Text>
                  </View>
                ))}
              </View>
            ) : (
              <Text style={[styles.muted, { color: palette.muted }]}>{m.noData}</Text>
            )}
          </View>
        </>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    gap: 12,
    minHeight: 220,
    justifyContent: 'center',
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
  primaryButton: {
    alignItems: 'center',
    alignSelf: 'stretch',
    backgroundColor: colors.sapphire,
    borderRadius: 15,
    justifyContent: 'center',
    minHeight: 50,
  },
  primaryButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '900',
  },
  summaryCard: {
    borderRadius: 18,
    borderWidth: 1,
    gap: 8,
    padding: 15,
  },
  summaryRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  summaryText: {
    fontSize: 15,
    fontWeight: '800',
  },
  metaText: {
    fontSize: 12,
    lineHeight: 18,
  },
  refreshButton: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 7,
    marginTop: 3,
    minHeight: 40,
    paddingHorizontal: 13,
  },
  refreshText: {
    fontSize: 13,
    fontWeight: '900',
  },
  section: {
    gap: 10,
  },
  sectionTitle: {
    fontSize: 21,
    fontWeight: '900',
  },
  list: {
    gap: 9,
  },
  planetCard: {
    borderRadius: 17,
    borderWidth: 1,
    gap: 6,
    padding: 14,
  },
  planetHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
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
  motionBadge: {
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  motionText: {
    fontSize: 11,
    fontWeight: '900',
  },
  positionText: {
    fontSize: 18,
    fontWeight: '800',
  },
  aspectCard: {
    borderRadius: 17,
    borderWidth: 1,
    gap: 5,
    padding: 14,
  },
  aspectTitle: {
    fontSize: 16,
    fontWeight: '900',
  },
  aspectType: {
    fontSize: 14,
    fontWeight: '800',
  },
  pressed: {
    opacity: 0.76,
  },
});