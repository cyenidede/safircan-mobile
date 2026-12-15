import Ionicons from '@expo/vector-icons/Ionicons';
import * as ImagePicker from 'expo-image-picker';
import { randomUUID } from 'expo-crypto';
import { router, useFocusEffect } from 'expo-router';
import type { Href } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Screen } from '@/components/Screen';
import { colors } from '@/constants/theme';
import { createNatalChart } from '@/features/astrology/api/natal-chart';
import {
  resolveCurrentBirthProfile,
  type CurrentBirthInput,
} from '@/features/astrology/birthInputStorage';
import { useAuth } from '@/features/auth/AuthProvider';
import { getAstrologyEducation } from '@/features/education/api';
import { useEntitlements } from '@/features/premium/EntitlementProvider';
import { getPreferences } from '@/features/settings/api';
import { PersonalizedHomeSection } from '@/features/personalized/PersonalizedHomeSection';
import { getDailyMood, type DailyMoodCode } from '@/features/mood/api';
import { formatUnreadBadge, useSocialNotifications } from '@/features/social/SocialNotificationProvider';
import { getSocialHome, saveSocialPhoto } from '@/features/social/api';
import { useLocale, usePalette } from '@/localization';
import { supabase } from '@/lib/supabase';

type AstroSummary = {
  sun: string;
  moon: string;
  ascendant: string;
};

type IconName = React.ComponentProps<typeof Ionicons>['name'];

const ZODIAC_TR: Record<string, string> = {
  Aries: 'Koç',
  Taurus: 'Boğa',
  Gemini: 'İkizler',
  Cancer: 'Yengeç',
  Leo: 'Aslan',
  Virgo: 'Başak',
  Libra: 'Terazi',
  Scorpio: 'Akrep',
  Sagittarius: 'Yay',
  Capricorn: 'Oğlak',
  Aquarius: 'Kova',
  Pisces: 'Balık',
};


function homeGreeting(timezone: string | null, isTr: boolean) {
  const fallbackTimezone =
    Intl.DateTimeFormat().resolvedOptions().timeZone ||
    'Europe/Istanbul';

  let hour = new Date().getHours();

  try {
    const hourText = new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      hour12: false,
      timeZone: timezone || fallbackTimezone,
    }).format(new Date());

    const parsedHour = Number.parseInt(hourText, 10);

    if (Number.isFinite(parsedHour)) {
      hour = parsedHour % 24;
    }
  } catch {
    // Fall back to the device-local hour if an invalid timezone slips through.
  }

  if (hour >= 5 && hour < 12) {
    return isTr ? 'Günaydın' : 'Good morning';
  }

  if (hour >= 12 && hour < 17) {
    return isTr ? 'Merhaba' : 'Hello';
  }

  if (hour >= 17 && hour < 22) {
    return isTr ? 'İyi akşamlar' : 'Good evening';
  }

  return isTr ? 'İyi geceler' : 'Good night';
}
const MOOD_DISPLAY: Record<DailyMoodCode, { emoji: string; tr: string; en: string }> = {
  happy: { emoji: '\u{1F604}', tr: 'Mutlu', en: 'Happy' },
  in_love: { emoji: '\u{1F970}', tr: 'A\u015f\u0131k', en: 'In Love' },
  cheerful: { emoji: '\u{1F60E}', tr: 'Keyifli', en: 'Cheerful' },
  excited: { emoji: '\u{1F929}', tr: 'Heyecanl\u0131', en: 'Excited' },
  peaceful: { emoji: '\u{1F60A}', tr: 'Huzurlu', en: 'Peaceful' },
  good: { emoji: '\u{1F642}', tr: '\u0130yi', en: 'Good' },
  calm: { emoji: '\u{1F60C}', tr: 'Sakin', en: 'Calm' },
  loving: { emoji: '\u{1F917}', tr: 'Sevgi dolu', en: 'Loving' },
  strong: { emoji: '\u{1F4AA}', tr: 'G\u00fc\u00e7l\u00fc', en: 'Strong' },
  energetic: { emoji: '\u{1F525}', tr: 'Enerjik', en: 'Energetic' },
  thoughtful: { emoji: '\u{1F914}', tr: 'D\u00fc\u015f\u00fcnceli', en: 'Thoughtful' },
  tired: { emoji: '\u{1F634}', tr: 'Yorgun', en: 'Tired' },
  neutral: { emoji: '\u{1F610}', tr: 'N\u00f6tr', en: 'Neutral' },
  sad: { emoji: '\u{1F614}', tr: '\u00dczg\u00fcn', en: 'Sad' },
  sensitive: { emoji: '\u{1F97A}', tr: 'Hassas', en: 'Sensitive' },
  hurt: { emoji: '\u{1F622}', tr: 'K\u0131rg\u0131n', en: 'Hurt' },
  tense: { emoji: '\u{1F624}', tr: 'Gergin', en: 'Tense' },
  angry: { emoji: '\u{1F621}', tr: 'Sinirli', en: 'Angry' },
  anxious: { emoji: '\u{1F630}', tr: 'Kayg\u0131l\u0131', en: 'Anxious' },
  confused: { emoji: '\u{1F92F}', tr: 'Kafam kar\u0131\u015f\u0131k', en: 'Confused' },
};

export default function HomeScreen() {
  const { locale, messages } = useLocale();
  const palette = usePalette();
  const { loading, session, signOut, user } = useAuth();
  const { hasEntitlement, loading: entitlementLoading } = useEntitlements();
  const { unreadCount } = useSocialNotifications();

  const [birthProfile, setBirthProfile] =
    useState<CurrentBirthInput | null>(null);
  const [astro, setAstro] = useState<AstroSummary | null>(null);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [activeMood, setActiveMood] = useState<DailyMoodCode | null>(null);
  const [homeTimezone, setHomeTimezone] = useState<string | null>(null);
  const [educationBadgeEarned, setEducationBadgeEarned] =
    useState(false);
  const [profileLoading, setProfileLoading] = useState(false);
  const [photoSaving, setPhotoSaving] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const premiumActive = hasEntitlement('full_chart');
  const calendarUnlocked = __DEV__ || premiumActive;
  const isTr = locale === 'tr';

  useFocusEffect(
    useCallback(() => {
      if (!user) {
        setBirthProfile(null);
        setAstro(null);
        setPhotoUrl(null);
        setActiveMood(null);
        setHomeTimezone(null);
        setEducationBadgeEarned(false);
        return;
      }

      let active = true;

      const loadProfile = async () => {
        setProfileLoading(true);

        const nextBirthProfile = await resolveCurrentBirthProfile(
          session?.access_token,
        ).catch(() => null);

        if (!active) return;

        setBirthProfile(nextBirthProfile);

        if (session?.access_token) {
          const [social, moodState, educationState, preferences] =
            await Promise.all([
              getSocialHome(session.access_token).catch(() => null),
              getDailyMood(session.access_token).catch(() => null),
              getAstrologyEducation(
                session.access_token,
              ).catch(() => null),
              getPreferences(session.access_token).catch(() => null),
            ]);

          if (!active) return;

          setPhotoUrl(social?.profile?.photoUrl ?? null);
          setActiveMood(moodState?.active?.moodCode ?? null);
          setHomeTimezone(
            preferences?.preferredTimezone ||
              Intl.DateTimeFormat().resolvedOptions().timeZone ||
              'Europe/Istanbul',
          );
          setEducationBadgeEarned(
            educationState?.badgeEarned ?? false,
          );
        } else {
          setPhotoUrl(null);
          setActiveMood(null);
          setHomeTimezone(
            Intl.DateTimeFormat().resolvedOptions().timeZone ||
              'Europe/Istanbul',
          );
          setEducationBadgeEarned(false);
        }

        if (
          nextBirthProfile?.birth_date &&
          nextBirthProfile.birth_place &&
          !nextBirthProfile.birth_time_unknown &&
          nextBirthProfile.birth_time
        ) {
          const chart = await createNatalChart({
            birth_date: nextBirthProfile.birth_date,
            birth_time: nextBirthProfile.birth_time.slice(0, 5),
            birth_time_unknown: false,
            birthTimeKnown: true,
            birth_place: nextBirthProfile.birth_place,
          }).catch(() => null);

          if (!active) return;

          if (chart?.chart?.sun && chart.chart.moon) {
            setAstro({
              sun: chart.chart.sun.sign,
              moon: chart.chart.moon.sign,
              ascendant: chart.chart.ascendant?.sign ?? '',
            });
          } else {
            setAstro(null);
          }
        } else {
          setAstro(null);
        }

        if (active) {
          setProfileLoading(false);
        }
      };

      void loadProfile();

      return () => {
        active = false;
      };
    }, [session?.access_token, user]),
  );

  if (loading) {
    return (
      <Screen>
        <View style={styles.center}>
          <ActivityIndicator color={palette.sapphire} size="large" />
        </View>
      </Screen>
    );
  }

  if (!user) {
    return (
      <Screen>
        <View style={styles.guestHeader}>
          <Text style={[styles.pageTitle, { color: palette.navy }]}>
            {isTr ? 'Profil' : 'Profile'}
          </Text>

          <Text style={[styles.pageSubtitle, { color: palette.muted }]}>
            {isTr
              ? 'Profilini görmek için hesabına giriş yap.'
              : 'Sign in to view your profile.'}
          </Text>
        </View>

        <View style={styles.actions}>
          <Pressable
            onPress={() => router.push('/sign-up')}
            style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>
              {messages.auth.signUp}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => router.push('/sign-in')}
            style={[
              styles.secondaryButton,
              { borderColor: palette.sapphire },
            ]}>
            <Text
              style={[
                styles.secondaryButtonText,
                { color: palette.sapphire },
              ]}>
              {messages.auth.signIn}
            </Text>
          </Pressable>
        </View>

        <DevPremiumPreviewButton />
      </Screen>
    );
  }

  const metadataFirstName =
    typeof user.user_metadata.first_name === 'string'
      ? user.user_metadata.first_name
      : '';

  const metadataLastName =
    typeof user.user_metadata.last_name === 'string'
      ? user.user_metadata.last_name
      : '';

  const firstName =
    birthProfile?.first_name?.trim() || metadataFirstName;

  const lastName =
    birthProfile?.last_name?.trim() || metadataLastName;

  const fullName =
    `${firstName} ${lastName}`.trim() ||
    (isTr ? 'Safir Can Üyesi' : 'Safir Can Member');

  const initials =
    `${firstName.charAt(0)}${lastName.charAt(0)}`
      .toLocaleUpperCase(
        locale === 'tr' ? 'tr-TR' : 'en-US',
      ) || 'SC';

  const birthDate = birthProfile?.birth_date
    ? formatBirthDate(birthProfile.birth_date)
    : '—';
  const activeMoodDisplay =
    activeMood ? MOOD_DISPLAY[activeMood] : null;
  const greeting = homeGreeting(homeTimezone, isTr);


  const signName = (value?: string | null) => {
    if (!value) return '—';

    return locale === 'tr'
      ? ZODIAC_TR[value] ?? value
      : value;
  };

  const choosePhoto = async () => {
    if (
      !session?.access_token ||
      !user?.id ||
      photoSaving
    ) {
      return;
    }

    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        isTr ? 'Fotoğraf İzni' : 'Photo Permission',
        isTr
          ? 'Profil fotoğrafı seçebilmek için galeri izni gerekiyor.'
          : 'Photo library permission is required to choose a profile photo.',
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.82,
      base64: true,
    });

    if (result.canceled) return;

    const asset = result.assets[0];

    if (asset.fileSize && asset.fileSize > 5 * 1024 * 1024) {
      Alert.alert(
        isTr ? 'Fotoğraf Çok Büyük' : 'Photo Too Large',
        isTr
          ? 'En fazla 5 MB boyutunda bir fotoğraf seç.'
          : 'Choose a photo smaller than 5 MB.',
      );
      return;
    }

    const mime = asset.mimeType ?? 'image/jpeg';

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(mime)) {
      Alert.alert(
        isTr ? 'Desteklenmeyen Fotoğraf' : 'Unsupported Photo',
        isTr
          ? 'JPG, PNG veya WEBP formatında bir fotoğraf seç.'
          : 'Choose a JPG, PNG or WEBP image.',
      );
      return;
    }

    setPhotoSaving(true);

    try {
      const extension =
        mime === 'image/png'
          ? 'png'
          : mime === 'image/webp'
            ? 'webp'
            : 'jpg';

      const storagePath =
        `${user.id}/${randomUUID()}.${extension}`;

      if (!asset.base64) {
        throw new Error('photo-base64');
      }

      const binary = atob(asset.base64);
      const bytes = new Uint8Array(binary.length);

      for (let index = 0; index < binary.length; index += 1) {
        bytes[index] = binary.charCodeAt(index);
      }

      const supabaseUrl =
        process.env.EXPO_PUBLIC_SUPABASE_URL?.trim();

      const supabaseKey =
        process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();

      if (!supabaseUrl || !supabaseKey) {
        throw new Error('supabase-config');
      }

      const encodedPath = storagePath
        .split('/')
        .map((part) => encodeURIComponent(part))
        .join('/');

      const uploadResponse = await fetch(
        `${supabaseUrl}/storage/v1/object/social-profile-photos/${encodedPath}`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${session.access_token}`,
            apikey: supabaseKey,
            'Content-Type': mime,
            'x-upsert': 'false',
          },
          body: bytes.buffer,
        },
      );

      if (!uploadResponse.ok) {
        const uploadMessage =
          await uploadResponse.text().catch(() => '');

        if (__DEV__) {
          console.log(
            '[profile-photo-upload]',
            uploadResponse.status,
            uploadMessage,
          );
        }

        throw new Error(
          `photo-upload-${uploadResponse.status}`,
        );
      }

      await saveSocialPhoto(
        session.access_token,
        storagePath,
      );

      const social = await getSocialHome(
        session.access_token,
      );

      setPhotoUrl(social.profile.photoUrl ?? null);
    } catch {
      Alert.alert(
        isTr ? 'Fotoğraf Kaydedilemedi' : 'Photo Could Not Be Saved',
        isTr
          ? 'Fotoğraf şu anda kaydedilemedi. Tekrar deneyebilirsin.'
          : 'The photo could not be saved right now. Please try again.',
      );
    } finally {
      setPhotoSaving(false);
    }
  };

  const showPending = (label: string) => {
    Alert.alert(
      label,
      isTr
        ? 'Bu ekran sıradaki adımda gerçek hesap verilerine bağlanacak.'
        : 'This screen will be connected to your account data in the next step.',
    );
  };

  const handleSignOut = async () => {
    if (signingOut) return;

    setSigningOut(true);
    setError(null);

    const result = await signOut();

    setSigningOut(false);

    if (!result.ok) {
      setError(result.message);
    }
  };

  return (
    <Screen bottomPadding={30}>
      <View style={styles.topBar}>
        <View style={styles.brandRow}>
          <View style={styles.mark}>
            <Text style={styles.markText}>S</Text>
          </View>

          <Text style={[styles.brand, { color: palette.navy }]}>
            SAFİR CAN
          </Text>
        </View>

        <View style={styles.topActions}>
          <HeaderIcon
            accessibilityLabel={isTr ? 'Mesajlar' : 'Messages'}
            icon="chatbubble-ellipses-outline"
            onPress={() => router.push('/community' as Href)}
          />

          <HeaderIcon
            accessibilityLabel={isTr ? 'Bildirimler' : 'Notifications'}
            badge={unreadCount}
            icon="notifications-outline"
            onPress={() => router.push('/notifications' as Href)}
          />

          <HeaderIcon
            accessibilityLabel={isTr ? 'Ayarlar' : 'Settings'}
            icon="settings-outline"
            onPress={() => router.push('/settings' as Href)}
          />
        </View>
      </View>

      <View style={styles.greetingBlock}>
        <Text style={[styles.greetingText, { color: palette.navy }]}>
          {greeting}{firstName ? `, ${firstName}` : ''}
        </Text>
      </View>

      <View
        style={[
          styles.profileCard,
          {
            backgroundColor: palette.surface,
            borderColor: palette.border,
          },
        ]}>
        <View style={styles.identityRow}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              isTr ? 'Profil fotoğrafını değiştir' : 'Change profile photo'
            }
            disabled={photoSaving}
            onPress={() => void choosePhoto()}
            style={({ pressed }) => [
              styles.avatar,
              { backgroundColor: palette.sapphireSoft },
              pressed && styles.pressed,
            ]}>
            {photoUrl ? (
              <Image
                source={{ uri: photoUrl }}
                style={styles.avatarImage}
              />
            ) : (
              <Text
                style={[
                  styles.avatarText,
                  { color: palette.sapphire },
                ]}>
                {initials}
              </Text>
            )}

            <View
              style={[
                styles.avatarCamera,
                { backgroundColor: palette.sapphire },
              ]}>
              {photoSaving ? (
                <ActivityIndicator
                  color={colors.white}
                  size="small"
                />
              ) : (
                <Ionicons
                  color={colors.white}
                  name="camera-outline"
                  size={15}
                />
              )}
            </View>
          </Pressable>

          <View style={styles.identityCopy}>
            <View style={styles.nameRow}>
              <Text
                numberOfLines={2}
                style={[
                  styles.name,
                  { color: palette.navy },
                ]}>
                {fullName}
              </Text>

              {profileLoading ? (
                <ActivityIndicator
                  color={palette.sapphire}
                  size="small"
                />
              ) : null}
            </View>

            <View
              style={[
                styles.moodStatus,
                {
                  backgroundColor: palette.sapphireSoft,
                  borderColor: palette.border,
                },
              ]}>
              <Text style={styles.moodEmoji}>
                {activeMoodDisplay?.emoji ?? '\u{1F642}'}
              </Text>

              <Text
                numberOfLines={1}
                style={[
                  styles.moodStatusText,
                  { color: palette.sapphire },
                ]}>
                {activeMoodDisplay
                  ? isTr
                    ? activeMoodDisplay.tr
                    : activeMoodDisplay.en
                  : isTr
                    ? 'Mod se\u00e7ilmedi'
                    : 'No mood selected'}
              </Text>
            </View>

          </View>
          {educationBadgeEarned ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={
                isTr
                  ? 'G\u00f6ky\u00fcz\u00fc \u00c7\u0131ra\u011f\u0131 rozeti'
                  : 'Sky Apprentice badge'
              }
              onPress={() =>
                Alert.alert(
                  isTr
                    ? 'G\u00f6ky\u00fcz\u00fc \u00c7\u0131ra\u011f\u0131'
                    : 'Sky Apprentice',
                  isTr
                    ? 'Temel Astroloji E\u011fitimindeki 6 seviyeyi ve 60 soruyu ba\u015far\u0131yla tamamlayarak bu rozeti kazand\u0131n.'
                    : 'You earned this badge by successfully completing all 6 levels and 60 questions of the Basic Astrology Course.',
                  [
                    {
                      text: isTr
                        ? 'E\u011fitimi G\u00f6r'
                        : 'View Course',
                      onPress: () =>
                        router.push(
                          '/astrology-education' as Href,
                        ),
                    },
                    {
                      text: isTr
                        ? 'Kapat'
                        : 'Close',
                      style: 'cancel',
                    },
                  ],
                )
              }
              style={({ pressed }) => [
                styles.skyBadge,
                pressed && styles.pressed,
              ]}>
              <View style={styles.skyBadgeRibbons}>
                <View
                  style={[
                    styles.skyBadgeRibbon,
                    styles.skyBadgeRibbonLeft,
                  ]}
                />

                <View
                  style={[
                    styles.skyBadgeRibbon,
                    styles.skyBadgeRibbonRight,
                  ]}
                />
              </View>

              <View style={styles.skyBadgeMedal}>
                <View style={styles.skyBadgeInner}>
                  <Ionicons
                    color="#F5CE64"
                    name="star"
                    size={15}
                  />

                  <Ionicons
                    color="#FFF4C7"
                    name="sparkles"
                    size={7}
                    style={styles.skyBadgeSpark}
                  />
                </View>
              </View>
            </Pressable>
          ) : null}

        </View>

        <View style={styles.astrologyRow}>
          <AstroChip
            icon="sunny-outline"
            label={isTr ? 'Güneş' : 'Sun'}
            value={signName(astro?.sun)}
          />

          <AstroChip
            icon="moon-outline"
            label={isTr ? 'Ay' : 'Moon'}
            value={signName(astro?.moon)}
          />

          <AstroChip
            icon="arrow-up-circle-outline"
            label={isTr ? 'Yükselen' : 'Rising'}
            value={signName(astro?.ascendant)}
          />
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/profile-edit' as Href)}
          style={({ pressed }) => [
            styles.editButton,
            {
              backgroundColor: palette.sapphireSoft,
            },
            pressed && styles.pressed,
          ]}>
          <Ionicons
            color={palette.sapphire}
            name="create-outline"
            size={18}
          />

          <Text
            style={[
              styles.editButtonText,
              { color: palette.sapphire },
            ]}>
            {isTr ? 'Profili Düzenle' : 'Edit Profile'}
          </Text>
        </Pressable>
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={() => router.push('/todays-sky' as Href)}
        style={({ pressed }) => [
          styles.todaySkyCard,
          { backgroundColor: palette.navy },
          pressed && styles.pressed,
        ]}>
        <View style={styles.todaySkyIcon}>
          <Ionicons
            color={colors.gold}
            name="moon-outline"
            size={25}
          />
        </View>

        <View style={styles.todaySkyCopy}>
          <Text style={styles.todaySkyEyebrow}>
            {isTr
              ? 'BUG\u00dcN\u00dcN G\u00d6KY\u00dcZ\u00dc'
              : "TODAY'S SKY"}
          </Text>

          <Text style={styles.todaySkyTitle}>
            {isTr
              ? 'Bug\u00fcn g\u00f6ky\u00fcz\u00fcnde ne var?'
              : "What's in the sky today?"}
          </Text>

          <Text style={styles.todaySkyDescription}>
            {isTr
              ? 'Genel G\u00f6ky\u00fcz\u00fc \u00dccretsiz \u00b7 Sana \u00d6zel Yorum Premium'
              : 'General sky free \u00b7 Personal effects Premium'}
          </Text>
        </View>

        <Ionicons
          color={colors.white}
          name="chevron-forward"
          size={21}
        />
      </Pressable>
      <PersonalizedHomeSection />

      <Pressable
        accessibilityRole="button"
        disabled={entitlementLoading}
        onPress={() => {
          if (calendarUnlocked) {
            router.push('/astro-calendar' as Href);
            return;
          }

          router.push({
            pathname: '/premium',
            params: {
              selectedFeature: 'Kişisel Astroloji Takvimin',
            },
          });
        }}
        style={({ pressed }) => [
          styles.calendarCard,
          {
            backgroundColor: palette.surface,
            borderColor: palette.border,
          },
          pressed && styles.pressed,
        ]}>
        <View
          style={[
            styles.calendarIcon,
            { backgroundColor: palette.sapphireSoft },
          ]}>
          <Ionicons
            color={palette.sapphire}
            name={
              calendarUnlocked
                ? 'calendar-outline'
                : 'lock-closed-outline'
            }
            size={23}
          />
        </View>

        <View style={styles.calendarCopy}>
          <Text
            style={[
              styles.calendarTitle,
              { color: palette.navy },
            ]}>
            {isTr
              ? 'Kişisel Astroloji Takvimin'
              : 'Personal Astrology Calendar'}
          </Text>

          <Text
            numberOfLines={2}
            style={[
              styles.calendarDescription,
              { color: palette.muted },
            ]}>
            {isTr
              ? '7 ve 30 günlük önemli tarihlerini gör.'
              : 'View your important dates for the next 7 and 30 days.'}
          </Text>
        </View>

        {!calendarUnlocked && !entitlementLoading ? (
          <Text
            style={[
              styles.premiumBadge,
              {
                backgroundColor: palette.sapphireSoft,
                color: palette.sapphire,
              },
            ]}>
            PREMIUM
          </Text>
        ) : (
          <Ionicons
            color={palette.muted}
            name="chevron-forward"
            size={20}
          />
        )}
      </Pressable>

      <View style={styles.section}>
        <Text
          style={[
            styles.sectionTitle,
            { color: palette.muted },
          ]}>
          {isTr ? 'HESABIM' : 'MY ACCOUNT'}
        </Text>

        <View
          style={[
            styles.menuCard,
            {
              backgroundColor: palette.surface,
              borderColor: palette.border,
            },
          ]}>
          <MenuRow
            icon="checkmark-circle-outline"
            label={isTr ? 'Safir G\u00f6revleri' : 'Safir Tasks'}
            onPress={() => router.push('/tasks' as Href)}
          />

          <Divider />

          <MenuRow
            icon="star-outline"
            label={isTr ? 'Yıldız Geçmişi' : 'Star History'}
            onPress={() => router.push('/star-history' as Href)}
          />

          <Divider />

          <MenuRow
            icon="person-add-outline"
            label={isTr ? 'Arkada\u015f\u0131n\u0131 Davet Et' : 'Invite Friends'}
            onPress={() => router.push('/invite-friends' as Href)}
          />

          <Divider />

          <MenuRow
            icon="diamond-outline"
            label={
              isTr ? 'Premium Üyeliğim' : 'My Premium Membership'
            }
            onPress={() => router.push('/premium-membership' as Href)}
          />

          <Divider />

          <MenuRow
            icon="ban-outline"
            label={isTr ? 'Engellediklerim' : 'Blocked Users'}
            onPress={() => router.push('/blocked-users' as Href)}
          />

          <Divider />

          <MenuRow
            icon="receipt-outline"
            label={
              isTr
                ? 'Satın Alma Geçmişi'
                : 'Purchase History'
            }
            onPress={() => router.push('/purchase-history' as Href)}
          />

          <Divider />

          <MenuRow
            icon="shield-checkmark-outline"
            label={
              isTr
                ? 'Hesap ve Gizlilik'
                : 'Account & Privacy'
            }
            onPress={() => router.push('/settings' as Href)}
          />
        </View>
      </View>

      {error ? (
        <Text style={styles.error}>{error}</Text>
      ) : null}

      <Pressable
        accessibilityRole="button"
        disabled={signingOut}
        onPress={() => void handleSignOut()}
        style={({ pressed }) => [
          styles.signOutButton,
          { borderColor: palette.border },
          (pressed || signingOut) && styles.pressed,
        ]}>
        {signingOut ? (
          <ActivityIndicator color={palette.danger} />
        ) : (
          <>
            <Ionicons
              color={palette.danger}
              name="log-out-outline"
              size={19}
            />
            <Text
              style={[
                styles.signOutText,
                { color: palette.danger },
              ]}>
              {isTr ? 'Çıkış Yap' : 'Sign Out'}
            </Text>
          </>
        )}
      </Pressable>

      <DevPremiumPreviewButton />
    </Screen>
  );
}

function HeaderIcon({
  accessibilityLabel,
  icon,
  badge,
  onPress,
}: {
  accessibilityLabel: string;
  icon: IconName;
  badge?: number;
  onPress: () => void;
}) {
  const palette = usePalette();

  return (
    <Pressable
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.headerIcon,
        {
          backgroundColor: palette.surface,
          borderColor: palette.border,
        },
        pressed && styles.pressed,
      ]}>
      <Ionicons
        color={palette.sapphire}
        name={icon}
        size={21}
      />

      {badge && badge > 0 ? (
        <View style={styles.headerBadge}>
          <Text style={styles.headerBadgeText}>
            {formatUnreadBadge(badge)}
          </Text>
        </View>
      ) : null}
    </Pressable>
  );
}
function AstroChip({
  icon,
  label,
  value,
}: {
  icon: IconName;
  label: string;
  value: string;
}) {
  const palette = usePalette();

  return (
    <View
      style={[
        styles.astroChip,
        { backgroundColor: palette.sapphireSoft },
      ]}>
      <Ionicons
        color={palette.sapphire}
        name={icon}
        size={18}
      />

      <Text
        style={[
          styles.astroLabel,
          { color: palette.muted },
        ]}>
        {label}
      </Text>

      <Text
        numberOfLines={1}
        style={[
          styles.astroValue,
          { color: palette.navy },
        ]}>
        {value}
      </Text>
    </View>
  );
}

function MenuRow({
  icon,
  label,
  value,
  onPress,
}: {
  icon: IconName;
  label: string;
  value?: string;
  onPress: () => void;
}) {
  const palette = usePalette();

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.menuRow,
        pressed && styles.pressed,
      ]}>
      <View
        style={[
          styles.menuIcon,
          { backgroundColor: palette.sapphireSoft },
        ]}>
        <Ionicons
          color={palette.sapphire}
          name={icon}
          size={20}
        />
      </View>

      <Text
        style={[
          styles.menuLabel,
          { color: palette.navy },
        ]}>
        {label}
      </Text>

      {value ? (
        <Text
          style={[
            styles.menuValue,
            { color: palette.muted },
          ]}>
          {value}
        </Text>
      ) : null}

      <Ionicons
        color={palette.muted}
        name="chevron-forward"
        size={18}
      />
    </Pressable>
  );
}

function Divider() {
  const palette = usePalette();

  return (
    <View
      style={[
        styles.divider,
        { backgroundColor: palette.border },
      ]}
    />
  );
}

function formatBirthDate(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);

  if (!match) return value;

  return `${match[3]}.${match[2]}.${match[1]}`;
}

function DevPremiumPreviewButton() {
  const { messages } = useLocale();

  if (!__DEV__) return null;

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() =>
        router.push('/premium-preview' as Href)
      }
      style={styles.previewButton}>
      <Text style={styles.previewButtonText}>
        {messages.dev.premiumPreview}
      </Text>

      <Text style={styles.previewHint}>
        {messages.dev.fixtureOnly}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  topBar: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 48,
  },

  brandRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 9,
  },

  mark: {
    alignItems: 'center',
    backgroundColor: colors.sapphire,
    borderRadius: 13,
    height: 34,
    justifyContent: 'center',
    width: 34,
  },

  markText: {
    color: colors.white,
    fontSize: 19,
    fontWeight: '900',
  },

  brand: {
    fontSize: 17,
    fontWeight: '900',
    letterSpacing: 1.8,
  },

  topActions: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 7,
  },

  headerIcon: {
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1,
    height: 42,
    justifyContent: 'center',
    position: 'relative',
    width: 42,
  },

  headerBadge: {
    alignItems: 'center',
    backgroundColor: colors.danger,
    borderRadius: 9,
    justifyContent: 'center',
    minHeight: 18,
    minWidth: 18,
    paddingHorizontal: 4,
    position: 'absolute',
    right: -4,
    top: -5,
  },

  headerBadgeText: {
    color: colors.white,
    fontSize: 9,
    fontWeight: '900',
  },

  center: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },

  pageHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  pageHeaderCopy: {
    flex: 1,
    gap: 2,
  },

  guestHeader: {
    gap: 5,
  },

  pageTitle: {
    fontSize: 28,
    fontWeight: '900',
    lineHeight: 34,
  },

  pageSubtitle: {
    fontSize: 14.5,
    lineHeight: 20,
  },

  greetingBlock: {
    marginTop: 4,
  },

  greetingText: {
    fontSize: 24,
    fontWeight: '900',
    lineHeight: 30,
  },

  profileCard: {
    borderRadius: 24,
    borderWidth: 1,
    gap: 18,
    padding: 18,
  },

  identityRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 14,
  },

  avatar: {
    alignItems: 'center',
    borderRadius: 40,
    height: 80,
    justifyContent: 'center',
    overflow: 'hidden',
    width: 80,
  },

  avatarImage: {
    height: '100%',
    width: '100%',
  },

  avatarCamera: {
    alignItems: 'center',
    borderRadius: 14,
    bottom: 1,
    height: 28,
    justifyContent: 'center',
    position: 'absolute',
    right: 1,
    width: 28,
  },

  avatarText: {
    fontSize: 23,
    fontWeight: '900',
  },

  identityCopy: {
    flex: 1,
    gap: 7,
  },

  moodStatus: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 7,
    marginTop: 3,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },

  moodEmoji: {
    fontSize: 21,
    lineHeight: 25,
  },

  moodStatusText: {
    fontSize: 12,
    fontWeight: '800',
  },


  nameRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },

  name: {
    flex: 1,
    fontSize: 21,
    fontWeight: '900',
    lineHeight: 27,
  },


  skyBadge: {
    alignItems: 'center',
    height: 48,
    justifyContent: 'center',
    position: 'absolute',
    right: 2,
    top: 15,
    width: 42,
    zIndex: 5,
  },

  skyBadgeMedal: {
    alignItems: 'center',
    backgroundColor: '#C99B32',
    borderRadius: 18,
    height: 36,
    justifyContent: 'center',
    position: 'absolute',
    top: 0,
    width: 36,
    zIndex: 2,
  },

  skyBadgeInner: {
    alignItems: 'center',
    backgroundColor: '#10264D',
    borderColor: '#F1CA68',
    borderRadius: 14,
    borderWidth: 1.5,
    height: 28,
    justifyContent: 'center',
    position: 'relative',
    width: 28,
  },

  skyBadgeSpark: {
    position: 'absolute',
    right: 2,
    top: 2,
  },

  skyBadgeRibbons: {
    bottom: 1,
    flexDirection: 'row',
    gap: 1,
    position: 'absolute',
    zIndex: 1,
  },

  skyBadgeRibbon: {
    backgroundColor: '#C99B32',
    borderBottomLeftRadius: 2,
    borderBottomRightRadius: 2,
    height: 17,
    width: 8,
  },

  skyBadgeRibbonLeft: {
    transform: [{ rotate: '12deg' }],
  },

  skyBadgeRibbonRight: {
    transform: [{ rotate: '-12deg' }],
  },

  astrologyRow: {
    flexDirection: 'row',
    gap: 8,
  },

  astroChip: {
    alignItems: 'center',
    borderRadius: 16,
    flex: 1,
    gap: 3,
    minHeight: 78,
    paddingHorizontal: 7,
    paddingVertical: 10,
  },

  astroLabel: {
    fontSize: 11,
    fontWeight: '700',
  },

  astroValue: {
    fontSize: 14,
    fontWeight: '900',
  },

  editButton: {
    alignItems: 'center',
    borderRadius: 15,
    flexDirection: 'row',
    gap: 7,
    justifyContent: 'center',
    minHeight: 48,
  },

  editButtonText: {
    fontSize: 15,
    fontWeight: '800',
  },

  todaySkyCard: {
    alignItems: 'center',
    borderRadius: 21,
    flexDirection: 'row',
    gap: 13,
    padding: 16,
  },

  todaySkyIcon: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.10)',
    borderRadius: 17,
    height: 50,
    justifyContent: 'center',
    width: 50,
  },

  todaySkyCopy: {
    flex: 1,
    gap: 3,
  },

  todaySkyEyebrow: {
    color: colors.gold,
    fontSize: 10.5,
    fontWeight: '900',
    letterSpacing: 0.8,
  },

  todaySkyTitle: {
    color: colors.white,
    fontSize: 16.5,
    fontWeight: '900',
    lineHeight: 21,
  },

  todaySkyDescription: {
    color: '#DCEAF8',
    fontSize: 12,
    lineHeight: 17,
  },
  calendarCard: {
    alignItems: 'center',
    borderRadius: 19,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 12,
    padding: 14,
  },

  calendarIcon: {
    alignItems: 'center',
    borderRadius: 15,
    height: 46,
    justifyContent: 'center',
    width: 46,
  },

  calendarCopy: {
    flex: 1,
    gap: 3,
  },

  calendarTitle: {
    fontSize: 16,
    fontWeight: '800',
  },

  calendarDescription: {
    fontSize: 12.5,
    lineHeight: 17,
  },

  premiumBadge: {
    borderRadius: 99,
    fontSize: 9.5,
    fontWeight: '900',
    letterSpacing: 0.6,
    overflow: 'hidden',
    paddingHorizontal: 7,
    paddingVertical: 5,
  },

  section: {
    gap: 7,
  },

  sectionTitle: {
    fontSize: 11.5,
    fontWeight: '800',
    letterSpacing: 0.6,
    paddingLeft: 4,
  },

  menuCard: {
    borderRadius: 19,
    borderWidth: 1,
    overflow: 'hidden',
    paddingHorizontal: 14,
  },

  menuRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 11,
    minHeight: 62,
  },

  menuIcon: {
    alignItems: 'center',
    borderRadius: 12,
    height: 38,
    justifyContent: 'center',
    width: 38,
  },

  menuLabel: {
    flex: 1,
    fontSize: 15.5,
    fontWeight: '600',
  },

  menuValue: {
    fontSize: 12.5,
    fontWeight: '700',
  },

  divider: {
    height: StyleSheet.hairlineWidth,
    marginLeft: 49,
  },

  signOutButton: {
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 7,
    justifyContent: 'center',
    minHeight: 52,
  },

  signOutText: {
    fontSize: 15,
    fontWeight: '800',
  },

  actions: {
    gap: 12,
  },

  primaryButton: {
    alignItems: 'center',
    backgroundColor: colors.sapphire,
    borderRadius: 16,
    justifyContent: 'center',
    minHeight: 58,
  },

  primaryButtonText: {
    color: colors.white,
    fontSize: 17,
    fontWeight: '800',
  },

  secondaryButton: {
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1.5,
    justifyContent: 'center',
    minHeight: 56,
  },

  secondaryButtonText: {
    fontSize: 17,
    fontWeight: '700',
  },

  error: {
    color: colors.danger,
    fontSize: 14,
    textAlign: 'center',
  },

  pressed: {
    opacity: 0.62,
  },

  previewButton: {
    alignItems: 'center',
    backgroundColor: colors.navy,
    borderRadius: 16,
    gap: 3,
    justifyContent: 'center',
    minHeight: 58,
    paddingHorizontal: 14,
  },

  previewButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '900',
  },

  previewHint: {
    color: colors.sapphireSoft,
    fontSize: 11,
    fontWeight: '700',
  },
});
