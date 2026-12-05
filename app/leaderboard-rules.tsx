import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Screen } from '@/components/Screen';
import { useLocale, usePalette } from '@/localization';

export default function LeaderboardRulesScreen() {
  const palette = usePalette();
  const { locale } = useLocale();

  const isTr = locale === 'tr';

  return (
    <Screen bottomPadding={80}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.back()}
          style={[
            styles.backButton,
            {
              backgroundColor:
                palette.surface,
              borderColor:
                palette.border,
            },
          ]}>
          <Ionicons
            color={palette.navy}
            name="chevron-back"
            size={24}
          />
        </Pressable>

        <View style={styles.headerCopy}>
          <Text
            style={[
              styles.title,
              { color: palette.navy },
            ]}>
            {isTr
              ? 'Yarışma Kuralları'
              : 'Competition Rules'}
          </Text>

          <Text
            style={[
              styles.subtitle,
              { color: palette.muted },
            ]}>
            {isTr
              ? 'Safir Can Aylık Liderlik Yarışması'
              : 'Safir Can Monthly Leaderboard'}
          </Text>
        </View>
      </View>

      <RuleCard
        title={
          isTr
            ? '1. Yarışmanın Yapısı'
            : '1. Competition Structure'
        }
        text={
          isTr
            ? 'Safir Can Aylık Liderlik Yarışması, uygulama içindeki doğrulanmış günlük aktivitelerden puan kazanılan ücretsiz bir kullanıcı etkinliğidir. Yarışma çekiliş değildir. Kazananlar şansa göre değil, toplam doğrulanmış puan sıralamasına göre belirlenir.'
            : 'The Safir Can Monthly Leaderboard is a free competition based on verified in-app activity. It is not a lottery. Winners are determined by verified points.'
        }
      />

      <RuleCard
        title={
          isTr
            ? '2. Katılım'
            : '2. Participation'
        }
        text={
          isTr
            ? 'Safir Can uygulamasında geçerli bir kullanıcı hesabı bulunan kullanıcılar yarışmaya katılabilir. Katılım ücretsizdir. Premium üyelik, Yıldız satın alma veya herhangi bir ödeme yapmak puan kazandırmaz ve yarışmada avantaj sağlamaz.'
            : 'Participation is free for eligible Safir Can users. Purchases, Premium membership or Stars do not provide leaderboard points or an advantage.'
        }
      />

      <RuleCard
        title={
          isTr
            ? '3. Yarışma Dönemi'
            : '3. Competition Period'
        }
        text={
          isTr
            ? 'Her yarışma bir takvim ayı boyunca devam eder. Yeni sezon her ayın 1. günü saat 00.00’da başlar ve ayın son günü saat 23.59.59’da sona erer. Europe/Istanbul saat dilimi esas alınır. Yeni ay başladığında puanlar yeni sezon için sıfırlanır.'
            : 'Each competition runs for one calendar month. A new season begins on the first day of each month. Europe/Istanbul time is used.'
        }
      />

      <RuleCard
        title={
          isTr
            ? '4. Puan Kazanma'
            : '4. Earning Points'
        }
        text={
          isTr
            ? 'Günün transit mesajını okumak 5 puan, günlük modunu belirlemek 5 puan, günlük görevleri tamamlamak 15 puan, o günün tüm günlük aktivitelerini tamamlamak 10 bonus puan ve 7 günlük astroloji serisini tamamlamak 30 bonus puan kazandırır. Aynı aktivite aynı dönem içinde tekrar edilerek ek puan kazanılamaz.'
            : 'Daily transit reading earns 5 points, mood selection 5 points, completing daily tasks 15 points, completing all daily activities 10 bonus points and completing a 7-day astrology streak 30 bonus points.'
        }
      />

      <RuleCard
        title={
          isTr
            ? '5. Liderlik Tablosu'
            : '5. Leaderboard'
        }
        text={
          isTr
            ? 'Kullanıcılar toplam doğrulanmış puanlarına göre sıralanır. İlk 3 kullanıcı podyum alanında, 4.–10. sıralar ise liste halinde gösterilir. Kullanıcı ilk 10 içerisinde değilse kendi sırasını ve puanını ayrıca görebilir.'
            : 'Users are ranked by total verified points. The top 3 appear on the podium and ranks 4–10 are listed below.'
        }
      />

      <RuleCard
        title={
          isTr
            ? '6. Eşit Puan'
            : '6. Ties'
        }
        text={
          isTr
            ? 'Eşit puan durumunda daha fazla farklı günde doğrulanmış aktivite yapan kullanıcı üst sırada yer alır. Bu değer de eşitse aynı puana daha erken ulaşan kullanıcı üst sırada kabul edilir.'
            : 'If points are tied, the user with more verified activity days ranks higher. If still tied, the user who reached the score earlier ranks higher.'
        }
      />

      <RuleCard
        title={
          isTr
            ? '7. Ödüller'
            : '7. Prizes'
        }
        text={
          isTr
            ? '1. sıra: Safir ile telefon üzerinden doğum haritası danışmanlığı. 2. sıra: Horary Astroloji danışmanlığı. 3. sıra: Safir Can uygulamasında kullanılmak üzere 500 Yıldız. Ödüller nakde çevrilemez.'
            : '1st place: birth chart consultation with Safir by phone. 2nd place: Horary Astrology consultation. 3rd place: 500 Stars for use in the Safir Can app. Prizes cannot be exchanged for cash.'
        }
      />

      <RuleCard
        title={
          isTr
            ? '8. Kazananların Açıklanması'
            : '8. Winner Announcement'
        }
        text={
          isTr
            ? 'Kazananlar takip eden ayın 1. günü açıklanır. Sonuçlar Liderlik Tablosu ekranında ve bildirim izni veren kullanıcılara push bildirimi ile duyurulabilir. Bildirim izni vermek yarışmaya katılım şartı değildir.'
            : 'Winners are announced on the first day of the following month. Push notifications may be sent to users who have enabled notifications.'
        }
      />

      <RuleCard
        title={
          isTr
            ? '9. Haksız Kullanım'
            : '9. Fair Use'
        }
        text={
          isTr
            ? 'Sahte hesap kullanımı, otomatik işlem sistemleri, API veya uygulama manipülasyonu, teknik açıkların kötüye kullanılması veya tamamlanmamış aktivitelerden puan elde etmeye çalışılması yasaktır. Geçersiz puanlar silinebilir ve kötüye kullanım tespit edilen kullanıcı yarışmadan çıkarılabilir.'
            : 'Fake accounts, automation, API manipulation and abuse of technical vulnerabilities are prohibited. Invalid points may be removed and abusive accounts may be disqualified.'
        }
      />

      <RuleCard
        title={
          isTr
            ? '10. Gizlilik'
            : '10. Privacy'
        }
        text={
          isTr
            ? 'Liderlik tablosunda yalnızca gerekli profil bilgileri gösterilir. Kullanıcının herkese açık profil bilgileri bulunmuyorsa standart profil görseli ve anonimleştirilmiş kullanıcı bilgisi kullanılabilir.'
            : 'Only necessary profile information is shown on the leaderboard. Anonymous display may be used when public profile information is unavailable.'
        }
      />

      <View
        style={[
          styles.appleCard,
          {
            backgroundColor:
              palette.sapphireSoft,
            borderColor:
              palette.border,
          },
        ]}>
        <Ionicons
          color={palette.sapphire}
          name="information-circle-outline"
          size={22}
        />

        <Text
          style={[
            styles.appleText,
            { color: palette.navy },
          ]}>
          {isTr
            ? 'Apple Inc. bu yarışmanın sponsoru değildir; yarışmayı düzenlememekte, yönetmemekte ve ödüllerden sorumlu bulunmamaktadır. Yarışma Safir Can tarafından düzenlenmektedir.'
            : 'Apple Inc. is not a sponsor of this competition and is not responsible for its administration or prizes. The competition is organized by Safir Can.'}
        </Text>
      </View>

      <Text
        style={[
          styles.footer,
          { color: palette.muted },
        ]}>
        {isTr
          ? 'Yarışmaya katılan kullanıcılar bu kuralları kabul etmiş sayılır.'
          : 'Participation in the competition constitutes acceptance of these rules.'}
      </Text>
    </Screen>
  );
}

function RuleCard({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  const palette = usePalette();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor:
            palette.surface,
          borderColor:
            palette.border,
        },
      ]}>
      <Text
        style={[
          styles.cardTitle,
          { color: palette.navy },
        ]}>
        {title}
      </Text>

      <Text
        style={[
          styles.cardText,
          { color: palette.muted },
        ]}>
        {text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
  },

  backButton: {
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },

  headerCopy: {
    flex: 1,
  },

  title: {
    fontSize: 22,
    fontWeight: '800',
  },

  subtitle: {
    fontSize: 12,
    lineHeight: 17,
    marginTop: 2,
  },

  card: {
    borderRadius: 18,
    borderWidth: 1,
    gap: 7,
    padding: 16,
  },

  cardTitle: {
    fontSize: 15,
    fontWeight: '800',
  },

  cardText: {
    fontSize: 13,
    lineHeight: 20,
  },

  appleCard: {
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 10,
    padding: 16,
  },

  appleText: {
    flex: 1,
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 19,
  },

  footer: {
    fontSize: 11,
    lineHeight: 17,
    paddingHorizontal: 8,
    textAlign: 'center',
  },
});
