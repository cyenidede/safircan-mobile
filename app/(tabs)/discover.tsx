import { router, type Href, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { SectionHeader } from '@/components/SectionHeader';
import { colors } from '@/constants/theme';
import { PREMIUM_PRODUCTS } from '@/constants/products';
import { useAuth } from '@/features/auth/AuthProvider';
import { getAstrologyEducation } from '@/features/education/api';
import { useIAP } from '@/features/iap';
import { useLocale, usePalette } from '@/localization';

export default function DiscoverScreen() {
  const { messages, locale } = useLocale();
  const palette = usePalette();
  const m = messages.discover;
  const { session } = useAuth();
  const { displayPrice } = useIAP();
  const synastryPrice = displayPrice('synastry');

  const [educationCompletedLevelCount, setEducationCompletedLevelCount] =
    useState(0);
  const [educationTotalLevels, setEducationTotalLevels] =
    useState(12);

  useFocusEffect(
    useCallback(() => {
      const token = session?.access_token;

      if (!token) {
        setEducationCompletedLevelCount(0);
        return;
      }

      let active = true;

      void getAstrologyEducation(token)
        .then((state) => {
          if (active) {
            setEducationCompletedLevelCount(state.completedLevelCount);
            setEducationTotalLevels(state.totalLevels);
          }
        })
        .catch(() => {
          if (active) {
            setEducationCompletedLevelCount(0);
          }
        });

      return () => {
        active = false;
      };
    }, [session?.access_token]),
  );

  const topics = [
    {
      id: 'astrology-education',
      title: locale === 'tr' ? 'Temel Astroloji E\u011fitimi' : 'Basic Astrology Course',
      meta: educationCompletedLevelCount >= educationTotalLevels
        ? locale === 'tr'
          ? 'Tamamland\u0131'
          : 'Completed'
        : locale === 'tr'
          ? `${educationCompletedLevelCount} / ${educationTotalLevels} Seviye Tamamland\u0131`
          : `${educationCompletedLevelCount} / ${educationTotalLevels} Levels Completed`,
      route: '/astrology-education' as Href,
    },
    {
      id: 'leaderboard',
      title: locale === 'tr'
        ? 'Ayın Liderleri 🏆'
        : 'Leaders of the Month 🏆',
      meta: locale === 'tr'
        ? "Görevleri tamamla, puanını arttır\nve ilk 3'e gir"
        : 'Complete tasks, earn points and reach the top 3',
      route: '/leaderboard' as Href,
    },
    {
      id: 'future-notes',
      title: locale === 'tr'
        ? 'Kendine Not Bırak'
        : 'Leave Yourself a Note',
      meta: locale === 'tr'
        ? 'Gelecekteki kendine bir not gönder'
        : 'Send a note to your future self',
      route: '/future-notes' as Href,
    },
    { id: 'ascendant', title: m.ascendant, route: '/rising-sign' as Href },
    { id: 'moon', title: m.moon, route: '/moon-sign' as Href },
    { id: 'venus', title: m.venus, route: '/venus-sign' as Href },
    { id: 'compatibility', title: m.compatibility, route: '/zodiac-compatibility' as Href },
    ...(PREMIUM_PRODUCTS.synastry.appStoreProductId
      ? [{
          id: 'synastry',
          title: m.synastry,
          meta: synastryPrice
            ? `${m.premium} · ${synastryPrice}`
            : m.premium,
          route: '/synastry' as Href,
        }]
      : []),
    { id: 'transits', title: m.transits, route: '/daily-transits' as Href },
    { id: 'moon-calendar', title: m.moonCalendar, route: '/moon-calendar' as Href },
    { id: 'professional-astrology', title: messages.professionalAstrology.title, meta: `${m.premium} · PRO`, route: '/professional-astrology' as Href },
  ] as const;
  return <Screen>
    <SectionHeader eyebrow={m.eyebrow} title={m.title} description={m.description} />
    {topics.map((topic) => {
      const isEnabled = 'route' in topic;
      return <Pressable
        accessibilityRole={isEnabled ? 'button' : undefined}
        disabled={!isEnabled}
        key={topic.id}
        onPress={() => { if (isEnabled) router.push(topic.route); }}
        style={({ pressed }) => [styles.row, { backgroundColor: palette.surface, borderColor: palette.border }, pressed && styles.rowPressed]}
      >
        <View style={styles.copy}>
          <Text style={[styles.title, { color: palette.navy }]}>{topic.title}</Text>
          {'meta' in topic ? <Text style={styles.meta}>{topic.meta}</Text> : null}
        </View>
        <Text style={styles.arrow}>›</Text>
      </Pressable>;
    })}
  </Screen>;
}

const styles = StyleSheet.create({
  row: { alignItems: 'center', backgroundColor: colors.surface, borderColor: colors.border, borderRadius: 18, borderWidth: 1, flexDirection: 'row', minHeight: 68, paddingHorizontal: 18 },
  rowPressed: { opacity: 0.72 },
  copy: { flex: 1, gap: 3 },
  title: { color: colors.navy, fontSize: 17, fontWeight: '700' },
  meta: { color: colors.gold, fontSize: 13, fontWeight: '800' },
  arrow: { color: colors.sapphire, fontSize: 30 },
});
