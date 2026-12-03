import Ionicons from '@expo/vector-icons/Ionicons';
import { router, Stack } from 'expo-router';
import {
  useCallback,
  useEffect,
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
import {
  getGeneralSky,
  type GeneralSkyAspect,
  type GeneralSkyResponse,
} from '@/features/astrology/api/general-sky';
import { syncTodaysSkyWidget } from '@/features/astrology/widgets/syncTodaysSkyWidget';
import { useEntitlements } from '@/features/premium/EntitlementProvider';
import { useLocale, usePalette } from '@/localization';

const SIGN_TR: Record<string, string> = {
  Aries: 'Ko\u00e7',
  Taurus: 'Bo\u011fa',
  Gemini: '\u0130kizler',
  Cancer: 'Yenge\u00e7',
  Leo: 'Aslan',
  Virgo: 'Ba\u015fak',
  Libra: 'Terazi',
  Scorpio: 'Akrep',
  Sagittarius: 'Yay',
  Capricorn: 'O\u011flak',
  Aquarius: 'Kova',
  Pisces: 'Bal\u0131k',
};

const PLANET_TR: Record<string, string> = {
  Sun: 'G\u00fcne\u015f',
  Moon: 'Ay',
  Mercury: 'Merk\u00fcr',
  Venus: 'Ven\u00fcs',
  Mars: 'Mars',
  Jupiter: 'J\u00fcpiter',
  Saturn: 'Sat\u00fcrn',
  Uranus: 'Uran\u00fcs',
  Neptune: 'Nept\u00fcn',
  Pluto: 'Pl\u00fcton',
};

const ASPECT_TR: Record<
  GeneralSkyAspect['aspect'],
  string
> = {
  conjunction: 'Kavu\u015fum',
  sextile: 'Sekstil',
  square: 'Kare',
  trine: '\u00dc\u00e7gen',
  opposition: 'Kar\u015f\u0131t',
};


const PLANET_THEME_TR: Record<string, string> = {
  Sun: 'kimlik ve irade',
  Moon: 'duygular ve i\u00e7g\u00fcd\u00fcler',
  Mercury: 'zihin ve ileti\u015fim',
  Venus: 'ili\u015fkiler ve de\u011ferler',
  Mars: 'hareket ve cesaret',
  Jupiter: 'b\u00fcy\u00fcme ve f\u0131rsatlar',
  Saturn: 'sorumluluk ve s\u0131n\u0131rlar',
  Uranus: 'de\u011fi\u015fim ve \u00f6zg\u00fcrl\u00fck',
  Neptune: 'sezgi ve hayaller',
  Pluto: 'd\u00f6n\u00fc\u015f\u00fcm ve g\u00fc\u00e7',
};

const PLANET_THEME_EN: Record<string, string> = {
  Sun: 'identity and will',
  Moon: 'emotions and instincts',
  Mercury: 'thinking and communication',
  Venus: 'relationships and values',
  Mars: 'action and courage',
  Jupiter: 'growth and opportunity',
  Saturn: 'responsibility and boundaries',
  Uranus: 'change and freedom',
  Neptune: 'intuition and imagination',
  Pluto: 'transformation and power',
};

const ASPECT_EN: Record<
  GeneralSkyAspect['aspect'],
  string
> = {
  conjunction: 'Conjunction',
  sextile: 'Sextile',
  square: 'Square',
  trine: 'Trine',
  opposition: 'Opposition',
};

const THEME_TR: Record<string, string> = {
  relationships: '\u0130li\u015fkiler ve uyum',
  communication: '\u0130leti\u015fim ve netle\u015fme',
  action: 'Hareket ve cesaret',
  emotional_balance: 'Duygusal denge',
  growth: 'B\u00fcy\u00fcme ve f\u0131rsatlar',
  structure: 'D\u00fczen ve sorumluluk',
  change: 'De\u011fi\u015fim ve \u00f6zg\u00fcrle\u015fme',
  intuition: 'Sezgi ve i\u00e7g\u00f6r\u00fc',
  transformation: 'D\u00f6n\u00fc\u015f\u00fcm ve g\u00fc\u00e7',
  vitality: 'Canl\u0131l\u0131k ve odak',
};

const THEME_EN: Record<string, string> = {
  relationships: 'Relationships and harmony',
  communication: 'Communication and clarity',
  action: 'Action and courage',
  emotional_balance: 'Emotional balance',
  growth: 'Growth and opportunities',
  structure: 'Structure and responsibility',
  change: 'Change and freedom',
  intuition: 'Intuition and insight',
  transformation: 'Transformation and power',
  vitality: 'Vitality and focus',
};

const PHASE_EN: Record<string, string> = {
  'Yeni Ay': 'New Moon',
  'B\u00fcy\u00fcyen Hilal': 'Waxing Crescent',
  '\u0130lkd\u00f6rd\u00fcn': 'First Quarter',
  'B\u00fcy\u00fcyen \u015ei\u015fkin Ay': 'Waxing Gibbous',
  Dolunay: 'Full Moon',
  'K\u00fc\u00e7\u00fclen \u015ei\u015fkin Ay': 'Waning Gibbous',
  'Sond\u00f6rd\u00fcn': 'Last Quarter',
  'K\u00fc\u00e7\u00fclen Hilal': 'Waning Crescent',
};

export default function TodaysSkyScreen() {
  const { locale } = useLocale();
  const palette = usePalette();
  const { hasEntitlement } =
    useEntitlements();

  const isTr = locale === 'tr';

  const [generalSky, setGeneralSky] =
    useState<GeneralSkyResponse | null>(
      null,
    );

  const [generalSkyLoading, setGeneralSkyLoading] =
    useState(true);

  const [generalSkyError, setGeneralSkyError] =
    useState(false);

  const personalSkyUnlocked =
    hasEntitlement('safircan_premium') ||
    hasEntitlement('sky_membership');

  const loadGeneralSky =
    useCallback(async () => {
      setGeneralSkyLoading(true);
      setGeneralSkyError(false);

      try {
        const result =
          await getGeneralSky();

        setGeneralSky(result);

        try {
          syncTodaysSkyWidget(
            result,
          );
        } catch {
          // Widget sync must never block
          // the in-app sky experience.
        }
      } catch {
        setGeneralSkyError(true);
      } finally {
        setGeneralSkyLoading(false);
      }
    }, []);

  useEffect(() => {
    void loadGeneralSky();
  }, [loadGeneralSky]);

  const moonSign =
    generalSky?.moon.sign
      ? isTr
        ? SIGN_TR[
            generalSky.moon.sign
          ] ??
          generalSky.moon.sign
        : generalSky.moon.sign
      : '\u00b0';

  const moonPhase =
    generalSky?.moon.phase
      ? isTr
        ? generalSky.moon.phase
        : PHASE_EN[
            generalSky.moon.phase
          ] ??
          generalSky.moon.phase
      : '\u00b0';

  const theme =
    generalSky
      ? isTr
        ? THEME_TR[
            generalSky.theme.key
          ] ??
          generalSky.theme.key
        : THEME_EN[
            generalSky.theme.key
          ] ??
          generalSky.theme.key
      : '\u00b0';

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: false,
        }}
      />

      <Screen bottomPadding={100}>
      <View style={styles.topRow}>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.back()}
          style={[
            styles.backButton,
            {
              backgroundColor:
                palette.sapphireSoft,
            },
          ]}>
          <Ionicons
            color={palette.sapphire}
            name="chevron-back"
            size={23}
          />
        </Pressable>

        <Text style={styles.eyebrow}>
          {isTr
            ? 'BUG\u00dcN\u00dcN G\u00d6KY\u00dcZ\u00dc'
            : "TODAY'S SKY"}
        </Text>
      </View>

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
            name="moon-outline"
            size={34}
          />
        </View>

        <Text
          style={[
            styles.title,
            { color: palette.navy },
          ]}>
          {isTr
            ? 'Bug\u00fcn G\u00f6ky\u00fcz\u00fcnde Ne Var?'
            : "What's in the Sky Today?"}
        </Text>

        <Text
          style={[
            styles.description,
            { color: palette.muted },
          ]}>
          {isTr
            ? 'G\u00fcn\u00fcn genel astrolojik havas\u0131n\u0131 \u00fccretsiz g\u00f6r; Premium ile bu g\u00f6ky\u00fcz\u00fcn\u00fcn kendi do\u011fum haritana etkisini incele.'
            : 'See the general astrology of the day for free, then use Premium to explore how today affects your birth chart.'}
        </Text>
      </View>

      <View
        style={[
          styles.freeCard,
          {
            backgroundColor:
              palette.surface,
            borderColor:
              palette.border,
          },
        ]}>
        <View style={styles.cardHeader}>
          <View
            style={[
              styles.cardIcon,
              {
                backgroundColor:
                  palette.sapphireSoft,
              },
            ]}>
            <Ionicons
              color={palette.sapphire}
              name="planet-outline"
              size={25}
            />
          </View>

          <View
            style={
              styles.cardHeaderCopy
            }>
            <Text style={styles.freeBadge}>
              {isTr
                ? '\u00dcCRETS\u0130Z'
                : 'FREE'}
            </Text>

            <Text
              style={[
                styles.cardTitle,
                {
                  color:
                    palette.navy,
                },
              ]}>
              {isTr
                ? 'Genel G\u00f6ky\u00fcz\u00fc'
                : 'General Sky'}
            </Text>
          </View>
        </View>

        {generalSkyLoading ? (
          <View style={styles.loadingBox}>
            <ActivityIndicator
              color={palette.sapphire}
              size="small"
            />

            <Text
              style={[
                styles.loadingText,
                {
                  color:
                    palette.muted,
                },
              ]}>
              {isTr
                ? 'Bug\u00fcn\u00fcn g\u00f6ky\u00fcz\u00fc hesaplan\u0131yor...'
                : "Calculating today's sky?"}
            </Text>
          </View>
        ) : null}

        {!generalSkyLoading &&
        generalSkyError ? (
          <View style={styles.errorBox}>
            <Text
              style={[
                styles.errorText,
                {
                  color:
                    palette.muted,
                },
              ]}>
              {isTr
                ? 'Bug\u00fcn\u00fcn genel g\u00f6ky\u00fcz\u00fc \u015fu anda al\u0131namad\u0131.'
                : "Today's general sky could not be loaded."}
            </Text>

            <Pressable
              accessibilityRole="button"
              onPress={() => {
                void loadGeneralSky();
              }}
              style={
                styles.retryButton
              }>
              <Text
                style={
                  styles.retryText
                }>
                {isTr
                  ? 'TEKRAR DENE'
                  : 'TRY AGAIN'}
              </Text>
            </Pressable>
          </View>
        ) : null}

        {!generalSkyLoading &&
        !generalSkyError &&
        generalSky ? (
          <>
            <View
              style={[
                styles.skySummary,
                {
                  backgroundColor:
                    palette.sapphireSoft,
                },
              ]}>
              <View
                style={
                  styles.skySummaryTop
                }>
                <View style={{ flex: 1 }}>
                  <Text
                    style={[
                      styles.skyDate,
                      {
                        color:
                          palette.sapphire,
                      },
                    ]}>
                    {formatSkyDate(
                      generalSky.date,
                      locale,
                    )}
                  </Text>

                  <Text
                    style={[
                      styles.moonTitle,
                      {
                        color:
                          palette.navy,
                      },
                    ]}>
                    {isTr
                      ? 'Ay ' +
                        moonSign +
                        ' burcunda'
                      : 'Moon in ' +
                        moonSign}
                  </Text>
                </View>

                <Ionicons
                  color={palette.sapphire}
                  name="moon"
                  size={29}
                />
              </View>

              <Text
                style={[
                  styles.moonMeta,
                  {
                    color:
                      palette.muted,
                  },
                ]}>
                {moonPhase}
                {' \u00b7 '}
                {isTr
                  ? '%' +
                    Math.round(
                      generalSky.moon
                        .illumination,
                    ) +
                    ' ayd\u0131nl\u0131k'
                  : Math.round(
                      generalSky.moon
                        .illumination,
                    ) +
                    '% illuminated'}
              </Text>
            </View>

            <View
              style={[
                styles.themeCard,
                {
                  borderColor:
                    generalSky.theme
                      .tone ===
                    'challenging'
                      ? '#E8C89D'
                      : '#A9D2AE',
                  backgroundColor:
                    generalSky.theme
                      .tone ===
                    'challenging'
                      ? '#FFF4E7'
                      : '#EAF6EC',
                },
              ]}>
              <Text
                style={[
                  styles.themeEyebrow,
                  {
                    color:
                      generalSky.theme
                        .tone ===
                      'challenging'
                        ? '#9A6323'
                        : '#39733C',
                  },
                ]}>
                {isTr
                  ? 'G\u00dcN\u00dcN ANA TEMASI'
                  : 'MAIN THEME'}
              </Text>

              <Text
                style={[
                  styles.themeTitle,
                  {
                    color:
                      palette.navy,
                  },
                ]}>
                {theme}
              </Text>
            </View>

            <View style={styles.aspectSection}>
              <Text
                style={[
                  styles.aspectSectionTitle,
                  {
                    color:
                      palette.navy,
                  },
                ]}>
                {isTr
                  ? '\u00d6ne \u00c7\u0131kan G\u00f6ky\u00fcz\u00fc Etkile\u015fimleri'
                  : 'Notable Sky Aspects'}
              </Text>

              {generalSky.aspects.map(
                (aspect, index) => (
                  <AspectRow
                    aspect={aspect}
                    isTr={isTr}
                    key={
                      aspect.planetA +
                      '-' +
                      aspect.planetB +
                      '-' +
                      index
                    }
                  />
                ),
              )}
            </View>
          </>
        ) : null}
      </View>

      <View
        style={[
          styles.premiumCard,
          {
            backgroundColor:
              palette.navy,
          },
        ]}>
        <View style={styles.cardHeader}>
          <View
            style={
              styles.premiumIcon
            }>
            <Ionicons
              color={colors.gold}
              name={
                personalSkyUnlocked
                  ? 'sparkles-outline'
                  : 'lock-closed-outline'
              }
              size={25}
            />
          </View>

          <View
            style={
              styles.cardHeaderCopy
            }>
            <Text
              style={
                styles.premiumBadge
              }>
              PREMIUM
            </Text>

            <Text
              style={
                styles.premiumTitle
              }>
              {isTr
                ? 'Sana \u00d6zel G\u00f6ky\u00fcz\u00fc'
                : 'Your Personal Sky'}
            </Text>
          </View>
        </View>

        <Text
          style={
            styles.premiumDescription
          }>
          {isTr
            ? 'Bug\u00fcn\u00fcn transitlerini natal haritanla kar\u015f\u0131la\u015ft\u0131r; hangi gezegeninin ve hangi ya\u015fam alan\u0131n\u0131n etkilendi\u011fini g\u00f6r.'
            : "Compare today's transits with your natal chart and see which planets and life areas are activated."}
        </Text>

        <Pressable
          accessibilityRole="button"
          onPress={() => {
            if (
              personalSkyUnlocked
            ) {
              router.push(
                '/daily-transits',
              );
              return;
            }

            router.push({
              pathname: '/premium',
              params: {
                selectedFeature:
                  isTr
                    ? 'Sana \u00d6zel G\u00f6ky\u00fcz\u00fc'
                    : 'Your Personal Sky',
              },
            });
          }}
          style={({ pressed }) => [
            styles.primaryButton,
            pressed &&
              styles.pressed,
          ]}>
          <Text
            style={
              styles.primaryButtonText
            }>
            {personalSkyUnlocked
              ? isTr
                ? 'K\u0130\u015e\u0130SEL G\u00d6KY\u00dcZ\u00dcM\u00dc G\u00d6R'
                : 'VIEW MY PERSONAL SKY'
              : isTr
                ? "PREMIUM'U \u0130NCELE"
                : 'EXPLORE PREMIUM'}
          </Text>
        </Pressable>
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={() =>
          router.push(
            '/astrology-education',
          )
        }
        style={({ pressed }) => [
          styles.learnCard,
          {
            backgroundColor:
              palette.sapphireSoft,
            borderColor:
              palette.border,
          },
          pressed &&
            styles.pressed,
        ]}>
        <Ionicons
          color={palette.sapphire}
          name="school-outline"
          size={24}
        />

        <View
          style={styles.learnCopy}>
          <Text
            style={[
              styles.learnEyebrow,
              {
                color:
                  palette.sapphire,
              },
            ]}>
            {isTr
              ? '\u00d6\u011eREN'
              : 'LEARN'}
          </Text>

          <Text
            style={[
              styles.learnTitle,
              {
                color:
                  palette.navy,
              },
            ]}>
            {isTr
              ? 'Bu astrolojik etkiler ne anlama geliyor?'
              : 'What do these astrological effects mean?'}
          </Text>
        </View>

        <Ionicons
          color={palette.sapphire}
          name="chevron-forward"
          size={20}
        />
      </Pressable>
      </Screen>
    </>
  );
}


function capitalizeInterpretation(value: string) {
  if (!value) return value;

  return (
    value.charAt(0).toLocaleUpperCase('tr-TR') +
    value.slice(1)
  );
}

function generalAspectInterpretation(
  aspect: GeneralSkyAspect,
  isTr: boolean,
) {
  const first = isTr
    ? PLANET_THEME_TR[aspect.planetA] ?? aspect.planetA
    : PLANET_THEME_EN[aspect.planetA] ?? aspect.planetA;

  const second = isTr
    ? PLANET_THEME_TR[aspect.planetB] ?? aspect.planetB
    : PLANET_THEME_EN[aspect.planetB] ?? aspect.planetB;

  if (isTr) {
    switch (aspect.aspect) {
      case 'conjunction':
        return (
          first +
          ' ile ' +
          second +
          ' ayn\u0131 noktada yo\u011funla\u015f\u0131yor; bu iki alan bug\u00fcn birlikte daha belirgin hissedilebilir.'
        );

      case 'sextile':
        return (
          first +
          ' ile ' +
          second +
          ' birbirini destekliyor; do\u011fru zamanda at\u0131lan k\u00fc\u00e7\u00fck bir ad\u0131m ak\u0131\u015f\u0131 kolayla\u015ft\u0131rabilir.'
        );

      case 'trine':
        return (
          first +
          ' ile ' +
          second +
          ' aras\u0131nda do\u011fal bir uyum var; geli\u015fmeler daha rahat ve ak\u0131c\u0131 ilerleyebilir.'
        );

      case 'square':
        return (
          first +
          ' ile ' +
          second +
          ' aras\u0131nda gerilim olu\u015fabilir; acele tepki yerine denge kurmak daha \u00f6nemli hale geliyor.'
        );

      case 'opposition':
        return (
          first +
          ' ile ' +
          second +
          ' kar\u015f\u0131 kar\u015f\u0131ya geliyor; iki farkl\u0131 ihtiyac\u0131 ayn\u0131 anda dengelemek gerekebilir.'
        );
    }
  }

  switch (aspect.aspect) {
    case 'conjunction':
      return (
        first +
        ' and ' +
        second +
        ' are strongly combined today, making both themes more noticeable.'
      );

    case 'sextile':
      return (
        first +
        ' and ' +
        second +
        ' support each other, creating an opening for constructive action.'
      );

    case 'trine':
      return (
        first +
        ' and ' +
        second +
        ' flow naturally together, making progress feel easier.'
      );

    case 'square':
      return (
        first +
        ' and ' +
        second +
        ' may create tension, making adjustment more important than quick reactions.'
      );

    case 'opposition':
      return (
        first +
        ' and ' +
        second +
        ' pull in different directions, highlighting the need for balance.'
      );
  }
}

function AspectRow({
  aspect,
  isTr,
}: {
  aspect: GeneralSkyAspect;
  isTr: boolean;
}) {
  const palette = usePalette();

  const planetA =
    isTr
      ? PLANET_TR[
          aspect.planetA
        ] ??
        aspect.planetA
      : aspect.planetA;

  const planetB =
    isTr
      ? PLANET_TR[
          aspect.planetB
        ] ??
        aspect.planetB
      : aspect.planetB;

  const aspectName =
    isTr
      ? ASPECT_TR[aspect.aspect]
      : ASPECT_EN[aspect.aspect];

  return (
    <View
      style={[
        styles.aspectRow,
        {
          borderColor:
            palette.border,
        },
      ]}>
      <View
        style={[
          styles.aspectDot,
          {
            backgroundColor:
              palette.sapphire,
          },
        ]}
      />

      <View
        style={
          styles.aspectCopy
        }>
        <Text
          style={[
            styles.aspectTitle,
            {
              color:
                palette.navy,
            },
          ]}>
          {planetA}
          {' \u2013 '}
          {planetB}
          {' '}
          {aspectName}
        </Text>

        <Text
          style={[
            styles.aspectOrb,
            {
              color:
                palette.muted,
            },
          ]}>
          {isTr
            ? 'Orb ' +
              aspect.orb.toFixed(2) +
              '\u00b0'
            : 'Orb ' +
              aspect.orb.toFixed(2) +
              '\u00b0'}
        </Text>

        <Text
          style={[
            styles.aspectInterpretation,
            {
              color:
                palette.muted,
            },
          ]}>
          {capitalizeInterpretation(
            generalAspectInterpretation(
              aspect,
              isTr,
            ),
          )}
        </Text>
      </View>
    </View>
  );
}

function formatSkyDate(
  value: string,
  locale: string,
) {
  const date = new Date(
    value + 'T12:00:00',
  );

  return new Intl.DateTimeFormat(
    locale === 'tr'
      ? 'tr-TR'
      : 'en-US',
    {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    },
  ).format(date);
}

const styles = StyleSheet.create({
  topRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 11,
  },

  backButton: {
    alignItems: 'center',
    borderRadius: 18,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },

  eyebrow: {
    color: colors.sapphire,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
  },

  hero: {
    alignItems: 'center',
    gap: 8,
  },

  heroIcon: {
    alignItems: 'center',
    borderRadius: 25,
    height: 62,
    justifyContent: 'center',
    width: 62,
  },

  title: {
    fontSize: 27,
    fontWeight: '900',
    lineHeight: 33,
    textAlign: 'center',
  },

  description: {
    fontSize: 14,
    lineHeight: 21,
    maxWidth: 390,
    textAlign: 'center',
  },

  freeCard: {
    borderRadius: 21,
    borderWidth: 1,
    gap: 14,
    padding: 17,
  },

  premiumCard: {
    borderRadius: 21,
    gap: 14,
    padding: 17,
  },

  cardHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
  },

  cardIcon: {
    alignItems: 'center',
    borderRadius: 16,
    height: 48,
    justifyContent: 'center',
    width: 48,
  },

  premiumIcon: {
    alignItems: 'center',
    backgroundColor:
      'rgba(255,255,255,0.10)',
    borderRadius: 16,
    height: 48,
    justifyContent: 'center',
    width: 48,
  },

  cardHeaderCopy: {
    flex: 1,
    gap: 2,
  },

  freeBadge: {
    color: '#39733C',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.8,
  },

  premiumBadge: {
    color: colors.gold,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.8,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: '900',
  },

  premiumTitle: {
    color: colors.white,
    fontSize: 20,
    fontWeight: '900',
  },

  loadingBox: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 9,
    paddingVertical: 8,
  },

  loadingText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
  },

  errorBox: {
    gap: 10,
  },

  errorText: {
    fontSize: 14,
    lineHeight: 20,
  },

  retryButton: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor:
      colors.sapphire,
    borderRadius: 12,
    justifyContent: 'center',
    minHeight: 40,
    paddingHorizontal: 14,
  },

  retryText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '900',
  },

  skySummary: {
    borderRadius: 17,
    gap: 6,
    padding: 14,
  },

  skySummaryTop: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
  },

  skyDate: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },

  moonTitle: {
    fontSize: 20,
    fontWeight: '900',
    lineHeight: 26,
    marginTop: 2,
  },

  moonMeta: {
    fontSize: 13,
    fontWeight: '700',
  },

  themeCard: {
    borderRadius: 16,
    borderWidth: 1,
    gap: 4,
    padding: 14,
  },

  themeEyebrow: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.8,
  },

  themeTitle: {
    fontSize: 18,
    fontWeight: '900',
    lineHeight: 23,
  },

  aspectSection: {
    gap: 8,
  },

  aspectSectionTitle: {
    fontSize: 16,
    fontWeight: '900',
    lineHeight: 21,
  },

  aspectRow: {
    alignItems: 'flex-start',
    borderBottomWidth:
      StyleSheet.hairlineWidth,
    flexDirection: 'row',
    gap: 10,
    paddingVertical: 9,
  },

  aspectDot: {
    borderRadius: 5,
    marginTop: 7,
    height: 8,
    width: 8,
  },

  aspectCopy: {
    flex: 1,
    gap: 2,
  },

  aspectTitle: {
    fontSize: 14,
    fontWeight: '800',
    lineHeight: 19,
  },


  aspectInterpretation: {
    fontSize: 12.5,
    lineHeight: 18,
    marginTop: 4,
  },

  aspectOrb: {
    fontSize: 11.5,
    fontWeight: '700',
  },

  premiumDescription: {
    color: '#DCEAF8',
    fontSize: 14,
    lineHeight: 21,
  },

  primaryButton: {
    alignItems: 'center',
    backgroundColor:
      colors.sapphire,
    borderRadius: 15,
    justifyContent: 'center',
    minHeight: 51,
    paddingHorizontal: 15,
  },

  primaryButtonText: {
    color: colors.white,
    fontSize: 13.5,
    fontWeight: '900',
    textAlign: 'center',
  },

  learnCard: {
    alignItems: 'center',
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 11,
    padding: 15,
  },

  learnCopy: {
    flex: 1,
    gap: 2,
  },

  learnEyebrow: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.7,
  },

  learnTitle: {
    fontSize: 14,
    fontWeight: '800',
    lineHeight: 19,
  },

  pressed: {
    opacity: 0.68,
  },
});
