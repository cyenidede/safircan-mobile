export type LevelTwelveLesson = {
  id: string;
  titleTr: string;
  titleEn: string;
  bodyTr: string;
  bodyEn: string;
};

export type LevelTwelveQuestion = {
  id: string;
  questionTr: string;
  questionEn: string;
  optionsTr: readonly string[];
  optionsEn: readonly string[];
  correctIndex: number;
  explanationTr: string;
  explanationEn: string;
};

export const LEVEL_TWELVE_LESSONS: readonly LevelTwelveLesson[] = [
  {
    id: 'synthesis-basics',
    titleTr: 'Harita Sentezi Nedir?',
    titleEn: 'What Is Chart Synthesis?',
    bodyTr:
      'Harita sentezi, doğum haritasındaki gezegenleri, burçları, evleri, açıları, yöneticilikleri ve tekrar eden temaları tek tek yorumlamak yerine bütüncül bir anlatıya dönüştürme sürecidir. Profesyonel yorumda amaç onlarca ayrı göstergeyi sıralamak değil, hangi temaların haritanın omurgasını oluşturduğunu belirlemektir. Güçlü tekrarlar, açısal yerleşimler, harita yöneticisi ve temel gezegen bağlantıları sentezin merkezinde yer alır.',
    bodyEn:
      'Chart synthesis is the process of combining planets, signs, houses, aspects, rulerships and repeated themes into one coherent interpretation. Professional work focuses on the strongest recurring patterns rather than listing every placement separately.',
  },
  {
    id: 'interpretation-priority',
    titleTr: 'Yorumda Öncelik Sırası',
    titleEn: 'Interpretation Priorities',
    bodyTr:
      'Her astrolojik gösterge aynı ağırlığa sahip değildir. Yükselen ve yöneticisi, Güneş, Ay, açısal evlerdeki gezegenler, güçlü açı kalıpları ve tekrar eden ev veya element temaları önce değerlendirilir. Daha küçük göstergeler bu ana yapıyı desteklemek için kullanılır. Böylece yorum parçalı olmaktan çıkar ve kişinin temel motivasyonları, güçlü yönleri, zorlanmaları ve yaşam yönü daha net biçimde ortaya konur.',
    bodyEn:
      'Not every astrological factor carries the same weight. The Ascendant and its ruler, Sun, Moon, angular planets, major aspect patterns and repeated themes generally receive priority before secondary details are added.',
  },
  {
    id: 'contradictions',
    titleTr: 'Çelişkili Göstergeleri Birleştirmek',
    titleEn: 'Integrating Contradictory Indicators',
    bodyTr:
      'Bir haritada birbirinden farklı hatta çelişkili görünen göstergeler bulunabilir. Örneğin bir yerleşim hızlı hareket etmeyi anlatırken başka bir gösterge temkin ve kontrol ihtiyacını vurgulayabilir. Profesyonel yorum bu göstergelerden birini yok saymaz. Bunun yerine kişinin hangi koşullarda hangi tarafını daha çok kullandığını, içsel gerilimin nasıl çalıştığını ve iki enerjinin yaşam içinde nasıl dengelenebileceğini açıklar.',
    bodyEn:
      'A chart can contain indicators that appear contradictory. Professional interpretation does not discard one side; it explains how both tendencies can operate under different conditions and how their tension becomes part of the person’s lived experience.',
  },
  {
    id: 'client-language',
    titleTr: 'Profesyonel Yorum Dili',
    titleEn: 'Professional Interpretation Language',
    bodyTr:
      'Profesyonel astrolog, haritayı korkutucu ve kesin hükümlerle anlatmak yerine anlaşılır, ölçülü ve bağlamlı bir dil kullanır. Bir göstergeyi kader hükmüne dönüştürmek yerine güçlü eğilimleri, olası davranış kalıplarını ve gelişim alanlarını açıklar. Özellikle sağlık, ölüm, ayrılık, evlilik veya finans gibi hassas konularda gereksiz kesinlikten kaçınmak ve astrolojik göstergenin sınırlarını doğru aktarmak önemlidir.',
    bodyEn:
      'Professional interpretation uses clear, measured and contextual language rather than frightening or absolute claims. Astrological indicators are described as patterns, tendencies and areas of development rather than guaranteed outcomes.',
  },
  {
    id: 'professional-flow',
    titleTr: 'Bütüncül Harita Okuma Akışı',
    titleEn: 'Professional Chart Reading Flow',
    bodyTr:
      'Bütüncül bir harita yorumunda önce genel yapı görülür, ardından temel kişilik dinamikleri, duygusal ihtiyaçlar, zihinsel yapı, ilişkiler, kariyer, para, aile ve gelişim alanları birbirine bağlanır. Son aşamada tekrar eden temalar özetlenerek haritanın ana hikâyesi oluşturulur. İyi bir profesyonel yorum, danışana yüzlerce ayrı astrolojik bilgi vermek yerine haritanın en önemli dinamiklerini anlaşılır bir bütün halinde aktarır.',
    bodyEn:
      'A coherent reading begins with the overall chart structure, then connects personality, emotions, communication, relationships, career, finances, family and developmental themes. The final stage summarizes recurring patterns into a clear central narrative.',
  },
];

export const LEVEL_TWELVE_QUIZ: readonly LevelTwelveQuestion[] = [
  {
    id: 'synthesis-definition',
    questionTr: 'Harita sentezinin temel amacı nedir?',
    questionEn: 'What is the primary goal of chart synthesis?',
    optionsTr: [
      'Her yerleşimi birbirinden bağımsız sıralamak',
      'Haritadaki temel göstergeleri bütüncül bir anlatıya dönüştürmek',
      'Sadece yükselen burcu yorumlamak',
      'Sadece transitleri incelemek',
    ],
    optionsEn: [
      'To list every placement independently',
      'To combine the main chart factors into a coherent interpretation',
      'To interpret only the Ascendant',
      'To study only transits',
    ],
    correctIndex: 1,
    explanationTr:
      'Sentez, ayrı astrolojik göstergeleri birbirine bağlayarak haritanın ana yapısını ve hikâyesini ortaya çıkarır.',
    explanationEn:
      'Synthesis connects individual astrological factors to reveal the chart’s central structure and narrative.',
  },
  {
    id: 'priority-factors',
    questionTr: 'Profesyonel natal yorumda hangi göstergeler genellikle önceliklidir?',
    questionEn: 'Which factors generally receive priority in professional natal interpretation?',
    optionsTr: [
      'Yükselen ve yöneticisi, Güneş, Ay ve güçlü açısal göstergeler',
      'Sadece asteroidler',
      'Sadece sabit yıldızlar',
      'Haritadaki tüm göstergeler tamamen eşit',
    ],
    optionsEn: [
      'The Ascendant and ruler, Sun, Moon and strong angular factors',
      'Only asteroids',
      'Only fixed stars',
      'Every chart factor is always equally important',
    ],
    correctIndex: 0,
    explanationTr:
      'Haritanın omurgasını oluşturan temel göstergeler önce değerlendirilir, ikincil göstergeler daha sonra eklenir.',
    explanationEn:
      'Core structural factors are interpreted first, while secondary indicators are added afterward.',
  },
  {
    id: 'repetition',
    questionTr: 'Bir tema haritada farklı göstergelerle tekrar ediyorsa nasıl değerlendirilir?',
    questionEn: 'How should a theme repeated through several chart factors be treated?',
    optionsTr: [
      'Önemsiz kabul edilir',
      'Haritanın güçlü ana temalarından biri olabilir',
      'Mutlaka teknik hata vardır',
      'Sadece bir gösterge dikkate alınır',
    ],
    optionsEn: [
      'It should be ignored',
      'It may represent one of the chart’s stronger central themes',
      'It always indicates a technical error',
      'Only one indicator should be used',
    ],
    correctIndex: 1,
    explanationTr:
      'Farklı astrolojik göstergelerde tekrar eden bir tema, harita sentezinde daha fazla ağırlık kazanır.',
    explanationEn:
      'A theme repeated through multiple astrological factors gains greater weight in chart synthesis.',
  },
  {
    id: 'contradictions',
    questionTr: 'Haritada çelişkili görünen iki gösterge varsa en doğru yaklaşım hangisidir?',
    questionEn: 'What is the best approach when two chart factors appear contradictory?',
    optionsTr: [
      'Birini tamamen yok saymak',
      'İkisinin farklı koşullarda nasıl çalıştığını birlikte yorumlamak',
      'Haritayı geçersiz saymak',
      'Sadece olumlu olanı anlatmak',
    ],
    optionsEn: [
      'Ignore one completely',
      'Interpret how both may operate under different conditions',
      'Declare the chart invalid',
      'Discuss only the positive factor',
    ],
    correctIndex: 1,
    explanationTr:
      'Çelişkili göstergeler kişinin içsel gerilimlerini ve farklı koşullardaki davranış biçimlerini birlikte anlatabilir.',
    explanationEn:
      'Apparently contradictory factors can describe internal tensions and different responses under different conditions.',
  },
  {
    id: 'professional-language',
    questionTr: 'Profesyonel astrolojik yorum dili nasıl olmalıdır?',
    questionEn: 'How should professional astrological interpretation be communicated?',
    optionsTr: [
      'Kesin ve korkutucu kader hükümleriyle',
      'Belirsiz ve anlaşılmaz sembollerle',
      'Açık, ölçülü ve bağlamlı bir dille',
      'Her zaman tek cümleyle',
    ],
    optionsEn: [
      'With frightening and absolute predictions',
      'With vague and incomprehensible symbols',
      'With clear, measured and contextual language',
      'Always in a single sentence',
    ],
    correctIndex: 2,
    explanationTr:
      'Profesyonel yorum, astrolojik göstergeleri anlaşılır ve bağlamlı biçimde aktarırken gereksiz kesinlikten kaçınır.',
    explanationEn:
      'Professional interpretation communicates astrological patterns clearly while avoiding unnecessary certainty.',
  },
  {
    id: 'sensitive-topics',
    questionTr: 'Sağlık, ölüm veya ayrılık gibi hassas konularda en doğru yaklaşım hangisidir?',
    questionEn: 'What is the most appropriate approach to sensitive topics such as health, death or separation?',
    optionsTr: [
      'Kesin tarih ve sonuç vermek',
      'Astrolojik göstergelerin sınırlarını koruyarak dikkatli bir dil kullanmak',
      'Tek bir açıdan kesin hüküm vermek',
      'Danışanın kaygısını artırmak',
    ],
    optionsEn: [
      'Give exact dates and guaranteed outcomes',
      'Use careful language while respecting the limits of astrological indicators',
      'Make a definite judgment from one aspect',
      'Increase the client’s anxiety',
    ],
    correctIndex: 1,
    explanationTr:
      'Hassas başlıklarda kesinlik iddiası yerine göstergelerin sınırlarını koruyan dikkatli ve sorumlu bir dil kullanılmalıdır.',
    explanationEn:
      'Sensitive subjects require careful and responsible language that respects the limits of astrological interpretation.',
  },
  {
    id: 'chart-ruler',
    questionTr: 'Harita yöneticisi neden sentezde önemlidir?',
    questionEn: 'Why is the chart ruler important in synthesis?',
    optionsTr: [
      'Yükselen burcun yöneticisi olarak haritanın genel işleyişine önemli bir bağ sağlar',
      'Sadece kişinin yaşını gösterir',
      'Sadece evlilik tarihini belirler',
      'Diğer tüm gezegenleri geçersiz kılar',
    ],
    optionsEn: [
      'As ruler of the Ascendant, it provides an important link to the chart’s overall functioning',
      'It only shows the person’s age',
      'It only determines marriage timing',
      'It cancels the importance of all other planets',
    ],
    correctIndex: 0,
    explanationTr:
      'Yükselen yöneticisinin burcu, evi ve açıları kişinin haritayı nasıl yaşadığına dair önemli bilgiler sağlar.',
    explanationEn:
      'The sign, house and aspects of the Ascendant ruler provide important information about how the chart is expressed.',
  },
  {
    id: 'reading-flow',
    questionTr: 'Bütüncül harita okumasında en sağlıklı yöntem hangisidir?',
    questionEn: 'What is the healthiest method for a coherent chart reading?',
    optionsTr: [
      'Rastgele göstergeler arasında geçiş yapmak',
      'Önce genel yapıyı görmek, sonra yaşam alanlarını ana temalarla bağlamak',
      'Sadece en zor açıları anlatmak',
      'Her gezegeni aynı cümleyle yorumlamak',
    ],
    optionsEn: [
      'Jump randomly between indicators',
      'Begin with the overall structure and connect life areas to the main themes',
      'Discuss only the most difficult aspects',
      'Interpret every planet with the same sentence',
    ],
    correctIndex: 1,
    explanationTr:
      'Profesyonel akış önce genel harita yapısını belirler, ardından yaşam alanlarını ana temalarla ilişkilendirir.',
    explanationEn:
      'A professional reading begins with the overall structure and then connects specific life areas with the major themes.',
  },
  {
    id: 'detail-balance',
    questionTr: 'İkincil astrolojik göstergeler profesyonel yorumda nasıl kullanılmalıdır?',
    questionEn: 'How should secondary astrological indicators be used in professional interpretation?',
    optionsTr: [
      'Ana göstergelerin yerine geçmek için',
      'Temel temaları desteklemek ve ayrıntılandırmak için',
      'Her zaman ilk sırada yorumlamak için',
      'Harita sentezini tamamen değiştirmek için',
    ],
    optionsEn: [
      'To replace the primary chart factors',
      'To support and refine the main themes',
      'To always interpret them first',
      'To completely redefine the synthesis',
    ],
    correctIndex: 1,
    explanationTr:
      'İkincil göstergeler ana harita yapısını destekler ve ayrıntılandırır; temel göstergelerin önüne geçmemelidir.',
    explanationEn:
      'Secondary indicators refine and support the primary chart structure rather than replacing it.',
  },
  {
    id: 'final-principle',
    questionTr: 'Profesyonel harita yorumunun en önemli final prensibi hangisidir?',
    questionEn: 'What is the most important final principle of professional chart interpretation?',
    optionsTr: [
      'Mümkün olduğunca çok teknik terim kullanmak',
      'Tek bir göstergeyle tüm hayatı açıklamak',
      'Haritanın güçlü tekrarlarını anlamlı, bütüncül ve anlaşılır bir anlatıya dönüştürmek',
      'Her konuda kesin gelecek tahmini vermek',
    ],
    optionsEn: [
      'Use as many technical terms as possible',
      'Explain the entire life through one indicator',
      'Turn the strongest repeated patterns into a meaningful, coherent and understandable narrative',
      'Give definite future predictions about every topic',
    ],
    correctIndex: 2,
    explanationTr:
      'İyi bir profesyonel yorum, haritanın güçlü temalarını teknik ayrıntı yığınına dönüştürmeden anlaşılır bir bütün halinde aktarır.',
    explanationEn:
      'A strong professional reading communicates the chart’s major themes as a coherent whole rather than as a pile of technical details.',
  },
];