export type LevelFiveLesson = {
  id: string;
  titleTr: string;
  titleEn: string;
  bodyTr: string;
  bodyEn: string;
};

export type LevelFiveQuestion = {
  id: string;
  questionTr: string;
  questionEn: string;
  optionsTr: readonly string[];
  optionsEn: readonly string[];
  correctIndex: number;
  explanationTr: string;
  explanationEn: string;
};

export const LEVEL_FIVE_LESSONS: readonly LevelFiveLesson[] = [
  {
    id: 'natal-chart',
    titleTr: 'Natal Harita Nedir?',
    titleEn: 'What Is a Natal Chart?',
    bodyTr:
      'Natal harita, bir kişinin doğduğu tarih, saat ve yerde gökyüzündeki gezegenlerin ve astrolojik noktaların konumlarını gösteren sembolik bir haritadır. Harita yalnızca Güneş burcundan ibaret değildir; gezegenler, burçlar, evler, açılar ve önemli noktalar birlikte değerlendirilir.',
    bodyEn:
      'A natal chart is a symbolic map of planetary and astrological positions at a person’s date, time and place of birth.',
  },
  {
    id: 'planets-signs-houses',
    titleTr: 'Gezegen, Burç ve Ev Ne Anlatır?',
    titleEn: 'Planets, Signs and Houses',
    bodyTr:
      'Astrolojik yorumda gezegen “ne”yi, burç “nasıl”ı, ev ise “hayatın hangi alanında” olduğunu anlatır. Örneğin Venüs ilişki ve değerler temasını, bulunduğu burç bu enerjinin ifade biçimini, bulunduğu ev ise bunun hayatın hangi alanında daha görünür olduğunu gösterir.',
    bodyEn:
      'Planets describe what function is active, signs describe how it is expressed, and houses describe where in life it operates.',
  },
  {
    id: 'ascendant-houses',
    titleTr: 'Yükselen ve Ev Sistemi',
    titleEn: 'Ascendant and Houses',
    bodyTr:
      'Yükselen burç, doğum anında doğu ufkunda yükselen burçtur. Doğum saatine ve konumuna duyarlıdır. Yükselen, haritanın 1. ev başlangıcını ve evlerin yerleşimini belirlemede temel göstergelerden biridir. Bu nedenle doğru doğum saati natal harita yorumunda büyük önem taşır.',
    bodyEn:
      'The Ascendant is the sign rising on the eastern horizon at birth and is highly dependent on birth time and location.',
  },
  {
    id: 'aspects-angles',
    titleTr: 'Açılar ve Haritanın Köşe Noktaları',
    titleEn: 'Aspects and Chart Angles',
    bodyTr:
      'Açılar, gezegenlerin birbirleriyle kurduğu geometrik ilişkileri anlatır. Kavuşum, karşıt, kare, üçgen ve sekstil temel açılar arasındadır. ASC, DSC, MC ve IC ise haritanın önemli köşe noktalarıdır. Özellikle MC kariyer, yön ve toplumsal görünürlük temalarıyla ilişkilendirilir.',
    bodyEn:
      'Aspects describe geometric relationships between planets, while ASC, DSC, MC and IC are major chart angles.',
  },
  {
    id: 'whole-chart',
    titleTr: 'Harita Bir Bütündür',
    titleEn: 'The Chart Is a Whole',
    bodyTr:
      'Natal harita tek bir gezegen, burç veya açı üzerinden okunmaz. Güneş, Ay ve Yükselen gibi temel göstergeler; kişisel ve sosyal gezegenler; ev yerleşimleri; açılar ve yöneticilikler birlikte değerlendirilir. Profesyonel yorumda amaç, göstergeleri birbirinden koparmadan haritanın bütünsel yapısını anlamaktır.',
    bodyEn:
      'A natal chart should be interpreted as an integrated whole rather than through one isolated placement.',
  },
];

export const LEVEL_FIVE_QUIZ: readonly LevelFiveQuestion[] = [
  {
    id: 'definition',
    questionTr: 'Natal harita en doğru biçimde nasıl tanımlanır?',
    questionEn: 'How is a natal chart best defined?',
    optionsTr: [
      'Yalnızca Güneş burcunu gösteren tablo',
      'Sadece geleceği gösteren bir takvim',
      'Doğum anındaki gökyüzü konumlarının sembolik haritası',
      'Yalnızca gezegen transitlerinin listesi',
    ],
    optionsEn: [
      'A table showing only the Sun sign',
      'A calendar showing only the future',
      'A symbolic map of the sky at birth',
      'A list of planetary transits only',
    ],
    correctIndex: 2,
    explanationTr:
      'Natal harita, doğum tarihindeki, saatindeki ve yerindeki gökyüzü konumlarının sembolik haritasıdır.',
    explanationEn:
      'A natal chart maps the symbolic positions of the sky at the moment of birth.',
  },
  {
    id: 'ascendant-time',
    questionTr: 'Yükselen burcun doğru hesaplanmasında hangisi özellikle önemlidir?',
    questionEn: 'What is especially important for calculating the Ascendant?',
    optionsTr: [
      'Doğum saati ve doğum yeri',
      'Yalnızca kişinin adı',
      'Sadece Güneş burcu',
      'Haftanın hangi günü doğduğu',
    ],
    optionsEn: [
      'Birth time and birthplace',
      'Only the person’s name',
      'Only the Sun sign',
      'The weekday of birth',
    ],
    correctIndex: 0,
    explanationTr:
      'Yükselen, doğu ufkuna bağlı olduğu için doğru doğum saati ve doğum yeri kritik önemdedir.',
    explanationEn:
      'The Ascendant depends strongly on accurate birth time and location.',
  },
  {
    id: 'planet-function',
    questionTr: 'Natal haritada gezegenler temel olarak neyi anlatır?',
    questionEn: 'What do planets primarily describe in a natal chart?',
    optionsTr: [
      'Sadece kişinin yaşadığı şehri',
      'Yalnızca evlerin numaralarını',
      'Sadece elementleri',
      'Hangi psikolojik veya yaşamsal işlevin çalıştığını',
    ],
    optionsEn: [
      'Only the city of residence',
      'Only house numbers',
      'Only elements',
      'Which psychological or life function is active',
    ],
    correctIndex: 3,
    explanationTr:
      'Gezegenler astrolojik dilde kimlik, duygu, iletişim, ilişki, mücadele gibi temel işlevleri temsil eder.',
    explanationEn:
      'Planets represent core astrological functions such as identity, emotion, communication and action.',
  },
  {
    id: 'sign-function',
    questionTr: 'Bir gezegenin bulunduğu burç en temel olarak neyi anlatır?',
    questionEn: 'What does the sign of a planet primarily describe?',
    optionsTr: [
      'Gezegenin hangi evde olduğunu',
      'Gezegen enerjisinin nasıl ifade edildiğini',
      'Doğum saatini',
      'Yalnızca kişinin mesleğini',
    ],
    optionsEn: [
      'Which house the planet occupies',
      'How the planetary energy is expressed',
      'The birth time',
      'Only the profession',
    ],
    correctIndex: 1,
    explanationTr:
      'Burç, gezegenin temsil ettiği işlevin hangi tarzda ve nitelikte ifade edildiğini anlatır.',
    explanationEn:
      'The sign describes the style through which a planetary function is expressed.',
  },
  {
    id: 'house-function',
    questionTr: 'Natal haritadaki evler en temel olarak neyi gösterir?',
    questionEn: 'What do houses primarily show in a natal chart?',
    optionsTr: [
      'Gezegenlerin fiziksel büyüklüğünü',
      'Burçların elementlerini',
      'Temaların hayatın hangi alanında deneyimlendiğini',
      'Yalnızca kişinin karakterini',
    ],
    optionsEn: [
      'Physical planetary size',
      'Zodiac elements',
      'The life area where themes are experienced',
      'Only personality',
    ],
    correctIndex: 2,
    explanationTr:
      'Evler ilişki, kariyer, para, aile, günlük yaşam gibi deneyim alanlarını gösterir.',
    explanationEn:
      'Houses describe life areas such as relationships, career, money, family and daily life.',
  },
  {
    id: 'aspects',
    questionTr: 'Astrolojik açılar neyi anlatır?',
    questionEn: 'What do astrological aspects describe?',
    optionsTr: [
      'Gezegenlerin birbirleriyle kurduğu geometrik ilişkileri',
      'Yalnızca yükselen burcu',
      'Doğum yerinin koordinatlarını',
      'Sadece ev numaralarını',
    ],
    optionsEn: [
      'Geometric relationships between planets',
      'Only the Ascendant',
      'Birthplace coordinates',
      'Only house numbers',
    ],
    correctIndex: 0,
    explanationTr:
      'Açılar, gezegenlerin haritada birbirleriyle nasıl ilişki kurduğunu gösterir.',
    explanationEn:
      'Aspects show how planets relate geometrically within the chart.',
  },
  {
    id: 'big-three',
    questionTr: '“Büyük Üçlü” olarak anılan temel üçlü hangisidir?',
    questionEn: 'Which three placements are commonly called the Big Three?',
    optionsTr: [
      'Merkür, Venüs ve Mars',
      'Jüpiter, Satürn ve Uranüs',
      'MC, IC ve Vertex',
      'Güneş, Ay ve Yükselen',
    ],
    optionsEn: [
      'Mercury, Venus and Mars',
      'Jupiter, Saturn and Uranus',
      'MC, IC and Vertex',
      'Sun, Moon and Ascendant',
    ],
    correctIndex: 3,
    explanationTr:
      'Güneş, Ay ve Yükselen natal haritanın temel üçlü göstergeleri arasında değerlendirilir.',
    explanationEn:
      'The Sun, Moon and Ascendant are commonly referred to as the Big Three.',
  },
  {
    id: 'mc',
    questionTr: 'MC astrolojide en çok hangi alanla ilişkilendirilir?',
    questionEn: 'What is the MC most associated with?',
    optionsTr: [
      'Yalnızca çocukluk arkadaşları',
      'Kariyer, yön ve toplumsal görünürlük',
      'Sadece günlük beslenme',
      'Yalnızca kardeşler',
    ],
    optionsEn: [
      'Only childhood friends',
      'Career, direction and public visibility',
      'Only daily nutrition',
      'Only siblings',
    ],
    correctIndex: 1,
    explanationTr:
      'MC, kişinin kariyer yönü, hedefleri ve toplum önündeki görünürlüğüyle ilişkilendirilir.',
    explanationEn:
      'The MC is associated with career direction, goals and public visibility.',
  },
  {
    id: 'birth-time',
    questionTr: 'Doğum saatinin doğruluğu özellikle hangi alanları etkiler?',
    questionEn: 'Which parts of the chart are especially affected by birth-time accuracy?',
    optionsTr: [
      'Gezegenlerin isimlerini',
      'Burçların elementlerini',
      'Yükseleni ve ev yerleşimlerini',
      'Zodyaktaki burç sayısını',
    ],
    optionsEn: [
      'Planet names',
      'Zodiac elements',
      'The Ascendant and house placements',
      'The number of zodiac signs',
    ],
    correctIndex: 2,
    explanationTr:
      'Doğum saati değiştikçe yükselen derecesi ve ev başlangıçları değişebilir.',
    explanationEn:
      'Changes in birth time can alter the Ascendant degree and house cusps.',
  },
  {
    id: 'whole-chart',
    questionTr: 'Natal harita en sağlıklı nasıl yorumlanır?',
    questionEn: 'How should a natal chart best be interpreted?',
    optionsTr: [
      'Gezegen, burç, ev ve açıları bütünsel biçimde birlikte değerlendirerek',
      'Yalnızca Güneş burcuna bakarak',
      'Sadece tek bir açıya göre',
      'Yalnızca yükselene bakarak',
    ],
    optionsEn: [
      'By integrating planets, signs, houses and aspects',
      'By looking only at the Sun sign',
      'By using only one aspect',
      'By looking only at the Ascendant',
    ],
    correctIndex: 0,
    explanationTr:
      'Natal harita çok katmanlıdır; doğru yorum göstergeleri birbirinden koparmadan birlikte değerlendirmeyi gerektirir.',
    explanationEn:
      'A natal chart is multi-layered and is best interpreted through synthesis.',
  },
];
