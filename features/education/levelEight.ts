export type LevelEightLesson = {
  id: string;
  titleTr: string;
  titleEn: string;
  bodyTr: string;
  bodyEn: string;
};

export type LevelEightQuestion = {
  id: string;
  questionTr: string;
  questionEn: string;
  optionsTr: readonly string[];
  optionsEn: readonly string[];
  correctIndex: number;
  explanationTr: string;
  explanationEn: string;
};

export const LEVEL_EIGHT_LESSONS: readonly LevelEightLesson[] = [
  {
    id: 'rulership-basics',
    titleTr: 'Gezegen Y\u00f6neticilikleri',
    titleEn: 'Planetary Rulerships',
    bodyTr:
      'Astrolojide her burcun bir gezegen y\u00f6neticisi vard\u0131r. Y\u00f6netici gezegen, o burcun ifade bi\u00e7imini ve haritadaki ilgili evin nas\u0131l \u00e7al\u0131\u015ft\u0131\u011f\u0131n\u0131 anlamada temel bir anahtard\u0131r. Profesyonel yorumda yaln\u0131zca burca de\u011fil, burcun y\u00f6neticisinin bulundu\u011fu bur\u00e7, ev ve yapt\u0131\u011f\u0131 a\u00e7\u0131lara da bak\u0131l\u0131r.',
    bodyEn:
      'Each zodiac sign has a planetary ruler. The ruler helps explain how the sign and the house it governs operate in the chart. Its sign, house and aspects add important interpretive detail.',
  },
  {
    id: 'domicile',
    titleTr: 'Y\u00f6neticilik: Domicile',
    titleEn: 'Domicile',
    bodyTr:
      'Bir gezegen kendi y\u00f6netti\u011fi bur\u00e7ta bulundu\u011funda y\u00f6neticilik, yani domicile konumundad\u0131r. Bu yerle\u015fim gezegenin kendi do\u011fas\u0131n\u0131 daha do\u011frudan ve tutarl\u0131 bi\u00e7imde ifade edebilmesine yard\u0131mc\u0131 olur. Ancak g\u00fc\u00e7l\u00fc konum, gezegenin her zaman kolay ya da olumlu sonu\u00e7 verece\u011fi anlam\u0131na gelmez.',
    bodyEn:
      'A planet is in domicile when it occupies a sign it rules. This generally supports a more direct and coherent expression of the planet, but strength does not automatically mean ease or positive outcomes.',
  },
  {
    id: 'exaltation-fall',
    titleTr: 'Y\u00fccelim ve D\u00fc\u015f\u00fc\u015f',
    titleEn: 'Exaltation and Fall',
    bodyTr:
      'Y\u00fccelim, bir gezegenin geleneksel olarak desteklendi\u011fi ve i\u015flevlerini belirgin bi\u00e7imde ortaya koyabildi\u011fi bur\u00e7 konumudur. D\u00fc\u015f\u00fc\u015f ise y\u00fccelim burcunun kar\u015f\u0131s\u0131ndaki bur\u00e7ta ger\u00e7ekle\u015fir. D\u00fc\u015f\u00fc\u015fteki bir gezegen i\u015flevlerini daha fazla uyum ve fark\u0131ndal\u0131k gerektirerek ifade edebilir.',
    bodyEn:
      'Exaltation describes a sign placement traditionally considered supportive to a planet. Fall occurs in the sign opposite its exaltation and may require more conscious adjustment in expression.',
  },
  {
    id: 'detriment',
    titleTr: 'Zararda Olma',
    titleEn: 'Detriment',
    bodyTr:
      'Bir gezegen kendi y\u00f6netti\u011fi burcun kar\u015f\u0131s\u0131ndaki bur\u00e7ta bulundu\u011funda zararda kabul edilir. Bu durumda gezegen kendi do\u011fas\u0131n\u0131 do\u011frudan ifade etmek yerine bulundu\u011fu burcun kurallar\u0131na uyum sa\u011flamak zorunda kalabilir. Zararda olmak gezegeni etkisiz yapmaz; ifadenin daha karma\u015f\u0131k olabilece\u011fini anlat\u0131r.',
    bodyEn:
      'A planet is in detriment when it occupies the sign opposite one of its domiciles. Its expression may be less direct and require greater adaptation, but the planet is not inactive or powerless.',
  },
  {
    id: 'interpretation',
    titleTr: 'Asaletleri Haritada Kullanmak',
    titleEn: 'Using Dignities in Interpretation',
    bodyTr:
      'Asaletler bir gezegeni tek ba\u015f\u0131na iyi veya k\u00f6t\u00fc ilan etmek i\u00e7in kullan\u0131lmaz. Gezegenin y\u00f6neticilik durumu; bulundu\u011fu ev, yapt\u0131\u011f\u0131 a\u00e7\u0131lar, y\u00f6netti\u011fi evler ve haritan\u0131n genel yap\u0131s\u0131yla birlikte okunur. Ama\u00e7, gezegenin kaynaklar\u0131n\u0131 ne kadar rahat ve tutarl\u0131 kullanabildi\u011fini anlamakt\u0131r.',
    bodyEn:
      'Essential dignity is not a simple good-or-bad label. It should be read together with house placement, aspects, house rulerships and the overall chart to understand how effectively a planet can express its functions.',
  },
];

export const LEVEL_EIGHT_QUIZ: readonly LevelEightQuestion[] = [
  {
    id: 'ruler-purpose',
    questionTr: 'Bir burcun y\u00f6netici gezegeni harita yorumunda en temelde neyi anlamaya yard\u0131m eder?',
    questionEn: 'What does a sign ruler primarily help us understand in chart interpretation?',
    optionsTr: [
      'Sadece gezegenin fiziksel g\u00f6r\u00fcn\u00fcm\u00fcn\u00fc',
      'Burcun ve y\u00f6netti\u011fi alan\u0131n nas\u0131l \u00e7al\u0131\u015ft\u0131\u011f\u0131n\u0131',
      'Sadece Ay faz\u0131n\u0131',
      'Haritadaki gezegen say\u0131s\u0131n\u0131',
    ],
    optionsEn: [
      'Only the physical appearance of the planet',
      'How the sign and the area it governs operate',
      'Only the lunar phase',
      'The number of planets in the chart',
    ],
    correctIndex: 1,
    explanationTr:
      'Y\u00f6netici gezegen, burcun ve o burcun y\u00f6netti\u011fi evin i\u015fleyi\u015fini anlamada temel g\u00f6stergelerden biridir.',
    explanationEn:
      'The ruler is a key indicator of how a sign and the house it governs function in the chart.',
  },
  {
    id: 'domicile-definition',
    questionTr: 'Bir gezegen kendi y\u00f6netti\u011fi bur\u00e7ta bulunuyorsa hangi durumda kabul edilir?',
    questionEn: 'What is a planet called when it is placed in a sign it rules?',
    optionsTr: [
      'Y\u00f6neticilikte',
      'D\u00fc\u015f\u00fc\u015fte',
      'Zararda',
      'Retroda',
    ],
    optionsEn: [
      'In domicile',
      'In fall',
      'In detriment',
      'Retrograde',
    ],
    correctIndex: 0,
    explanationTr:
      'Gezegen kendi y\u00f6netti\u011fi bur\u00e7ta oldu\u011funda domicile, yani y\u00f6neticilik konumundad\u0131r.',
    explanationEn:
      'A planet in a sign it rules is in domicile.',
  },
  {
    id: 'detriment-definition',
    questionTr: 'Zararda olan bir gezegen hangi bur\u00e7 konumundad\u0131r?',
    questionEn: 'Which placement describes a planet in detriment?',
    optionsTr: [
      'Y\u00fccelim burcunda',
      'Kendi y\u00f6netti\u011fi burcun kar\u015f\u0131s\u0131nda',
      'Herhangi bir ate\u015f burcunda',
      'Sadece 12. evde',
    ],
    optionsEn: [
      'In its exaltation sign',
      'In the sign opposite its domicile',
      'In any fire sign',
      'Only in the twelfth house',
    ],
    correctIndex: 1,
    explanationTr:
      'Zarar konumu, gezegenin kendi y\u00f6netti\u011fi burcun kar\u015f\u0131s\u0131ndaki bur\u00e7ta bulunmas\u0131yla olu\u015fur.',
    explanationEn:
      'Detriment occurs when a planet is placed in the sign opposite one of its domiciles.',
  },
  {
    id: 'fall-definition',
    questionTr: 'Bir gezegenin d\u00fc\u015f\u00fc\u015f burcu nas\u0131l belirlenir?',
    questionEn: 'How is a planet\u2019s fall sign determined?',
    optionsTr: [
      'Y\u00fccelim burcunun kar\u015f\u0131s\u0131ndaki bur\u00e7tur',
      'Y\u00f6netti\u011fi burcun ayn\u0131s\u0131d\u0131r',
      'Her zaman Yenge\u00e7 burcudur',
      'Sadece ev yerle\u015fiminden belirlenir',
    ],
    optionsEn: [
      'It is the sign opposite its exaltation',
      'It is identical to its domicile',
      'It is always Cancer',
      'It is determined only by house placement',
    ],
    correctIndex: 0,
    explanationTr:
      'D\u00fc\u015f\u00fc\u015f, gezegenin y\u00fccelim burcunun tam kar\u015f\u0131s\u0131ndaki bur\u00e7ta bulunmas\u0131d\u0131r.',
    explanationEn:
      'Fall is located in the sign opposite the planet\u2019s exaltation.',
  },
  {
    id: 'dignity-meaning',
    questionTr: 'Bir gezegenin y\u00f6neticilik veya y\u00fccelimde olmas\u0131 en do\u011fru nas\u0131l yorumlan\u0131r?',
    questionEn: 'How should domicile or exaltation most accurately be interpreted?',
    optionsTr: [
      'Gezegen mutlaka olumlu olay yarat\u0131r',
      'Gezegenin i\u015flevlerini daha rahat veya tutarl\u0131 kullanabilmesine destek olabilir',
      'Gezegen art\u0131k a\u00e7\u0131lardan etkilenmez',
      'Gezegen sadece para konular\u0131n\u0131 g\u00f6sterir',
    ],
    optionsEn: [
      'The planet must always produce positive events',
      'It can support a more effective or coherent expression of the planet',
      'The planet is no longer affected by aspects',
      'The planet only represents money',
    ],
    correctIndex: 1,
    explanationTr:
      'Asalet gezegenin kaynaklar\u0131n\u0131 kullanma kapasitesini anlat\u0131r; tek ba\u015f\u0131na olumlu sonu\u00e7 garantisi de\u011fildir.',
    explanationEn:
      'Dignity describes the planet\u2019s capacity to express its functions and does not guarantee positive outcomes by itself.',
  },
  {
    id: 'weakness-meaning',
    questionTr: 'Zararda veya d\u00fc\u015f\u00fc\u015fteki bir gezegen i\u00e7in hangisi daha do\u011frudur?',
    questionEn: 'Which statement best describes a planet in detriment or fall?',
    optionsTr: [
      'Gezegen tamamen etkisizdir',
      'Gezegen haritadan silinmi\u015f kabul edilir',
      '\u0130fadesi daha fazla uyum ve bilin\u00e7li \u00e7aba gerektirebilir',
      'Her zaman ba\u015far\u0131s\u0131zl\u0131k getirir',
    ],
    optionsEn: [
      'The planet becomes completely inactive',
      'The planet is treated as absent from the chart',
      'Its expression may require more adaptation and conscious effort',
      'It always causes failure',
    ],
    correctIndex: 2,
    explanationTr:
      'Zarar veya d\u00fc\u015f\u00fc\u015f gezegeni yok etmez; gezegenin i\u015flevlerini daha dolayl\u0131 veya zorlay\u0131c\u0131 bi\u00e7imde ifade edebilece\u011fini anlat\u0131r.',
    explanationEn:
      'Detriment or fall does not erase a planet; it suggests that expression may be less direct and require more adjustment.',
  },
  {
    id: 'ruler-analysis',
    questionTr: 'Bir evin y\u00f6neticisini yorumlarken hangisine bakmak gerekir?',
    questionEn: 'What should be examined when interpreting the ruler of a house?',
    optionsTr: [
      'Yaln\u0131zca gezegenin ad\u0131na',
      'Bulundu\u011fu bur\u00e7, ev ve yapt\u0131\u011f\u0131 a\u00e7\u0131lara',
      'Sadece do\u011fum tarihindeki haftan\u0131n g\u00fcn\u00fcne',
      'Sadece y\u00fckselen burcun elementine',
    ],
    optionsEn: [
      'Only the planet\u2019s name',
      'Its sign, house and aspects',
      'Only the weekday of birth',
      'Only the element of the Ascendant',
    ],
    correctIndex: 1,
    explanationTr:
      'Ev y\u00f6neticisinin bulundu\u011fu bur\u00e7, ev ve a\u00e7\u0131lar o ev konular\u0131n\u0131n nas\u0131l i\u015fledi\u011fini ayr\u0131nt\u0131land\u0131r\u0131r.',
    explanationEn:
      'The ruler\u2019s sign, house and aspects describe how the topics of that house are expressed.',
  },
  {
    id: 'good-bad-rule',
    questionTr: 'Esas asaletler i\u00e7in hangi yorum ilkesi do\u011frudur?',
    questionEn: 'Which principle is correct when interpreting essential dignities?',
    optionsTr: [
      'Her g\u00fc\u00e7l\u00fc gezegen iyidir, her zay\u0131f gezegen k\u00f6t\u00fcd\u00fcr',
      'Asaletler haritan\u0131n di\u011fer unsurlar\u0131yla birlikte yorumlanmal\u0131d\u0131r',
      'Asaletler sadece sinastride kullan\u0131l\u0131r',
      'Asaletler evleri tamamen ge\u00e7ersiz k\u0131lar',
    ],
    optionsEn: [
      'Every strong planet is good and every weak planet is bad',
      'Dignities should be interpreted together with the rest of the chart',
      'Dignities are used only in synastry',
      'Dignities make houses irrelevant',
    ],
    correctIndex: 1,
    explanationTr:
      'Profesyonel yorumda asalet; evler, a\u00e7\u0131lar, y\u00f6neticilikler ve haritan\u0131n genel yap\u0131s\u0131yla birlikte ele al\u0131n\u0131r.',
    explanationEn:
      'Professional interpretation combines dignity with houses, aspects, rulerships and the chart as a whole.',
  },
  {
    id: 'exaltation-purpose',
    questionTr: 'Y\u00fccelim kavram\u0131 en temelde neyi anlat\u0131r?',
    questionEn: 'What does exaltation fundamentally describe?',
    optionsTr: [
      'Gezegenin geleneksel olarak desteklendi\u011fi bir bur\u00e7 konumunu',
      'Gezegenin mutlaka retro oldu\u011funu',
      'Gezegenin 1. evde bulundu\u011funu',
      'Gezegenin hi\u00e7 a\u00e7\u0131 yapmad\u0131\u011f\u0131n\u0131',
    ],
    optionsEn: [
      'A sign placement traditionally considered supportive to the planet',
      'A planet that must be retrograde',
      'A planet placed in the first house',
      'A planet making no aspects',
    ],
    correctIndex: 0,
    explanationTr:
      'Y\u00fccelim, gezegenin i\u015flevlerini destekleyici kabul edilen belirli bir bur\u00e7 konumunu ifade eder.',
    explanationEn:
      'Exaltation refers to a specific sign placement traditionally considered supportive to a planet\u2019s expression.',
  },
  {
    id: 'synthesis',
    questionTr: 'Bir gezegenin ger\u00e7ek harita g\u00fcc\u00fcn\u00fc de\u011ferlendirirken en sa\u011fl\u0131kl\u0131 yakla\u015f\u0131m hangisidir?',
    questionEn: 'What is the best approach when evaluating a planet\u2019s actual strength in a chart?',
    optionsTr: [
      'Sadece burcuna bakmak',
      'Sadece evine bakmak',
      'Asaletini, evini, a\u00e7\u0131lar\u0131n\u0131 ve y\u00f6netti\u011fi alanlar\u0131 birlikte de\u011ferlendirmek',
      'Sadece G\u00fcne\u015f burcuyla kar\u015f\u0131la\u015ft\u0131rmak',
    ],
    optionsEn: [
      'Look only at its sign',
      'Look only at its house',
      'Combine dignity, house, aspects and the areas it rules',
      'Compare it only with the Sun sign',
    ],
    correctIndex: 2,
    explanationTr:
      'Gezegenin haritadaki i\u015flevi tek bir g\u00f6stergeyle de\u011fil, t\u00fcm temel katmanlar birlikte okunarak de\u011ferlendirilir.',
    explanationEn:
      'A planet\u2019s function is best understood by synthesizing dignity, house placement, aspects and rulerships.',
  },
];