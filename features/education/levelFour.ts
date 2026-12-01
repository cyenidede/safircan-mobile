export type LevelFourLesson = {
  id: string;
  titleTr: string;
  titleEn: string;
  bodyTr: string;
  bodyEn: string;
};

export type LevelFourQuestion = {
  id: string;
  questionTr: string;
  questionEn: string;
  optionsTr: readonly string[];
  optionsEn: readonly string[];
  correctIndex: number;
  explanationTr: string;
  explanationEn: string;
};

export const LEVEL_FOUR_LESSONS: readonly LevelFourLesson[] = [
  {
    id: 'transit-basics',
    titleTr: 'Transit Nedir?',
    titleEn: 'What Is a Transit?',
    bodyTr:
      'Transit, g\u00f6ky\u00fcz\u00fcndeki gezegenlerin bug\u00fcn ya da belirli bir tarihteki konumlar\u0131n\u0131n do\u011fum haritas\u0131yla kar\u015f\u0131la\u015ft\u0131r\u0131lmas\u0131d\u0131r. Transitler, natal haritadaki gezegenlere, noktalara ve evlere temas ederek belirli temalar\u0131n hangi d\u00f6nemlerde daha fazla \u00f6ne \u00e7\u0131kabilece\u011fini anlamak i\u00e7in kullan\u0131l\u0131r.',
    bodyEn:
      'A transit compares the current positions of planets with the natal chart to study which themes may become emphasized over time.',
  },
  {
    id: 'natal-transit',
    titleTr: 'Transit ve Natal Harita Birlikte Okunur',
    titleEn: 'Transits and the Natal Chart',
    bodyTr:
      'Bir transit tek ba\u015f\u0131na yorumlanmaz. Transit gezegenin hangi natal gezegene, a\u00e7\u0131ya veya eve temas etti\u011fine bak\u0131l\u0131r. Natal harita temel yap\u0131y\u0131, transitler ise bu yap\u0131n\u0131n zaman i\u00e7inde hangi alanlar\u0131n\u0131n harekete ge\u00e7ti\u011fini g\u00f6sterir.',
    bodyEn:
      'A transit is interpreted together with the natal chart. The natal chart provides the base structure and transits describe timing and activation.',
  },
  {
    id: 'fast-planets',
    titleTr: 'H\u0131zl\u0131 Gezegen Transitleri',
    titleEn: 'Fast-Moving Transits',
    bodyTr:
      'Ay, Merk\u00fcr, Ven\u00fcs ve Mars daha h\u0131zl\u0131 hareket ettikleri i\u00e7in etkileri genellikle daha k\u0131sa s\u00fcreli g\u00fcndemlerle ili\u015fkilendirilir. Ay en h\u0131zl\u0131 hareket eden g\u00f6k cisimlerinden biridir ve bir bur\u00e7tan yakla\u015f\u0131k iki bu\u00e7uk g\u00fcnde ge\u00e7er.',
    bodyEn:
      'The Moon, Mercury, Venus and Mars move relatively quickly and are commonly associated with shorter-term themes.',
  },
  {
    id: 'slow-planets',
    titleTr: 'Yava\u015f Gezegen Transitleri',
    titleEn: 'Slow-Moving Transits',
    bodyTr:
      'J\u00fcpiter, Sat\u00fcrn, Uran\u00fcs, Nept\u00fcn ve Pl\u00fcton daha uzun s\u00fcreli d\u00f6ng\u00fcler olu\u015fturur. \u00d6zellikle Sat\u00fcrn, Uran\u00fcs, Nept\u00fcn ve Pl\u00fcton transitleri aylar hatta y\u0131llar boyunca ayn\u0131 natal alan\u0131 etkileyebildi\u011fi i\u00e7in daha uzun geli\u015fim s\u00fcre\u00e7leriyle ili\u015fkilendirilir.',
    bodyEn:
      'Jupiter, Saturn, Uranus, Neptune and Pluto form longer cycles and can activate natal themes for extended periods.',
  },
  {
    id: 'houses-aspects',
    titleTr: 'Evler, A\u00e7\u0131lar ve Zamanlama',
    titleEn: 'Houses, Aspects and Timing',
    bodyTr:
      'Bir transit gezegenin hangi natal evden ge\u00e7ti\u011fi, hayat\u0131n hangi alan\u0131n\u0131n vurguland\u0131\u011f\u0131n\u0131 anlamaya yard\u0131m eder. Kavuşum gibi a\u00e7\u0131lar transit gezegen ile natal nokta aras\u0131ndaki ili\u015fkiyi g\u00f6sterir. Sa\u011flam bir transit yorumunda gezegen, ev, natal nokta ve a\u00e7\u0131 birlikte de\u011ferlendirilir.',
    bodyEn:
      'Transit interpretation combines the transiting planet, natal house, natal point and aspect rather than relying on one factor alone.',
  },
];

export const LEVEL_FOUR_QUIZ: readonly LevelFourQuestion[] = [
  {
    id: 'transit-definition',
    questionTr: 'Astrolojide transit neyi ifade eder?',
    questionEn: 'What does a transit mean in astrology?',
    optionsTr: [
      'Sadece do\u011fum an\u0131ndaki Ay burcunu',
      'G\u00f6ky\u00fcz\u00fcndeki g\u00fcncel gezegen konumlar\u0131n\u0131n natal haritayla ili\u015fkisini',
      'Yaln\u0131zca bur\u00e7lar\u0131n elementlerini',
      'Do\u011fum saatinin hesaplanmas\u0131n\u0131',
    ],
    optionsEn: [
      'Only the natal Moon sign',
      'The relationship between current planetary positions and the natal chart',
      'Only zodiac elements',
      'Calculation of birth time',
    ],
    correctIndex: 1,
    explanationTr:
      'Transit, g\u00fcncel ya da belirli bir tarihteki gezegen konumlar\u0131n\u0131n natal haritayla kar\u015f\u0131la\u015ft\u0131r\u0131lmas\u0131d\u0131r.',
    explanationEn:
      'A transit compares current planetary positions with the natal chart.',
  },
  {
    id: 'natal-role',
    questionTr: 'Transit yorumunda natal haritan\u0131n temel i\u015flevi nedir?',
    questionEn: 'What is the role of the natal chart in transit interpretation?',
    optionsTr: [
      'Transitlerin hangi temel yap\u0131 ve ya\u015fam alanlar\u0131n\u0131 harekete ge\u00e7irdi\u011fini g\u00f6stermek',
      'Sadece ki\u015finin G\u00fcne\u015f burcunu bulmak',
      'Transit gezegenleri yok saymak',
      'B\u00fct\u00fcn insanlar i\u00e7in ayn\u0131 sonucu vermek',
    ],
    optionsEn: [
      'To show which natal structures and life areas are being activated',
      'Only to find the Sun sign',
      'To ignore transiting planets',
      'To give the same result for everyone',
    ],
    correctIndex: 0,
    explanationTr:
      'Natal harita ki\u015fiye \u00f6zg\u00fc temel yap\u0131y\u0131 verir; transitler bu yap\u0131n\u0131n hangi b\u00f6l\u00fcmlerinin zaman i\u00e7inde aktive oldu\u011funu g\u00f6sterir.',
    explanationEn:
      'The natal chart provides the individual base structure that transits activate.',
  },
  {
    id: 'fastest',
    questionTr: 'A\u015fa\u011f\u0131dakilerden hangisi daha h\u0131zl\u0131 transit olu\u015fturur?',
    questionEn: 'Which creates the faster transit?',
    optionsTr: [
      'Pl\u00fcton',
      'Nept\u00fcn',
      'Ay',
      'Sat\u00fcrn',
    ],
    optionsEn: [
      'Pluto',
      'Neptune',
      'Moon',
      'Saturn',
    ],
    correctIndex: 2,
    explanationTr:
      'Ay olduk\u00e7a h\u0131zl\u0131 hareket eder ve bir bur\u00e7tan yakla\u015f\u0131k iki bu\u00e7uk g\u00fcnde ge\u00e7er.',
    explanationEn:
      'The Moon moves quickly, spending roughly two and a half days in a sign.',
  },
  {
    id: 'slowest',
    questionTr: 'A\u015fa\u011f\u0131daki gezegenlerden hangisinin transitleri daha uzun d\u00f6nemlere yay\u0131labilir?',
    questionEn: 'Which planet can produce much longer-lasting transits?',
    optionsTr: [
      'Ay',
      'Merk\u00fcr',
      'Ven\u00fcs',
      'Pl\u00fcton',
    ],
    optionsEn: [
      'Moon',
      'Mercury',
      'Venus',
      'Pluto',
    ],
    correctIndex: 3,
    explanationTr:
      'Pl\u00fcton \u00e7ok yava\u015f hareket etti\u011fi i\u00e7in natal bir noktaya yapt\u0131\u011f\u0131 transit uzun bir s\u00fcreye yay\u0131labilir.',
    explanationEn:
      'Pluto moves very slowly, so its transits can remain active for a long period.',
  },
  {
    id: 'house-transit',
    questionTr: 'Bir transit gezegen natal haritan\u0131n bir evinden ge\u00e7erken neye bak\u0131l\u0131r?',
    questionEn: 'What is considered when a transiting planet moves through a natal house?',
    optionsTr: [
      'Sadece gezegenin rengine',
      'O evin temsil etti\u011fi ya\u015fam alan\u0131n\u0131n nas\u0131l vurguland\u0131\u011f\u0131na',
      'Yaln\u0131zca G\u00fcne\u015f burcuna',
      'Do\u011fum yerinin n\u00fcfusuna',
    ],
    optionsEn: [
      'Only the color of the planet',
      'How the life area represented by that house is emphasized',
      'Only the Sun sign',
      'The population of the birthplace',
    ],
    correctIndex: 1,
    explanationTr:
      'Transit edilen ev, hangi ya\u015fam alan\u0131n\u0131n o d\u00f6nemde daha fazla vurguland\u0131\u011f\u0131n\u0131 anlamaya yard\u0131m eder.',
    explanationEn:
      'The transited house helps identify the life area being emphasized.',
  },
  {
    id: 'conjunction',
    questionTr: 'Kavu\u015fum a\u00e7\u0131s\u0131 yakla\u015f\u0131k ka\u00e7 derecede olu\u015fur?',
    questionEn: 'At approximately how many degrees does a conjunction occur?',
    optionsTr: [
      '0 derece',
      '60 derece',
      '90 derece',
      '180 derece',
    ],
    optionsEn: [
      '0 degrees',
      '60 degrees',
      '90 degrees',
      '180 degrees',
    ],
    correctIndex: 0,
    explanationTr:
      'Kavu\u015fum, iki gezegen veya noktan\u0131n zodyakta birbirine yak\u0131n, yakla\u015f\u0131k 0 derece a\u00e7\u0131yla bulu\u015fmas\u0131d\u0131r.',
    explanationEn:
      'A conjunction occurs when two points meet near 0 degrees apart.',
  },
  {
    id: 'saturn',
    questionTr: 'Sat\u00fcrn transitleri en temel olarak hangi temalarla ili\u015fkilendirilir?',
    questionEn: 'Which themes are most associated with Saturn transits?',
    optionsTr: [
      'Sadece e\u011flence ve spontane davran\u0131\u015f',
      'Yaln\u0131zca romantik \u00e7ekim',
      'Sorumluluk, yap\u0131, s\u0131n\u0131r ve olgunla\u015fma',
      'Yaln\u0131zca k\u0131sa yolculuklar',
    ],
    optionsEn: [
      'Only fun and spontaneity',
      'Only romantic attraction',
      'Responsibility, structure, limits and maturation',
      'Only short journeys',
    ],
    correctIndex: 2,
    explanationTr:
      'Sat\u00fcrn astrolojik dilde sorumluluk, zaman, yap\u0131, s\u0131n\u0131rlar ve olgunla\u015fmayla ili\u015fkilendirilir.',
    explanationEn:
      'Saturn is associated with responsibility, structure, limits, time and maturation.',
  },
  {
    id: 'jupiter',
    questionTr: 'J\u00fcpiter transitleri en temel olarak hangi temalarla ili\u015fkilendirilir?',
    questionEn: 'Which themes are most associated with Jupiter transits?',
    optionsTr: [
      'Yaln\u0131zca k\u0131s\u0131tlama',
      'Sadece gizlilik',
      'Yaln\u0131zca ge\u00e7mi\u015fe d\u00f6n\u00fc\u015f',
      'B\u00fcy\u00fcme, geni\u015fleme, inan\u00e7 ve f\u0131rsatlar',
    ],
    optionsEn: [
      'Only restriction',
      'Only secrecy',
      'Only returning to the past',
      'Growth, expansion, belief and opportunities',
    ],
    correctIndex: 3,
    explanationTr:
      'J\u00fcpiter astrolojik dilde b\u00fcy\u00fcme, geni\u015fleme, anlam aray\u0131\u015f\u0131 ve f\u0131rsatlarla ili\u015fkilendirilir.',
    explanationEn:
      'Jupiter is associated with growth, expansion, meaning and opportunities.',
  },
  {
    id: 'retrograde',
    questionTr: 'Bir gezegenin retro hareketi neyi ifade eder?',
    questionEn: 'What does planetary retrograde motion mean?',
    optionsTr: [
      'Gezegenin fiziksel olarak y\u00f6r\u00fcngesinde tamamen ters y\u00f6nde ilerlemesini',
      'D\u00fcnya\u2019dan bak\u0131ld\u0131\u011f\u0131nda gezegenin zodyakta geri gidiyormu\u015f gibi g\u00f6r\u00fcnmesini',
      'Gezegenin yok olmas\u0131n\u0131',
      'Gezegenin her zaman ayn\u0131 bur\u00e7ta kalmas\u0131n\u0131',
    ],
    optionsEn: [
      'The planet physically reversing its orbit',
      'The planet appearing to move backward through the zodiac from Earth',
      'The planet disappearing',
      'The planet remaining in one sign forever',
    ],
    correctIndex: 1,
    explanationTr:
      'Retro hareket, D\u00fcnya\u2019dan g\u00f6zlemlendi\u011finde gezegenin zodyakta geri gidiyormu\u015f gibi g\u00f6r\u00fcnmesidir.',
    explanationEn:
      'Retrograde is the apparent backward motion of a planet as observed from Earth.',
  },
  {
    id: 'interpretation',
    questionTr: 'Sa\u011flam bir transit yorumunda hangileri birlikte de\u011ferlendirilmelidir?',
    questionEn: 'What should be combined in a sound transit interpretation?',
    optionsTr: [
      'Transit gezegen, natal nokta, ev ve olu\u015fan a\u00e7\u0131',
      'Yaln\u0131zca ki\u015finin G\u00fcne\u015f burcu',
      'Sadece transit gezegenin ad\u0131',
      'Yaln\u0131zca haftan\u0131n g\u00fcn\u00fc',
    ],
    optionsEn: [
      'The transiting planet, natal point, house and aspect',
      'Only the Sun sign',
      'Only the name of the transiting planet',
      'Only the day of the week',
    ],
    correctIndex: 0,
    explanationTr:
      'Transit yorumunda tek bir g\u00f6sterge yerine transit gezegen, natal harita, ev ve a\u00e7\u0131 birlikte okunur.',
    explanationEn:
      'Transit interpretation combines the transiting planet, natal chart, house and aspect.',
  },
];
