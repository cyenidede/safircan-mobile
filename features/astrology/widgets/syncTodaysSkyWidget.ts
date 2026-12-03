import type {
  GeneralSkyAspect,
  GeneralSkyResponse,
} from '@/features/astrology/api/general-sky';

import TodaysSkyWidget from '@/widgets/TodaysSkyWidget';

import type {
  TodaysSkyWidgetProps,
} from '@/widgets/TodaysSkyWidget.types';

const SIGN_TR: Record<string, string> = {
  Aries: 'Ko\u00e7',
  Taurus: 'Bo\u011fa',
  Gemini: '\u0130kizler',
  Cancer: 'Yenge\u00e7',
  Leo: 'Aslan',
  Virgo: 'Ba\u015fak',
  Libra: 'Terazi',
  Scorpio: 'Akrep',
  Sagittarius: 'Yay',
  Capricorn: 'O\u011flak',
  Aquarius: 'Kova',
  Pisces: 'Bal\u0131k',
};

const PLANET_TR: Record<string, string> = {
  Sun: 'G\u00fcne\u015f',
  Moon: 'Ay',
  Mercury: 'Merk\u00fcr',
  Venus: 'Ven\u00fcs',
  Mars: 'Mars',
  Jupiter: 'J\u00fcpiter',
  Saturn: 'Sat\u00fcrn',
  Uranus: 'Uran\u00fcs',
  Neptune: 'Nept\u00fcn',
  Pluto: 'Pl\u00fcton',
};

const ASPECT_TR: Record<
  GeneralSkyAspect['aspect'],
  string
> = {
  conjunction: 'Kavu\u015fum',
  sextile: 'Sekstil',
  square: 'Kare',
  trine: '\u00dc\u00e7gen',
  opposition: 'Kar\u015f\u0131t',
};

const THEME_TR: Record<string, string> = {
  relationships:
    '\u0130li\u015fkiler ve uyum',

  communication:
    '\u0130leti\u015fim ve netle\u015fme',

  action:
    'Hareket ve cesaret',

  emotional_balance:
    'Duygusal denge',

  growth:
    'B\u00fcy\u00fcme ve f\u0131rsatlar',

  structure:
    'D\u00fczen ve sorumluluk',

  change:
    'De\u011fi\u015fim ve \u00f6zg\u00fcrle\u015fme',

  intuition:
    'Sezgi ve i\u00e7g\u00f6r\u00fc',

  transformation:
    'D\u00f6n\u00fc\u015f\u00fcm ve g\u00fc\u00e7',

  vitality:
    'Canl\u0131l\u0131k ve odak',
};

function formatDate(
  value: string,
) {
  const date = new Date(
    value + 'T12:00:00',
  );

  return new Intl.DateTimeFormat(
    'tr-TR',
    {
      day: 'numeric',
      month: 'long',
    },
  ).format(date);
}

function aspectSummary(
  aspect:
    | GeneralSkyAspect
    | undefined,
) {
  if (!aspect) {
    return '';
  }

  const first =
    PLANET_TR[aspect.planetA] ??
    aspect.planetA;

  const second =
    PLANET_TR[aspect.planetB] ??
    aspect.planetB;

  const aspectName =
    ASPECT_TR[aspect.aspect];

  return (
    first +
    ' \u2013 ' +
    second +
    ' ' +
    aspectName
  );
}

function formatMoonSignLocative(sign: string): string {
  const locative: Record<string, string> = {
    'Ko\u00e7': "Ko\u00e7'ta",
    'Bo\u011fa': "Bo\u011fa'da",
    '\u0130kizler': "\u0130kizler'de",
    'Yenge\u00e7': "Yenge\u00e7'te",
    'Aslan': "Aslan'da",
    'Ba\u015fak': "Ba\u015fak'ta",
    'Terazi': "Terazi'de",
    'Akrep': "Akrep'te",
    'Yay': "Yay'da",
    'O\u011flak': "O\u011flak'ta",
    'Kova': "Kova'da",
    'Bal\u0131k': "Bal\u0131k'ta",
  };

  return locative[sign] ?? `${sign}'da`;
}
export function createTodaysSkyWidgetPayload(
  sky: GeneralSkyResponse,
): TodaysSkyWidgetProps {
  const moonSign =
    SIGN_TR[sky.moon.sign] ??
    sky.moon.sign;

  const theme =
    THEME_TR[sky.theme.key] ??
    sky.theme.key;

  return {
    dateLabel:
      formatDate(sky.date),

    moonLabel:
      'Ay ' + formatMoonSignLocative(moonSign),

    moonMeta:
      sky.moon.phase +
      ' \u00b7 %' +
      Math.round(
        sky.moon.illumination,
      ) +
      ' ayd\u0131nl\u0131k',

    theme,

    interpretation:
      aspectSummary(
        sky.aspects[0],
      ),

    /*
     * Premium ki?isel transit metni
     * ba?lanana kadar burada Premium
     * iddias?nda bulunmuyoruz.
     */
    isPremium: false,
    personalText: '',
  };
}

export function syncTodaysSkyWidget(
  sky: GeneralSkyResponse,
) {
  const payload =
    createTodaysSkyWidgetPayload(
      sky,
    );

  TodaysSkyWidget.updateSnapshot(
    payload,
  );

  return payload;
}
