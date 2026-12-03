import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

import { loadNotificationsModule } from '@/features/social/notificationRuntime';

const STORAGE_KEY =
  'safircan.future-notes.local-notifications.v1';

type NotificationMap = Record<string, string>;

async function readMap(): Promise<NotificationMap> {
  try {
    const raw = await AsyncStorage.getItem(
      STORAGE_KEY,
    );

    if (!raw) return {};

    const parsed = JSON.parse(raw);

    return (
      parsed
      && typeof parsed === 'object'
      && !Array.isArray(parsed)
    )
      ? parsed as NotificationMap
      : {};
  } catch {
    return {};
  }
}

async function writeMap(
  value: NotificationMap,
) {
  await AsyncStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(value),
  );
}

export async function scheduleFutureNoteNotification(
  noteId: string,
  deliverAt: Date,
) {
  if (deliverAt.getTime() <= Date.now()) {
    return false;
  }

  const notifications =
    await loadNotificationsModule();

  if (!notifications) return false;

  if (Platform.OS === 'android') {
    await notifications.setNotificationChannelAsync(
      'future-notes',
      {
        name: 'Kendine Not Bırak',
        importance:
          notifications.AndroidImportance.HIGH,
      },
    );
  }

  let permission =
    await notifications.getPermissionsAsync();

  if (
    permission.status !== 'granted'
    && permission.canAskAgain
  ) {
    permission =
      await notifications.requestPermissionsAsync();
  }

  if (permission.status !== 'granted') {
    return false;
  }

  const identifier =
    await notifications.scheduleNotificationAsync({
      content: {
        title: 'Gelecekteki sana bir not var ✦',
        body:
          'Geçmişteki senin bıraktığı not artık okunmaya hazır.',
        data: {
          type: 'future_self_note',
          route: '/future-notes',
          noteId,
        },
      },
      trigger: {
        type:
          notifications
            .SchedulableTriggerInputTypes.DATE,
        date: deliverAt,
        ...(Platform.OS === 'android'
          ? { channelId: 'future-notes' }
          : {}),
      },
    });

  const map = await readMap();

  map[noteId] = identifier;

  await writeMap(map);

  return true;
}

export async function cancelFutureNoteNotification(
  noteId: string,
) {
  const notifications =
    await loadNotificationsModule();

  const map = await readMap();
  const identifier = map[noteId];

  if (
    notifications
    && identifier
  ) {
    try {
      await notifications
        .cancelScheduledNotificationAsync(
          identifier,
        );
    } catch {
      // Server-side note deletion remains authoritative.
    }
  }

  if (identifier) {
    delete map[noteId];
    await writeMap(map);
  }
}