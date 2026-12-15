import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const provider = readFileSync(new URL('./SocialNotificationProvider.tsx', import.meta.url), 'utf8');
const profile = readFileSync(new URL('../../app/(tabs)/profile.tsx', import.meta.url), 'utf8');
const soulmate = readFileSync(new URL('./SoulmateExperience.tsx', import.meta.url), 'utf8');
const chat = readFileSync(new URL('./PrivateChatExperience.tsx', import.meta.url), 'utf8');
const community = readFileSync(new URL('./CommunityExperience.tsx', import.meta.url), 'utf8');
const runtime = readFileSync(new URL('./notificationRuntime.ts', import.meta.url), 'utf8');
const panel = readFileSync(new URL('./SocialNotificationsPanel.tsx', import.meta.url), 'utf8');
const notificationSettings = readFileSync(new URL('../../app/notification-settings.tsx', import.meta.url), 'utf8');

test('badge is hidden at zero and capped at 99+', () => {
  assert.match(profile, /unreadCount > 0/);
  const expression = provider.match(/export function formatUnreadBadge\(count: number\) \{ return (.+); \}/)?.[1];
  assert.ok(expression);
  const format = new Function('count', `return ${expression}`);
  assert.deepEqual([0, 1, 3, 99, 100].map(format), ['0', '1', '3', '99', '99+']);
});

test('approved notification types deep-link only to their own screens', () => {
  assert.match(provider, /soulmate_match[^\n]+\/soulmate/);
  assert.match(provider, /private_message[^\n]+\/private-chat/);
});

test('question answered push accepts only a safe question id and routes to detail', () => {
  assert.match(provider, /data\.type === 'question_answered' \|\| data\.type === undefined/);
  assert.match(provider, /isSafeQuestionId\(routeData\.questionId\)/);
  assert.match(provider, /`\/questions\/\$\{routeData\.questionId\}`/);
  assert.doesNotMatch(provider, /questionText|answerText|birthData|pushToken/);
});

test('question push reuses foreground refresh and common tap and cold-start listeners', () => {
  assert.match(provider, /addNotificationReceivedListener\(\(\) => \{ void refreshUnread\(\); \}\)/);
  assert.match(provider, /addNotificationResponseReceivedListener\(openResponse\)/);
  assert.match(provider, /getLastNotificationResponseAsync\(\)/);
  assert.match(provider, /const data = response\.notification\.request\.content\.data/);
  assert.match(provider, /safeNotificationRoute\(data\)/);
});

test('opening soulmate and private chat marks server notifications read', () => {
  assert.match(soulmate, /markRead\('soulmate_match'\)/);
  assert.match(chat, /markRead\('private_message', params\.conversationId\)/);
});

test('server count refreshes on foreground without prompting from social center', () => {
  assert.match(provider, /AppState\.addEventListener\('change'/);
  assert.match(provider, /state === 'active'\) void refreshUnread\(\)/);
  assert.doesNotMatch(community, /BİLDİRİMLERİ AÇ|requestPermissionsAsync/);
});

test('Expo Go skips the lazily loaded remote notification module', () => {
  assert.doesNotMatch(provider, /^import .*['"]expo-notifications['"];?$/m);
  assert.match(runtime, /ExecutionEnvironment\.StoreClient/);
  assert.match(runtime, /if \(!remotePushAvailable\) \{[\s\S]*?return null;[\s\S]*?\}/);
  assert.match(runtime, /await import\('expo-notifications'\)/);
  assert.match(provider, /if \(!remotePushAvailable\) return/);
  assert.match(provider, /getUnreadSocialNotificationCount/);
});

test('authenticated native builds silently sync only already granted push permission', () => {
  assert.match(provider, /loading: authLoading/);
  assert.match(provider, /initializedPushUserId\.current === userId/);
  assert.match(provider, /if \(authLoading \|\| !remotePushAvailable/);

  const authEffect =
    provider.match(
      /useEffect\(\(\) => \{[\s\S]*?initializedPushUserId\.current = userId;[\s\S]*?\}, \[authLoading, dismissPrompt, enablePush, userId\]\);/,
    )?.[0] ?? '';

  assert.match(authEffect, /getPermissionsAsync\(\)/);
  assert.match(authEffect, /permission\.status === 'granted'/);
  assert.match(authEffect, /await enablePush\(\)/);
  assert.doesNotMatch(authEffect, /requestPermissionsAsync\(\)/);
});

test('notification settings owns the user initiated push permission CTA', () => {
  assert.match(notificationSettings, /useSocialNotifications/);
  assert.match(
    notificationSettings,
    /\(shouldPrompt \|\| pushPermissionBlocked\) && remotePushAvailable/,
  );
  assert.match(notificationSettings, /await enablePush\(\)/);

  assert.match(
    provider,
    /permission\.status !== 'granted' &&[\s\S]*?permission\.canAskAgain !== false/,
  );
  assert.match(
    provider,
    /permission = await notifications\.requestPermissionsAsync\(\)/,
  );
});

test('blocked push permission opens system settings and refreshes after returning', () => {
  assert.match(provider, /pushPermissionBlocked/);
  assert.match(
    provider,
    /const refreshPushPermission = useCallback\(async \(\) => \{/,
  );
  assert.match(
    provider,
    /permission\.canAskAgain === false[\s\S]*?setPushPermissionBlocked\(true\)/,
  );

  assert.match(notificationSettings, /Linking\.openSettings\(\)/);
  assert.match(notificationSettings, /Ayarlardan Aç/);
  assert.match(
    notificationSettings,
    /if \(pushPermissionBlocked\) \{[\s\S]*?openNotificationSettings\(\)/,
  );
  assert.match(
    notificationSettings,
    /useFocusEffect\([\s\S]*?refreshPushPermission\(\)/,
  );
});

test('Android notification channel precedes permission and granted sessions register safely', () => {
  const channelIndex = provider.indexOf("setNotificationChannelAsync('default'");
  const permissionIndex = provider.indexOf('getPermissionsAsync()');
  assert.ok(channelIndex >= 0 && channelIndex < permissionIndex);
  assert.match(provider, /getExpoPushTokenAsync\(\{ projectId: easProjectId \}\)/);
  assert.match(provider, /registrationIdentity = `\$\{userId\}:\$\{token\.data\}`/);
  assert.match(provider, /registeredPushIdentity\.current !== registrationIdentity/);
  assert.match(provider, /registerSocialPushToken\(accessToken/);
});

test('logout resets registration ownership while denied push remains recoverable', () => {
  assert.match(provider, /if \(!userId\)/);
  assert.match(provider, /registeredPushIdentity\.current = null/);
  assert.match(provider, /setPushPermissionBlocked\(false\)/);

  assert.match(
    provider,
    /if \(permission\.canAskAgain === false\) \{[\s\S]*?setPushPermissionBlocked\(true\);[\s\S]*?await dismissPrompt\(\);[\s\S]*?\} else \{[\s\S]*?setPushPermissionBlocked\(false\);[\s\S]*?setShouldPrompt\(true\);[\s\S]*?\}/,
  );
});

test('community renders safe server notification rows without marking them read', () => {
  assert.match(community, /SocialNotificationsPanel/);
  assert.match(community, /refreshUnread/);
  assert.doesNotMatch(community, /markRead\(/);
  assert.match(panel, /m\.newMessage/);
  assert.match(panel, /m\.newMatch/);
  assert.match(panel, /m\.noNotifications/);
  assert.doesNotMatch(panel, /message\.body|senderUserId|actor_user_id|recipient_user_id/);
});

test('notification rows route safely while only mood is marked read on press', () => {
  assert.match(panel, /pathname:\s*'\/private-chat'/);
  assert.match(panel, /router\.push\('\/soulmate'/);
  assert.doesNotMatch(panel, /markSocialNotificationsRead/);
  assert.match(
    panel,
    /if \(isMood\) \{[\s\S]*?void markRead\([\s\S]*?'daily_mood_expired'/,
  );
});

test('question detail marks only its matching answered notification without blocking rendering', () => {
  const detail = readFileSync(new URL('../../app/questions/[id].tsx', import.meta.url), 'utf8');
  assert.match(detail, /notification\.type==='question_answered'&&notification\.questionId===id&&!notification\.read/);
  assert.match(detail, /void markRead\('question_answered',id\)/);
  assert.doesNotMatch(detail, /await markRead\('question_answered'/);
  assert.match(provider, /matchesNotificationRead\(item, type, entityId\)/);
  assert.match(provider, /applyCount\(result\.unreadCount\)/);
});

test('daily whisper push routes to home and marks only its notification read', () => {
  assert.match(
    provider,
    /data\.type === 'daily_whisper'[\s\S]*?return '\/' as Href/,
  );

  assert.match(
    provider,
    /data\?\.type === 'daily_whisper'[\s\S]*?markRead\('daily_whisper'\)/,
  );

  assert.match(
    panel,
    /item\.type === 'daily_whisper'[\s\S]*?router\.push\('\/' as Href\)/,
  );

  assert.match(
    panel,
    /if \(isWhisper\) \{[\s\S]*?markRead\('daily_whisper'\)/,
  );

  assert.match(panel, /Bugünün Safir Fısıltısı/);
});