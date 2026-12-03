import Constants, { ExecutionEnvironment } from 'expo-constants';

export const isExpoGo = Constants.executionEnvironment === ExecutionEnvironment.StoreClient;
export const remotePushAvailable = !isExpoGo;

if (__DEV__) {
  console.log('[push-debug] execution-environment', Constants.executionEnvironment);
  console.log('[push-debug] store-client-detected', isExpoGo);
  console.log('[push-debug] runtime', { isExpoGo, remotePushAvailable });
}

export async function loadNotificationsModule() {
  if (!remotePushAvailable) {
    if (__DEV__) console.log('[push-debug] dynamic-import skipped: Expo Go');
    return null;
  }
  try {
    if (__DEV__) console.log('[push-debug] dynamic-import started');
    const notifications = await import('expo-notifications');
    if (__DEV__) console.log('[push-debug] notifications-import-success');
    return notifications;
  } catch (error) {
    if (__DEV__) console.log('[push-debug] dynamic-import failed', error instanceof Error ? error.message : 'unknown');
    return null;
  }
}
