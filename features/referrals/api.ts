import { API_BASE_URL } from '@/lib/api';

export type ReferralOverview = {
  code: string;
  rewards: {
    inviter: number;
    invitee: number;
  };
  stats: {
    total: number;
    pending: number;
    qualified: number;
    rewarded: number;
  };
};

export type RedeemReferralResult = {
  idempotent: boolean;
  referralId: string;
  inviterReward: number;
  inviteeReward: number;
};

export class ReferralApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly code?: string,
  ) {
    super(code || 'referral_error');
  }
}

async function referralRequest<T>(
  token: string,
  init?: RequestInit,
): Promise<T> {
  const response = await fetch(
    `${API_BASE_URL}/api/referrals`,
    {
      ...init,
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
        ...(init?.headers ?? {}),
      },
    },
  );

  const data = (await response.json().catch(() => ({}))) as {
    success?: boolean;
    error?: string;
  } & T;

  if (!response.ok || data.success !== true) {
    throw new ReferralApiError(
      response.status,
      typeof data.error === 'string'
        ? data.error
        : undefined,
    );
  }

  return data;
}

export async function getReferralOverview(
  token: string,
): Promise<ReferralOverview> {
  const data = await referralRequest<{
    success: true;
    referral: ReferralOverview;
  }>(token);

  return data.referral;
}

export async function redeemReferralCode(
  token: string,
  code: string,
): Promise<RedeemReferralResult> {
  const data = await referralRequest<{
    success: true;
    result: RedeemReferralResult;
  }>(
    token,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        code,
      }),
    },
  );

  return data.result;
}