export type LevelTwoLesson = {
  id: string;
  titleTr: string;
  titleEn: string;
  bodyTr: string;
  bodyEn: string;
};

export type LevelTwoQuestion = {
  id: string;
  questionTr: string;
  questionEn: string;
  optionsTr: readonly string[];
  optionsEn: readonly string[];
  correctIndex: number;
  explanationTr: string;
  explanationEn: string;
};

export const LEVEL_TWO_LESSONS: readonly LevelTwoLesson[] = [
  {
    id: 'symbols',
    titleTr: 'Astrolojik Semboller',
    titleEn: 'Astrological Symbols',
    bodyTr:
      'Astrolojide gezegenler kendilerine ait sembollerle g\u00f6sterilir. G\u00fcne\u015f, Ay, Merk\u00fcr, Ven\u00fcs, Mars, J\u00fcpiter ve Sat\u00fcrn gibi g\u00f6k cisimlerinin her biri haritada farkl\u0131 bir i\u015flevi anlat\u0131r. Sembol\u00fc tan\u0131mak, haritay\u0131 okumaya ba\u015flaman\u0131n ilk ad\u0131mlar\u0131ndan biridir.',
    bodyEn:
      'Astrology uses individual glyphs for the planets. Recognizing these symbols is one of the first steps in learning to read a chart.',
  },
  {
    id: 'sun-moon',
    titleTr: 'G\u00fcne\u015f ve Ay',
    titleEn: 'Sun and Moon',
    bodyTr:
      'G\u00fcne\u015f kimlik, irade, ya\u015fam enerjisi ve kendini ortaya koyma bi\u00e7imiyle ili\u015fkilendirilir. Ay ise duygusal ihtiya\u00e7lar\u0131, i\u00e7g\u00fcd\u00fcleri, al\u0131\u015fkanl\u0131klar\u0131 ve ki\u015finin kendini g\u00fcvende hissetme bi\u00e7imini anlat\u0131r. Bu iki g\u00f6sterge haritan\u0131n temel ta\u015flar\u0131ndand\u0131r.',
    bodyEn:
      'The Sun relates to identity and vitality, while the Moon relates to emotional needs, instincts and security.',
  },
  {
    id: 'personal-planets',
    titleTr: 'Merk\u00fcr, Ven\u00fcs ve Mars',
    titleEn: 'Mercury, Venus and Mars',
    bodyTr:
      'Merk\u00fcr zihni, alg\u0131y\u0131, \u00f6\u011frenmeyi ve ileti\u015fimi anlat\u0131r. Ven\u00fcs sevgi dilini, ili\u015fki kurma bi\u00e7imini, zevkleri ve de\u011ferleri g\u00f6sterir. Mars ise arzu, hareket, cesaret, m\u00fccadele ve \u00f6fkenin nas\u0131l ifade edildi\u011fiyle ili\u015fkilidir.',
    bodyEn:
      'Mercury describes thinking and communication, Venus describes relating and values, and Mars describes action and drive.',
  },
  {
    id: 'social-planets',
    titleTr: 'J\u00fcpiter ve Sat\u00fcrn',
    titleEn: 'Jupiter and Saturn',
    bodyTr:
      'J\u00fcpiter b\u00fcy\u00fcme, geni\u015fleme, inan\u00e7, anlam aray\u0131\u015f\u0131 ve f\u0131rsatlarla ili\u015fkilendirilir. Sat\u00fcrn ise zaman, sorumluluk, s\u0131n\u0131r, disiplin ve olgunla\u015fma konular\u0131n\u0131 temsil eder. J\u00fcpiter geni\u015fletirken Sat\u00fcrn yap\u0131 kurar.',
    bodyEn:
      'Jupiter relates to growth and expansion; Saturn relates to responsibility, limits, time and maturity.',
  },
  {
    id: 'outer-planets',
    titleTr: 'Uran\u00fcs, Nept\u00fcn ve Pl\u00fcton',
    titleEn: 'Uranus, Neptune and Pluto',
    bodyTr:
      'Uran\u00fcs \u00f6zg\u00fcrle\u015fme, yenilik ve ani de\u011fi\u015fimlerle; Nept\u00fcn hayal g\u00fcc\u00fc, sezgi, idealler ve s\u0131n\u0131rlar\u0131n belirsizle\u015fmesiyle; Pl\u00fcton ise derin d\u00f6n\u00fc\u015f\u00fcm, g\u00fc\u00e7, kriz ve yeniden do\u011fu\u015f temalar\u0131yla ili\u015fkilendirilir.',
    bodyEn:
      'Uranus relates to liberation and change, Neptune to imagination and intuition, and Pluto to deep transformation.',
  },
];

export const LEVEL_TWO_QUIZ: readonly LevelTwoQuestion[] = [
  {
    id: 'sun',
    questionTr: 'G\u00fcne\u015f astrolojide en temel olarak neyi temsil eder?',
    questionEn: 'What does the Sun primarily represent in astrology?',
    optionsTr: [
      'Duygusal g\u00fcvenlik ihtiyac\u0131n\u0131',
      'Kimlik, irade ve ya\u015fam enerjisini',
      'Yaln\u0131zca ileti\u015fim bi\u00e7imini',
      'S\u0131n\u0131rlar ve sorumluluklar\u0131',
    ],
    optionsEn: [
      'Emotional security',
      'Identity, will and vitality',
      'Communication only',
      'Limits and responsibilities',
    ],
    correctIndex: 1,
    explanationTr:
      'G\u00fcne\u015f; kimlik, irade, merkez olma duygusu ve ya\u015fam enerjisiyle ili\u015fkilendirilir.',
    explanationEn:
      'The Sun relates to identity, will and vitality.',
  },
  {
    id: 'moon',
    questionTr: 'Ay astrolojide en \u00e7ok hangi alanla ili\u015fkilendirilir?',
    questionEn: 'What is the Moon most associated with?',
    optionsTr: [
      'Duygular, i\u00e7g\u00fcd\u00fcler ve g\u00fcvenlik ihtiyac\u0131',
      'Kariyer unvan\u0131',
      'Toplumsal stat\u00fc',
      'Yaln\u0131zca para kazanma bi\u00e7imi',
    ],
    optionsEn: [
      'Emotions, instincts and security',
      'Career title',
      'Social status',
      'Income only',
    ],
    correctIndex: 0,
    explanationTr:
      'Ay, duygusal tepkileri, i\u00e7g\u00fcd\u00fcleri, al\u0131\u015fkanl\u0131klar\u0131 ve g\u00fcvende hissetme ihtiyac\u0131n\u0131 anlat\u0131r.',
    explanationEn:
      'The Moon describes emotional responses, instincts and security needs.',
  },
  {
    id: 'mercury',
    questionTr: 'Merk\u00fcr hangi temel i\u015flevle ili\u015fkilidir?',
    questionEn: 'Which function is Mercury associated with?',
    optionsTr: [
      'Tutku ve m\u00fccadele',
      'B\u00fcy\u00fcme ve f\u0131rsat',
      'Zihin, \u00f6\u011frenme ve ileti\u015fim',
      'Disiplin ve s\u0131n\u0131r',
    ],
    optionsEn: [
      'Passion and struggle',
      'Growth and opportunity',
      'Mind, learning and communication',
      'Discipline and limits',
    ],
    correctIndex: 2,
    explanationTr:
      'Merk\u00fcr d\u00fc\u015f\u00fcnme, alg\u0131lama, bilgi i\u015fleme, \u00f6\u011frenme ve ileti\u015fim kurma bi\u00e7imini anlat\u0131r.',
    explanationEn:
      'Mercury describes thinking, learning and communication.',
  },
  {
    id: 'venus',
    questionTr: 'Ven\u00fcs astrolojide neyi anlat\u0131r?',
    questionEn: 'What does Venus describe?',
    optionsTr: [
      'Kriz ve d\u00f6n\u00fc\u015f\u00fcm\u00fc',
      'Sevgi, \u00e7ekim, ili\u015fkiler ve de\u011ferleri',
      'Otorite ve s\u0131n\u0131rlar\u0131',
      'Bilin\u00e7d\u0131\u015f\u0131 korkular\u0131',
    ],
    optionsEn: [
      'Crisis and transformation',
      'Love, attraction, relationships and values',
      'Authority and limits',
      'Unconscious fears',
    ],
    correctIndex: 1,
    explanationTr:
      'Ven\u00fcs sevme ve sevilme bi\u00e7imini, \u00e7ekimi, estetik zevkleri ve ki\u015finin neye de\u011fer verdi\u011fini anlat\u0131r.',
    explanationEn:
      'Venus describes attraction, relationships, taste and values.',
  },
  {
    id: 'mars',
    questionTr: 'Mars hangi temalarla ili\u015fkilidir?',
    questionEn: 'Which themes are associated with Mars?',
    optionsTr: [
      'Hayal g\u00fcc\u00fc ve sezgi',
      'Sorumluluk ve zaman',
      'Bilin\u00e7d\u0131\u015f\u0131 ve r\u00fcyalar',
      'Hareket, arzu, cesaret ve m\u00fccadele',
    ],
    optionsEn: [
      'Imagination and intuition',
      'Responsibility and time',
      'Dreams and the unconscious',
      'Action, desire, courage and drive',
    ],
    correctIndex: 3,
    explanationTr:
      'Mars harekete ge\u00e7me, isteme, rekabet etme, m\u00fccadele etme ve \u00f6fkeyi ifade etme bi\u00e7imini anlat\u0131r.',
    explanationEn:
      'Mars describes action, desire, courage and drive.',
  },
  {
    id: 'jupiter',
    questionTr: 'J\u00fcpiter en \u00e7ok hangi kavramlarla ili\u015fkilendirilir?',
    questionEn: 'What is Jupiter most associated with?',
    optionsTr: [
      'B\u00fcy\u00fcme, geni\u015fleme, inan\u00e7 ve f\u0131rsat',
      'K\u0131s\u0131tlama ve gecikme',
      'Gizlilik ve kapal\u0131l\u0131k',
      'Ge\u00e7mi\u015fe ba\u011fl\u0131l\u0131k',
    ],
    optionsEn: [
      'Growth, expansion, belief and opportunity',
      'Restriction and delay',
      'Secrecy',
      'Attachment to the past',
    ],
    correctIndex: 0,
    explanationTr:
      'J\u00fcpiter geni\u015fleme, geli\u015fme, anlam aray\u0131\u015f\u0131, inan\u00e7 ve f\u0131rsatlarla ili\u015fkilendirilir.',
    explanationEn:
      'Jupiter relates to growth, expansion, meaning and opportunity.',
  },
  {
    id: 'saturn',
    questionTr: 'Sat\u00fcrn astrolojide hangi temalar\u0131 temsil eder?',
    questionEn: 'Which themes does Saturn represent?',
    optionsTr: [
      'Romantizm ve estetik',
      'Ani de\u011fi\u015fim ve isyan',
      'Sorumluluk, s\u0131n\u0131r, zaman ve disiplin',
      'H\u0131zl\u0131 ileti\u015fim',
    ],
    optionsEn: [
      'Romance and aesthetics',
      'Sudden change and rebellion',
      'Responsibility, limits, time and discipline',
      'Fast communication',
    ],
    correctIndex: 2,
    explanationTr:
      'Sat\u00fcrn yap\u0131 kurmay\u0131, sorumluluk almay\u0131, s\u0131n\u0131rlar\u0131 ve zaman i\u00e7inde olgunla\u015fmay\u0131 anlat\u0131r.',
    explanationEn:
      'Saturn describes structure, responsibility, limits and maturity.',
  },
  {
    id: 'uranus',
    questionTr: 'Uran\u00fcs hangi kavramlarla ili\u015fkilendirilir?',
    questionEn: 'What is Uranus associated with?',
    optionsTr: [
      'Uyum ve gelenek',
      '\u00d6zg\u00fcrle\u015fme, yenilik ve ani de\u011fi\u015fim',
      'Kat\u0131 kurallar ve disiplin',
      'Duygusal g\u00fcvenlik',
    ],
    optionsEn: [
      'Conformity and tradition',
      'Liberation, innovation and sudden change',
      'Strict rules and discipline',
      'Emotional security',
    ],
    correctIndex: 1,
    explanationTr:
      'Uran\u00fcs yenilik, bireyselle\u015fme, \u00f6zg\u00fcrle\u015fme ve beklenmedik de\u011fi\u015fimlerle ili\u015fkilendirilir.',
    explanationEn:
      'Uranus relates to innovation, freedom and sudden change.',
  },
  {
    id: 'neptune',
    questionTr: 'Nept\u00fcn en \u00e7ok hangi temalar\u0131 anlat\u0131r?',
    questionEn: 'Which themes are most associated with Neptune?',
    optionsTr: [
      'Hayal g\u00fcc\u00fc, sezgi, idealler ve s\u0131n\u0131rlar\u0131n \u00e7\u00f6z\u00fclmesi',
      'Disiplin ve kural',
      'Agresyon ve rekabet',
      'Mant\u0131ksal ileti\u015fim',
    ],
    optionsEn: [
      'Imagination, intuition, ideals and dissolving boundaries',
      'Discipline and rules',
      'Aggression and competition',
      'Logical communication',
    ],
    correctIndex: 0,
    explanationTr:
      'Nept\u00fcn hayal g\u00fcc\u00fc, sezgi, idealler, maneviyat ve ger\u00e7eklikle hayal aras\u0131ndaki s\u0131n\u0131rlarla ili\u015fkilendirilir.',
    explanationEn:
      'Neptune relates to imagination, intuition, ideals and dissolving boundaries.',
  },
  {
    id: 'pluto',
    questionTr: 'Pl\u00fcton astrolojide en \u00e7ok neyi temsil eder?',
    questionEn: 'What does Pluto most represent?',
    optionsTr: [
      'G\u00fcnl\u00fck rutinleri',
      'Estetik zevkleri',
      '\u00d6\u011frenme bi\u00e7imini',
      'Derin d\u00f6n\u00fc\u015f\u00fcm, g\u00fc\u00e7 ve yeniden do\u011fu\u015fu',
    ],
    optionsEn: [
      'Daily routines',
      'Aesthetic taste',
      'Learning style',
      'Deep transformation, power and rebirth',
    ],
    correctIndex: 3,
    explanationTr:
      'Pl\u00fcton krizler arac\u0131l\u0131\u011f\u0131yla d\u00f6n\u00fc\u015f\u00fcm, g\u00fc\u00e7 dinamikleri, ar\u0131nma ve yeniden yap\u0131lanmayla ili\u015fkilendirilir.',
    explanationEn:
      'Pluto relates to deep transformation, power and regeneration.',
  },
];
