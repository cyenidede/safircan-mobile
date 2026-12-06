export type ActiveLocale = 'tr' | 'en';
export type LocaleSource = 'system' | 'manual';
export type LocalePreference = 'system' | ActiveLocale;
export type ThemePreference = 'system' | 'light' | 'dark';
export type AccountStatus = 'active' | 'suspended' | 'deletion_pending';

export type NotificationPreferenceKey =
  | 'notificationAll'
  | 'notificationMessages'
  | 'notificationSoulmate'
  | 'notificationSky'
  | 'notificationTasksStars'
  | 'notificationLeaderboard'
  | 'notificationAccountPremium';

export type UserPreferences = {
  preferredLocale: ActiveLocale | null;
  localeSource: LocaleSource;
  preferredTimezone: string | null;
  timezoneSource: LocaleSource;
  theme: ThemePreference;
  hideLastName: boolean;
  autoAcceptGroupInvites: boolean;
  leaderboardPublic: boolean;
  notificationAll: boolean;
  notificationMessages: boolean;
  notificationSoulmate: boolean;
  notificationSky: boolean;
  notificationTasksStars: boolean;
  notificationLeaderboard: boolean;
  notificationAccountPremium: boolean;
  accountStatus: AccountStatus;
};

export const defaultUserPreferences: UserPreferences = {
  preferredLocale: 'tr',
  localeSource: 'manual',
  preferredTimezone: null,
  timezoneSource: 'system',
  theme: 'system',
  hideLastName: false,
  autoAcceptGroupInvites: false,
  leaderboardPublic: true,
  notificationAll: true,
  notificationMessages: true,
  notificationSoulmate: true,
  notificationSky: true,
  notificationTasksStars: true,
  notificationLeaderboard: true,
  notificationAccountPremium: true,
  accountStatus: 'active',
};

export function resolveLocale(localeSource: LocaleSource, preferredLocale: ActiveLocale | null, systemLocale: ActiveLocale): ActiveLocale {
  return localeSource === 'manual' && preferredLocale ? preferredLocale : systemLocale;
}

export function resolveTheme(theme: ThemePreference, systemScheme: 'light' | 'dark'): 'light' | 'dark' {
  return theme === 'system' ? systemScheme : theme;
}

export type PreferencesApiRow = {
  preferred_locale: string | null;
  locale_source: string;
  preferred_timezone: string | null;
  timezone_source: string;
  theme: string;
  hide_last_name: unknown;
  auto_accept_group_invites: unknown;
  leaderboard_public: unknown;
  notification_all: unknown;
  notification_messages: unknown;
  notification_soulmate: unknown;
  notification_sky: unknown;
  notification_tasks_stars: unknown;
  notification_leaderboard: unknown;
  notification_account_premium: unknown;
  account_status: string;
};

export function deserializePreferences(row: PreferencesApiRow): UserPreferences | null {
  const preferredLocale = row.preferred_locale === 'tr' || row.preferred_locale === 'en' ? row.preferred_locale : null;
  const preferredTimezone =
    typeof row.preferred_timezone === 'string' && row.preferred_timezone.trim()
      ? row.preferred_timezone.trim()
      : null;

  if (row.locale_source !== 'system' && row.locale_source !== 'manual') return null;
  if (row.locale_source === 'manual' && !preferredLocale) return null;
  if (row.timezone_source !== 'system' && row.timezone_source !== 'manual') return null;
  if (row.timezone_source === 'manual' && !preferredTimezone) return null;
  if (row.theme !== 'system' && row.theme !== 'light' && row.theme !== 'dark') return null;
  if (typeof row.hide_last_name !== 'boolean' || typeof row.auto_accept_group_invites !== 'boolean' || typeof row.leaderboard_public !== 'boolean') return null;

  if (
    typeof row.notification_all !== 'boolean' ||
    typeof row.notification_messages !== 'boolean' ||
    typeof row.notification_soulmate !== 'boolean' ||
    typeof row.notification_sky !== 'boolean' ||
    typeof row.notification_tasks_stars !== 'boolean' ||
    typeof row.notification_leaderboard !== 'boolean' ||
    typeof row.notification_account_premium !== 'boolean'
  ) {
    return null;
  }

  if (row.account_status !== 'active' && row.account_status !== 'suspended' && row.account_status !== 'deletion_pending') return null;
  return {
    preferredLocale: row.locale_source === 'system' ? null : preferredLocale,
    localeSource: row.locale_source,
    preferredTimezone,
    timezoneSource: row.timezone_source,
    theme: row.theme,
    hideLastName: row.hide_last_name,
    autoAcceptGroupInvites: row.auto_accept_group_invites,
    leaderboardPublic: row.leaderboard_public,
    notificationAll: row.notification_all,
    notificationMessages: row.notification_messages,
    notificationSoulmate: row.notification_soulmate,
    notificationSky: row.notification_sky,
    notificationTasksStars: row.notification_tasks_stars,
    notificationLeaderboard: row.notification_leaderboard,
    notificationAccountPremium: row.notification_account_premium,
    accountStatus: row.account_status,
  };
}

export function serializePreferences(preferences: UserPreferences) {
  return {
    preferred_locale: preferences.localeSource === 'system' ? null : preferences.preferredLocale,
    locale_source: preferences.localeSource,
    preferred_timezone: preferences.preferredTimezone,
    timezone_source: preferences.timezoneSource,
    theme: preferences.theme,
    hide_last_name: preferences.hideLastName,
    auto_accept_group_invites: preferences.autoAcceptGroupInvites,
    leaderboard_public: preferences.leaderboardPublic,
    notification_all: preferences.notificationAll,
    notification_messages: preferences.notificationMessages,
    notification_soulmate: preferences.notificationSoulmate,
    notification_sky: preferences.notificationSky,
    notification_tasks_stars: preferences.notificationTasksStars,
    notification_leaderboard: preferences.notificationLeaderboard,
    notification_account_premium: preferences.notificationAccountPremium,
  };
}
