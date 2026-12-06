import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';
import * as Device from 'expo-device';
import { router, type Href } from 'expo-router';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type PropsWithChildren } from 'react';
import { AppState, Platform } from 'react-native';

import { useAuth } from '@/features/auth/AuthProvider';
import { getUnreadSocialNotificationCount, markSocialNotificationsRead, registerSocialPushToken, type SocialNotificationItem } from './api';
import { loadNotificationsModule, remotePushAvailable } from './notificationRuntime';
import { getSocialPushDeviceId } from './pushDevice';
import { isSafeQuestionId } from '@/features/questions/domain';
import { matchesNotificationRead } from './notificationPresentation';

const PROMPT_DISMISSED_KEY = 'safircan.social.push-prompt-dismissed.v1';
const PENDING_ROUTE_KEY = 'safircan.social.pending-notification-route.v1';

type NotificationType =
  | 'soulmate_match'
  | 'private_message'
  | 'question_answered'
  | 'daily_mood_expired'
  | 'birthday';
type NotificationResponse = { notification: { request: { content: { data?: Record<string, unknown> } } } };
type ContextValue = {
  unreadCount: number;
  notifications: SocialNotificationItem[];
  shouldPrompt: boolean;
  pushPermissionBlocked: boolean;
  refreshUnread: () => Promise<void>;
  markRead: (type: NotificationType, entityId?: string) => Promise<void>;
  enablePush: () => Promise<boolean>;
  dismissPrompt: () => Promise<void>;
  refreshPushPermission: () => Promise<void>;
};

const Context = createContext<ContextValue | null>(null);

function projectId() {
  const extra = Constants.expoConfig?.extra as { eas?: { projectId?: string } } | undefined;
  return Constants.easConfig?.projectId ?? extra?.eas?.projectId ?? null;
}

export function safeNotificationRoute(data: Record<string, unknown> | undefined) {
  if (!data) return null;
  const routeData = typeof data.route_data === 'object' && data.route_data !== null ? data.route_data as Record<string, unknown> : typeof data.routeData === 'object' && data.routeData !== null ? data.routeData as Record<string, unknown> : data;
  if (data.type === 'soulmate_match' || data.route === '/soulmate') return '/soulmate' as Href;
  if (data.type === 'daily_mood_expired' || data.route === '/mood') return '/mood' as Href;
  if (data.type === 'birthday' || data.route === '/profile') return '/profile' as Href;
  if (data.type === 'leaderboard_winner' || data.type === 'leaderboard_daily_rank' || data.route === '/leaderboard') return '/leaderboard' as Href;

  if (
    data.type === 'future_self_note'
    || data.route === '/future-notes'
  ) {
    if (
      typeof data.noteId === 'string'
      && data.noteId
    ) {
      return {
        pathname: '/future-notes',
        params: {
          noteId: data.noteId,
        },
      } as Href;
    }

    return '/future-notes' as Href;
  }
  if ((data.type === 'private_message' || data.route === '/private-chat') && typeof data.conversationId === 'string') {
    return { pathname: '/private-chat', params: { conversationId: data.conversationId } } as Href;
  }
  if ((data.type === 'question_answered' || data.type === undefined) && isSafeQuestionId(routeData.questionId)) {
    return `/questions/${routeData.questionId}` as Href;
  }
  return null;
}

export function SocialNotificationProvider({ children }: PropsWithChildren) {
  const { session, loading: authLoading } = useAuth();
  const [unreadCount, setUnreadCount] = useState(0);
  const [notifications, setNotifications] = useState<SocialNotificationItem[]>([]);
  const [shouldPrompt, setShouldPrompt] = useState(false);
  const [pushPermissionBlocked, setPushPermissionBlocked] = useState(false);
  const initializedPushUserId = useRef<string | null>(null);
  const registeredPushIdentity = useRef<string | null>(null);

  const applyCount = useCallback(async (count: number) => {
    const safeCount = Math.max(0, Math.trunc(count) || 0);
    setUnreadCount(safeCount);
    const notifications = await loadNotificationsModule();
    if (notifications) try { await notifications.setBadgeCountAsync(safeCount); } catch { /* Platform badge is optional. */ }
  }, []);

  const refreshUnread = useCallback(async () => {
    if (!session?.access_token) { await applyCount(0); return; }
    try { const result = await getUnreadSocialNotificationCount(session.access_token); const items = Array.isArray(result.notifications) ? result.notifications : []; if (__DEV__) { console.log(`[notifications] unread status=200 count=${result.unreadCount}`); if (items.filter((item) => !item.read).length !== result.unreadCount) console.log(`[notifications] list-count-mismatch unread=${result.unreadCount} rows=${items.filter((item) => !item.read).length}`); } setNotifications(items); await applyCount(result.unreadCount); }
    catch { /* Keep the last server-backed UI value during temporary network failures. */ }
  }, [applyCount, session?.access_token]);

  const markRead = useCallback(async (type: NotificationType, entityId?: string) => {
    if (!session?.access_token) return;
    try { const result = await markSocialNotificationsRead(session.access_token, { type, entityId }); setNotifications((items) => items.map((item) => matchesNotificationRead(item, type, entityId) ? { ...item, read: true } : item)); await applyCount(result.unreadCount); }
    catch { await refreshUnread(); }
  }, [applyCount, refreshUnread, session?.access_token]);

  const dismissPrompt = useCallback(async () => { await AsyncStorage.setItem(PROMPT_DISMISSED_KEY, '1'); setShouldPrompt(false); }, []);

  const enablePush = useCallback(async () => {
    if (__DEV__) console.log('[push-debug] enablePush-called', {
      remotePushAvailable,
      authenticated: Boolean(session?.access_token),
      physicalDevice: Device.isDevice,
      platform: Platform.OS,
      androidApiLevel: Platform.OS === 'android' ? Platform.Version : null,
    });
    if (!remotePushAvailable || !session?.access_token || !Device.isDevice || (Platform.OS !== 'ios' && Platform.OS !== 'android')) {
      const reason = !remotePushAvailable
        ? 'remote-push-unavailable'
        : !session?.access_token
          ? 'missing-auth-session'
          : !Device.isDevice
            ? 'not-physical-device'
            : 'unsupported-platform';
      if (__DEV__) console.log('[push-debug] enablePush-early-return', {
        reason,
        remotePushAvailable,
        authenticated: Boolean(session?.access_token),
        physicalDevice: Device.isDevice,
        supportedPlatform: Platform.OS === 'ios' || Platform.OS === 'android',
      });
      return false;
    }
    try {
      const notifications = await loadNotificationsModule();
      if (!notifications) {
        if (__DEV__) console.log('[push-debug] enablePush-early-return', { reason: 'notifications-module-unavailable' });
        return false;
      }
      if (Platform.OS === 'android') {
        await notifications.setNotificationChannelAsync('default', {
          name: 'Genel bildirimler',
          importance: notifications.AndroidImportance.DEFAULT,
        });
        if (__DEV__) console.log('[push-debug] android-channel-created', { channelId: 'default' });
      }
      let permission = await notifications.getPermissionsAsync();
      if (__DEV__) {
        console.log('[push-debug] permission-before', permission);
        console.log('[push-debug] permission-status', permission.status);
        console.log('[push-debug] permission-granted', permission.granted);
        console.log('[push-debug] permission-canAskAgain', permission.canAskAgain);
      }
      if (
        permission.status !== 'granted' &&
        permission.canAskAgain !== false
      ) {
        if (__DEV__) console.log('[push-debug] request-permission-called');
        permission = await notifications.requestPermissionsAsync();
        if (__DEV__) console.log('[push-debug] request-permission-result', permission);
      }
      if (permission.status !== 'granted') {
        if (__DEV__) console.log('[push-debug] permission not granted', {
          status: permission.status,
          granted: permission.granted,
          canAskAgain: permission.canAskAgain,
          expires: permission.expires,
        });

        if (permission.canAskAgain === false) {
          setPushPermissionBlocked(true);
          await dismissPrompt();
        } else {
          setPushPermissionBlocked(false);
          setShouldPrompt(true);
        }

        return false;
      }
      const easProjectId = projectId();
      if (__DEV__) console.log('[push-debug] expo-project-id', { found: Boolean(easProjectId), value: easProjectId });
      if (!easProjectId) {
        if (__DEV__) console.log('[push-debug] enablePush-early-return', { reason: 'expo-project-id-missing' });
        return false;
      }
      if (__DEV__) console.log('[push-debug] getExpoPushTokenAsync called');
      const token = await notifications.getExpoPushTokenAsync({ projectId: easProjectId });
      const maskedToken = token.data.length > 8 ? `${token.data.slice(0, 8)}…` : 'short-token';
      if (__DEV__) console.log('[push-debug] expo-token-created', { token: maskedToken });
      const registrationIdentity = `${session.user.id}:${token.data}`;
      if (registeredPushIdentity.current !== registrationIdentity) {
        if (__DEV__) console.log('[push-debug] register-start');
        await registerSocialPushToken(session.access_token, { token: token.data, platform: Platform.OS, deviceId: await getSocialPushDeviceId() });
        registeredPushIdentity.current = registrationIdentity;
        if (__DEV__) console.log('[push-debug] register-result', { ok: true });
      } else if (__DEV__) {
        console.log('[push-debug] register-result', { ok: true, skipped: 'already-registered-in-runtime' });
      }
      setPushPermissionBlocked(false);
      await dismissPrompt();
      return true;
    } catch (error) {
      if (__DEV__) console.log('[push-debug] enablePush failed', error instanceof Error ? error.message : 'unknown');
      return false;
    }
  }, [dismissPrompt, session?.access_token, session?.user.id]);

  const refreshPushPermission = useCallback(async () => {
    if (
      !remotePushAvailable ||
      !session?.access_token ||
      !Device.isDevice ||
      (Platform.OS !== 'ios' && Platform.OS !== 'android')
    ) {
      setPushPermissionBlocked(false);
      return;
    }

    try {
      const notifications = await loadNotificationsModule();
      if (!notifications) return;

      const permission = await notifications.getPermissionsAsync();

      if (__DEV__) {
        console.log('[push-debug] refreshed-permission', {
          status: permission.status,
          granted: permission.granted,
          canAskAgain: permission.canAskAgain,
        });
      }

      if (permission.status === 'granted') {
        setPushPermissionBlocked(false);
        setShouldPrompt(false);
        await enablePush();
        return;
      }

      if (permission.canAskAgain === false) {
        setPushPermissionBlocked(true);
        setShouldPrompt(false);
        return;
      }

      setPushPermissionBlocked(false);
      setShouldPrompt(true);
    } catch (error) {
      if (__DEV__) {
        console.log(
          '[push-debug] refresh-permission-failed',
          error instanceof Error ? error.message : 'unknown',
        );
      }
    }
  }, [enablePush, session?.access_token]);

  useEffect(() => { void AsyncStorage.getItem(PROMPT_DISMISSED_KEY).then((value) => setShouldPrompt(value !== '1')); }, []);
  useEffect(() => {
    const userId = session?.user.id;
    if (__DEV__ && !authLoading) console.log('[push-debug] auth-ready', { authenticated: Boolean(userId) });
    if (__DEV__) console.log('[push-debug] auth effect', {
      authLoading,
      authenticated: Boolean(userId),
      remotePushAvailable,
      alreadyInitializedForUser: Boolean(userId && initializedPushUserId.current === userId),
    });
    if (!userId) {
      initializedPushUserId.current = null;
      registeredPushIdentity.current = null;
      setPushPermissionBlocked(false);
      return;
    }
    if (authLoading || !remotePushAvailable || initializedPushUserId.current === userId) return;
    initializedPushUserId.current = userId;

    void loadNotificationsModule()
      .then(async (notifications) => {
        if (!notifications) return;

        const permission =
          await notifications.getPermissionsAsync();

        if (__DEV__) {
          console.log(
            '[push-debug] silent-permission-check',
            {
              status: permission.status,
              granted: permission.granted,
              canAskAgain: permission.canAskAgain,
            },
          );
        }

        if (permission.status === 'granted') {
          setPushPermissionBlocked(false);
          await enablePush();
          return;
        }

        if (permission.canAskAgain === false) {
          setPushPermissionBlocked(true);
          await dismissPrompt();
          return;
        }

        setPushPermissionBlocked(false);
        setShouldPrompt(true);
      })
      .catch((error) => {
        if (__DEV__) {
          console.log(
            '[push-debug] silent-push-sync-failed',
            error instanceof Error
              ? error.message
              : 'unknown',
          );
        }
      });
  }, [authLoading, enablePush, session?.user.id]);
  useEffect(() => { void refreshUnread(); }, [refreshUnread]);
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => { if (state === 'active') void refreshUnread(); });
    return () => subscription.remove();
  }, [refreshUnread]);

  useEffect(() => {
    if (!remotePushAvailable) return;
    let active = true;
    let received: { remove: () => void } | undefined;
    let opened: { remove: () => void } | undefined;
    const openResponse = (response: NotificationResponse) => {
      const data = response.notification.request.content.data;
      const route = safeNotificationRoute(data);
      if (!route) return;

      if (data?.type === 'daily_mood_expired') {
        void markRead('daily_mood_expired');
      }

      if (data?.type === 'birthday') {
        void markRead('birthday');
      }

      if (session?.access_token) router.push(route);
      else void AsyncStorage.setItem(PENDING_ROUTE_KEY, JSON.stringify(route)).then(() => router.push('/sign-in'));
    };
    void loadNotificationsModule().then(async (notifications) => {
      if (!active || !notifications) return;
      notifications.setNotificationHandler({ handleNotification: async () => ({ shouldPlaySound: true, shouldSetBadge: true, shouldShowBanner: true, shouldShowList: true }) });
      received = notifications.addNotificationReceivedListener(() => { void refreshUnread(); });
      opened = notifications.addNotificationResponseReceivedListener(openResponse);
      const response = await notifications.getLastNotificationResponseAsync();
      if (active && response) await notifications.clearLastNotificationResponseAsync().then(() => openResponse(response));
    }).catch(() => undefined);
    return () => { active = false; received?.remove(); opened?.remove(); };
  }, [markRead, refreshUnread, session?.access_token]);

  useEffect(() => {
    if (!session?.access_token) return;
    void AsyncStorage.getItem(PENDING_ROUTE_KEY).then((raw) => {
      if (!raw) return;
      return AsyncStorage.removeItem(PENDING_ROUTE_KEY).then(() => router.push(JSON.parse(raw) as Href));
    }).catch(() => undefined);
  }, [session?.access_token]);

  const value = useMemo<ContextValue>(() => ({
    unreadCount,
    notifications,
    shouldPrompt,
    pushPermissionBlocked,
    refreshUnread,
    markRead,
    enablePush,
    dismissPrompt,
    refreshPushPermission,
  }), [
    dismissPrompt,
    enablePush,
    markRead,
    notifications,
    pushPermissionBlocked,
    refreshPushPermission,
    refreshUnread,
    shouldPrompt,
    unreadCount,
  ]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useSocialNotifications() {
  const value = useContext(Context);
  if (!value) throw new Error('useSocialNotifications must be used within SocialNotificationProvider');
  return value;
}

export function formatUnreadBadge(count: number) { return count > 99 ? '99+' : String(Math.max(0, count)); }
