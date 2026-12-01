export type AstrologyLessonBlock = {
  id: string;
  titleTr: string;
  titleEn: string;
  bodyTr: string;
  bodyEn: string;
};

export type AstrologyQuizQuestion = {
  id: string;
  questionTr: string;
  questionEn: string;
  optionsTr: [string, string, string, string];
  optionsEn: [string, string, string, string];
  correctIndex: number;
  explanationTr: string;
  explanationEn: string;
};

export const LEVEL_ONE_LESSONS: AstrologyLessonBlock[] = [
  {
    id: 'what-is-astrology',
    titleTr: 'Astroloji Nedir?',
    titleEn: 'What Is Astrology?',
    bodyTr:
      'Astroloji, g\u00f6ky\u00fcz\u00fcndeki gezegenlerin, G\u00fcne\u015f\u2019in ve Ay\u2019\u0131n konumlar\u0131n\u0131 sembolik bir dil olarak yorumlayan bir sistemdir. Do\u011fum haritas\u0131, bir insan\u0131n do\u011fdu\u011fu anda g\u00f6ky\u00fcz\u00fcn\u00fcn nas\u0131l g\u00f6r\u00fcnd\u00fc\u011f\u00fcn\u00fc astrolojik olarak kaydeder.',
    bodyEn:
      'Astrology interprets the positions of the planets, Sun and Moon as a symbolic language. A natal chart records the astrological sky for the exact moment of birth.',
  },
  {
    id: 'birth-chart',
    titleTr: 'Do\u011fum Haritas\u0131 Nas\u0131l Olu\u015fur?',
    titleEn: 'How Is a Natal Chart Created?',
    bodyTr:
      'Do\u011fum haritas\u0131 i\u00e7in do\u011fum tarihi, do\u011fum saati ve do\u011fum yeri kullan\u0131l\u0131r. Bu bilgiler sayesinde gezegenlerin hangi bur\u00e7larda ve hangi evlerde bulundu\u011fu hesaplan\u0131r. Do\u011fum saati \u00f6zellikle Y\u00fckselen bur\u00e7 ve evlerin do\u011fru hesaplanmas\u0131nda \u00f6nemlidir.',
    bodyEn:
      'A natal chart uses the birth date, exact birth time and birth place. These details are used to calculate planetary signs, houses and the Ascendant.',
  },
  {
    id: 'zodiac',
    titleTr: 'Zodyak Nedir?',
    titleEn: 'What Is the Zodiac?',
    bodyTr:
      'Zodyak, astrolojide 12 bur\u00e7tan olu\u015fan sembolik bir ku\u015fakt\u0131r. Ko\u00e7 ile ba\u015flar ve Bal\u0131k ile tamamlan\u0131r. Her bur\u00e7 belirli nitelikleri, davran\u0131\u015f bi\u00e7imlerini ve ya\u015fam temalar\u0131n\u0131 sembolize eder.',
    bodyEn:
      'The zodiac is a symbolic belt divided into 12 signs, beginning with Aries and ending with Pisces. Each sign represents particular qualities and themes.',
  },
  {
    id: 'planets-signs-houses',
    titleTr: 'Gezegen, Bur\u00e7 ve Ev Aras\u0131ndaki Fark',
    titleEn: 'Planets, Signs and Houses',
    bodyTr:
      'Basit bir ifadeyle gezegenler \u201cneyin\u201d \u00e7al\u0131\u015ft\u0131\u011f\u0131n\u0131, bur\u00e7lar bunun \u201cnas\u0131l\u201d ifade edildi\u011fini, evler ise \u201changi ya\u015fam alan\u0131nda\u201d ortaya \u00e7\u0131kt\u0131\u011f\u0131n\u0131 anlat\u0131r. Harita yorumunda bu \u00fc\u00e7 katman birlikte de\u011ferlendirilir.',
    bodyEn:
      'Planets describe what is operating, signs describe how it is expressed, and houses describe where in life it appears. Chart interpretation combines all three.',
  },
  {
    id: 'whole-chart',
    titleTr: 'Harita Bir B\u00fct\u00fcnd\u00fcr',
    titleEn: 'The Chart Is a Whole',
    bodyTr:
      'Tek bir bur\u00e7 ya da tek bir gezegen insan\u0131n tamam\u0131n\u0131 anlatmaz. Astrolojik yorum; gezegenler, bur\u00e7lar, evler ve aralar\u0131ndaki a\u00e7\u0131lar birlikte ele al\u0131narak yap\u0131l\u0131r. Bu nedenle do\u011fum haritas\u0131 \u00e7ok katmanl\u0131 bir yap\u0131d\u0131r.',
    bodyEn:
      'No single sign or planet describes a whole person. Astrology interprets planets, signs, houses and aspects together as one layered system.',
  },
];

export const LEVEL_ONE_QUIZ: AstrologyQuizQuestion[] = [
  {
    id: 'q1',
    questionTr: 'Astrolojik haritalar neye g\u00f6re olu\u015fturulur?',
    questionEn: 'What are astrological charts based on?',
    optionsTr: [
      'Bir ki\u015finin karakter \u00f6zelliklerine g\u00f6re',
      'Bir ki\u015finin do\u011fum an\u0131ndaki g\u00f6ky\u00fcz\u00fcndeki gezegen konumlar\u0131na g\u00f6re',
      'Bir ki\u015finin sosyal stat\u00fcs\u00fcne g\u00f6re',
      'Bir ki\u015finin ya\u015f\u0131na g\u00f6re',
    ],
    optionsEn: [
      'The person\u2019s personality traits',
      'Planetary positions in the sky at the moment of birth',
      'The person\u2019s social status',
      'The person\u2019s age',
    ],
    correctIndex: 1,
    explanationTr:
      'Do\u011fum haritas\u0131, do\u011fum an\u0131ndaki g\u00f6ky\u00fcz\u00fc konumlar\u0131 esas al\u0131narak hesaplan\u0131r.',
    explanationEn:
      'A natal chart is calculated from the sky positions at the exact moment of birth.',
  },
  {
    id: 'q2',
    questionTr: 'Zodyak ka\u00e7 bur\u00e7tan olu\u015fur?',
    questionEn: 'How many signs are in the zodiac?',
    optionsTr: ['8', '10', '12', '14'],
    optionsEn: ['8', '10', '12', '14'],
    correctIndex: 2,
    explanationTr: 'Zodyak 12 bur\u00e7tan olu\u015fur.',
    explanationEn: 'The zodiac contains 12 signs.',
  },
  {
    id: 'q3',
    questionTr: 'Do\u011fum haritas\u0131 i\u00e7in temel olarak hangi bilgiler gerekir?',
    questionEn: 'Which information is primarily needed for a natal chart?',
    optionsTr: [
      'Ad, soyad ve meslek',
      'Do\u011fum tarihi, do\u011fum saati ve do\u011fum yeri',
      'Boy, kilo ve ya\u015f',
      'Medeni durum ve meslek',
    ],
    optionsEn: [
      'Name, surname and occupation',
      'Birth date, birth time and birth place',
      'Height, weight and age',
      'Relationship status and occupation',
    ],
    correctIndex: 1,
    explanationTr:
      'Tarih, saat ve yer bilgileri gezegen konumlar\u0131n\u0131, evleri ve Y\u00fckselen burcu hesaplamak i\u00e7in kullan\u0131l\u0131r.',
    explanationEn:
      'Date, time and place are used to calculate planetary positions, houses and the Ascendant.',
  },
  {
    id: 'q4',
    questionTr: 'Do\u011fum saati \u00f6zellikle hangi hesaplamada \u00f6nemlidir?',
    questionEn: 'Birth time is especially important for calculating what?',
    optionsTr: [
      'Y\u00fckselen bur\u00e7 ve evler',
      'Sadece G\u00fcne\u015f burcu',
      'Ki\u015finin ya\u015f\u0131',
      'Gezegenlerin isimleri',
    ],
    optionsEn: [
      'The Ascendant and houses',
      'Only the Sun sign',
      'The person\u2019s age',
      'The names of the planets',
    ],
    correctIndex: 0,
    explanationTr:
      'Y\u00fckselen bur\u00e7 ve ev sistemi do\u011fum saatine duyarl\u0131d\u0131r.',
    explanationEn:
      'The Ascendant and house system are sensitive to the exact birth time.',
  },
  {
    id: 'q5',
    questionTr: 'Astrolojide gezegenler en basit anlat\u0131mla neyi g\u00f6sterir?',
    questionEn: 'In simple terms, what do planets represent in astrology?',
    optionsTr: [
      'Neyin \u00e7al\u0131\u015ft\u0131\u011f\u0131n\u0131',
      'Sadece gelecekte olacaklar\u0131',
      'Ki\u015finin adresini',
      'Yaln\u0131zca mesle\u011fi',
    ],
    optionsEn: [
      'What is operating',
      'Only future events',
      'The person\u2019s address',
      'Only occupation',
    ],
    correctIndex: 0,
    explanationTr:
      'Gezegenler temel astrolojik i\u015flevleri ve enerjileri temsil eder.',
    explanationEn:
      'Planets represent core astrological functions and energies.',
  },
  {
    id: 'q6',
    questionTr: 'Bur\u00e7lar en basit anlat\u0131mla neyi g\u00f6sterir?',
    questionEn: 'In simple terms, what do signs describe?',
    optionsTr: [
      'Bir enerjinin nas\u0131l ifade edildi\u011fini',
      'Bir insan\u0131n banka hesab\u0131n\u0131',
      'Sadece do\u011fum yerini',
      'Gezegenlerin fiziksel boyutunu',
    ],
    optionsEn: [
      'How an energy is expressed',
      'A person\u2019s bank account',
      'Only the birth place',
      'The physical size of planets',
    ],
    correctIndex: 0,
    explanationTr:
      'Bur\u00e7, gezegensel enerjinin hangi tarzda ifade edildi\u011fini anlat\u0131r.',
    explanationEn:
      'A sign describes the style through which planetary energy is expressed.',
  },
  {
    id: 'q7',
    questionTr: 'Astrolojik evler neyi temsil eder?',
    questionEn: 'What do astrological houses represent?',
    optionsTr: [
      'Ya\u015fam alanlar\u0131n\u0131',
      'Sadece karakteri',
      'Gezegenlerin say\u0131s\u0131n\u0131',
      'Bur\u00e7lar\u0131n renklerini',
    ],
    optionsEn: [
      'Areas of life',
      'Only personality',
      'The number of planets',
      'The colors of signs',
    ],
    correctIndex: 0,
    explanationTr:
      'Evler ili\u015fkiler, kariyer, para, aile ve benzeri ya\u015fam alanlar\u0131n\u0131 temsil eder.',
    explanationEn:
      'Houses represent areas of life such as relationships, career, money and family.',
  },
  {
    id: 'q8',
    questionTr: 'Astrolojik bir harita yorumlan\u0131rken hangisi do\u011frudur?',
    questionEn: 'Which is correct when interpreting an astrological chart?',
    optionsTr: [
      'Sadece G\u00fcne\u015f burcu yeterlidir',
      'Sadece Y\u00fckselen bur\u00e7 yeterlidir',
      'Gezegenler, bur\u00e7lar, evler ve a\u00e7\u0131lar birlikte de\u011ferlendirilir',
      'Sadece do\u011fum tarihi yeterlidir',
    ],
    optionsEn: [
      'The Sun sign alone is enough',
      'The Ascendant alone is enough',
      'Planets, signs, houses and aspects are interpreted together',
      'Only the birth date is enough',
    ],
    correctIndex: 2,
    explanationTr:
      'Do\u011fum haritas\u0131 bir b\u00fct\u00fcnd\u00fcr ve birden fazla katman birlikte yorumlan\u0131r.',
    explanationEn:
      'A natal chart is a whole, and multiple layers are interpreted together.',
  },
  {
    id: 'q9',
    questionTr: 'Zodyak hangi bur\u00e7la ba\u015flar?',
    questionEn: 'Which sign begins the zodiac?',
    optionsTr: ['Bal\u0131k', 'Ko\u00e7', 'Aslan', 'Terazi'],
    optionsEn: ['Pisces', 'Aries', 'Leo', 'Libra'],
    correctIndex: 1,
    explanationTr: 'Zodyak s\u0131ralamas\u0131 Ko\u00e7 burcuyla ba\u015flar.',
    explanationEn: 'The zodiac sequence begins with Aries.',
  },
  {
    id: 'q10',
    questionTr: 'Do\u011fum haritas\u0131 i\u00e7in en do\u011fru tan\u0131m hangisidir?',
    questionEn: 'Which best describes a natal chart?',
    optionsTr: [
      'Sadece ki\u015finin G\u00fcne\u015f burcunu g\u00f6steren tablo',
      'Do\u011fum an\u0131ndaki g\u00f6ky\u00fcz\u00fcn\u00fcn astrolojik haritas\u0131',
      'Yaln\u0131zca gelecek olaylar\u0131 listeleyen takvim',
      'Ki\u015finin sosyal hayat\u0131n\u0131 g\u00f6steren liste',
    ],
    optionsEn: [
      'A table showing only the Sun sign',
      'An astrological map of the sky at the moment of birth',
      'A calendar listing only future events',
      'A list describing a person\u2019s social life',
    ],
    correctIndex: 1,
    explanationTr:
      'Natal harita, ki\u015finin do\u011fum an\u0131ndaki g\u00f6ky\u00fcz\u00fcn\u00fcn astrolojik temsilidir.',
    explanationEn:
      'A natal chart is an astrological representation of the sky at the moment of birth.',
  },
];
