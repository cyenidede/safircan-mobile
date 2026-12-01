import { requestJson } from '@/lib/api';

export function currentProfessionalAstrologyYear(now = new Date()) {
  return Number(
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'Europe/Istanbul',
      year: 'numeric',
    }).format(now),
  );
}

export type ProfessionalPlanetPosition = {
  key: string;
  name: string;
  symbol: string;
  longitude: number;
  sign: string;
  degree: number;
  minute: number;
  retrograde: boolean;
  stationary: boolean;
  speedDegreesPerDay: number;
};

export type ProfessionalAspect = {
  from: string;
  fromSymbol: string;
  to: string;
  toSymbol: string;
  type: string;
  symbol: string;
  exactAngle: number;
  separation: number;
  orb: number;
  applying: boolean;
};

export type ProfessionalTransitSky = {
  calculatedAt: string;
  timezone: string;
  calculationVersion: string;
  planets: ProfessionalPlanetPosition[];
  aspects: ProfessionalAspect[];
};

export type RetrogradeEvent = {
  planet: string;
  symbol: string;
  type: 'retrograde_start' | 'direct_start';
  instant: string;
  longitude: number;
  sign: string;
  degree: number;
  minute: number;
};

export type ProfessionalRetrogradeCalendar = {
  year: number;
  timezone: string;
  calculationVersion: string;
  events: RetrogradeEvent[];
};

export type ProfessionalEclipseEvent = {
  type: 'solar' | 'lunar';
  kind: string;
  kindLabel: string;
  peak: string;
  sign: string;
  degree: number;
  minute: number;
  obscuration: number | null;
  latitude: number | null;
  longitude: number | null;
};

export type ProfessionalEclipseCalendar = {
  year: number;
  timezone: string;
  calculationVersion: string;
  events: ProfessionalEclipseEvent[];
};

export type VoidOfCourseMoonPeriod = {
  startsAt: string;
  endsAt: string;
  durationMinutes: number;
  moonSign: string;
  ingressSign: string;
  lastAspect: {
    planet: string;
    planetSymbol: string;
    type: string;
    aspectSymbol: string;
    exactAt: string;
  } | null;
};

export type ProfessionalVoidMoonCalendar = {
  year: number;
  timezone: string;
  calculationVersion: string;
  methodology: string;
  periods: VoidOfCourseMoonPeriod[];
};

export type PlanetaryHourPeriod = {
  number: number;
  phase: 'day' | 'night';
  startsAt: string;
  endsAt: string;
  ruler: string;
  rulerSymbol: string;
};

export type ProfessionalPlanetaryHours = {
  date: string;
  timezone: string;
  latitude: number;
  longitude: number;
  calculationVersion: string;
  dayRuler: string;
  sunrise: string;
  sunset: string;
  nextSunrise: string;
  periods: PlanetaryHourPeriod[];
};

export type ProfessionalAstrologyCalendarEvent = {
  type:
    | 'moon_phase'
    | 'retrograde_start'
    | 'direct_start'
    | 'eclipse'
    | 'void_moon_start'
    | 'void_moon_end';
  instant: string;
  title: string;
  subtitle: string | null;
  sign: string | null;
  degree: number | null;
  minute: number | null;
  metadata: Record<string, string | number | boolean | null>;
};

export type ProfessionalAstrologyCalendar = {
  year: number;
  timezone: string;
  calculationVersion: string;
  events: ProfessionalAstrologyCalendarEvent[];
};

type TransitResponse = {
  success: true;
  sky: ProfessionalTransitSky;
};

type RetroResponse = {
  success: true;
  calendar: ProfessionalRetrogradeCalendar;
};

type EclipseResponse = {
  success: true;
  calendar: ProfessionalEclipseCalendar;
};

type VoidMoonResponse = {
  success: true;
  calendar: ProfessionalVoidMoonCalendar;
};

type PlanetaryHoursResponse = {
  success: true;
  planetaryHours: ProfessionalPlanetaryHours;
};

type CalendarResponse = {
  success: true;
  calendar: ProfessionalAstrologyCalendar;
};

function authHeaders(accessToken: string) {
  return {
    Accept: 'application/json',
    Authorization: `Bearer ${accessToken}`,
  };
}

export async function getProfessionalTransitSky(accessToken: string) {
  const result = await requestJson<TransitResponse>(
    '/api/professional-astrology/transits',
    {
      method: 'GET',
      headers: authHeaders(accessToken),
    },
  );

  return result.sky;
}

export async function getProfessionalRetrogradeCalendar(
  accessToken: string,
  year: number,
) {
  const result = await requestJson<RetroResponse>(
    `/api/professional-astrology/retro?year=${encodeURIComponent(String(year))}`,
    {
      method: 'GET',
      headers: authHeaders(accessToken),
    },
  );

  return result.calendar;
}

export async function getProfessionalEclipseCalendar(
  accessToken: string,
  year: number,
) {
  const result = await requestJson<EclipseResponse>(
    `/api/professional-astrology/eclipses?year=${encodeURIComponent(String(year))}`,
    {
      method: 'GET',
      headers: authHeaders(accessToken),
    },
  );

  return result.calendar;
}

export async function getProfessionalVoidMoonCalendar(
  accessToken: string,
  year: number,
) {
  const result = await requestJson<VoidMoonResponse>(
    `/api/professional-astrology/void-moon?year=${encodeURIComponent(String(year))}`,
    {
      method: 'GET',
      headers: authHeaders(accessToken),
    },
  );

  return result.calendar;
}

export async function getProfessionalPlanetaryHours(
  accessToken: string,
  input: {
    date: string;
    latitude: number;
    longitude: number;
    timeZone: string;
  },
) {
  const query = [
    `date=${encodeURIComponent(input.date)}`,
    `latitude=${encodeURIComponent(String(input.latitude))}`,
    `longitude=${encodeURIComponent(String(input.longitude))}`,
    `timeZone=${encodeURIComponent(input.timeZone)}`,
  ].join('&');

  const result = await requestJson<PlanetaryHoursResponse>(
    `/api/professional-astrology/planetary-hours?${query}`,
    {
      method: 'GET',
      headers: authHeaders(accessToken),
    },
  );

  return result.planetaryHours;
}

export async function getProfessionalAstrologyCalendar(
  accessToken: string,
  year: number,
) {
  const result = await requestJson<CalendarResponse>(
    `/api/professional-astrology/calendar?year=${encodeURIComponent(String(year))}`,
    {
      method: 'GET',
      headers: authHeaders(accessToken),
    },
  );

  return result.calendar;
}