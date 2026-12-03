import { API_BASE_URL } from '@/lib/api';

const ENDPOINT = API_BASE_URL + '/api/birth-profile';

export type AuthenticatedBirthProfile = {
  first_name: string;
  last_name: string;
  birth_date: string;
  birth_time: string | null;
  birth_time_unknown: boolean;
  birth_place: string;
  birth_time_source: 'user' | 'rectification' | null;
};

export async function getAuthenticatedBirthProfile(token: string) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15_000);
  try {
    const response = await fetch(ENDPOINT, {
      headers: { Accept: 'application/json', Authorization: `Bearer ${token}` },
      signal: controller.signal,
    });
    if (!response.ok) {
      if (__DEV__) console.warn(`[birth-profile] GET status=${response.status} found=false`);
      throw new Error('birth-profile-read');
    }
    const data = await response.json().catch(() => null) as { success?: boolean; profile?: AuthenticatedBirthProfile | null } | null;
    if (!data?.success) throw new Error('birth-profile-read');
    const profile = data.profile ?? null;
    if (__DEV__) console.log(`[birth-profile] GET status=${response.status} found=${Boolean(profile)}`);
    return profile;
  } finally {
    clearTimeout(timeout);
  }
}

export async function saveAuthenticatedBirthProfile(token: string, profile: Omit<AuthenticatedBirthProfile, 'birth_time_source'>) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15_000);
  try {
    const response = await fetch(ENDPOINT, {
      method: 'PUT',
      headers: { Accept: 'application/json', Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(profile),
      signal: controller.signal,
    });
    const data = await response.json().catch(() => null) as { success?: boolean; code?: string } | null;
    if (!response.ok || !data?.success) {
      if (__DEV__) console.warn(`[birth-profile] PUT status=${response.status} error=${data?.code ?? 'unknown'}`);
      throw new Error('birth-profile-save');
    }
    const saved = await getAuthenticatedBirthProfile(token);
    if (!saved) throw new Error('birth-profile-save');
    return saved;
  } catch (error) {
    if (__DEV__ && (!(error instanceof Error) || error.message !== 'birth-profile-save')) console.warn('[birth-profile] PUT status=network_error error=request_failed');
    throw new Error('birth-profile-save');
  } finally {
    clearTimeout(timeout);
  }
}
