import Ionicons from '@expo/vector-icons/Ionicons';
import { router, type Href } from 'expo-router';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { SectionHeader } from '@/components/SectionHeader';
import { colors } from '@/constants/theme';
import { useAuth } from '@/features/auth/AuthProvider';
import { useEntitlements } from '@/features/premium/EntitlementProvider';
import { useLocale, usePalette } from '@/localization';

type ToolItem = {
  id: string;
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  route: Href;
};

export default function ProfessionalAstrologyScreen() {
  const { messages } = useLocale();
  const palette = usePalette();
  const { loading: authLoading, session } = useAuth();
  const { loading: entitlementLoading, hasEntitlement, refreshEntitlements } = useEntitlements();
  const m = messages.professionalAstrology;

  const tools: ToolItem[] = [
    {
      id: 'transits',
      icon: 'planet-outline',
      title: m.transits,
      description: m.transitsCopy,
      route: '/professional-transits',
    },
    {
      id: 'retro',
      icon: 'repeat-outline',
      title: m.retro,
      description: m.retroCopy,
      route: '/professional-retro',
    },
    {
      id: 'eclipses',
      icon: 'contrast-outline',
      title: m.eclipses,
      description: m.eclipsesCopy,
      route: '/professional-eclipses',
    },
    {
      id: 'void-moon',
      icon: 'moon-outline',
      title: m.voidMoon,
      description: m.voidMoonCopy,
      route: '/professional-void-moon',
    },
    {
      id: 'planetary-hours',
      icon: 'time-outline',
      title: m.planetaryHours,
      description: m.planetaryHoursCopy,
      route: '/professional-planetary-hours',
    },
    {
      id: 'calendar',
      icon: 'calendar-outline',
      title: m.calendar,
      description: m.calendarCopy,
      route: '/professional-calendar',
    },
  ];

  if (authLoading || entitlementLoading) {
    return (
      <Screen>
        <View style={styles.center}>
          <ActivityIndicator color={palette.sapphire} size="large" />
          <Text style={[styles.muted, { color: palette.muted }]}>{m.loading}</Text>
        </View>
      </Screen>
    );
  }

  if (!session) {
    return (
      <Screen>
        <SectionHeader eyebrow={m.eyebrow} title={m.title} description={m.description} />
        <AccessCard
          icon="person-circle-outline"
          title={m.signInRequired}
          action={m.signIn}
          onPress={() => router.push('/sign-in')}
        />
      </Screen>
    );
  }

  const hasPremium = hasEntitlement('safircan_premium');

  if (!hasPremium) {
    return (
      <Screen>
        <SectionHeader eyebrow={m.eyebrow} title={m.title} description={m.description} />
        <AccessCard
          icon="diamond-outline"
          title={m.premiumRequired}
          action={m.upgrade}
          onPress={() => router.push('/premium?selectedFeature=Profesyonel%20Astroloji' as Href)}
        />
        <Pressable
          accessibilityRole="button"
          onPress={() => void refreshEntitlements()}
          style={({ pressed }) => [styles.secondaryButton, { borderColor: palette.border }, pressed && styles.pressed]}
        >
          <Text style={[styles.secondaryButtonText, { color: palette.sapphire }]}>{m.retry}</Text>
        </Pressable>
      </Screen>
    );
  }

  return (
    <Screen bottomPadding={90}>
      <SectionHeader eyebrow={m.eyebrow} title={m.title} description={m.description} />

      <View style={styles.grid}>
        {tools.map((tool) => (
          <Pressable
            accessibilityRole="button"
            key={tool.id}
            onPress={() => router.push(tool.route)}
            style={({ pressed }) => [
              styles.toolCard,
              {
                backgroundColor: palette.surface,
                borderColor: palette.border,
              },
              pressed && styles.pressed,
            ]}
          >
            <View style={[styles.iconWrap, { backgroundColor: palette.sapphireSoft }]}>
              <Ionicons color={palette.sapphire} name={tool.icon} size={25} />
            </View>

            <View style={styles.toolCopy}>
              <Text style={[styles.toolTitle, { color: palette.navy }]}>{tool.title}</Text>
              <Text style={[styles.toolDescription, { color: palette.muted }]}>{tool.description}</Text>
            </View>

            <Ionicons color={palette.sapphire} name="chevron-forward" size={22} />
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}

function AccessCard({
  icon,
  title,
  action,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  action: string;
  onPress: () => void;
}) {
  const palette = usePalette();

  return (
    <View
      style={[
        styles.accessCard,
        {
          backgroundColor: palette.surface,
          borderColor: palette.border,
        },
      ]}
    >
      <View style={[styles.accessIcon, { backgroundColor: palette.sapphireSoft }]}>
        <Ionicons color={palette.sapphire} name={icon} size={34} />
      </View>

      <Text style={[styles.accessTitle, { color: palette.navy }]}>{title}</Text>

      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
      >
        <Text style={styles.primaryButtonText}>{action}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    flex: 1,
    gap: 12,
    justifyContent: 'center',
    minHeight: 320,
  },
  muted: {
    fontSize: 15,
    textAlign: 'center',
  },
  grid: {
    gap: 12,
  },
  toolCard: {
    alignItems: 'center',
    borderRadius: 20,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 13,
    padding: 16,
  },
  iconWrap: {
    alignItems: 'center',
    borderRadius: 16,
    height: 50,
    justifyContent: 'center',
    width: 50,
  },
  toolCopy: {
    flex: 1,
    gap: 4,
  },
  toolTitle: {
    fontSize: 17,
    fontWeight: '900',
  },
  toolDescription: {
    fontSize: 13,
    lineHeight: 19,
  },
  accessCard: {
    alignItems: 'center',
    borderRadius: 22,
    borderWidth: 1,
    gap: 14,
    padding: 24,
  },
  accessIcon: {
    alignItems: 'center',
    borderRadius: 20,
    height: 62,
    justifyContent: 'center',
    width: 62,
  },
  accessTitle: {
    fontSize: 18,
    fontWeight: '900',
    lineHeight: 25,
    textAlign: 'center',
  },
  primaryButton: {
    alignItems: 'center',
    alignSelf: 'stretch',
    backgroundColor: colors.sapphire,
    borderRadius: 15,
    justifyContent: 'center',
    minHeight: 52,
    paddingHorizontal: 16,
  },
  primaryButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 0.3,
  },
  secondaryButton: {
    alignItems: 'center',
    borderRadius: 15,
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: 48,
  },
  secondaryButtonText: {
    fontSize: 14,
    fontWeight: '900',
  },
  pressed: {
    opacity: 0.76,
  },
});