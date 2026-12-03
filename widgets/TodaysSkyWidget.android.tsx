import {
  Column,
  Text,
} from '@expo/ui/jetpack-compose';

import {
  background,
  fillMaxSize,
  paddingAll,
} from '@expo/ui/jetpack-compose/modifiers';

import type { TodaysSkyWidgetProps } from './TodaysSkyWidget.types';

import {
  createWidget,
  type WidgetEnvironment,
} from 'expo-widgets';

const TodaysSkyWidgetView = (
  props: TodaysSkyWidgetProps,
  _environment: WidgetEnvironment,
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

  return (
    <Column
      verticalArrangement={{
        spacedBy: 4,
      }}
      modifiers={[
        fillMaxSize(),
        background('#0B1E45'),
        paddingAll(14),
      ]}>

      <Text
        color="#FFFFFF"
        style={{
          fontSize: 18,
          fontWeight: 'bold',
        }}>
        {'SAF\u0130R CAN'}
      </Text>

      <Text
        color="#AFC9E8"
        style={{
          fontSize: 13,
          fontWeight: '500',
        }}>
        {dateLabel}
      </Text>

      <Text
        color="#FFFFFF"
        style={{
          fontSize: 13,
          fontWeight: 'bold',
        }}>
        {'BUG\u00dcN G\u00d6KY\u00dcZ\u00dc'}
      </Text>

      <Text
        color="#FFFFFF"
        style={{
          fontSize: 21,
          fontWeight: 'bold',
        }}>
        {'\u263D ' + moonLabel}
      </Text>

      <Text
        color="#AFC9E8"
        style={{
          fontSize: 12,
          fontWeight: '500',
        }}>
        {moonMeta}
      </Text>

      <Text
        color="#FFFFFF"
        maxLines={1}
        overflow="ellipsis"
        style={{
          fontSize: 16,
          fontWeight: 'bold',
        }}>
        {theme}
      </Text>

      <Text
        color="#DCEAF8"
        maxLines={2}
        overflow="ellipsis"
        style={{
          fontSize: 13,
          fontWeight: '500',
        }}>
        {isPremium && personalText
          ? personalText
          : interpretation}
      </Text>

    </Column>
  );
};

export default createWidget(
  'TodaysSkyWidget',
  TodaysSkyWidgetView,
);