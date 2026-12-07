import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import '@/widgets/TodaysSkyWidget';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { colors, darkColors } from '@/constants/theme';
import { AuthProvider } from '@/features/auth/AuthProvider';
import { AstrologyChartProvider } from '@/features/astrology/AstrologyChartProvider';
import { IAPProvider } from '@/features/iap';
import { EntitlementProvider } from '@/features/premium/EntitlementProvider';
import { GlobalTabBar } from '@/components/GlobalTabBar';
import { SocialNotificationProvider } from '@/features/social/SocialNotificationProvider';
import { LocaleProvider, useLocale } from '@/localization';
import { AccountLifecycleProvider } from '@/features/account/AccountLifecycleProvider';
import { AccountLifecycleGate } from '@/features/account/AccountLifecycleGate';

export default function RootLayout() {
  return <SafeAreaProvider><AuthProvider><LocaleProvider><AccountLifecycleProvider><AccountLifecycleGate><AppShell /></AccountLifecycleGate></AccountLifecycleProvider></LocaleProvider></AuthProvider></SafeAreaProvider>;
}

function AppShell() {
  const { colorScheme, locale } = useLocale();
  const { messages } = useLocale();
  const palette = colorScheme === 'dark' ? darkColors : colors;
  const authHeader = { headerBackTitle: locale === 'tr' ? 'Geri' : 'Back', headerStyle: { backgroundColor: palette.background }, headerTintColor: palette.navy } as const;
  return <SocialNotificationProvider><EntitlementProvider><IAPProvider><AstrologyChartProvider><StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} /><View style={[styles.shell, { backgroundColor: palette.background }]}><View style={styles.content}><Stack screenOptions={{ contentStyle: { backgroundColor: palette.background }, headerShadowVisible: false }}>
    <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    <Stack.Screen name="birth-chart" options={{ title: messages.routes.birthChart, ...authHeader }} />
    <Stack.Screen name="chart-result" options={{ title: messages.routes.chartResult, ...authHeader }} />
    <Stack.Screen name="full-chart" options={{ title: messages.routes.fullChart, ...authHeader }} />
    <Stack.Screen name="annual-forecast" options={{ title: messages.routes.annualForecast, ...authHeader }} />
    <Stack.Screen name="synastry" options={{ title: 'Sinastri', ...authHeader }} />
    <Stack.Screen name="rising-sign" options={{ title: messages.routes.rising, ...authHeader }} />
    <Stack.Screen name="moon-sign" options={{ title: messages.routes.moon, ...authHeader }} />
    <Stack.Screen name="venus-sign" options={{ title: messages.routes.venus, ...authHeader }} />
    <Stack.Screen name="zodiac-compatibility" options={{ title: messages.routes.compatibility, ...authHeader }} />
    <Stack.Screen name="daily-transits" options={{ title: messages.routes.transits, ...authHeader }} />
    <Stack.Screen name="professional-astrology" options={{ title: messages.routes.professionalAstrology, ...authHeader }} />
    <Stack.Screen name="professional-transits" options={{ title: messages.routes.professionalTransits, ...authHeader }} />
    <Stack.Screen name="professional-retro" options={{ title: messages.routes.professionalRetro, ...authHeader }} />
    <Stack.Screen name="professional-eclipses" options={{ title: messages.routes.professionalEclipses, ...authHeader }} />
    <Stack.Screen name="professional-void-moon" options={{ title: messages.routes.professionalVoidMoon, ...authHeader }} />
    <Stack.Screen name="professional-planetary-hours" options={{ title: messages.routes.professionalPlanetaryHours, ...authHeader }} />
    <Stack.Screen name="professional-calendar" options={{ title: messages.routes.professionalCalendar, ...authHeader }} />
    <Stack.Screen name="astro-calendar" options={{ headerShown: false }} />
    <Stack.Screen
      name="future-notes"
      options={{ headerShown: false }}
    />
    <Stack.Screen name="leaderboard" options={{ headerShown: false }} />
    <Stack.Screen name="leaderboard-rules" options={{ headerShown: false }} />
    <Stack.Screen name="astrology-education" options={{ title: locale === 'tr' ? 'Temel Astroloji E\u011fitimi' : 'Basic Astrology Course', ...authHeader }} />
    <Stack.Screen name="astrology-lesson" options={{ title: locale === 'tr' ? 'Astroloji E\u011fitimi' : 'Astrology Course', ...authHeader }} />
      <Stack.Screen
        name="astrology-level-two"
        options={{ title: 'Astroloji E\u011fitimi' }}
      />
      <Stack.Screen
        name="astrology-level-three"
        options={{ title: 'Astroloji E\u011fitimi' }}
      />
      <Stack.Screen
        name="astrology-level-four"
        options={{ title: 'Astroloji E\u011fitimi' }}
      />
      <Stack.Screen
        name="astrology-level-five"
        options={{ title: 'Astroloji E\u011fitimi' }}
      />
      <Stack.Screen
        name="astrology-level-six"
        options={{ title: 'Astroloji E\u011fitimi' }}
      />
      <Stack.Screen
        name="astrology-level-seven"
        options={{ title: locale === 'tr' ? 'A\u00e7\u0131lar ve A\u00e7\u0131 Kal\u0131plar\u0131' : 'Aspects and Aspect Patterns', ...authHeader }}
      />
      <Stack.Screen
        name="astrology-level-eight"
        options={{ title: locale === 'tr' ? 'Y\u00f6neticilikler ve Asaletler' : 'Rulerships and Essential Dignities', ...authHeader }}
      />
      <Stack.Screen
        name="astrology-level-nine"
        options={{ title: locale === 'tr' ? 'Sinastri ve \u0130li\u015fki Astrolojisi' : 'Synastry and Relationship Astrology', ...authHeader }}
      />
      <Stack.Screen
        name="astrology-level-ten"
        options={{ title: locale === 'tr' ? '\u00d6ng\u00f6r\u00fc Teknikleri' : 'Predictive Techniques', ...authHeader }}
      />
      <Stack.Screen
        name="astrology-level-eleven"
        options={{ title: locale === 'tr' ? 'Do\u011fum Saati Rektifikasyonu' : 'Birth Time Rectification', ...authHeader }}
      />
      <Stack.Screen
        name="astrology-level-twelve"
        options={{ title: locale === 'tr' ? 'Harita Sentezi ve Profesyonel Yorum' : 'Chart Synthesis and Professional Interpretation', ...authHeader }}
      />
    <Stack.Screen name="moon-calendar" options={{ title: messages.routes.moonCalendar, ...authHeader }} />
    <Stack.Screen name="ask" options={{ headerShown: false }} />
    <Stack.Screen name="questions/index" options={{ title: messages.routes.questions, ...authHeader }} />
    <Stack.Screen name="questions/[id]" options={{ title: messages.routes.questionDetail, ...authHeader }} />
    <Stack.Screen name="community" options={{ title: 'SafirCan', ...authHeader }} />
    <Stack.Screen name="soulmate" options={{ title: 'Ruh EÃ…Å¸i', ...authHeader }} />
    <Stack.Screen name="private-chat" options={{ title: 'Ãƒâ€“zel MesajlaÃ…Å¸ma', ...authHeader }} />
    <Stack.Screen name="zodiac-group" options={{ title: 'BurÃƒÂ§ Grubu', ...authHeader }} />
    <Stack.Screen name="social-profile" options={{ title: 'Sosyal Profil', ...authHeader }} />
    {__DEV__ ? <Stack.Screen name="premium-preview" options={{ title: messages.premiumPreview.preview, ...authHeader }} /> : null}
    <Stack.Screen name="premium" options={{ title: messages.routes.premium, ...authHeader }} />
    <Stack.Screen name="rectification" options={{ title: messages.routes.rectification, ...authHeader }} />
    <Stack.Screen name="rectification-form" options={{ title: messages.routes.rectificationForm, ...authHeader }} />
    <Stack.Screen name="rectification-review" options={{ title: messages.routes.rectificationReview, ...authHeader }} />
    <Stack.Screen name="rectification-success" options={{ headerShown: false }} />
    <Stack.Screen name="rectification-result" options={{ title: messages.routes.rectificationResult, ...authHeader }} />
    <Stack.Screen name="rectification-upsell" options={{ headerShown: false }} />
    <Stack.Screen name="sign-up" options={{ title: messages.routes.signUp, ...authHeader }} />
    <Stack.Screen name="sign-in" options={{ title: messages.routes.signIn, ...authHeader }} />
    <Stack.Screen name="profile-edit" options={{ headerShown: false }} />
    <Stack.Screen name="notifications" options={{ title: locale === 'tr' ? 'Bildirimler' : 'Notifications', ...authHeader }} />
    <Stack.Screen name="tasks" options={{ title: locale === 'tr' ? 'Safir G\u00f6revleri' : 'Safir Tasks', ...authHeader }} />
    <Stack.Screen name="mood" options={{ title: locale === 'tr' ? 'Bug\u00fcnk\u00fc Modun' : 'Today\u0027s Mood', ...authHeader }} />
    <Stack.Screen name="star-history" options={{ title: locale === 'tr' ? 'Y\u0131ld\u0131z Ar\u015fivi' : 'Star Archive', ...authHeader }} />
    <Stack.Screen name="notification-settings" options={{ title: locale === 'tr' ? 'Bildirim Ayarlar\u0131' : 'Notification Settings', ...authHeader }} />
    <Stack.Screen name="invite-friends" options={{ title: locale === 'tr' ? 'Arkada\u015f\u0131n\u0131 Davet Et' : 'Invite Friends', ...authHeader }} />
    <Stack.Screen name="blocked-users" options={{ title: locale === 'tr' ? 'Engellediklerim' : 'Blocked Users', ...authHeader }} />
    <Stack.Screen name="purchase-history" options={{ title: locale === 'tr' ? 'SatÃ„Â±n Alma GeÃƒÂ§miÃ…Å¸i' : 'Purchase History', ...authHeader }} />
    <Stack.Screen name="premium-membership" options={{ title: locale === 'tr' ? 'Premium ÃƒÅ“yeliÃ„Å¸im' : 'My Premium Membership', ...authHeader }} />
    <Stack.Screen name="settings" options={{ headerShown: false }} />
    <Stack.Screen name="legal/[document]" options={{ headerShown: false }} />
    <Stack.Screen name="account/deletion" options={{ headerShown: false }} />
  </Stack></View><GlobalTabBar /></View></AstrologyChartProvider></IAPProvider></EntitlementProvider></SocialNotificationProvider>;
}

const styles = StyleSheet.create({ shell: { flex: 1 }, content: { flex: 1 } });
