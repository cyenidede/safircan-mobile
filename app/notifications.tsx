import { Screen } from '@/components/Screen';
import { SocialNotificationsPanel } from '@/features/social/SocialNotificationsPanel';
import { useSocialNotifications } from '@/features/social/SocialNotificationProvider';

export default function NotificationsScreen() {
  const { notifications } = useSocialNotifications();

  return (
    <Screen>
      <SocialNotificationsPanel notifications={notifications} />
    </Screen>
  );
}