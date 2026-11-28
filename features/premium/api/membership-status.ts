import { API_BASE_URL } from '@/lib/api';

export type MembershipEntitlement =
  | 'annual_forecast'
  | 'full_chart'
  | 'birth_time_rectification'
  | 'synastry'
  | 'messaging_subscription'
  | 'safircan_premium'
  | 'sky_membership';

const KNOWN_ENTITLEMENTS: readonly MembershipEntitlement[] = [
  'annual_forecast',
  'full_chart',
  'birth_time_rectification',
  'synastry',
  'messaging_subscription',
  'safircan_premium',
  'sky_membership',
];

function isMembershipEntitlement(
  value: unknown,
): value is MembershipEntitlement {
  return (
    typeof value === 'string' &&
    KNOWN_ENTITLEMENTS.includes(
      value as MembershipEntitlement,
    )
  );
}

export async function getActiveMembershipEntitlements(
  token: string,
): Promise<MembershipEntitlement[]> {
  const response = await fetch(
    `${API_BASE_URL}/api/entitlements`,
    {
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
      },
    },
  );

  const data = (await response.json().catch(() => ({}))) as {
    success?: boolean;
    entitlements?: unknown[];
  };

  if (!response.ok || data.success !== true) {
    throw new Error('membership-status-load');
  }

  return (data.entitlements ?? []).filter(
    isMembershipEntitlement,
  );
}