import { router, type Href } from 'expo-router';
import { useRef, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { colors } from '@/constants/theme';
import { PREMIUM_PRODUCTS } from '@/constants/products';
import { useIAP } from '@/features/iap';
import { useLocale, usePalette } from '@/localization';

import type { SocialUsage } from './api';

type PaymentMode = 'free' | 'stars';

export function ChatComposer({
  usage,
  sending,
  immediate = false,
  onSend,
}: {
  usage: SocialUsage | null;
  sending: boolean;
  immediate?: boolean;
  onSend: (
    body: string,
    paymentMode?: PaymentMode,
  ) => boolean | Promise<boolean>;
}) {
  const { locale, messages } = useLocale();
  const palette = usePalette();
  const m = messages.chat;
  const { displayPrice } = useIAP();
  const messagingSubscriptionPrice =
    displayPrice('messaging_subscription');

  const [body, setBody] = useState('');
  const bodyRef = useRef('');
  const pressLocked = useRef(false);

  const updateBody = (value: string) => {
    bodyRef.current = value;
    setBody(value);
  };

  const clearBody = () => {
    bodyRef.current = '';
    setBody('');
  };

  const handlePress = (paymentMode: PaymentMode) => {
    const trimmed = bodyRef.current.trim();

    if (
      !trimmed ||
      sending ||
      pressLocked.current
    ) {
      return;
    }

    pressLocked.current = true;

    const result = onSend(
      trimmed,
      paymentMode,
    );

    if (immediate) {
      clearBody();
    } else {
      void Promise.resolve(result).then(
        (sent) => {
          if (sent) {
            clearBody();
          }
        },
      );
    }

    requestAnimationFrame(() => {
      pressLocked.current = false;
    });
  };

  const input = (
    <TextInput
      accessibilityLabel={m.label}
      multiline
      maxLength={1000}
      onChangeText={updateBody}
      placeholder={m.placeholder}
      placeholderTextColor={palette.muted}
      style={[
        styles.input,
        {
          backgroundColor: palette.background,
          borderColor: palette.border,
          color: palette.navy,
        },
      ]}
      value={body}
    />
  );

  if (usage && !usage.allowed) {
    return (
      <View
        style={[
          styles.paywall,
          {
            backgroundColor: palette.surface,
            borderTopColor: palette.border,
          },
        ]}>
        <Text
          style={[
            styles.paywallTitle,
            { color: palette.navy },
          ]}>
          {m.limitTitle}
        </Text>

        <Text
          style={[
            styles.copy,
            { color: palette.muted },
          ]}>
          {locale === 'tr'
            ? '5 ücretsiz mesaj hakkını kullandın. Mesajlaşmaya Yıldız kullanarak veya üyelikle devam edebilirsin.'
            : 'You have used your 5 free messages. Continue with Stars or a messaging subscription.'}
        </Text>

        <View style={styles.paidComposer}>
          {input}

          <Pressable
            accessibilityRole="button"
            disabled={!body.trim() || sending}
            onPress={() => handlePress('stars')}
            style={({ pressed }) => [
              styles.starButton,
              (pressed ||
                sending ||
                !body.trim()) &&
                styles.disabled,
            ]}>
            <Text style={styles.starButtonText}>
              {locale === 'tr'
                ? '★ Yıldız Kullan'
                : '★ Use Stars'}
            </Text>
          </Pressable>
        </View>

        {PREMIUM_PRODUCTS
          .messaging_subscription
          .appStoreProductId ? (
          <View style={styles.subscriptionRow}>
            {messagingSubscriptionPrice ? (
              <Text style={styles.price}>
                {messagingSubscriptionPrice}
              </Text>
            ) : null}

            <Pressable
              accessibilityRole="button"
              onPress={() =>
                router.push({
                  pathname: '/premium',
                  params: {
                    product:
                      'messaging_subscription',
                  },
                } as Href)
              }
              style={styles.upgrade}>
              <Text style={styles.upgradeText}>
                {m.upgrade}
              </Text>
            </Pressable>
          </View>
        ) : null}
      </View>
    );
  }

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: palette.surface,
          borderTopColor: palette.border,
        },
      ]}>
      {input}

      <Pressable
        accessibilityRole="button"
        disabled={!body.trim() || sending}
        onPress={() => handlePress('free')}
        style={({ pressed }) => [
          styles.send,
          (pressed ||
            sending ||
            !body.trim()) &&
            styles.disabled,
        ]}>
        <Text style={styles.sendText}>
          {m.send}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'flex-end',
    backgroundColor: colors.surface,
    borderTopColor: colors.border,
    borderTopWidth: 1,
    flexDirection: 'row',
    gap: 9,
    padding: 12,
  },

  input: {
    backgroundColor: colors.white,
    borderColor: colors.border,
    borderRadius: 16,
    borderWidth: 1,
    color: colors.navy,
    flex: 1,
    fontSize: 16,
    maxHeight: 120,
    minHeight: 50,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },

  send: {
    alignItems: 'center',
    backgroundColor: colors.sapphire,
    borderRadius: 14,
    justifyContent: 'center',
    minHeight: 50,
    paddingHorizontal: 14,
  },

  sendText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '900',
  },

  disabled: {
    opacity: 0.55,
  },

  paywall: {
    backgroundColor: colors.surface,
    borderTopColor: colors.border,
    borderTopWidth: 1,
    gap: 10,
    padding: 12,
  },

  paywallTitle: {
    color: colors.navy,
    fontSize: 16,
    fontWeight: '900',
    textAlign: 'center',
  },

  copy: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19,
    textAlign: 'center',
  },

  paidComposer: {
    alignItems: 'flex-end',
    flexDirection: 'row',
    gap: 9,
  },

  starButton: {
    alignItems: 'center',
    backgroundColor: colors.gold,
    borderRadius: 14,
    justifyContent: 'center',
    minHeight: 50,
    paddingHorizontal: 13,
  },

  starButtonText: {
    color: colors.navy,
    fontSize: 12,
    fontWeight: '900',
    textAlign: 'center',
  },

  subscriptionRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'center',
  },

  price: {
    color: colors.gold,
    fontSize: 16,
    fontWeight: '900',
  },

  upgrade: {
    alignItems: 'center',
    backgroundColor: colors.sapphire,
    borderRadius: 13,
    justifyContent: 'center',
    minHeight: 44,
    paddingHorizontal: 16,
  },

  upgradeText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '900',
    textAlign: 'center',
  },
});