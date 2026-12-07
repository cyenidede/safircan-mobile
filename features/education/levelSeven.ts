export type LevelSevenLesson = {
  id: string;
  titleTr: string;
  titleEn: string;
  bodyTr: string;
  bodyEn: string;
};

export type LevelSevenQuestion = {
  id: string;
  questionTr: string;
  questionEn: string;
  optionsTr: readonly string[];
  optionsEn: readonly string[];
  correctIndex: number;
  explanationTr: string;
  explanationEn: string;
};

export const LEVEL_SEVEN_LESSONS: readonly LevelSevenLesson[] = [
  {
    id: 'aspect-basics',
    titleTr: 'A\u00e7\u0131 Nedir?',
    titleEn: 'What Is an Aspect?',
    bodyTr:
      'Astrolojik a\u00e7\u0131, iki gezegen ya da harita noktas\u0131 aras\u0131ndaki a\u00e7\u0131sal ili\u015fkiyi ifade eder. A\u00e7\u0131lar, gezegenlerin temsil etti\u011fi i\u015flevlerin birbirleriyle nas\u0131l etkile\u015fti\u011fini anlamaya yard\u0131m eder. Profesyonel yorumda a\u00e7\u0131 tek ba\u015f\u0131na ele al\u0131nmaz; gezegenlerin bur\u00e7lar\u0131, evleri, y\u00f6nettikleri alanlar ve haritan\u0131n genel yap\u0131s\u0131yla birlikte de\u011ferlendirilir.',
    bodyEn:
      'An astrological aspect is the angular relationship between two planets or chart points. Aspects help describe how planetary functions interact and should be interpreted within the whole chart.',
  },
  {
    id: 'major-aspects',
    titleTr: 'Temel A\u00e7\u0131lar',
    titleEn: 'Major Aspects',
    bodyTr:
      'Kavu\u015fum 0\u00b0, sekstil 60\u00b0, kare 90\u00b0, \u00fc\u00e7gen 120\u00b0 ve kar\u015f\u0131tl\u0131k 180\u00b0 temel a\u00e7\u0131lar aras\u0131ndad\u0131r. Kavu\u015fum iki gezegenin enerjisini yo\u011funla\u015ft\u0131r\u0131r. Sekstil ve \u00fc\u00e7gen daha ak\u0131c\u0131 bir etkile\u015fimi, kare ve kar\u015f\u0131tl\u0131k ise gerilim, fark\u0131ndal\u0131k ve geli\u015fim gerektiren dinamikleri anlatabilir. Hi\u00e7bir a\u00e7\u0131 tek ba\u015f\u0131na iyi ya da k\u00f6t\u00fc olarak kabul edilmez.',
    bodyEn:
      'The conjunction, sextile, square, trine and opposition are the major aspects. They describe different forms of interaction, from concentrated or flowing dynamics to tension and developmental pressure.',
  },
  {
    id: 'orbs',
    titleTr: 'Orb Mant\u0131\u011f\u0131',
    titleEn: 'Understanding Orbs',
    bodyTr:
      'Bir a\u00e7\u0131n\u0131n matematiksel olarak tam dereceye ula\u015fmas\u0131 gerekmez. Kesin a\u00e7\u0131 derecesi ile ger\u00e7ek gezegen konumlar\u0131 aras\u0131ndaki tolerans pay\u0131na orb denir. Orb geni\u015fli\u011fi kullan\u0131lan astroloji ekol\u00fcne, gezegenlere ve a\u00e7\u0131 t\u00fcr\u00fcne g\u00f6re de\u011fi\u015febilir. Genel olarak a\u00e7\u0131 kesinle\u015ftik\u00e7e yani orb darald\u0131k\u00e7a a\u00e7\u0131n\u0131n etkisi daha belirgin kabul edilir.',
    bodyEn:
      'An orb is the allowable distance from an exact aspect. Orb standards vary, but a tighter orb is generally treated as a stronger and more noticeable connection.',
  },
  {
    id: 'applying-separating',
    titleTr: 'Yakla\u015fan ve Ayr\u0131lan A\u00e7\u0131lar',
    titleEn: 'Applying and Separating Aspects',
    bodyTr:
      'H\u0131zl\u0131 hareket eden gezegen kesin a\u00e7\u0131ya do\u011fru ilerliyorsa a\u00e7\u0131 yakla\u015fan, kesin a\u00e7\u0131 geride kalm\u0131\u015fsa ayr\u0131lan olarak adland\u0131r\u0131l\u0131r. Bu ayr\u0131m \u00f6zellikle zamanlama ve olay dinami\u011fi yorumlar\u0131nda kullan\u0131labilir. Yakla\u015fan a\u00e7\u0131 geli\u015fmekte olan bir temay\u0131, ayr\u0131lan a\u00e7\u0131 ise zirvesini ge\u00e7mi\u015f veya deneyimlenmi\u015f bir temay\u0131 anlatabilir.',
    bodyEn:
      'An applying aspect is moving toward exactness, while a separating aspect has already passed exactness. This distinction can add timing and developmental context to interpretation.',
  },
  {
    id: 'aspect-patterns',
    titleTr: 'A\u00e7\u0131 Kal\u0131plar\u0131',
    titleEn: 'Aspect Patterns',
    bodyTr:
      'Birden fazla a\u00e7\u0131n\u0131n birlikte geometrik bir yap\u0131 olu\u015fturmas\u0131na a\u00e7\u0131 kal\u0131b\u0131 denir. T-kare, B\u00fcy\u00fck \u00dc\u00e7gen ve B\u00fcy\u00fck Kare en bilinen \u00f6rneklerdendir. T-kare bir kar\u015f\u0131tl\u0131\u011fa kare yapan \u00fc\u00e7\u00fcnc\u00fc bir noktay\u0131, B\u00fcy\u00fck \u00dc\u00e7gen ise yakla\u015f\u0131k 120 derecelik \u00fc\u00e7 a\u00e7\u0131n\u0131n kapal\u0131 bir ak\u0131\u015f olu\u015fturmas\u0131n\u0131 anlat\u0131r. Kal\u0131plar haritada tek tek a\u00e7\u0131lardan daha b\u00fct\u00fcnc\u00fcl bir dinami\u011fi g\u00f6sterebilir.',
    bodyEn:
      'Aspect patterns form when several aspects create a larger geometric structure. Common examples include the T-square, Grand Trine and Grand Cross.',
  },
];

export const LEVEL_SEVEN_QUIZ: readonly LevelSevenQuestion[] = [
  {
    id: 'aspect-definition',
    questionTr: 'Astrolojik a\u00e7\u0131 neyi ifade eder?',
    questionEn: 'What does an astrological aspect describe?',
    optionsTr: [
      'Yaln\u0131zca gezegenin bulundu\u011fu burcu',
      '\u0130ki gezegen veya harita noktas\u0131 aras\u0131ndaki a\u00e7\u0131sal ili\u015fkiyi',
      'Sadece bir evin ba\u015flang\u0131\u00e7 derecesini',
      'Gezegenin fiziksel b\u00fcy\u00fckl\u00fc\u011f\u00fcn\u00fc',
    ],
    optionsEn: [
      'Only the sign occupied by a planet',
      'The angular relationship between two planets or chart points',
      'Only the degree of a house cusp',
      'The physical size of a planet',
    ],
    correctIndex: 1,
    explanationTr:
      'A\u00e7\u0131, iki gezegen ya da harita noktas\u0131 aras\u0131ndaki a\u00e7\u0131sal ili\u015fkiyi tan\u0131mlar.',
    explanationEn:
      'An aspect describes the angular relationship between two planets or chart points.',
  },
  {
    id: 'conjunction-degree',
    questionTr: 'Kavu\u015fum a\u00e7\u0131s\u0131n\u0131n temel derecesi ka\u00e7t\u0131r?',
    questionEn: 'What is the basic degree of a conjunction?',
    optionsTr: [
      '0\u00b0',
      '60\u00b0',
      '90\u00b0',
      '180\u00b0',
    ],
    optionsEn: [
      '0\u00b0',
      '60\u00b0',
      '90\u00b0',
      '180\u00b0',
    ],
    correctIndex: 0,
    explanationTr:
      'Kavu\u015fum, iki noktan\u0131n yakla\u015f\u0131k ayn\u0131 derecede bulu\u015fmas\u0131yla olu\u015fan 0\u00b0 temel a\u00e7\u0131s\u0131d\u0131r.',
    explanationEn:
      'A conjunction is the 0-degree major aspect.',
  },
  {
    id: 'sextile-degree',
    questionTr: 'Sekstil a\u00e7\u0131s\u0131 ka\u00e7 derecedir?',
    questionEn: 'How many degrees is a sextile?',
    optionsTr: [
      '30\u00b0',
      '60\u00b0',
      '90\u00b0',
      '120\u00b0',
    ],
    optionsEn: [
      '30\u00b0',
      '60\u00b0',
      '90\u00b0',
      '120\u00b0',
    ],
    correctIndex: 1,
    explanationTr:
      'Sekstil temel olarak 60\u00b0 a\u00e7\u0131d\u0131r.',
    explanationEn:
      'A sextile is a 60-degree aspect.',
  },
  {
    id: 'square-degree',
    questionTr: 'Kare a\u00e7\u0131s\u0131n\u0131n temel derecesi hangisidir?',
    questionEn: 'What is the basic degree of a square?',
    optionsTr: [
      '45\u00b0',
      '60\u00b0',
      '90\u00b0',
      '150\u00b0',
    ],
    optionsEn: [
      '45\u00b0',
      '60\u00b0',
      '90\u00b0',
      '150\u00b0',
    ],
    correctIndex: 2,
    explanationTr:
      'Kare, 90\u00b0 temel a\u00e7\u0131s\u0131d\u0131r ve genellikle hareket gerektiren gerilimli bir dinamik olarak yorumlan\u0131r.',
    explanationEn:
      'A square is a 90-degree aspect and is often associated with dynamic tension.',
  },
  {
    id: 'trine-degree',
    questionTr: '\u00dc\u00e7gen a\u00e7\u0131 ka\u00e7 derecedir?',
    questionEn: 'How many degrees is a trine?',
    optionsTr: [
      '90\u00b0',
      '120\u00b0',
      '150\u00b0',
      '180\u00b0',
    ],
    optionsEn: [
      '90\u00b0',
      '120\u00b0',
      '150\u00b0',
      '180\u00b0',
    ],
    correctIndex: 1,
    explanationTr:
      '\u00dc\u00e7gen a\u00e7\u0131 120\u00b0 olup genellikle daha ak\u0131c\u0131 bir etkile\u015fimle ili\u015fkilendirilir.',
    explanationEn:
      'A trine is a 120-degree aspect and is generally associated with a flowing interaction.',
  },
  {
    id: 'opposition-degree',
    questionTr: 'Kar\u015f\u0131tl\u0131k a\u00e7\u0131s\u0131 ka\u00e7 derecedir?',
    questionEn: 'How many degrees is an opposition?',
    optionsTr: [
      '60\u00b0',
      '90\u00b0',
      '120\u00b0',
      '180\u00b0',
    ],
    optionsEn: [
      '60\u00b0',
      '90\u00b0',
      '120\u00b0',
      '180\u00b0',
    ],
    correctIndex: 3,
    explanationTr:
      'Kar\u015f\u0131tl\u0131k 180\u00b0 temel a\u00e7\u0131s\u0131d\u0131r.',
    explanationEn:
      'An opposition is a 180-degree major aspect.',
  },
  {
    id: 'orb-definition',
    questionTr: 'Astrolojide orb neyi ifade eder?',
    questionEn: 'What does an orb represent in astrology?',
    optionsTr: [
      'Gezegenin bir bur\u00e7ta kald\u0131\u011f\u0131 toplam s\u00fcreyi',
      'Bir a\u00e7\u0131n\u0131n kesin derecesinden kabul edilen sapma pay\u0131n\u0131',
      'Bir evin fiziksel geni\u015fli\u011fini',
      'Sadece retro gezegenlerin derecesini',
    ],
    optionsEn: [
      'The total time a planet remains in a sign',
      'The allowed deviation from an exact aspect',
      'The physical width of a house',
      'Only the degree of retrograde planets',
    ],
    correctIndex: 1,
    explanationTr:
      'Orb, kesin a\u00e7\u0131 derecesi ile gezegenlerin ger\u00e7ek konumlar\u0131 aras\u0131nda kabul edilen tolerans pay\u0131d\u0131r.',
    explanationEn:
      'An orb is the accepted tolerance around an exact aspect.',
  },
  {
    id: 'applying-aspect',
    questionTr: 'Yakla\u015fan a\u00e7\u0131 ne demektir?',
    questionEn: 'What is an applying aspect?',
    optionsTr: [
      'A\u00e7\u0131n\u0131n kesinli\u011fe do\u011fru ilerlemesi',
      'A\u00e7\u0131n\u0131n tamamen ortadan kalkmas\u0131',
      'Gezegenlerin ayn\u0131 evde olmamas\u0131',
      'Sadece retro hareket s\u0131ras\u0131nda olu\u015fan a\u00e7\u0131',
    ],
    optionsEn: [
      'The aspect is moving toward exactness',
      'The aspect has completely disappeared',
      'The planets are not in the same house',
      'An aspect that exists only during retrograde motion',
    ],
    correctIndex: 0,
    explanationTr:
      'Yakla\u015fan a\u00e7\u0131da hareket eden gezegenler kesin a\u00e7\u0131ya do\u011fru ilerlemektedir.',
    explanationEn:
      'In an applying aspect, the planets are moving toward exactness.',
  },
  {
    id: 't-square',
    questionTr: 'T-kare kal\u0131b\u0131n\u0131n temel yap\u0131s\u0131 hangisidir?',
    questionEn: 'What is the basic structure of a T-square?',
    optionsTr: [
      '\u00dc\u00e7 adet sekstil',
      'Bir kar\u015f\u0131tl\u0131\u011fa kare yapan \u00fc\u00e7\u00fcnc\u00fc bir nokta',
      'Yaln\u0131zca iki kavu\u015fum',
      '\u00dc\u00e7 adet kar\u015f\u0131tl\u0131k',
    ],
    optionsEn: [
      'Three sextiles',
      'A third point squaring an opposition',
      'Only two conjunctions',
      'Three oppositions',
    ],
    correctIndex: 1,
    explanationTr:
      'T-kare, birbirine kar\u015f\u0131t iki noktaya kare yapan \u00fc\u00e7\u00fcnc\u00fc bir noktayla olu\u015fur.',
    explanationEn:
      'A T-square forms when a third point squares both ends of an opposition.',
  },
  {
    id: 'interpretation-principle',
    questionTr: 'A\u00e7\u0131lar\u0131 yorumlarken en do\u011fru yakla\u015f\u0131m hangisidir?',
    questionEn: 'What is the best approach to interpreting aspects?',
    optionsTr: [
      'Her kareyi mutlaka k\u00f6t\u00fc kabul etmek',
      'Sadece a\u00e7\u0131 derecesine bakmak',
      'A\u00e7\u0131y\u0131 gezegenler, bur\u00e7lar, evler ve haritan\u0131n b\u00fct\u00fcn\u00fcyle birlikte okumak',
      'B\u00fct\u00fcn a\u00e7\u0131lar\u0131 ayn\u0131 anlamda yorumlamak',
    ],
    optionsEn: [
      'Treat every square as automatically negative',
      'Look only at the aspect degree',
      'Interpret the aspect together with planets, signs, houses and the whole chart',
      'Interpret every aspect in exactly the same way',
    ],
    correctIndex: 2,
    explanationTr:
      'Profesyonel yorumda a\u00e7\u0131lar haritan\u0131n di\u011fer katmanlar\u0131ndan ayr\u0131 d\u00fc\u015f\u00fcn\u00fclmez.',
    explanationEn:
      'Professional interpretation reads aspects together with the other layers of the chart.',
  },
];