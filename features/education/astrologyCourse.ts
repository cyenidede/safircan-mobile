export type AstrologyEducationLevel = {
  id: number;
  titleTr: string;
  titleEn: string;
  descriptionTr: string;
  descriptionEn: string;
  reward: number;
};

export const ASTROLOGY_EDUCATION_LEVELS: AstrologyEducationLevel[] = [
  {
    id: 1,
    titleTr: 'Astrolojinin Temelleri',
    titleEn: 'Foundations of Astrology',
    descriptionTr: 'Astroloji, zodyak ve do\u011fum haritas\u0131n\u0131n temel mant\u0131\u011f\u0131n\u0131 \u00f6\u011fren.',
    descriptionEn: 'Learn the foundations of astrology, the zodiac and birth charts.',
    reward: 20,
  },
  {
    id: 2,
    titleTr: 'Astrolojik Semboller ve Gezegenler',
    titleEn: 'Astrological Symbols and Planets',
    descriptionTr: 'Gezegenleri, sembollerini ve temel astrolojik anlamlar\u0131n\u0131 tan\u0131.',
    descriptionEn: 'Meet the planets, their symbols and core astrological meanings.',
    reward: 20,
  },
  {
    id: 3,
    titleTr: 'Bur\u00e7lar ve Evler',
    titleEn: 'Signs and Houses',
    descriptionTr: '12 burcu, elementleri, nitelikleri ve 12 astrolojik evi ke\u015ffet.',
    descriptionEn: 'Explore the 12 signs, elements, modalities and astrological houses.',
    reward: 20,
  },
  {
    id: 4,
    titleTr: 'Gezegen Transitleri',
    titleEn: 'Planetary Transits',
    descriptionTr: 'Transitlerin natal haritayla nas\u0131l \u00e7al\u0131\u015ft\u0131\u011f\u0131n\u0131 \u00f6\u011fren.',
    descriptionEn: 'Learn how planetary transits interact with a natal chart.',
    reward: 20,
  },
  {
    id: 5,
    titleTr: 'Natal Harita Nedir, Neleri Anlat\u0131r?',
    titleEn: 'What Is a Natal Chart?',
    descriptionTr: 'Bir do\u011fum haritas\u0131n\u0131n hangi katmanlardan olu\u015ftu\u011funu ve neleri anlatt\u0131\u011f\u0131n\u0131 g\u00f6r.',
    descriptionEn: 'Understand the layers of a natal chart and what they describe.',
    reward: 20,
  },
  {
    id: 6,
    titleTr: 'Gezegen D\u00f6ng\u00fcleri',
    titleEn: 'Planetary Cycles',
    descriptionTr: 'J\u00fcpiter, Sat\u00fcrn, Ay D\u00fc\u011f\u00fcmleri ve \u00f6nemli ya\u015fam d\u00f6ng\u00fclerini \u00f6\u011fren.',
    descriptionEn: 'Learn the major cycles of Jupiter, Saturn, the lunar nodes and more.',
    reward: 20,
  },
  {
    id: 7,
    titleTr: 'A\u00e7\u0131lar ve A\u00e7\u0131 Kal\u0131plar\u0131',
    titleEn: 'Aspects and Aspect Patterns',
    descriptionTr: 'Temel ve ileri a\u00e7\u0131lar\u0131, orb mant\u0131\u011f\u0131n\u0131 ve haritadaki a\u00e7\u0131 kal\u0131plar\u0131n\u0131 \u00f6\u011fren.',
    descriptionEn: 'Learn major and advanced aspects, orb logic and aspect patterns in the chart.',
    reward: 20,
  },
  {
    id: 8,
    titleTr: 'Y\u00f6neticilikler ve Asaletler',
    titleEn: 'Rulerships and Essential Dignities',
    descriptionTr: 'Gezegen y\u00f6neticiliklerini, asalet ve zay\u0131fl\u0131klar\u0131 harita yorumunda kullanmay\u0131 \u00f6\u011fren.',
    descriptionEn: 'Learn planetary rulerships, essential dignities and debilities in chart interpretation.',
    reward: 20,
  },
  {
    id: 9,
    titleTr: 'Sinastri ve \u0130li\u015fki Astrolojisi',
    titleEn: 'Synastry and Relationship Astrology',
    descriptionTr: '\u0130ki haritay\u0131 kar\u015f\u0131la\u015ft\u0131rmay\u0131, temel sinastri g\u00f6stergelerini ve ili\u015fki dinamiklerini \u00f6\u011fren.',
    descriptionEn: 'Learn how to compare two charts and interpret core synastry and relationship dynamics.',
    reward: 20,
  },
  {
    id: 10,
    titleTr: '\u00d6ng\u00f6r\u00fc Teknikleri',
    titleEn: 'Predictive Techniques',
    descriptionTr: 'Transit, progresyon ve y\u0131ll\u0131k d\u00f6ng\u00fcleri birlikte kullanarak zamanlama yapmay\u0131 \u00f6\u011fren.',
    descriptionEn: 'Learn timing through transits, progressions and annual predictive cycles.',
    reward: 20,
  },
  {
    id: 11,
    titleTr: 'Do\u011fum Saati Rektifikasyonu',
    titleEn: 'Birth Time Rectification',
    descriptionTr: 'Ya\u015fam olaylar\u0131ndan hareketle do\u011fum saatini daraltma ve rektifikasyon mant\u0131\u011f\u0131n\u0131 \u00f6\u011fren.',
    descriptionEn: 'Learn the logic of narrowing birth time through life events and rectification techniques.',
    reward: 20,
  },
  {
    id: 12,
    titleTr: 'Harita Sentezi ve Profesyonel Yorum',
    titleEn: 'Chart Synthesis and Professional Interpretation',
    descriptionTr: 'T\u00fcm astrolojik katmanlar\u0131 birle\u015ftirerek b\u00fct\u00fcnc\u00fcl ve profesyonel harita yorumu olu\u015fturmay\u0131 \u00f6\u011fren.',
    descriptionEn: 'Learn to synthesize all chart layers into a coherent professional interpretation.',
    reward: 20,
  },
];

export const ASTROLOGY_EDUCATION_FREE_LEVELS = 6;

export const ASTROLOGY_EDUCATION_COMPLETION_BONUS = 100;

export const ASTROLOGY_EDUCATION_TOTAL_REWARD =
  ASTROLOGY_EDUCATION_LEVELS.reduce(
    (sum, level) =>
      level.id <= ASTROLOGY_EDUCATION_FREE_LEVELS
        ? sum + level.reward
        : sum,
    0,
  ) + ASTROLOGY_EDUCATION_COMPLETION_BONUS;

export const ASTROLOGY_EDUCATION_ALL_LEVELS_TOTAL_REWARD =
  ASTROLOGY_EDUCATION_LEVELS.reduce(
    (sum, level) => sum + level.reward,
    0,
  ) + ASTROLOGY_EDUCATION_COMPLETION_BONUS;

export const ASTROLOGY_EDUCATION_BADGE = {
  titleTr: 'G\u00f6ky\u00fcz\u00fc \u00c7\u0131ra\u011f\u0131',
  titleEn: 'Sky Apprentice',
};
