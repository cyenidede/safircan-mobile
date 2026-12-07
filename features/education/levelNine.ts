export type LevelNineLesson = {
  id: string;
  titleTr: string;
  titleEn: string;
  bodyTr: string;
  bodyEn: string;
};

export type LevelNineQuestion = {
  id: string;
  questionTr: string;
  questionEn: string;
  optionsTr: readonly string[];
  optionsEn: readonly string[];
  correctIndex: number;
  explanationTr: string;
  explanationEn: string;
};

export const LEVEL_NINE_LESSONS: readonly LevelNineLesson[] = [
  {
    id: 'synastry-basics',
    titleTr: 'Sinastri Nedir?',
    titleEn: 'What Is Synastry?',
    bodyTr:
      'Sinastri, iki kişinin doğum haritasını karşılaştırarak aralarındaki etkileşim dinamiklerini inceleyen astroloji tekniğidir. Amaç yalnızca uyumlu ya da zorlayıcı bir ilişki etiketi koymak değildir. İki haritadaki gezegenlerin birbirleriyle yaptığı açılar, gezegenlerin diğer kişinin evlerine düşmesi ve kişisel göstergeler birlikte değerlendirilerek ilişkinin hangi alanlarda akıcı, hangi alanlarda daha fazla farkındalık gerektirdiği anlaşılmaya çalışılır.',
    bodyEn:
      'Synastry compares two natal charts to study relationship dynamics. It is not simply a good-or-bad compatibility score; aspects, house overlays and personal planets are interpreted together.',
  },
  {
    id: 'personal-planets',
    titleTr: 'Kişisel Gezegenler',
    titleEn: 'Personal Planets',
    bodyTr:
      'Güneş, Ay, Merkür, Venüs ve Mars sinastride temel kişisel göstergeler arasındadır. Güneş kimlik ve yaşam yönünü, Ay duygusal ihtiyaçları, Merkür iletişimi, Venüs sevgi ve değer anlayışını, Mars ise istek, arzu ve hareket biçimini anlatır. Bu gezegenler arasındaki açılar, iki kişinin birbirini nasıl algıladığını ve günlük ilişkide hangi temaların öne çıktığını anlamada önemlidir.',
    bodyEn:
      'The Sun, Moon, Mercury, Venus and Mars are central personal indicators in synastry. Their aspects describe identity, emotional needs, communication, affection, desire and action between two people.',
  },
  {
    id: 'synastry-aspects',
    titleTr: 'Sinastride Açılar',
    titleEn: 'Aspects in Synastry',
    bodyTr:
      'Sinastride kavuşum, sekstil, kare, üçgen ve karşıtlık gibi temel açılar iki harita arasındaki etkileşimi gösterir. Üçgen ve sekstil daha akıcı bir etkileşim yaratabilirken kare ve karşıtlık daha fazla gerilim, çekim veya gelişim ihtiyacı doğurabilir. Kavuşum ise iki gezegenin doğasına göre güçlü bir birleşme etkisi yaratır. Hiçbir açı tek başına ilişkinin kaderini belirlemez.',
    bodyEn:
      'Major aspects such as conjunctions, sextiles, squares, trines and oppositions describe interaction between two charts. Flowing and challenging aspects must be interpreted in context rather than as automatic success or failure.',
  },
  {
    id: 'house-overlays',
    titleTr: 'Ev Yerleşimleri',
    titleEn: 'House Overlays',
    bodyTr:
      'Bir kişinin gezegenlerinin diğer kişinin doğum haritasındaki evlere düşmesi, ilişkinin hangi yaşam alanlarını güçlü biçimde harekete geçirdiğini gösterir. Örneğin bir gezegenin 7. eve düşmesi ilişki ve ortaklık temasını, 4. eve düşmesi güven, aile ve özel yaşam alanını, 10. eve düşmesi ise kariyer ve toplumsal hedefleri vurgulayabilir. Ev yerleşimleri tek başına değil, gezegenin doğası ve açılarıyla birlikte yorumlanır.',
    bodyEn:
      'House overlays show which areas of life one person activates in the other person’s chart. The meaning depends on the planet, the house and the surrounding aspect pattern.',
  },
  {
    id: 'relationship-synthesis',
    titleTr: 'İlişkiyi Bütüncül Okumak',
    titleEn: 'Relationship Synthesis',
    bodyTr:
      'Profesyonel sinastri yorumunda tek bir açıya, yalnızca Venüs-Mars temasına ya da sadece 7. ev göstergelerine dayanılmaz. Duygusal uyum, iletişim, çekim, güven, uzun vadeli dayanıklılık ve çatışma biçimleri ayrı ayrı ele alınır ve daha sonra bütüncül bir tablo oluşturulur. Sinastri potansiyeli anlatır; ilişkinin nasıl yaşanacağı tarafların seçimleri, iletişim biçimleri ve koşullarıyla birlikte şekillenir.',
    bodyEn:
      'Professional synastry interpretation synthesizes emotional compatibility, communication, attraction, trust, durability and conflict patterns. No single aspect determines the entire relationship.',
  },
];

export const LEVEL_NINE_QUIZ: readonly LevelNineQuestion[] = [
  {
    id: 'synastry-definition',
    questionTr: 'Sinastrinin temel amacı nedir?',
    questionEn: 'What is the primary purpose of synastry?',
    optionsTr: [
      'İki doğum haritası arasındaki ilişki dinamiklerini incelemek',
      'Sadece evlilik tarihini belirlemek',
      'Tek bir kişinin yükselen burcunu bulmak',
      'Sadece transitleri hesaplamak',
    ],
    optionsEn: [
      'To examine relationship dynamics between two natal charts',
      'Only to determine a marriage date',
      'To find one person’s Ascendant',
      'Only to calculate transits',
    ],
    correctIndex: 0,
    explanationTr:
      'Sinastri iki doğum haritasını karşılaştırarak kişiler arasındaki etkileşim dinamiklerini inceler.',
    explanationEn:
      'Synastry compares two natal charts to understand how the two people interact.',
  },
  {
    id: 'moon-role',
    questionTr: 'Sinastride Ay en çok hangi alanı anlatır?',
    questionEn: 'What does the Moon primarily represent in synastry?',
    optionsTr: [
      'Toplumsal statüyü',
      'Duygusal ihtiyaçları ve güven hissini',
      'Sadece kariyeri',
      'Finansal yatırımları',
    ],
    optionsEn: [
      'Social status',
      'Emotional needs and sense of security',
      'Only career',
      'Financial investments',
    ],
    correctIndex: 1,
    explanationTr:
      'Ay, kişinin duygusal ihtiyaçlarını, güven arayışını ve içsel tepkilerini anlatır.',
    explanationEn:
      'The Moon represents emotional needs, security and instinctive responses.',
  },
  {
    id: 'mercury-role',
    questionTr: 'Merkür-Merkür veya Merkür ile kişisel gezegenler arasındaki temaslar en çok hangi konuyu gösterir?',
    questionEn: 'What do Mercury contacts with personal planets primarily describe?',
    optionsTr: [
      'İletişim ve düşünce alışverişini',
      'Sadece fiziksel çekimi',
      'Miras konularını',
      'Sadece çocuk sahibi olmayı',
    ],
    optionsEn: [
      'Communication and exchange of ideas',
      'Only physical attraction',
      'Inheritance matters',
      'Only having children',
    ],
    correctIndex: 0,
    explanationTr:
      'Merkür sinastride iletişim, düşünme biçimi ve fikir alışverişiyle ilişkilidir.',
    explanationEn:
      'Mercury describes communication, thinking patterns and the exchange of ideas.',
  },
  {
    id: 'venus-mars',
    questionTr: 'Venüs ve Mars arasındaki sinastri teması çoğunlukla hangi alanla ilişkilidir?',
    questionEn: 'Venus-Mars synastry contacts are most commonly associated with which area?',
    optionsTr: [
      'Çekim, arzu ve ilişki kimyası',
      'Sadece meslek seçimi',
      'Sadece aile kökeni',
      'Akademik eğitim',
    ],
    optionsEn: [
      'Attraction, desire and relationship chemistry',
      'Only career choice',
      'Only family background',
      'Academic education',
    ],
    correctIndex: 0,
    explanationTr:
      'Venüs sevgi ve çekim biçimini, Mars ise arzu ve hareket enerjisini anlattığı için bu temas ilişki kimyasında önemlidir.',
    explanationEn:
      'Venus describes affection and attraction, while Mars describes desire and action, making their contacts important for chemistry.',
  },
  {
    id: 'challenging-aspects',
    questionTr: 'Sinastride kare veya karşıtlık için en doğru yaklaşım hangisidir?',
    questionEn: 'Which is the best interpretation of squares or oppositions in synastry?',
    optionsTr: [
      'İlişki kesinlikle bitmelidir',
      'Her zaman uyumsuzluk anlamına gelir',
      'Gerilim ve gelişim gerektiren alanları gösterebilir',
      'Hiçbir etkileri yoktur',
    ],
    optionsEn: [
      'The relationship must end',
      'They always mean incompatibility',
      'They may show areas of tension and growth',
      'They have no effect',
    ],
    correctIndex: 2,
    explanationTr:
      'Zorlayıcı açılar otomatik olarak ilişkiyi olumsuz yapmaz; gerilim, farkındalık ve gelişim alanlarını gösterebilir.',
    explanationEn:
      'Challenging aspects do not automatically make a relationship negative; they can show tension, awareness and growth.',
  },
  {
    id: 'house-overlay-seven',
    questionTr: 'Bir kişinin gezegeninin diğer kişinin 7. evine düşmesi en çok hangi temayı vurgulayabilir?',
    questionEn: 'A planet falling into another person’s seventh house may especially emphasize which theme?',
    optionsTr: [
      'İlişki ve ortaklık',
      'Sadece sağlık',
      'Sadece kardeşler',
      'Yalnızca eğitim',
    ],
    optionsEn: [
      'Relationships and partnership',
      'Only health',
      'Only siblings',
      'Only education',
    ],
    correctIndex: 0,
    explanationTr:
      '7. ev ilişki, ortaklık ve bire bir bağlar alanıyla bağlantılıdır.',
    explanationEn:
      'The seventh house is associated with relationships, partnerships and one-to-one bonds.',
  },
  {
    id: 'single-aspect-rule',
    questionTr: 'Bir sinastri haritasında tek bir güçlü açı için hangisi doğrudur?',
    questionEn: 'Which statement is correct about one strong synastry aspect?',
    optionsTr: [
      'İlişkinin tüm sonucunu tek başına belirler',
      'Diğer göstergelerle birlikte değerlendirilmelidir',
      'Diğer tüm açıları geçersiz kılar',
      'Sadece evlilik ilişkilerinde çalışır',
    ],
    optionsEn: [
      'It determines the entire relationship by itself',
      'It should be interpreted together with other indicators',
      'It makes all other aspects irrelevant',
      'It works only in marriage',
    ],
    correctIndex: 1,
    explanationTr:
      'Tek bir açı ilişki dinamiğinin tamamını açıklamaz; diğer açılar, ev yerleşimleri ve kişisel göstergelerle birlikte okunur.',
    explanationEn:
      'One aspect cannot explain the whole relationship and must be read with the rest of the synastry.',
  },
  {
    id: 'house-overlay-method',
    questionTr: 'Ev yerleşimleri yorumlanırken hangileri birlikte değerlendirilmelidir?',
    questionEn: 'What should be considered together when interpreting house overlays?',
    optionsTr: [
      'Sadece ev numarası',
      'Gezegenin doğası, düştüğü ev ve yaptığı açılar',
      'Sadece Güneş burcu',
      'Sadece element uyumu',
    ],
    optionsEn: [
      'Only the house number',
      'The planet, the house it falls into and its aspects',
      'Only the Sun sign',
      'Only elemental compatibility',
    ],
    correctIndex: 1,
    explanationTr:
      'Ev yerleşiminin anlamı gezegenin doğası, aktive ettiği ev ve yaptığı açılar birlikte ele alınarak anlaşılır.',
    explanationEn:
      'House overlays are interpreted by combining the planet, the activated house and the relevant aspects.',
  },
  {
    id: 'professional-synthesis',
    questionTr: 'Profesyonel sinastri yorumunda hangisi en sağlıklı yaklaşımdır?',
    questionEn: 'What is the most reliable approach in professional synastry interpretation?',
    optionsTr: [
      'Sadece Venüs-Mars açısına bakmak',
      'Sadece 7. eve bakmak',
      'Duygusal, zihinsel, fiziksel ve uzun vadeli göstergeleri birlikte değerlendirmek',
      'Sadece iki kişinin Güneş burcunu karşılaştırmak',
    ],
    optionsEn: [
      'Look only at Venus-Mars aspects',
      'Look only at the seventh house',
      'Evaluate emotional, mental, physical and long-term indicators together',
      'Compare only the two Sun signs',
    ],
    correctIndex: 2,
    explanationTr:
      'Sinastri bütüncül bir tekniktir; ilişkinin farklı katmanları birlikte değerlendirilmelidir.',
    explanationEn:
      'Synastry is a synthesis technique and requires multiple layers of the relationship to be considered together.',
  },
  {
    id: 'free-will',
    questionTr: 'Sinastri haritası ilişki hakkında en doğru biçimde ne söyler?',
    questionEn: 'What does synastry most accurately describe about a relationship?',
    optionsTr: [
      'Değişmez ve kesin bir kaderi',
      'İlişkinin potansiyellerini ve etkileşim örüntülerini',
      'Kesin ayrılık tarihini',
      'Kesin evlilik tarihini',
    ],
    optionsEn: [
      'A fixed and unchangeable destiny',
      'Relationship potentials and interaction patterns',
      'An exact breakup date',
      'An exact marriage date',
    ],
    correctIndex: 1,
    explanationTr:
      'Sinastri potansiyel ve etkileşim dinamiklerini gösterir; ilişkinin nasıl yaşanacağı seçimler ve koşullarla birlikte şekillenir.',
    explanationEn:
      'Synastry describes potentials and interaction patterns, while choices and circumstances shape how the relationship is lived.',
  },
];