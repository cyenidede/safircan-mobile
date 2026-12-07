export type LevelElevenLesson = {
  id: string;
  titleTr: string;
  titleEn: string;
  bodyTr: string;
  bodyEn: string;
};

export type LevelElevenQuestion = {
  id: string;
  questionTr: string;
  questionEn: string;
  optionsTr: readonly string[];
  optionsEn: readonly string[];
  correctIndex: number;
  explanationTr: string;
  explanationEn: string;
};

export const LEVEL_ELEVEN_LESSONS: readonly LevelElevenLesson[] = [
  {
    id: 'rectification-basics',
    titleTr: 'Rektifikasyon Nedir?',
    titleEn: 'What Is Birth Time Rectification?',
    bodyTr:
      'Doğum saati rektifikasyonu, doğum saati bilinmediğinde veya verilen saatin güvenilirliği düşük olduğunda, kişinin yaşam olaylarından ve harita göstergelerinden yararlanarak olası doğum saatini daraltma çalışmasıdır. Amaç rastgele bir saat seçmek değil; yükselen, ev başlangıçları ve açıların yaşam öyküsüyle ne kadar tutarlı çalıştığını sistematik biçimde karşılaştırmaktır.',
    bodyEn:
      'Birth time rectification is the process of narrowing an uncertain birth time by comparing chart configurations with documented life events. The goal is not to guess a time, but to test which chart fits the life history most consistently.',
  },
  {
    id: 'event-timeline',
    titleTr: 'Yaşam Olayları ve Zaman Çizelgesi',
    titleEn: 'Life Events and Timeline',
    bodyTr:
      'Rektifikasyonun en önemli kaynaklarından biri tarihleri mümkün olduğunca net bilinen yaşam olaylarıdır. Evlilik, boşanma, çocuk doğumu, taşınma, kariyer başlangıcı veya bitişi, büyük kayıplar, ameliyatlar ve önemli yön değişimleri zaman çizelgesinde değerlendirilir. Tarih ne kadar kesin ve olay ne kadar belirleyiciyse, rektifikasyon için o kadar kullanışlı olabilir.',
    bodyEn:
      'A clear timeline of major life events is one of the strongest sources for rectification. Marriage, divorce, childbirth, relocation, career changes, major losses, surgery and turning points can all provide timing evidence.',
  },
  {
    id: 'angles-houses',
    titleTr: 'Yükselen, MC ve Evler',
    titleEn: 'Ascendant, Midheaven and Houses',
    bodyTr:
      'Doğum saatindeki küçük değişiklikler özellikle yükselen derecesini, MC derecesini ve ev başlangıçlarını etkileyebilir. Bu nedenle rektifikasyonda 1., 4., 7. ve 10. ev eksenleri özel önem taşır. İlişkiler, aile, ev değişimleri ve kariyer gibi güçlü yaşam olaylarının bu eksenlerle kurduğu bağlantılar farklı saat adaylarını karşılaştırmada kullanılır.',
    bodyEn:
      'Small birth-time changes can significantly alter the Ascendant, Midheaven and house cusps. The angular houses, especially the first, fourth, seventh and tenth, are therefore central to rectification work.',
  },
  {
    id: 'timing-techniques',
    titleTr: 'Zamanlama Teknikleriyle Test',
    titleEn: 'Testing with Timing Techniques',
    bodyTr:
      'Rektifikasyonda transitler, progresyonlar ve gerektiğinde diğer zamanlama teknikleri doğum saati adaylarını test etmek için kullanılır. Özellikle açıların ve ev yöneticilerinin önemli yaşam olayları sırasında güçlü biçimde tetiklenmesi dikkat çekicidir. Tek bir olay veya tek bir teknik yeterli kabul edilmez; farklı tarihlerde tekrar eden tutarlılık aranır.',
    bodyEn:
      'Transits, progressions and other timing techniques can be used to test candidate birth times. Particular attention is given to repeated activation of angles, house rulers and natal factors during major life events.',
  },
  {
    id: 'rectification-synthesis',
    titleTr: 'Rektifikasyonda Sentez',
    titleEn: 'Rectification Synthesis',
    bodyTr:
      'Profesyonel rektifikasyonda amaç tek bir göstergeyi doğru kabul etmek değil, çok sayıda yaşam olayını aynı saat aralığında açıklayabilen en tutarlı haritayı bulmaktır. Fiziksel görünüm veya karakter izlenimleri yardımcı olabilir ancak tek başına belirleyici değildir. Sonuç çoğu zaman kesin bir dakika iddiasından çok, kanıtların desteklediği dar bir saat aralığı olarak değerlendirilmelidir.',
    bodyEn:
      'Professional rectification seeks the chart that explains multiple life events with the greatest consistency. Appearance and personality may support the process, but should not outweigh dated events and repeated timing evidence.',
  },
];

export const LEVEL_ELEVEN_QUIZ: readonly LevelElevenQuestion[] = [
  {
    id: 'rectification-purpose',
    questionTr: 'Doğum saati rektifikasyonunun temel amacı nedir?',
    questionEn: 'What is the primary purpose of birth time rectification?',
    optionsTr: [
      'Belirsiz doğum saatini yaşam olaylarıyla daraltmak',
      'Yeni bir doğum tarihi oluşturmak',
      'Sadece Güneş burcunu değiştirmek',
      'İki kişinin haritasını karşılaştırmak',
    ],
    optionsEn: [
      'To narrow an uncertain birth time using life events',
      'To create a new birth date',
      'Only to change the Sun sign',
      'To compare two people’s charts',
    ],
    correctIndex: 0,
    explanationTr:
      'Rektifikasyon, yaşam olayları ve harita göstergeleri yardımıyla olası doğum saatini daraltmayı amaçlar.',
    explanationEn:
      'Rectification aims to narrow the likely birth time by comparing chart factors with documented life events.',
  },
  {
    id: 'best-events',
    questionTr: 'Rektifikasyon için hangi tür yaşam olayları daha kullanışlıdır?',
    questionEn: 'Which life events are most useful for rectification?',
    optionsTr: [
      'Tarihi bilinmeyen küçük günlük olaylar',
      'Tarihi net ve hayatı belirgin biçimde etkileyen olaylar',
      'Sadece çocukluk anıları',
      'Yalnızca sevilen renkler',
    ],
    optionsEn: [
      'Minor daily events with unknown dates',
      'Clearly dated events with major life impact',
      'Only childhood memories',
      'Only favorite colors',
    ],
    correctIndex: 1,
    explanationTr:
      'Tarihi net olan ve yaşam yönünü belirgin biçimde değiştiren olaylar rektifikasyon için daha güçlü veri sağlar.',
    explanationEn:
      'Clearly dated and significant life events provide stronger evidence for rectification.',
  },
  {
    id: 'angles',
    questionTr: 'Doğum saatindeki küçük değişikliklerden en hızlı etkilenen göstergelerden biri hangisidir?',
    questionEn: 'Which factor is especially sensitive to small changes in birth time?',
    optionsTr: [
      'Yükselen ve ev başlangıçları',
      'Güneş’in burcu her zaman',
      'Gezegenlerin fiziksel büyüklüğü',
      'Zodyakın burç sırası',
    ],
    optionsEn: [
      'The Ascendant and house cusps',
      'The Sun sign in every case',
      'The physical size of planets',
      'The order of zodiac signs',
    ],
    correctIndex: 0,
    explanationTr:
      'Yükselen, MC ve ev başlangıçları doğum saatine oldukça duyarlıdır ve küçük saat farklarında değişebilir.',
    explanationEn:
      'The Ascendant, Midheaven and house cusps are highly sensitive to changes in birth time.',
  },
  {
    id: 'angular-houses',
    questionTr: 'Rektifikasyonda hangi ev eksenleri özellikle önem taşır?',
    questionEn: 'Which house axes are especially important in rectification?',
    optionsTr: [
      'Sadece 2. ve 3. ev',
      '1., 4., 7. ve 10. ev',
      'Sadece 5. ev',
      'Yalnızca 12. ev',
    ],
    optionsEn: [
      'Only the second and third houses',
      'The first, fourth, seventh and tenth houses',
      'Only the fifth house',
      'Only the twelfth house',
    ],
    correctIndex: 1,
    explanationTr:
      '1., 4., 7. ve 10. evler açısal evlerdir ve kimlik, aile, ilişkiler ve kariyer gibi temel yaşam alanlarıyla bağlantılıdır.',
    explanationEn:
      'The angular houses are especially important because they relate to identity, home, relationships and career.',
  },
  {
    id: 'timing-test',
    questionTr: 'Bir doğum saati adayı en sağlıklı biçimde nasıl test edilir?',
    questionEn: 'How should a candidate birth time be tested most reliably?',
    optionsTr: [
      'Tek bir olaya bakarak',
      'Sadece fiziksel görünüşe bakarak',
      'Birden fazla yaşam olayı ve zamanlama tekniğiyle',
      'Sadece Güneş-Ay uyumuna bakarak',
    ],
    optionsEn: [
      'By checking only one event',
      'By relying only on physical appearance',
      'By testing multiple life events with timing techniques',
      'By checking only Sun-Moon compatibility',
    ],
    correctIndex: 2,
    explanationTr:
      'Güvenilir rektifikasyon, farklı yaşam olaylarında aynı saat adayının tekrar tekrar tutarlı çalışmasını gerektirir.',
    explanationEn:
      'Reliable rectification requires repeated consistency across multiple life events and timing techniques.',
  },
  {
    id: 'transits-progressions',
    questionTr: 'Transitler ve progresyonlar rektifikasyonda neden kullanılır?',
    questionEn: 'Why are transits and progressions used in rectification?',
    optionsTr: [
      'Haritayı tamamen değiştirmek için',
      'Yaşam olaylarının farklı saat adaylarıyla uyumunu test etmek için',
      'Doğum yerini değiştirmek için',
      'Sadece burç isimlerini belirlemek için',
    ],
    optionsEn: [
      'To completely change the chart',
      'To test how life events fit different candidate times',
      'To change the birthplace',
      'Only to identify zodiac sign names',
    ],
    correctIndex: 1,
    explanationTr:
      'Zamanlama teknikleri, belirli olay tarihlerinde açıların ve diğer göstergelerin nasıl tetiklendiğini karşılaştırmaya yardımcı olur.',
    explanationEn:
      'Timing techniques help compare how angles and other factors are activated during dated life events.',
  },
  {
    id: 'appearance-role',
    questionTr: 'Fiziksel görünüm rektifikasyonda nasıl kullanılmalıdır?',
    questionEn: 'How should physical appearance be used in rectification?',
    optionsTr: [
      'Tek başına kesin doğum saatini belirler',
      'Hiçbir zaman kullanılmaz',
      'Destekleyici bir veri olarak, yaşam olaylarının yanında',
      'Sadece MC derecesini belirler',
    ],
    optionsEn: [
      'It determines the exact birth time by itself',
      'It should never be used',
      'As supporting evidence alongside life events',
      'It determines only the Midheaven degree',
    ],
    correctIndex: 2,
    explanationTr:
      'Görünüm ve karakter izlenimleri yardımcı olabilir ancak tarihli yaşam olaylarının yerini almamalıdır.',
    explanationEn:
      'Appearance and personality can support rectification but should not replace dated life-event evidence.',
  },
  {
    id: 'single-event',
    questionTr: 'Tek bir yaşam olayının bir doğum saatine uyması ne anlama gelir?',
    questionEn: 'What does it mean if one life event fits a candidate birth time?',
    optionsTr: [
      'Saat kesinleşmiştir',
      'Aday saat desteklenebilir ama daha fazla olayla test edilmelidir',
      'Diğer tüm saatler otomatik olarak yanlıştır',
      'Rektifikasyon tamamlanmıştır',
    ],
    optionsEn: [
      'The time is proven exactly',
      'The candidate is supported but needs testing with more events',
      'All other times are automatically wrong',
      'The rectification is complete',
    ],
    correctIndex: 1,
    explanationTr:
      'Tek olay yeterli değildir; güçlü bir sonuç için farklı dönemlerden birden fazla olayın aynı saat adayını desteklemesi beklenir.',
    explanationEn:
      'One event is not enough; a stronger conclusion requires consistency across several events from different periods.',
  },
  {
    id: 'uncertainty',
    questionTr: 'Rektifikasyon sonucunda en profesyonel yaklaşım hangisidir?',
    questionEn: 'Which is the most professional way to present a rectification result?',
    optionsTr: [
      'Kanıt olmasa bile saniyesine kadar kesin saat vermek',
      'Kanıtların desteklediği saat veya dar saat aralığını belirtmek',
      'Her zaman doğum saatini 12:00 kabul etmek',
      'Sadece yükselen burcu söylemek',
    ],
    optionsEn: [
      'Give an exact second even without evidence',
      'State the time or narrow range supported by the evidence',
      'Always assume 12:00',
      'Only state the rising sign',
    ],
    correctIndex: 1,
    explanationTr:
      'Rektifikasyonda kesinlik derecesi kanıtlarla uyumlu olmalıdır; gerektiğinde dar bir saat aralığı vermek daha sağlıklıdır.',
    explanationEn:
      'The level of certainty should match the evidence, and a narrow time range can be more appropriate than false precision.',
  },
  {
    id: 'rectification-synthesis',
    questionTr: 'Başarılı bir rektifikasyonun temel prensibi hangisidir?',
    questionEn: 'What is the core principle of successful rectification?',
    optionsTr: [
      'Tek bir astrolojik göstergeye dayanmak',
      'Birden fazla yaşam olayında en tutarlı çalışan haritayı bulmak',
      'Sadece yükselen burcu tahmin etmek',
      'Natal haritayı kullanmamak',
    ],
    optionsEn: [
      'Rely on a single astrological indicator',
      'Find the chart that works most consistently across multiple life events',
      'Only guess the rising sign',
      'Avoid using the natal chart',
    ],
    correctIndex: 1,
    explanationTr:
      'Rektifikasyonda amaç, farklı yaşam olaylarını aynı saat aralığında en tutarlı biçimde açıklayan haritayı bulmaktır.',
    explanationEn:
      'The aim is to identify the chart that most consistently fits multiple documented life events.',
  },
];