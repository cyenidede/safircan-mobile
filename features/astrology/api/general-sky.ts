import { API_BASE_URL } from '@/lib/api';

export type GeneralSkyAspectName =
  | 'conjunction'
  | 'sextile'
  | 'square'
  | 'trine'
  | 'opposition';

export type GeneralSkyTone =
  | 'supportive'
  | 'challenging'
  | 'neutral';

export type GeneralSkyAspect = {
  planetA: string;
  planetB: string;
  aspect: GeneralSkyAspectName;
  orb: number;
};

export type GeneralSkyResponse = {
  version: string;
  date: string;
  referenceTime: string;
  moon: {
    sign: string;
    phase: string;
    illumination: number;
  };
  theme: {
    key: string;
    tone: GeneralSkyTone;
  };
  aspects: GeneralSkyAspect[];
};

function isRecord(
  value: unknown,
): value is Record<string, unknown> {
  return Boolean(
    value &&
      typeof value === 'object' &&
      !Array.isArray(value),
  );
}

function normalizeAspect(
  value: unknown,
): GeneralSkyAspect | null {
  if (!isRecord(value)) return null;

  if (
    typeof value.planetA !== 'string' ||
    typeof value.planetB !== 'string' ||
    typeof value.aspect !== 'string' ||
    typeof value.orb !== 'number'
  ) {
    return null;
  }

  const aspect =
    value.aspect as GeneralSkyAspectName;

  if (
    ![
      'conjunction',
      'sextile',
      'square',
      'trine',
      'opposition',
    ].includes(aspect)
  ) {
    return null;
  }

  return {
    planetA: value.planetA,
    planetB: value.planetB,
    aspect,
    orb: value.orb,
  };
}

export async function getGeneralSky(): Promise<GeneralSkyResponse> {
  const response = await fetch(
    API_BASE_URL +
      '/api/astrology-tools/general-sky',
    {
      headers: {
        Accept: 'application/json',
      },
    },
  );

  const data = await response
    .json()
    .catch(() => null) as unknown;

  if (
    !response.ok ||
    !isRecord(data) ||
    typeof data.version !== 'string' ||
    typeof data.date !== 'string' ||
    typeof data.referenceTime !== 'string' ||
    !isRecord(data.moon) ||
    typeof data.moon.sign !== 'string' ||
    typeof data.moon.phase !== 'string' ||
    typeof data.moon.illumination !== 'number' ||
    !isRecord(data.theme) ||
    typeof data.theme.key !== 'string' ||
    typeof data.theme.tone !== 'string' ||
    !Array.isArray(data.aspects)
  ) {
    throw new Error('general-sky-invalid');
  }

  const tone = data.theme.tone;

  if (
    tone !== 'supportive' &&
    tone !== 'challenging' &&
    tone !== 'neutral'
  ) {
    throw new Error('general-sky-invalid');
  }

  const aspects =
    data.aspects
      .map(normalizeAspect)
      .filter(
        (
          item,
        ): item is GeneralSkyAspect =>
          item !== null,
      );

  return {
    version: data.version,
    date: data.date,
    referenceTime: data.referenceTime,
    moon: {
      sign: data.moon.sign,
      phase: data.moon.phase,
      illumination:
        data.moon.illumination,
    },
    theme: {
      key: data.theme.key,
      tone,
    },
    aspects,
  };
}
