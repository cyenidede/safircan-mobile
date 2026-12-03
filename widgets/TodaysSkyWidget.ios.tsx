import {
  Text,
  VStack,
} from '@expo/ui/swift-ui';

import {
  containerBackground,
  font,
  foregroundStyle,
  padding,
} from '@expo/ui/swift-ui/modifiers';

import type { TodaysSkyWidgetProps } from './TodaysSkyWidget.types';

import {
  createWidget,
  type WidgetEnvironment,
} from 'expo-widgets';

const TodaysSkyWidgetView = (
  props: TodaysSkyWidgetProps,
  environment: WidgetEnvironment,
) => {
  'widget';

  const dateLabel =
    props?.dateLabel || 'BUG\u00dcN';

  const moonLabel =
    props?.moonLabel || 'Ay';

  const moonMeta =
    props?.moonMeta || '';

  const theme =
    props?.theme ||
    'G\u00f6ky\u00fcz\u00fc haz\u0131rlan\u0131yor';

  const interpretation =
    props?.interpretation || '';

  const personalText =
    props?.personalText || '';

  const isPremium =
    props?.isPremium === true;

  const isSmall =
    environment.widgetFamily === 'systemSmall';

  return (
    <VStack
      alignment="leading"
      spacing={isSmall ? 3 : 4}
      modifiers={[
        containerBackground(
          '#0B1E45',
          'widget',
        ),
        padding({
          all: isSmall ? 11 : 14,
        }),
      ]}>

      <Text
        modifiers={[
          foregroundStyle('#FFFFFF'),
          font({
            size: isSmall ? 16 : 18,
            weight: 'bold',
          }),
        ]}>
        {'SAF\u0130R CAN'}
      </Text>

      <Text
        modifiers={[
          foregroundStyle('#AFC9E8'),
          font({
            size: isSmall ? 11 : 13,
            weight: 'medium',
          }),
        ]}>
        {dateLabel}
      </Text>

      <Text
        modifiers={[
          foregroundStyle('#FFFFFF'),
          font({
            size: isSmall ? 11 : 13,
            weight: 'bold',
          }),
        ]}>
        {'BUG\u00dcN G\u00d6KY\u00dcZ\u00dc'}
      </Text>

      <Text
        modifiers={[
          foregroundStyle('#FFFFFF'),
          font({
            size: isSmall ? 18 : 21,
            weight: 'bold',
          }),
        ]}>
        {'\u263D ' + moonLabel}
      </Text>

      <Text
        modifiers={[
          foregroundStyle('#AFC9E8'),
          font({
            size: isSmall ? 10 : 12,
            weight: 'medium',
          }),
        ]}>
        {moonMeta}
      </Text>

      <Text
        modifiers={[
          foregroundStyle('#FFFFFF'),
          font({
            size: isSmall ? 12 : 16,
            weight: 'bold',
          }),
        ]}>
        {theme}
      </Text>

      <Text
        modifiers={[
          foregroundStyle('#DCEAF8'),
          font({
            size: isSmall ? 10 : 13,
            weight: 'medium',
          }),
        ]}>
        {isPremium && personalText
          ? personalText
          : interpretation}
      </Text>

    </VStack>
  );
};

export default createWidget(
  'TodaysSkyWidget',
  TodaysSkyWidgetView,
);