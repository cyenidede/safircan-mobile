import { API_BASE_URL } from '@/lib/api';

const ENDPOINT =
  API_BASE_URL + '/api/customer-profile';

export type CustomerProfile = {
  gender:
    | 'female'
    | 'male'
    | 'other'
    | 'prefer_not_to_say'
    | null;

  current_city: string | null;
  phone: string | null;

  relationship_status:
    | 'married'
    | 'in_relationship'
    | 'single'
    | 'engaged'
    | 'flirting'
    | 'divorced'
    | 'separated'
    | 'widowed'
    | 'complicated'
    | 'platonic'
    | 'prefer_not_to_say'
    | null;

  children_status:
    | 'no_children'
    | 'has_children'
    | 'prefer_not_to_say'
    | null;

  employment_status:
    | 'self_employed'
    | 'employed'
    | 'unemployed'
    | 'job_seeking'
    | 'student'
    | 'retired'
    | null;

  profession_sector: string | null;

  education_status:
    | 'high_school'
    | 'associate'
    | 'university'
    | 'masters'
    | 'doctorate'
    | 'prefer_not_to_say'
    | null;

  interests: Array<
    | 'astrology'
    | 'tarot'
    | 'coffee_reading'
    | 'katina'
    | 'water_reading'
    | 'playing_cards'
    | 'relationships'
    | 'career'
    | 'money'
    | 'personal_development'
  >;

  support_focus:
    | 'love'
    | 'marriage'
    | 'ex_relationship'
    | 'career'
    | 'money'
    | 'family'
    | 'education'
    | 'relocation'
    | 'general_future'
    | null;
};

export async function getCustomerProfile(
  token: string,
) {
  const response = await fetch(
    ENDPOINT,
    {
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
      },
    },
  );

  const data = await response
    .json()
    .catch(() => null) as {
      success?: boolean;
      profile?: CustomerProfile | null;
      email?: string | null;
    } | null;

  if (!response.ok || !data?.success) {
    throw new Error(
      'customer-profile-load',
    );
  }

  return {
    profile: data.profile ?? null,
    email: data.email ?? null,
  };
}

export async function saveCustomerProfile(
  token: string,
  profile: CustomerProfile,
) {
  const response = await fetch(
    ENDPOINT,
    {
      method: 'PUT',
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(profile),
    },
  );

  const data = await response
    .json()
    .catch(() => null) as {
      success?: boolean;
    } | null;

  if (!response.ok || !data?.success) {
    throw new Error(
      'customer-profile-save',
    );
  }
}