import { requestJson } from '@/lib/api';

export type MoonCalendarPhase = {
  id: 'new_moon' | 'first_quarter' | 'full_moon' | 'last_quarter';
  label: string;
  instant: string;
  sign: string;
  meaning: string;
};

export type MoonProfessionalData = {
  instant: string;
  longitude: number;
  degreeInSign: number;
  moonAgeDays: number;
  distanceKm: number;
  angularSpeedDegPerDay: number;
  synodicPeriodDays: number;
  julianDate: number;
  lunationNumber: number;
  rise: string | null;
  set: string | null;
};

export type MoonCalendarResponse = {
  calendar: {
    month: string;
    timezone: string;
    calculationVersion: string;
    phases: MoonCalendarPhase[];
    today: {
      phase: string;
      sign: string;
      illumination: number;
      nextPhase: {
        label: string;
        instant: string;
        daysRemaining: number;
      } | null;
    };
  };
  professional?: MoonProfessionalData;
};

export async function getMoonCalendar(
  month: string,
  options?: {
    accessToken?: string;
    professional?: boolean;
    latitude?: number;
    longitude?: number;
  },
) {
  const params = new URLSearchParams({
    month,
  });

  if (options?.professional) {
    params.set('professional', '1');
  }

  if (
    typeof options?.latitude === 'number' &&
    typeof options?.longitude === 'number'
  ) {
    params.set(
      'latitude',
      String(options.latitude),
    );

    params.set(
      'longitude',
      String(options.longitude),
    );
  }

  const response =
    await requestJson<MoonCalendarResponse>(
      `/api/astrology-tools/moon?${params.toString()}`,
      {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          ...(options?.accessToken
            ? {
                Authorization:
                  `Bearer ${options.accessToken}`,
              }
            : {}),
        },
      },
    );

  if (
    !response.calendar ||
    !Array.isArray(response.calendar.phases)
  ) {
    throw new Error('response');
  }

  return response;
}
