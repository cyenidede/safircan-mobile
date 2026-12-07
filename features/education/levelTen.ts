export type LevelTenLesson = {
  id: string;
  titleTr: string;
  titleEn: string;
  bodyTr: string;
  bodyEn: string;
};

export type LevelTenQuestion = {
  id: string;
  questionTr: string;
  questionEn: string;
  optionsTr: readonly string[];
  optionsEn: readonly string[];
  correctIndex: number;
  explanationTr: string;
  explanationEn: string;
};

export const LEVEL_TEN_LESSONS: readonly LevelTenLesson[] = [
  {
    id: 'predictive-basics',
    titleTr: 'Öngörü Astrolojisinin Temeli',
    titleEn: 'Foundations of Predictive Astrology',
    bodyTr:
      'Öngörü astrolojisi, doğum haritasındaki potansiyellerin hangi dönemlerde daha görünür ve aktif hale gelebileceğini inceleyen teknikler bütünüdür. Amaç değişmez bir gelecek ilan etmek değil; zamanın hangi temaları öne çıkardığını anlamaktır. Sağlıklı bir öngörü çalışmasında önce natal harita değerlendirilir, ardından transitler, progresyonlar ve yıllık döngüler bu temel üzerine yerleştirilir.',
    bodyEn:
      'Predictive astrology studies when natal potentials may become more active or visible. It does not require declaring a fixed future; natal context comes first, followed by transits, progressions and annual cycles.',
  },
  {
    id: 'transits',
    titleTr: 'Transitler',
    titleEn: 'Transits',
    bodyTr:
      'Transit, gökyüzündeki güncel bir gezegenin doğum haritasındaki gezegenlere, açılara veya evlere yaptığı teması ifade eder. Hızlı gezegenler kısa süreli tetikleyiciler yaratabilirken Jüpiter, Satürn, Uranüs, Neptün ve Plüton gibi daha yavaş gezegenler daha uzun dönemli süreçleri gösterebilir. Transit yorumunda yalnızca gezegen değil, yaptığı açı, natal gösterge, ev teması ve etkinin süresi birlikte değerlendirilmelidir.',
    bodyEn:
      'A transit is the contact made by a current planet to natal planets, angles or houses. Interpretation combines the transiting planet, aspect, natal factor, house themes and duration of the influence.',
  },
  {
    id: 'progressions',
    titleTr: 'İkincil Progresyonlar',
    titleEn: 'Secondary Progressions',
    bodyTr:
      'İkincil progresyonlar, kişinin içsel gelişimini ve zaman içinde değişen psikolojik yönelimlerini incelemek için kullanılan önemli bir öngörü tekniğidir. En bilinen yaklaşımda doğumdan sonraki bir gün, yaşamın yaklaşık bir yılına karşılık gelir. Progres Ay, Güneş, Merkür, Venüs ve açıların değişimi özellikle dikkatle incelenir. Progresyonlar tek başına olay garantisi vermez; transitlerle birlikte çalıştığında zamanlamayı daha anlamlı hale getirebilir.',
    bodyEn:
      'Secondary progressions are used to examine internal development and changing life orientation. The commonly used symbolic key equates roughly one day after birth with one year of life, and progressed factors are interpreted alongside transits.',
  },
  {
    id: 'annual-cycles',
    titleTr: 'Yıllık Döngüler',
    titleEn: 'Annual Cycles',
    bodyTr:
      'Yıllık öngörüde Güneş dönüşü gibi teknikler belirli bir doğum gününden sonraki yaklaşık bir yıllık dönemin ana temalarını incelemek için kullanılabilir. Solar Return haritasında yükselen, yöneticisi, Güneş, Ay, açılar ve yoğunlaşan evler dikkat çeker. Ancak yıllık harita natal haritanın yerine geçmez. En güçlü yorum, yıllık göstergelerin natal harita ve aynı dönemdeki önemli transitlerle birlikte değerlendirilmesiyle oluşur.',
    bodyEn:
      'Annual techniques such as the Solar Return can highlight major themes for roughly one year from a birthday. The return chart is interpreted in relation to the natal chart and important transits rather than as a standalone chart.',
  },
  {
    id: 'timing-synthesis',
    titleTr: 'Zamanlama ve Sentez',
    titleEn: 'Timing and Synthesis',
    bodyTr:
      'Profesyonel öngörüde tek bir göstergeye dayanmak yerine aynı temanın birden fazla teknik tarafından desteklenmesi aranır. Natal potansiyel temel oluşturur; progresyonlar içsel zamanlamayı, yavaş gezegen transitleri uzun süreci, hızlı transitler ise kısa tetikleyicileri gösterebilir. Birden fazla teknik aynı yaşam alanını vurguladığında o dönemin önemi artar. Yine de astrolojik zamanlama kesin tarih garantisi değil, güçlü ve zayıf olasılık dönemlerini belirleme yöntemidir.',
    bodyEn:
      'Professional timing looks for repeated themes across techniques. Natal potential provides the foundation, progressions can describe internal timing, slow transits longer processes and faster transits shorter triggers.',
  },
];

export const LEVEL_TEN_QUIZ: readonly LevelTenQuestion[] = [
  {
    id: 'predictive-purpose',
    questionTr: 'Öngörü astrolojisinin temel amacı nedir?',
    questionEn: 'What is the primary purpose of predictive astrology?',
    optionsTr: [
      'Natal potansiyellerin hangi dönemlerde aktive olabileceğini incelemek',
      'Değişmez bir kader ilan etmek',
      'Doğum haritasını tamamen devre dışı bırakmak',
      'Sadece Güneş burcuna göre tarih vermek',
    ],
    optionsEn: [
      'To study when natal potentials may become activated',
      'To declare an unchangeable destiny',
      'To completely ignore the natal chart',
      'To time events only by Sun sign',
    ],
    correctIndex: 0,
    explanationTr:
      'Öngörü teknikleri natal haritadaki potansiyellerin hangi dönemlerde daha aktif hale gelebileceğini anlamaya yardımcı olur.',
    explanationEn:
      'Predictive techniques help identify periods when natal potentials may become more active.',
  },
  {
    id: 'transit-definition',
    questionTr: 'Transit nedir?',
    questionEn: 'What is a transit?',
    optionsTr: [
      'Doğum haritasındaki gezegenlerin hiç değişmemesi',
      'Güncel bir gezegenin natal haritadaki göstergelerle kurduğu temas',
      'Sadece doğum saatini düzeltme tekniği',
      'İki kişinin haritasını karşılaştırma yöntemi',
    ],
    optionsEn: [
      'Natal planets remaining unchanged',
      'A current planet contacting natal chart factors',
      'Only a birth-time correction technique',
      'A method of comparing two natal charts',
    ],
    correctIndex: 1,
    explanationTr:
      'Transit, gökyüzündeki güncel gezegenlerin natal gezegenler, açılar veya evlerle kurduğu ilişkiyi ifade eder.',
    explanationEn:
      'A transit describes the relationship between current planetary positions and natal chart factors.',
  },
  {
    id: 'slow-transits',
    questionTr: 'Yavaş hareket eden gezegenlerin transitleri çoğunlukla nasıl değerlendirilir?',
    questionEn: 'How are slow-planet transits generally interpreted?',
    optionsTr: [
      'Sadece birkaç dakikalık etkiler olarak',
      'Hiçbir zaman önemli olmayan göstergeler olarak',
      'Daha uzun süreli gelişim ve değişim süreçleri olarak',
      'Yalnızca günlük ruh hali olarak',
    ],
    optionsEn: [
      'As effects lasting only a few minutes',
      'As indicators that are never important',
      'As longer processes of development and change',
      'Only as daily moods',
    ],
    correctIndex: 2,
    explanationTr:
      'Satürn, Uranüs, Neptün ve Plüton gibi yavaş gezegenlerin transitleri daha uzun süreli süreçleri gösterebilir.',
    explanationEn:
      'Slow planets such as Saturn, Uranus, Neptune and Pluto can describe longer developmental processes.',
  },
  {
    id: 'progression-key',
    questionTr: 'İkincil progresyonlarda yaygın kullanılan sembolik zaman anahtarı hangisidir?',
    questionEn: 'What symbolic timing key is commonly used in secondary progressions?',
    optionsTr: [
      'Bir saat bir yıla eşittir',
      'Yaklaşık bir gün bir yıla eşittir',
      'Bir ay bir güne eşittir',
      'Bir yıl bir saate eşittir',
    ],
    optionsEn: [
      'One hour equals one year',
      'Approximately one day equals one year',
      'One month equals one day',
      'One year equals one hour',
    ],
    correctIndex: 1,
    explanationTr:
      'İkincil progresyonlarda doğumdan sonraki yaklaşık bir gün, yaşamın bir yılıyla sembolik olarak eşleştirilir.',
    explanationEn:
      'Secondary progressions commonly use the symbolic correspondence of approximately one day after birth to one year of life.',
  },
  {
    id: 'progressed-moon',
    questionTr: 'Progres Ay özellikle hangi konuların zamanlamasında faydalı olabilir?',
    questionEn: 'The progressed Moon can be especially useful for timing which themes?',
    optionsTr: [
      'Duygusal odaklar ve değişen yaşam ihtiyaçları',
      'Sadece şirket bilançoları',
      'Gezegenlerin fiziksel büyüklüğü',
      'Sadece sinastri açıları',
    ],
    optionsEn: [
      'Emotional focus and changing life needs',
      'Only company balance sheets',
      'The physical size of planets',
      'Only synastry aspects',
    ],
    correctIndex: 0,
    explanationTr:
      'Progres Ay, zaman içinde değişen duygusal ihtiyaçları ve yaşam odağını izlemekte önemli göstergelerden biridir.',
    explanationEn:
      'The progressed Moon is an important indicator of changing emotional needs and life focus over time.',
  },
  {
    id: 'solar-return',
    questionTr: 'Solar Return haritası en doğru biçimde nasıl kullanılmalıdır?',
    questionEn: 'How should a Solar Return chart ideally be used?',
    optionsTr: [
      'Natal haritayı tamamen geçersiz kılarak',
      'Sadece yükselen burca bakarak',
      'Natal harita ve önemli transitlerle birlikte',
      'Sadece bir günlük olayları tahmin etmek için',
    ],
    optionsEn: [
      'By replacing the natal chart completely',
      'By looking only at the Ascendant',
      'Together with the natal chart and important transits',
      'Only to predict events for one day',
    ],
    correctIndex: 2,
    explanationTr:
      'Solar Return yıllık temaları gösterir ancak en sağlıklı yorum natal harita ve dönem transitleriyle birlikte yapılır.',
    explanationEn:
      'A Solar Return highlights annual themes but is best interpreted alongside the natal chart and relevant transits.',
  },
  {
    id: 'multiple-techniques',
    questionTr: 'Aynı tema transit, progresyon ve yıllık haritada tekrar ediyorsa ne düşünülür?',
    questionEn: 'What does it suggest when the same theme repeats across transits, progressions and an annual chart?',
    optionsTr: [
      'Gösterge tamamen önemsizdir',
      'Dönemin astrolojik önemi güçlenebilir',
      'Harita mutlaka yanlıştır',
      'Sadece tesadüf kabul edilmelidir',
    ],
    optionsEn: [
      'The indicator is completely irrelevant',
      'The astrological importance of the period may be stronger',
      'The chart must be incorrect',
      'It must always be treated as coincidence',
    ],
    correctIndex: 1,
    explanationTr:
      'Bir temanın farklı öngörü tekniklerinde tekrar etmesi o dönemin önemini güçlendiren bir teyit unsuru olabilir.',
    explanationEn:
      'Repetition of a theme across different predictive techniques can strengthen its significance.',
  },
  {
    id: 'fast-transits',
    questionTr: 'Hızlı gezegen transitleri profesyonel zamanlamada çoğunlukla hangi amaçla kullanılabilir?',
    questionEn: 'How can faster transits often be used in professional timing?',
    optionsTr: [
      'Natal haritayı değiştirmek için',
      'Yıllarca sürecek ana dönemi tek başına belirlemek için',
      'Doğum yerini değiştirmek için',
      'Daha uzun bir sürecin kısa süreli tetikleyicilerini görmek için',
    ],
    optionsEn: [
      'To change the natal chart',
      'To determine a multi-year process by themselves',
      'To change the birthplace',
      'To identify shorter triggers within a longer process',
    ],
    correctIndex: 3,
    explanationTr:
      'Hızlı gezegenler, daha uzun süreli bir astrolojik sürecin belirli gün veya kısa dönemlerde tetiklenmesine eşlik edebilir.',
    explanationEn:
      'Faster planets can act as shorter triggers within a broader long-term astrological process.',
  },
  {
    id: 'natal-foundation',
    questionTr: 'Profesyonel bir öngörü çalışmasında ilk temel hangi haritadır?',
    questionEn: 'What is the primary foundation of professional predictive work?',
    optionsTr: [
      'Natal harita',
      'Sadece Solar Return',
      'Sadece güncel Ay',
      'Sadece partnerin haritası',
    ],
    optionsEn: [
      'The natal chart',
      'Only the Solar Return',
      'Only the current Moon',
      'Only the partner’s chart',
    ],
    correctIndex: 0,
    explanationTr:
      'Öngörü teknikleri natal haritadaki potansiyeller üzerine kurulur; bu nedenle temel referans natal haritadır.',
    explanationEn:
      'Predictive techniques are built upon natal potentials, making the natal chart the primary reference.',
  },
  {
    id: 'timing-principle',
    questionTr: 'Astrolojik zamanlama için en doğru yaklaşım hangisidir?',
    questionEn: 'Which is the most appropriate approach to astrological timing?',
    optionsTr: [
      'Tek bir transit üzerinden kesin olay garantisi vermek',
      'Sadece bir gezegenin burcuna bakmak',
      'Natal potansiyel ve birden fazla zamanlama tekniğini birlikte değerlendirmek',
      'Her göstergenin aynı sonucu vereceğini varsaymak',
    ],
    optionsEn: [
      'Guarantee an exact event from one transit',
      'Look only at one planet’s sign',
      'Combine natal potential with multiple timing techniques',
      'Assume every indicator produces the same result',
    ],
    correctIndex: 2,
    explanationTr:
      'Profesyonel zamanlama natal potansiyel, transitler, progresyonlar ve yıllık göstergeler arasında sentez kurmayı gerektirir.',
    explanationEn:
      'Professional timing requires synthesis between natal potential, transits, progressions and annual indicators.',
  },
];