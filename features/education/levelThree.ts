export type LevelThreeLesson = {
  id: string;
  titleTr: string;
  titleEn: string;
  bodyTr: string;
  bodyEn: string;
};

export type LevelThreeQuestion = {
  id: string;
  questionTr: string;
  questionEn: string;
  optionsTr: readonly string[];
  optionsEn: readonly string[];
  correctIndex: number;
  explanationTr: string;
  explanationEn: string;
};

export const LEVEL_THREE_LESSONS: readonly LevelThreeLesson[] = [
  {
    id: 'zodiac',
    titleTr: 'Zodyak ve 12 Bur\u00e7',
    titleEn: 'The Zodiac and 12 Signs',
    bodyTr:
      'Zodyak, astrolojide 12 bur\u00e7tan olu\u015fan sembolik ku\u015fakt\u0131r. Ko\u00e7 ile ba\u015flar; Bo\u011fa, \u0130kizler, Yenge\u00e7, Aslan, Ba\u015fak, Terazi, Akrep, Yay, O\u011flak, Kova ve Bal\u0131k ile devam eder. Her bur\u00e7 bir elemente ve bir niteli\u011fe sahiptir.',
    bodyEn:
      'The zodiac consists of 12 signs. Each sign belongs to one element and one modality.',
  },
  {
    id: 'elements',
    titleTr: 'D\u00f6rt Element',
    titleEn: 'Four Elements',
    bodyTr:
      'Ate\u015f bur\u00e7lar\u0131 Ko\u00e7, Aslan ve Yay; Toprak bur\u00e7lar\u0131 Bo\u011fa, Ba\u015fak ve O\u011flak; Hava bur\u00e7lar\u0131 \u0130kizler, Terazi ve Kova; Su bur\u00e7lar\u0131 ise Yenge\u00e7, Akrep ve Bal\u0131k\u2019t\u0131r. Elementler bur\u00e7lar\u0131n temel ifade tarz\u0131n\u0131 anlamam\u0131za yard\u0131m eder.',
    bodyEn:
      'Fire signs are Aries, Leo and Sagittarius; Earth: Taurus, Virgo and Capricorn; Air: Gemini, Libra and Aquarius; Water: Cancer, Scorpio and Pisces.',
  },
  {
    id: 'modalities',
    titleTr: '\u00dc\u00e7 Nitelik',
    titleEn: 'Three Modalities',
    bodyTr:
      '\u00d6nc\u00fc bur\u00e7lar Ko\u00e7, Yenge\u00e7, Terazi ve O\u011flak\u2019t\u0131r; ba\u015flatma enerjisini anlat\u0131r. Sabit bur\u00e7lar Bo\u011fa, Aslan, Akrep ve Kova\u2019d\u0131r; s\u00fcrd\u00fcrme ve istikrarla ilgilidir. De\u011fi\u015fken bur\u00e7lar \u0130kizler, Ba\u015fak, Yay ve Bal\u0131k\u2019t\u0131r; uyum ve ge\u00e7i\u015f yetene\u011fini anlat\u0131r.',
    bodyEn:
      'Cardinal signs initiate, fixed signs sustain, and mutable signs adapt and transition.',
  },
  {
    id: 'houses-one-six',
    titleTr: '1\u20136. Evlerin Temel Anlamlar\u0131',
    titleEn: 'Houses 1\u20136',
    bodyTr:
      '1. ev benlik ve d\u0131\u015fa yans\u0131yan kimlik; 2. ev para, kaynaklar ve de\u011ferler; 3. ev ileti\u015fim, \u00f6\u011frenme ve yak\u0131n \u00e7evre; 4. ev ev, aile ve k\u00f6kler; 5. ev yarat\u0131c\u0131l\u0131k, a\u015fk ve kendini ifade; 6. ev g\u00fcnl\u00fck d\u00fczen, i\u015f rutinleri ve hizmet alan\u0131yla ili\u015fkilendirilir.',
    bodyEn:
      'Houses 1 through 6 cover self, resources, communication, home, creativity and daily routines.',
  },
  {
    id: 'houses-seven-twelve',
    titleTr: '7\u201312. Evlerin Temel Anlamlar\u0131',
    titleEn: 'Houses 7\u201312',
    bodyTr:
      '7. ev ili\u015fkiler ve ortakl\u0131klar; 8. ev payla\u015f\u0131lan kaynaklar, kriz ve d\u00f6n\u00fc\u015f\u00fcm; 9. ev inan\u00e7lar, uzaklar ve y\u00fcksek \u00f6\u011frenim; 10. ev kariyer ve toplumsal konum; 11. ev gruplar, dostluklar ve gelecek hedefleri; 12. ev bilin\u00e7d\u0131\u015f\u0131, geri \u00e7ekilme ve i\u00e7sel d\u00fcnya ile ili\u015fkilendirilir.',
    bodyEn:
      'Houses 7 through 12 cover partnerships, transformation, beliefs, career, groups and the inner unconscious world.',
  },
];

export const LEVEL_THREE_QUIZ: readonly LevelThreeQuestion[] = [
  {
    id: 'fire',
    questionTr: 'Hangi grup tamamen Ate\u015f bur\u00e7lar\u0131ndan olu\u015fur?',
    questionEn: 'Which group contains only Fire signs?',
    optionsTr: [
      'Ko\u00e7, Aslan, Yay',
      'Bo\u011fa, Ba\u015fak, O\u011flak',
      '\u0130kizler, Terazi, Kova',
      'Yenge\u00e7, Akrep, Bal\u0131k',
    ],
    optionsEn: [
      'Aries, Leo, Sagittarius',
      'Taurus, Virgo, Capricorn',
      'Gemini, Libra, Aquarius',
      'Cancer, Scorpio, Pisces',
    ],
    correctIndex: 0,
    explanationTr:
      'Ko\u00e7, Aslan ve Yay Ate\u015f elementine aittir.',
    explanationEn:
      'Aries, Leo and Sagittarius are Fire signs.',
  },
  {
    id: 'earth',
    questionTr: 'Hangi grup tamamen Toprak bur\u00e7lar\u0131ndan olu\u015fur?',
    questionEn: 'Which group contains only Earth signs?',
    optionsTr: [
      'Ko\u00e7, Aslan, Yay',
      'Yenge\u00e7, Akrep, Bal\u0131k',
      'Bo\u011fa, Ba\u015fak, O\u011flak',
      '\u0130kizler, Terazi, Kova',
    ],
    optionsEn: [
      'Aries, Leo, Sagittarius',
      'Cancer, Scorpio, Pisces',
      'Taurus, Virgo, Capricorn',
      'Gemini, Libra, Aquarius',
    ],
    correctIndex: 2,
    explanationTr:
      'Bo\u011fa, Ba\u015fak ve O\u011flak Toprak elementine aittir.',
    explanationEn:
      'Taurus, Virgo and Capricorn are Earth signs.',
  },
  {
    id: 'air',
    questionTr: 'Hangi grup tamamen Hava bur\u00e7lar\u0131ndan olu\u015fur?',
    questionEn: 'Which group contains only Air signs?',
    optionsTr: [
      'Yenge\u00e7, Akrep, Bal\u0131k',
      '\u0130kizler, Terazi, Kova',
      'Ko\u00e7, Aslan, Yay',
      'Bo\u011fa, Ba\u015fak, O\u011flak',
    ],
    optionsEn: [
      'Cancer, Scorpio, Pisces',
      'Gemini, Libra, Aquarius',
      'Aries, Leo, Sagittarius',
      'Taurus, Virgo, Capricorn',
    ],
    correctIndex: 1,
    explanationTr:
      '\u0130kizler, Terazi ve Kova Hava elementine aittir.',
    explanationEn:
      'Gemini, Libra and Aquarius are Air signs.',
  },
  {
    id: 'water',
    questionTr: 'Hangi grup tamamen Su bur\u00e7lar\u0131ndan olu\u015fur?',
    questionEn: 'Which group contains only Water signs?',
    optionsTr: [
      'Bo\u011fa, Ba\u015fak, O\u011flak',
      'Ko\u00e7, Aslan, Yay',
      '\u0130kizler, Terazi, Kova',
      'Yenge\u00e7, Akrep, Bal\u0131k',
    ],
    optionsEn: [
      'Taurus, Virgo, Capricorn',
      'Aries, Leo, Sagittarius',
      'Gemini, Libra, Aquarius',
      'Cancer, Scorpio, Pisces',
    ],
    correctIndex: 3,
    explanationTr:
      'Yenge\u00e7, Akrep ve Bal\u0131k Su elementine aittir.',
    explanationEn:
      'Cancer, Scorpio and Pisces are Water signs.',
  },
  {
    id: 'cardinal',
    questionTr: 'Hangi grup \u00d6nc\u00fc bur\u00e7lardan olu\u015fur?',
    questionEn: 'Which group contains Cardinal signs?',
    optionsTr: [
      'Ko\u00e7, Yenge\u00e7, Terazi, O\u011flak',
      'Bo\u011fa, Aslan, Akrep, Kova',
      '\u0130kizler, Ba\u015fak, Yay, Bal\u0131k',
      'Ko\u00e7, Aslan, Yay, Kova',
    ],
    optionsEn: [
      'Aries, Cancer, Libra, Capricorn',
      'Taurus, Leo, Scorpio, Aquarius',
      'Gemini, Virgo, Sagittarius, Pisces',
      'Aries, Leo, Sagittarius, Aquarius',
    ],
    correctIndex: 0,
    explanationTr:
      'Ko\u00e7, Yenge\u00e7, Terazi ve O\u011flak \u00d6nc\u00fc niteliktedir.',
    explanationEn:
      'Aries, Cancer, Libra and Capricorn are Cardinal signs.',
  },
  {
    id: 'fixed',
    questionTr: 'Hangi grup Sabit bur\u00e7lardan olu\u015fur?',
    questionEn: 'Which group contains Fixed signs?',
    optionsTr: [
      'Ko\u00e7, Yenge\u00e7, Terazi, O\u011flak',
      '\u0130kizler, Ba\u015fak, Yay, Bal\u0131k',
      'Bo\u011fa, Aslan, Akrep, Kova',
      'Yenge\u00e7, Aslan, Terazi, Bal\u0131k',
    ],
    optionsEn: [
      'Aries, Cancer, Libra, Capricorn',
      'Gemini, Virgo, Sagittarius, Pisces',
      'Taurus, Leo, Scorpio, Aquarius',
      'Cancer, Leo, Libra, Pisces',
    ],
    correctIndex: 2,
    explanationTr:
      'Bo\u011fa, Aslan, Akrep ve Kova Sabit niteliktedir.',
    explanationEn:
      'Taurus, Leo, Scorpio and Aquarius are Fixed signs.',
  },
  {
    id: 'mutable',
    questionTr: 'Hangi grup De\u011fi\u015fken bur\u00e7lardan olu\u015fur?',
    questionEn: 'Which group contains Mutable signs?',
    optionsTr: [
      'Bo\u011fa, Aslan, Akrep, Kova',
      '\u0130kizler, Ba\u015fak, Yay, Bal\u0131k',
      'Ko\u00e7, Yenge\u00e7, Terazi, O\u011flak',
      'Ko\u00e7, \u0130kizler, Aslan, O\u011flak',
    ],
    optionsEn: [
      'Taurus, Leo, Scorpio, Aquarius',
      'Gemini, Virgo, Sagittarius, Pisces',
      'Aries, Cancer, Libra, Capricorn',
      'Aries, Gemini, Leo, Capricorn',
    ],
    correctIndex: 1,
    explanationTr:
      '\u0130kizler, Ba\u015fak, Yay ve Bal\u0131k De\u011fi\u015fken niteliktedir.',
    explanationEn:
      'Gemini, Virgo, Sagittarius and Pisces are Mutable signs.',
  },
  {
    id: 'seventh-house',
    questionTr: '7. evin temel konular\u0131ndan biri hangisidir?',
    questionEn: 'What is a major theme of the 7th house?',
    optionsTr: [
      'G\u00fcnl\u00fck rutinler',
      'Para ve ki\u015fisel kaynaklar',
      'Kariyer ve toplumsal konum',
      '\u0130li\u015fkiler ve ortakl\u0131klar',
    ],
    optionsEn: [
      'Daily routines',
      'Money and personal resources',
      'Career and public status',
      'Relationships and partnerships',
    ],
    correctIndex: 3,
    explanationTr:
      '7. ev bire bir ili\u015fkiler, evlilik ve ortakl\u0131klar alan\u0131yla ili\u015fkilendirilir.',
    explanationEn:
      'The 7th house is associated with one-to-one relationships and partnerships.',
  },
  {
    id: 'tenth-house',
    questionTr: 'Kariyer ve toplumsal konum en temel olarak hangi evle ili\u015fkilidir?',
    questionEn: 'Which house is primarily associated with career and public status?',
    optionsTr: [
      '10. ev',
      '3. ev',
      '5. ev',
      '12. ev',
    ],
    optionsEn: [
      '10th house',
      '3rd house',
      '5th house',
      '12th house',
    ],
    correctIndex: 0,
    explanationTr:
      '10. ev kariyer, toplumsal konum, hedefler ve d\u0131\u015f d\u00fcnyadaki sorumluluklarla ili\u015fkilendirilir.',
    explanationEn:
      'The 10th house relates to career, public role and responsibilities.',
  },
  {
    id: 'fourth-house',
    questionTr: 'Ev, aile ve k\u00f6kler hangi evin temel konular\u0131d\u0131r?',
    questionEn: 'Which house relates to home, family and roots?',
    optionsTr: [
      '11. ev',
      '6. ev',
      '4. ev',
      '9. ev',
    ],
    optionsEn: [
      '11th house',
      '6th house',
      '4th house',
      '9th house',
    ],
    correctIndex: 2,
    explanationTr:
      '4. ev ev, aile, k\u00f6kler, ge\u00e7mi\u015f ve ki\u015finin i\u00e7sel temelini anlat\u0131r.',
    explanationEn:
      'The 4th house relates to home, family, roots and foundations.',
  },
];
