export type LevelSixLesson = {
  id: string;
  titleTr: string;
  titleEn: string;
  bodyTr: string;
  bodyEn: string;
};

export type LevelSixQuestion = {
  id: string;
  questionTr: string;
  questionEn: string;
  optionsTr: readonly string[];
  optionsEn: readonly string[];
  correctIndex: number;
  explanationTr: string;
  explanationEn: string;
};

export const LEVEL_SIX_LESSONS: readonly LevelSixLesson[] = [
  {
    id: 'cycles',
    titleTr: 'Gezegen Döngüsü Nedir?',
    titleEn: 'What Is a Planetary Cycle?',
    bodyTr:
      'Gezegenler zodyak boyunca farklı hızlarda hareket eder ve belirli sürelerde yaklaşık olarak aynı konumlara geri döner. Bu tekrarlar astrolojide gezegen döngüleri olarak ele alınır. Bir gezegenin natal konumuna yeniden dönmesi “dönüş” olarak adlandırılır ve kişinin haritasında o gezegenin temsil ettiği temaların yeniden vurgulandığı bir dönem olarak yorumlanır.',
    bodyEn:
      'Planets move through the zodiac at different speeds. Their returns to natal positions form important astrological cycles.',
  },
  {
    id: 'jupiter',
    titleTr: 'Jüpiter Döngüsü',
    titleEn: 'Jupiter Cycle',
    bodyTr:
      'Jüpiter zodyak turunu yaklaşık 12 yılda tamamlar. Bu nedenle Jüpiter dönüşleri yaklaşık 12 yıllık aralıklarla gerçekleşir. Astrolojik dilde Jüpiter büyüme, gelişme, öğrenme, inanç, fırsat ve ufukların genişlemesiyle ilişkilendirilir. Jüpiter dönüşü tek başına kesin bir olay vaat etmez; natal haritanın bütünüyle birlikte değerlendirilir.',
    bodyEn:
      'Jupiter completes the zodiac in roughly 12 years. Jupiter returns are associated with renewed themes of growth and expansion.',
  },
  {
    id: 'saturn',
    titleTr: 'Satürn Döngüsü ve Satürn Dönüşü',
    titleEn: 'Saturn Cycle and Saturn Return',
    bodyTr:
      'Satürn zodyak turunu yaklaşık 29,5 yılda tamamlar. İlk Satürn dönüşü genellikle 29–30 yaş civarında yaşanır. Bu dönem astrolojide sorumluluklar, sınırlar, yapı kurma, olgunlaşma ve uzun vadeli kararlarla ilişkilendirilir. İkinci Satürn dönüşü yaklaşık 58–60 yaş civarında gerçekleşir.',
    bodyEn:
      'Saturn completes its cycle in about 29.5 years. The first Saturn return usually occurs around ages 29 to 30.',
  },
  {
    id: 'nodes',
    titleTr: 'Ay Düğümleri Döngüsü',
    titleEn: 'Lunar Node Cycle',
    bodyTr:
      'Kuzey ve Güney Ay Düğümleri fiziksel gezegenler değil, Ay yörüngesi ile ekliptiğin kesişim noktalarıdır. Düğümler yaklaşık 18,6 yılda bir natal konumlarına döner. Astrolojik yorumda Ay Düğümleri yönelim, gelişim, alışılmış kalıplar ve yaşamın belirli dönemeçleriyle ilişkilendirilir.',
    bodyEn:
      'The lunar nodes are mathematical points and return to their natal positions roughly every 18.6 years.',
  },
  {
    id: 'life-cycles',
    titleTr: 'Uzun Yaşam Döngülerini Birlikte Okumak',
    titleEn: 'Reading Long-Term Life Cycles',
    bodyTr:
      'Uranüs karşıtlığı yaklaşık 40’lı yaşların başlarında, Chiron dönüşü ise yaklaşık 50 yaş civarında görülebilen uzun dönemli döngüler arasındadır. Ancak yaş tek başına yorum için yeterli değildir. Profesyonel değerlendirmede natal harita, transitler, evler, açılar ve aynı dönemde çalışan diğer döngüler birlikte ele alınır.',
    bodyEn:
      'Long-term cycles such as the Uranus opposition and Chiron return are interpreted together with the natal chart and concurrent transits.',
  },
];

export const LEVEL_SIX_QUIZ: readonly LevelSixQuestion[] = [
  {
    id: 'cycle-definition',
    questionTr: 'Astrolojide bir gezegen dönüşü neyi ifade eder?',
    questionEn: 'What is a planetary return?',
    optionsTr: [
      'Gezegenin tamamen kaybolmasını',
      'Gezegenin natal haritadaki konumuna yeniden gelmesini',
      'Yalnızca retro harekete başlamasını',
      'Gezegenin burç değiştirmemesini',
    ],
    optionsEn: [
      'The planet disappearing',
      'The planet returning to its natal position',
      'Only beginning retrograde motion',
      'The planet never changing signs',
    ],
    correctIndex: 1,
    explanationTr:
      'Gezegen dönüşü, transit gezegenin natal haritadaki kendi konumuna yeniden ulaşmasıdır.',
    explanationEn:
      'A planetary return occurs when a transiting planet reaches its natal position again.',
  },
  {
    id: 'jupiter-period',
    questionTr: 'Jüpiter zodyak turunu yaklaşık ne kadar sürede tamamlar?',
    questionEn: 'Approximately how long is Jupiter’s zodiac cycle?',
    optionsTr: [
      '2 yıl',
      '29,5 yıl',
      '84 yıl',
      '12 yıl',
    ],
    optionsEn: [
      '2 years',
      '29.5 years',
      '84 years',
      '12 years',
    ],
    correctIndex: 3,
    explanationTr:
      'Jüpiter zodyak turunu yaklaşık 12 yılda tamamlar.',
    explanationEn:
      'Jupiter completes the zodiac in roughly 12 years.',
  },
  {
    id: 'jupiter-theme',
    questionTr: 'Jüpiter dönüşü en çok hangi temalarla ilişkilendirilir?',
    questionEn: 'Which themes are most associated with a Jupiter return?',
    optionsTr: [
      'Büyüme, gelişme, öğrenme ve ufukların genişlemesi',
      'Yalnızca kayıp ve kapanış',
      'Sadece günlük rutinler',
      'Yalnızca iletişim sorunları',
    ],
    optionsEn: [
      'Growth, development, learning and expansion',
      'Only loss and endings',
      'Only daily routines',
      'Only communication problems',
    ],
    correctIndex: 0,
    explanationTr:
      'Jüpiter astrolojik dilde büyüme, fırsatlar, öğrenme ve genişlemeyle ilişkilendirilir.',
    explanationEn:
      'Jupiter is associated with growth, opportunity, learning and expansion.',
  },
  {
    id: 'saturn-period',
    questionTr: 'Satürn zodyak turunu yaklaşık ne kadar sürede tamamlar?',
    questionEn: 'Approximately how long is Saturn’s zodiac cycle?',
    optionsTr: [
      '12 yıl',
      '18,6 yıl',
      '29,5 yıl',
      '7 yıl',
    ],
    optionsEn: [
      '12 years',
      '18.6 years',
      '29.5 years',
      '7 years',
    ],
    correctIndex: 2,
    explanationTr:
      'Satürn bir zodyak turunu yaklaşık 29,5 yılda tamamlar.',
    explanationEn:
      'Saturn completes a zodiac cycle in about 29.5 years.',
  },
  {
    id: 'first-saturn-return',
    questionTr: 'İlk Satürn dönüşü genellikle hangi yaşlarda gerçekleşir?',
    questionEn: 'When does the first Saturn return generally occur?',
    optionsTr: [
      '12–13 yaş',
      '29–30 yaş',
      '18–19 yaş',
      '40–42 yaş',
    ],
    optionsEn: [
      'Ages 12–13',
      'Ages 29–30',
      'Ages 18–19',
      'Ages 40–42',
    ],
    correctIndex: 1,
    explanationTr:
      'İlk Satürn dönüşü genellikle 29–30 yaş civarında gerçekleşir.',
    explanationEn:
      'The first Saturn return generally occurs around ages 29 to 30.',
  },
  {
    id: 'nodes-definition',
    questionTr: 'Kuzey ve Güney Ay Düğümleri nedir?',
    questionEn: 'What are the North and South Lunar Nodes?',
    optionsTr: [
      'İki fiziksel gezegen',
      'İki asteroid',
      'Güneş’in uyduları',
      'Ay yörüngesi ile ekliptiğin kesişim noktaları',
    ],
    optionsEn: [
      'Two physical planets',
      'Two asteroids',
      'Moons of the Sun',
      'Intersection points of the Moon’s orbit and the ecliptic',
    ],
    correctIndex: 3,
    explanationTr:
      'Ay Düğümleri fiziksel gezegenler değil, Ay yörüngesi ile ekliptiğin kesişim noktalarıdır.',
    explanationEn:
      'The lunar nodes are mathematical intersection points, not physical planets.',
  },
  {
    id: 'nodes-period',
    questionTr: 'Ay Düğümleri natal konumlarına yaklaşık kaç yılda bir döner?',
    questionEn: 'Approximately how often do the lunar nodes return?',
    optionsTr: [
      '18,6 yıl',
      '12 yıl',
      '29,5 yıl',
      '84 yıl',
    ],
    optionsEn: [
      '18.6 years',
      '12 years',
      '29.5 years',
      '84 years',
    ],
    correctIndex: 0,
    explanationTr:
      'Ay Düğümlerinin tam döngüsü yaklaşık 18,6 yıldır.',
    explanationEn:
      'The lunar nodes complete their cycle in roughly 18.6 years.',
  },
  {
    id: 'second-saturn',
    questionTr: 'İkinci Satürn dönüşü yaklaşık hangi yaşlarda görülür?',
    questionEn: 'Around what age does the second Saturn return occur?',
    optionsTr: [
      '35–36 yaş',
      '45–46 yaş',
      '58–60 yaş',
      '70–72 yaş',
    ],
    optionsEn: [
      'Ages 35–36',
      'Ages 45–46',
      'Ages 58–60',
      'Ages 70–72',
    ],
    correctIndex: 2,
    explanationTr:
      'Yaklaşık 29,5 yıllık Satürn döngüsü nedeniyle ikinci dönüş çoğunlukla 58–60 yaş civarına denk gelir.',
    explanationEn:
      'With Saturn’s roughly 29.5-year cycle, the second return usually occurs around ages 58 to 60.',
  },
  {
    id: 'cycles-reading',
    questionTr: 'Gezegen döngüleri en sağlıklı nasıl yorumlanır?',
    questionEn: 'How should planetary cycles best be interpreted?',
    optionsTr: [
      'Yalnızca kişinin yaşına bakılarak',
      'Natal harita, transitler, evler ve açılarla birlikte',
      'Sadece Güneş burcuna göre',
      'Tek bir gezegeni diğer göstergelerden ayırarak',
    ],
    optionsEn: [
      'Only by age',
      'Together with the natal chart, transits, houses and aspects',
      'Only by Sun sign',
      'By isolating one planet from every other factor',
    ],
    correctIndex: 1,
    explanationTr:
      'Bir döngünün anlamı natal haritanın bütünü ve aynı dönemdeki diğer göstergelerle birlikte değerlendirilmelidir.',
    explanationEn:
      'Cycles are best interpreted together with the natal chart and concurrent astrological factors.',
  },
  {
    id: 'final-principle',
    questionTr: 'Gezegen döngüleri hakkında hangisi en doğru yaklaşımdır?',
    questionEn: 'Which is the best approach to planetary cycles?',
    optionsTr: [
      'Her döngü herkeste aynı kesin olayı yaratır',
      'Bir döngü yalnızca kötü olayları gösterir',
      'Gezegen döngülerinin natal haritayla ilgisi yoktur',
      'Döngüler zamanlama ve temaları anlamaya yardım eder, tek başına kesin olay vaat etmez',
    ],
    optionsEn: [
      'Every cycle produces the exact same event for everyone',
      'A cycle only shows negative events',
      'Planetary cycles have no relationship with the natal chart',
      'Cycles help with timing and themes but do not guarantee a specific event',
    ],
    correctIndex: 3,
    explanationTr:
      'Astrolojik döngüler belirli temaların zamanlamasını anlamak için kullanılır; tek başına kesin bir olay sonucu vermez.',
    explanationEn:
      'Astrological cycles are used for timing and themes, not as guarantees of a specific event.',
  },
];
