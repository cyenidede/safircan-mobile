import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import {
  type PropsWithChildren,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Screen } from '@/components/Screen';
import { colors } from '@/constants/theme';
import { useAuth } from '@/features/auth/AuthProvider';
import {
  getMoonCalendar,
  type MoonCalendarResponse,
} from '@/features/astrology/api/moon-calendar';
import {
  getWeeklyTransits,
  type BeautyTimingDay,
  type WeeklyTransit,
  type WeeklyTransitsResponse,
} from '@/features/astrology/api/weekly-transits';
import {
  resolveCurrentBirthProfile,
  type CurrentBirthInput,
} from '@/features/astrology/birthInputStorage';
import { completeDirectSafirTask } from '@/features/tasks/api';
import { usePalette } from '@/localization';

type ViewState =
  | 'loading'
  | 'profile-missing'
  | 'time-missing'
  | 'error'
  | 'ready';

type TimingStatus =
  | 'uygun'
  | 'dikkat'
  | 'ertele';

type DayGuidance = {
  key: string;
  icon: string;
  title: string;
  status: TimingStatus;
  note: string;
  times: string[];
};

const SUPPORTIVE_ASPECTS = new Set([
  'sextile',
  'trine',
]);

const CHALLENGING_ASPECTS = new Set([
  'square',
  'opposition',
]);

const STATUS_LABELS: Record<
  TimingStatus,
  string
> = {
  uygun: 'UYGUN',
  dikkat: 'DİKKAT',
  ertele: 'ERTELE',
};

const STATUS_COLORS: Record<
  TimingStatus,
  {
    backgroundColor: string;
    color: string;
  }
> = {
  uygun: {
    backgroundColor: '#E7F3E8',
    color: '#39733C',
  },
  dikkat: {
    backgroundColor: '#FFF1D6',
    color: '#995D13',
  },
  ertele: {
    backgroundColor: '#FCE5E5',
    color: '#A33E3E',
  },
};

function istanbulDateKey() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Istanbul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

function turkishTodayLabel() {
  const label = new Intl.DateTimeFormat(
    'tr-TR',
    {
      timeZone: 'Europe/Istanbul',
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    },
  ).format(new Date());

  return label.replace(
    /(^|\s)([a-zçğıöşü])/g,
    (match) =>
      match.toLocaleUpperCase('tr-TR'),
  );
}

const MOON_SIGN_LABELS: Record<string, string> = {
  Aries: 'Koç',
  Taurus: 'Boğa',
  Gemini: 'İkizler',
  Cancer: 'Yengeç',
  Leo: 'Aslan',
  Virgo: 'Başak',
  Libra: 'Terazi',
  Scorpio: 'Akrep',
  Sagittarius: 'Yay',
  Capricorn: 'Oğlak',
  Aquarius: 'Kova',
  Pisces: 'Balık',
};

const MOON_PHASE_LABELS: Record<string, string> = {
  'New Moon': 'Yeni Ay',
  'Waxing Crescent': 'Büyüyen Hilal',
  'First Quarter': 'İlk Dördün',
  'Waxing Gibbous': 'Büyüyen Ay',
  'Full Moon': 'Dolunay',
  'Waning Gibbous': 'Küçülen Ay',
  'Last Quarter': 'Son Dördün',
  'Waning Crescent': 'Küçülen Hilal',
};

type MoonPhaseTone =
  | 'waxing'
  | 'waning'
  | 'neutral';

type AreaConfig = {
  key: string;
  icon: string;
  title: string;
  houses: number[];
  planets: string[];
  moonSupport?: string[];
  moonCaution?: string[];
  phaseSupport?: MoonPhaseTone;
  neutralNote: string;
  supportiveNote: string;
  cautionNote: string;
  postponeNote: string;
};

function moonSignLabel(
  sign: string | null | undefined,
) {
  if (!sign) return null;

  return (
    MOON_SIGN_LABELS[sign] ??
    sign
  );
}

function moonPhaseLabel(
  phase: string | null | undefined,
) {
  if (!phase) return null;

  return (
    MOON_PHASE_LABELS[phase] ??
    phase
  );
}

function moonPhaseTone(
  phase: string | null | undefined,
): MoonPhaseTone {
  const value =
    phase?.toLocaleLowerCase(
      'tr-TR',
    ) ?? '';

  if (
    value.includes('waxing') ||
    value.includes('büyüyen') ||
    value.includes('first quarter') ||
    value.includes('ilk dördün')
  ) {
    return 'waxing';
  }

  if (
    value.includes('waning') ||
    value.includes('küçülen') ||
    value.includes('last quarter') ||
    value.includes('son dördün')
  ) {
    return 'waning';
  }

  return 'neutral';
}

const CURRENT_HAIR_CUT_SIGNS =
  new Set([
    'Taurus',
    'Leo',
    'Virgo',
    'Capricorn',
  ]);

const CURRENT_HAIR_DYE_SIGNS =
  new Set([
    'Taurus',
    'Leo',
    'Libra',
  ]);

const CURRENT_SKIN_CARE_SIGNS =
  new Set([
    'Taurus',
    'Virgo',
    'Libra',
    'Capricorn',
  ]);

function beautyLabelsForMoon(
  sign: string,
  phase: string,
) {
  const labels: string[] = [];

  const waxing =
    moonPhaseTone(phase) ===
    'waxing';

  if (
    waxing &&
    CURRENT_HAIR_CUT_SIGNS.has(
      sign,
    )
  ) {
    labels.push('Saç Kesimi');
  }

  if (
    waxing &&
    CURRENT_HAIR_DYE_SIGNS.has(
      sign,
    )
  ) {
    labels.push('Saç Boyama');
  }

  if (
    CURRENT_SKIN_CARE_SIGNS.has(
      sign,
    )
  ) {
    labels.push('Cilt Bakımı');
  }

  return labels;
}

function transitHour(
  item: WeeklyTransit,
) {
  return item.exactTime
    ? item.exactTime.slice(11, 16)
    : null;
}

function uniqueTimes(
  items: WeeklyTransit[],
) {
  return [
    ...new Set(
      items
        .map(transitHour)
        .filter(
          (value): value is string =>
            Boolean(value),
        ),
    ),
  ];
}

function transitScore(
  item: WeeklyTransit,
) {
  const aspect =
    item.aspectType.toLowerCase();

  const planet =
    item.transitPlanet;

  if (
    aspect === 'trine' ||
    aspect === 'sextile'
  ) {
    if (
      planet === 'Venus' ||
      planet === 'Jupiter'
    ) {
      return 2.5;
    }

    return 2;
  }

  if (
    aspect === 'square' ||
    aspect === 'opposition'
  ) {
    if (
      planet === 'Saturn' ||
      planet === 'Mars' ||
      planet === 'Pluto' ||
      planet === 'Uranus'
    ) {
      return -2.5;
    }

    return -2;
  }

  if (aspect === 'conjunction') {
    if (
      planet === 'Venus' ||
      planet === 'Jupiter'
    ) {
      return 1.5;
    }

    if (
      planet === 'Saturn' ||
      planet === 'Mars' ||
      planet === 'Pluto'
    ) {
      return -1;
    }

    return 0.5;
  }

  return 0;
}

function planetRelevant(
  item: WeeklyTransit,
  planets: string[],
) {
  return (
    planets.includes(
      item.transitPlanet,
    ) ||
    planets.includes(
      item.natalPlanet,
    )
  );
}

function evaluateArea(
  config: AreaConfig,
  transits: WeeklyTransit[],
  moon: BeautyTimingDay | null,
): DayGuidance {
  const relevant =
    transits.filter(
      (item) =>
        item.natalHouse !== null &&
        config.houses.includes(
          item.natalHouse,
        ),
    );

  let score = 0;

  for (const item of relevant) {
    const base =
      transitScore(item);

    const weight =
      planetRelevant(
        item,
        config.planets,
      )
        ? 1.35
        : 1;

    score += base * weight;
  }

  if (
    moon &&
    config.moonSupport?.includes(
      moon.moonSign,
    )
  ) {
    score += 1;
  }

  if (
    moon &&
    config.moonCaution?.includes(
      moon.moonSign,
    )
  ) {
    score -= 1;
  }

  const phase =
    moonPhaseTone(
      moon?.moonPhase,
    );

  if (
    config.phaseSupport &&
    config.phaseSupport !==
      'neutral'
  ) {
    if (
      phase ===
      config.phaseSupport
    ) {
      score += 0.75;
    } else if (
      phase !== 'neutral'
    ) {
      score -= 0.35;
    }
  }

  const challenging =
    relevant.filter(
      (item) =>
        transitScore(item) < 0,
    );

  const supportive =
    relevant.filter(
      (item) =>
        transitScore(item) > 0,
    );

  if (score <= -4) {
    return {
      key: config.key,
      icon: config.icon,
      title: config.title,
      status: 'ertele',
      note: config.postponeNote,
      times:
        uniqueTimes(
          challenging,
        ),
    };
  }

  if (score <= -1.5) {
    return {
      key: config.key,
      icon: config.icon,
      title: config.title,
      status: 'dikkat',
      note: config.cautionNote,
      times:
        uniqueTimes(
          challenging,
        ),
    };
  }

  if (score >= 1.5) {
    return {
      key: config.key,
      icon: config.icon,
      title: config.title,
      status: 'uygun',
      note:
        config.supportiveNote,
      times:
        uniqueTimes(
          supportive,
        ),
    };
  }

  return {
    key: config.key,
    icon: config.icon,
    title: config.title,
    status: 'dikkat',
    note: config.neutralNote,
    times: [],
  };
}

function buildDayGuidance(
  transits: WeeklyTransit[],
  moon: BeautyTimingDay | null,
): DayGuidance[] {
  const labels =
    moon?.labels ?? [];

  const hairCut =
    labels.includes('Saç Kesimi');

  const hairDye =
    labels.includes('Saç Boyama');

  const skinCare =
    labels.includes('Cilt Bakımı');

  const phase =
    moonPhaseTone(
      moon?.moonPhase,
    );

  const hair: DayGuidance = {
    key: 'hair',
    icon: '✂️',
    title:
      'Saç kestirme / saç boyama',
    status:
      hairCut || hairDye
        ? 'uygun'
        : 'dikkat',
    note:
      hairCut && hairDye
        ? 'Ay burcu ve fazı saç kestirme ile saç boyama için destekleyici.'
        : hairCut
          ? 'Ay burcu ve fazı saç kestirmek için destekleyici.'
          : hairDye
            ? 'Ay burcu ve fazı saç boyamak için destekleyici.'
            : phase === 'waning'
              ? 'Ay küçülme fazında. Saçın hızlı uzamasını hedefliyorsan bugün daha temkinli olabilirsin.'
              : 'Saç işlemleri için güçlü bir engel görünmüyor; ancak bugün özel bir destekleyici gösterge de öne çıkmıyor.',
    times: [],
  };

  const skinBase =
    evaluateArea(
      {
        key: 'skin',
        icon: '✨',
        title:
          'Cilt bakımı / güzellik işlemleri',
        houses: [1, 6],
        planets: [
          'Venus',
          'Moon',
          'Sun',
        ],
        moonSupport: [
          'Taurus',
          'Virgo',
          'Libra',
          'Capricorn',
        ],
        neutralNote:
          'Bakım için güçlü bir destek veya engel görünmüyor. Hassas işlemlerde normalden biraz daha dikkatli ilerle.',
        supportiveNote:
          'Ay ve kişisel transitlerin bakım ve güzellik işlemlerini destekliyor.',
        cautionNote:
          'Kişisel transitlerde hassasiyet görünüyor. Yoğun veya geri dönüşü zor işlemlerde dikkatli ol.',
        postponeNote:
          'Bugünün kişisel göstergeleri güçlü işlemleri ertelemeyi destekliyor.',
      },
      transits,
      moon,
    );

  const skin: DayGuidance =
    skinCare &&
    skinBase.status === 'dikkat' &&
    skinBase.times.length === 0
      ? {
          ...skinBase,
          status: 'uygun',
          note:
            'Ay burcu cilt bakımı için destekleyici. Güçlü bir kişisel engel de görünmüyor.',
        }
      : skinCare &&
          skinBase.status === 'uygun'
        ? {
            ...skinBase,
            note:
              'Ay burcu ve kişisel transitlerin cilt bakımı için birlikte destek veriyor.',
          }
        : skinBase;

  const shopping =
    evaluateArea(
      {
        key: 'shopping',
        icon: '🛍️',
        title: 'Alışveriş',
        houses: [2, 8],
        planets: [
          'Venus',
          'Jupiter',
          'Mercury',
        ],
        moonSupport: [
          'Taurus',
          'Virgo',
          'Libra',
          'Capricorn',
        ],
        phaseSupport:
          'waxing',
        neutralNote:
          'Alışveriş için güçlü bir destek görünmüyor. İhtiyaç odaklı kalıp ani harcamalardan kaçın.',
        supportiveNote:
          'Para evlerin ve destekleyici transitler alışveriş için daha rahat bir akış veriyor.',
        cautionNote:
          'Ani veya duygusal harcamalara açık bir zaman. Sepeti tamamlamadan önce tekrar düşün.',
        postponeNote:
          'Büyük ve geri dönüşü zor alışverişleri başka bir güne bırakmak daha iyi olabilir.',
      },
      transits,
      moon,
    );

  const contracts =
    evaluateArea(
      {
        key: 'contracts',
        icon: '✍️',
        title:
          'İmza / sözleşme / resmi iş',
        houses: [3, 7, 10],
        planets: [
          'Mercury',
          'Saturn',
          'Jupiter',
        ],
        moonSupport: [
          'Gemini',
          'Virgo',
          'Libra',
          'Capricorn',
        ],
        neutralNote:
          'Resmi işler için özel bir destek görünmüyor. Belgeleri ve şartları dikkatle kontrol ederek ilerle.',
        supportiveNote:
          'Merkür ve kariyer/iletişim alanındaki kişisel göstergeler resmi işleri destekliyor.',
        cautionNote:
          'İletişim veya şartlarda zorlayıcı bir gösterge var. İmza öncesi ayrıntıları iki kez kontrol et.',
        postponeNote:
          'Birden fazla zorlayıcı gösterge var. Kritik imzaları mümkünse başka bir güne bırak.',
      },
      transits,
      moon,
    );

  const love =
    evaluateArea(
      {
        key: 'love',
        icon: '❤️',
        title:
          'Aşk / buluşma / ilişki konuşması',
        houses: [5, 7],
        planets: [
          'Venus',
          'Moon',
          'Mars',
        ],
        moonSupport: [
          'Taurus',
          'Cancer',
          'Leo',
          'Libra',
          'Pisces',
        ],
        phaseSupport:
          'waxing',
        neutralNote:
          'Aşk ve ilişki alanında güçlü bir destek görünmüyor. Konuşmalarda beklentiyi yükseltmeden ilerle.',
        supportiveNote:
          'Venüs, Ay veya ilişki evlerini destekleyen kişisel göstergeler yakınlaşmayı kolaylaştırıyor.',
        cautionNote:
          'Duygusal tepkiler büyüyebilir. Önemli konuşmalarda tonu yumuşak tut.',
        postponeNote:
          'İlişki alanında birden fazla zorlayıcı gösterge var. Keskin kararları ertelemek daha iyi olabilir.',
      },
      transits,
      moon,
    );

  const money =
    evaluateArea(
      {
        key: 'money',
        icon: '💰',
        title:
          'Para / ödeme / yatırım',
        houses: [2, 8],
        planets: [
          'Venus',
          'Jupiter',
          'Saturn',
        ],
        moonSupport: [
          'Taurus',
          'Virgo',
          'Capricorn',
        ],
        neutralNote:
          'Para alanında güçlü bir destek görünmüyor. Büyük kararlar yerine rutin ödeme ve planlamalara odaklan.',
        supportiveNote:
          'Para evleri ve destekleyici gezegen göstergeleri maddi planlamayı destekliyor.',
        cautionNote:
          'Maddi kararlarda acele etme. Özellikle riskli harcama ve yatırımları tekrar değerlendir.',
        postponeNote:
          'Finans alanında güçlü zorlayıcı göstergeler var. Büyük riskleri mümkünse ertele.',
      },
      transits,
      moon,
    );

  const home =
    evaluateArea(
      {
        key: 'home',
        icon: '🏠',
        title:
          'Ev temizliği / düzenleme',
        houses: [4],
        planets: [
          'Moon',
          'Venus',
          'Saturn',
        ],
        moonSupport: [
          'Cancer',
          'Virgo',
          'Taurus',
        ],
        phaseSupport:
          'waning',
        neutralNote:
          'Ev ve düzenleme alanında özel bir destek görünmüyor. Küçük ve rutin işlerle ilerlemek daha uygun.',
        supportiveNote:
          'Ay ve ev alanındaki göstergeler toparlama, temizlik ve düzenlemeyi destekliyor.',
        cautionNote:
          'Ev ve aile alanında hassasiyet var. Küçük işlerle ilerlemek daha iyi olabilir.',
        postponeNote:
          'Büyük ev değişiklikleri veya önemli aile kararlarını başka bir güne bırak.',
      },
      transits,
      moon,
    );

  const rest =
    evaluateArea(
      {
        key: 'rest',
        icon: '🧘',
        title:
          'Dinlenme / arınma / meditasyon',
        houses: [12],
        planets: [
          'Moon',
          'Neptune',
          'Saturn',
        ],
        moonSupport: [
          'Cancer',
          'Scorpio',
          'Pisces',
        ],
        phaseSupport:
          'waning',
        neutralNote:
          'Dinlenme için belirgin bir astrolojik vurgu yok. Bedeninin ve zihninin ihtiyacına göre hareket et.',
        supportiveNote:
          'Ay fazı ve iç dünya göstergeleri dinlenme, bırakma ve meditasyonu güçlü biçimde destekliyor.',
        cautionNote:
          'Zihinsel ve duygusal yük artabilir. Programını hafifletmek iyi gelebilir.',
        postponeNote:
          'Enerjiyi dışarı zorlamak yerine geri çekilip dinlenmeye öncelik vermek daha doğru.',
      },
      transits,
      moon,
    );

  const sport =
    evaluateArea(
      {
        key: 'sport',
        icon: '🏃',
        title:
          'Spor / diyete başlama',
        houses: [1, 6],
        planets: [
          'Mars',
          'Sun',
          'Jupiter',
        ],
        moonSupport: [
          'Aries',
          'Leo',
          'Sagittarius',
          'Virgo',
        ],
        phaseSupport:
          'waxing',
        neutralNote:
          'Spor için güçlü bir destek görünmüyor. Aşırıya kaçmadan mevcut rutinini sürdür.',
        supportiveNote:
          'Mars, Güneş ve sağlık alanındaki göstergeler hareket ve yeni rutinleri destekliyor.',
        cautionNote:
          'Enerji yüksek ama dengesiz olabilir. Aşırı yüklenmeden ilerle.',
        postponeNote:
          'Zorlayıcı göstergeler sakatlanma veya aşırı yüklenme riskini artırabilir. Hafif program seç.',
      },
      transits,
      moon,
    );

  const travel =
    evaluateArea(
      {
        key: 'travel',
        icon: '✈️',
        title:
          'Seyahat / yolculuk',
        houses: [3, 9],
        planets: [
          'Mercury',
          'Jupiter',
          'Uranus',
        ],
        moonSupport: [
          'Gemini',
          'Sagittarius',
          'Aquarius',
        ],
        neutralNote:
          'Seyahat için özel bir destek görünmüyor. Saat, rota ve rezervasyon detaylarını kontrol et.',
        supportiveNote:
          'Merkür, Jüpiter veya seyahat evlerindeki destekleyici göstergeler hareketi kolaylaştırıyor.',
        cautionNote:
          'Saat, rezervasyon, trafik ve ulaşım ayrıntılarını iki kez kontrol et.',
        postponeNote:
          'Birden fazla zorlayıcı gösterge var. Zorunlu olmayan karmaşık yolculukları ertelemek daha iyi.',
      },
      transits,
      moon,
    );

  const interview =
    evaluateArea(
      {
        key: 'interview',
        icon: '💼',
        title:
          'Önemli görüşme / iş başvurusu',
        houses: [3, 10],
        planets: [
          'Mercury',
          'Sun',
          'Jupiter',
          'Saturn',
        ],
        moonSupport: [
          'Gemini',
          'Virgo',
          'Leo',
          'Capricorn',
        ],
        phaseSupport:
          'waxing',
        neutralNote:
          'Görüşme ve başvurular için güçlü bir destek görünmüyor. Hazırlığını sağlam tutarak ilerle.',
        supportiveNote:
          'İletişim ve kariyer göstergelerin kendini ortaya koymanı destekliyor.',
        cautionNote:
          'İfade ve otorite alanında gerilim olabilir. Hazırlıklı ve net konuş.',
        postponeNote:
          'Kritik görüşmeler için zorlayıcı göstergeler yoğun. Mümkünse daha uygun zamana al.',
      },
      transits,
      moon,
    );

  const challenging =
    transits.filter(
      (item) =>
        transitScore(item) < 0,
    );

  const avoidTimes =
    uniqueTimes(
      challenging,
    );

  const attention: DayGuidance = {
    key: 'attention',
    icon: '⚠️',
    title:
      'Günün dikkat saatleri',
    status:
      challenging.length >= 2
        ? 'ertele'
        : challenging.length === 1
          ? 'dikkat'
          : 'uygun',
    note:
      avoidTimes.length > 0
        ? `Bugünün kişisel zorlayıcı açıları özellikle ${avoidTimes.join(
            ', ',
          )} çevresinde güçleniyor. Bu saatlerde acele karar verme.`
        : 'Bugün özellikle kaçınman gereken güçlü bir kişisel zorlayıcı saat görünmüyor.',
    times: avoidTimes,
  };

  return [
    hair,
    skin,
    shopping,
    contracts,
    love,
    money,
    home,
    rest,
    sport,
    travel,
    interview,
    attention,
  ];
}
export default function AstroCalendarScreen() {
  const palette = usePalette();
  const {
    loading: authLoading,
    session,
  } = useAuth();

  const [state, setState] =
    useState<ViewState>('loading');

  const [profile, setProfile] =
    useState<CurrentBirthInput | null>(
      null,
    );

  const [result, setResult] =
    useState<WeeklyTransitsResponse | null>(
      null,
    );

  const [moonNow, setMoonNow] =
    useState<
      MoonCalendarResponse[
        'calendar'
      ]['today'] | null
    >(null);

  const requestIdRef = useRef(0);

  const load = useCallback(async () => {
    if (authLoading) return;

    const requestId =
      ++requestIdRef.current;

    setState('loading');
    setResult(null);
    setMoonNow(null);

    try {
      const nextProfile =
        await resolveCurrentBirthProfile(
          session?.access_token,
        );

      if (
        requestId !==
        requestIdRef.current
      ) {
        return;
      }

      setProfile(nextProfile);

      if (
        !nextProfile?.birth_date ||
        !nextProfile.birth_place
      ) {
        setState('profile-missing');
        return;
      }

      if (
        nextProfile.birth_time_unknown ||
        !nextProfile.birth_time
      ) {
        setState('time-missing');
        return;
      }

      const currentMonth =
        istanbulDateKey().slice(
          0,
          7,
        );

      const [
        response,
        moonResponse,
      ] = await Promise.all([
        getWeeklyTransits(
          nextProfile,
        ),
        getMoonCalendar(
          currentMonth,
        ),
      ]);

      if (
        requestId !==
        requestIdRef.current
      ) {
        return;
      }

      setResult(response);
      setMoonNow(
        moonResponse.calendar.today,
      );
      setState('ready');

      if (session?.access_token) {
        void completeDirectSafirTask(
          session.access_token,
          'astro_calendar_check',
        ).catch(() => undefined);
      }
    } catch {
      if (
        requestId !==
        requestIdRef.current
      ) {
        return;
      }

      setState('error');
    }
  }, [
    authLoading,
    session?.access_token,
  ]);

  useEffect(() => {
    void load();

    return () => {
      requestIdRef.current += 1;
    };
  }, [load]);

  const todayKey =
    istanbulDateKey();

  const selectedTransits =
    useMemo(
      () =>
        (result?.transits ?? []).filter(
          (item) =>
            item.exactTime?.slice(
              0,
              10,
            ) === todayKey,
        ),
      [
        result?.transits,
        todayKey,
      ],
    );

  const todayMoon =
    useMemo<
      BeautyTimingDay | null
    >(() => {
      if (!moonNow) {
        return null;
      }

      return {
        date: todayKey,
        moonSign: moonNow.sign,
        moonPhase: moonNow.phase,
        illumination:
          moonNow.illumination,
        labels:
          beautyLabelsForMoon(
            moonNow.sign,
            moonNow.phase,
          ),
      };
    }, [
      moonNow,
      todayKey,
    ]);

  const guidance =
    useMemo(
      () =>
        buildDayGuidance(
          selectedTransits,
          todayMoon,
        ),
      [
        selectedTransits,
        todayMoon,
      ],
    );

  return (
    <Screen>
      <View style={styles.topRow}>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.back()}
          style={[
            styles.backButton,
            {
              backgroundColor:
                palette.sapphireSoft,
            },
          ]}>
          <Ionicons
            name="chevron-back"
            size={23}
            color={palette.sapphire}
          />
        </Pressable>

        <View style={styles.heading}>
          <Text style={styles.eyebrow}>
            GÜNLÜK ZAMANLAMA
          </Text>

          <Text
            style={[
              styles.title,
              { color: palette.navy },
            ]}>
            Kişisel Astroloji Takvimi
          </Text>
        </View>
      </View>

      <Text
        style={[
          styles.description,
          { color: palette.muted },
        ]}>
        Saç, bakım, alışveriş, aşk,
        para, seyahat ve önemli
        kararlar için bugünün
        astrolojik zamanlamasını gör.
      </Text>

      <View
        style={[
          styles.dateCard,
          {
            backgroundColor:
              palette.sapphireSoft,
            borderColor:
              palette.border,
          },
        ]}>
        <Ionicons
          name="calendar-outline"
          size={22}
          color={palette.sapphire}
        />

        <View style={styles.dateCopy}>
          <Text
            style={[
              styles.dateText,
              { color: palette.navy },
            ]}>
            {turkishTodayLabel()}
          </Text>

          {todayMoon ? (
            <Text
              style={[
                styles.moonText,
                { color: palette.muted },
              ]}>
              Ay: {moonSignLabel(todayMoon.moonSign)}
              {' · '}
              {moonPhaseLabel(todayMoon.moonPhase)}
              {' · '}
              %{Math.round(todayMoon.illumination)}
            </Text>
          ) : null}
        </View>
      </View>

      {state === 'loading' ? (
        <StateCard>
          <ActivityIndicator
            color={colors.sapphire}
            size="large"
          />
          <Text
            style={[
              styles.stateTitle,
              { color: palette.navy },
            ]}>
            Bugünün kişisel
            zamanlaması hazırlanıyor…
          </Text>
        </StateCard>
      ) : null}

      {state ===
      'profile-missing' ? (
        <StateCard>
          <Text
            style={[
              styles.stateTitle,
              { color: palette.navy },
            ]}>
            Kişisel takvimin için doğum
            bilgilerini kaydetmen
            gerekiyor.
          </Text>
        </StateCard>
      ) : null}

      {state === 'time-missing' ? (
        <StateCard>
          <Text
            style={[
              styles.stateTitle,
              { color: palette.navy },
            ]}>
            Kişisel takvimin için doğum
            saatine ihtiyaç var.
          </Text>
        </StateCard>
      ) : null}

      {state === 'error' ? (
        <StateCard>
          <Text
            style={[
              styles.stateTitle,
              { color: palette.navy },
            ]}>
            Bugünün kişisel zamanlaması
            şu anda hazırlanamadı.
          </Text>

          <Pressable
            accessibilityRole="button"
            onPress={() => void load()}
            style={styles.retryButton}>
            <Text
              style={styles.retryText}>
              TEKRAR DENE
            </Text>
          </Pressable>
        </StateCard>
      ) : null}

      {state === 'ready' ? (
        <View style={styles.guidanceList}>
          {guidance.map((item) => {
            const statusColors =
              STATUS_COLORS[
                item.status
              ];

            return (
              <View
                key={item.key}
                style={[
                  styles.guidanceCard,
                  {
                    backgroundColor:
                      palette.surface,
                    borderColor:
                      palette.border,
                  },
                ]}>
                <View
                  style={
                    styles.guidanceHeader
                  }>
                  <Text
                    style={
                      styles.guidanceIcon
                    }>
                    {item.icon}
                  </Text>

                  <Text
                    style={[
                      styles.guidanceTitle,
                      {
                        color:
                          palette.navy,
                      },
                    ]}>
                    {item.title}
                  </Text>

                  <View
                    style={[
                      styles.guidanceStatus,
                      {
                        backgroundColor:
                          statusColors.backgroundColor,
                      },
                    ]}>
                    <Text
                      style={[
                        styles.guidanceStatusText,
                        {
                          color:
                            statusColors.color,
                        },
                      ]}>
                      {
                        item.key === 'attention' &&
                        item.status === 'uygun'
                          ? 'YOK'
                          : STATUS_LABELS[
                              item.status
                            ]
                      }
                    </Text>
                  </View>
                </View>

                <Text
                  style={[
                    styles.guidanceNote,
                    {
                      color:
                        palette.muted,
                    },
                  ]}>
                  {item.note}
                </Text>

                {item.times.length >
                  0 &&
                item.key !==
                  'attention' ? (
                  <Text
                    style={
                      styles.guidanceTime
                    }>
                    Öne çıkan saat:{' '}
                    {item.times.join(', ')}
                  </Text>
                ) : null}
              </View>
            );
          })}

          {profile?.birth_time_source ===
          'rectification' ? (
            <Text
              style={[
                styles.profileNote,
                {
                  color:
                    palette.muted,
                },
              ]}>
              Rektifikasyonla bulunan
              doğum saatin kullanıldı.
            </Text>
          ) : null}
        </View>
      ) : null}
    </Screen>
  );
}

function StateCard({
  children,
}: PropsWithChildren) {
  const palette = usePalette();

  return (
    <View
      style={[
        styles.stateCard,
        {
          backgroundColor:
            palette.surface,
          borderColor:
            palette.border,
        },
      ]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  topRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
  },

  backButton: {
    alignItems: 'center',
    borderRadius: 20,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },

  heading: {
    flex: 1,
    gap: 3,
  },

  eyebrow: {
    color: colors.sapphire,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.9,
  },

  title: {
    fontSize: 25,
    fontWeight: '900',
    lineHeight: 31,
  },

  description: {
    fontSize: 15,
    lineHeight: 22,
  },

  dateCard: {
    alignItems: 'center',
    borderRadius: 17,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 15,
    paddingVertical: 13,
  },

  dateCopy: {
    flex: 1,
    gap: 3,
  },

  dateText: {
    fontSize: 16,
    fontWeight: '900',
  },

  moonText: {
    fontSize: 12,
    fontWeight: '700',
  },

  stateCard: {
    alignItems: 'center',
    borderRadius: 22,
    borderWidth: 1,
    gap: 14,
    padding: 20,
  },

  stateTitle: {
    fontSize: 17,
    fontWeight: '800',
    lineHeight: 24,
    textAlign: 'center',
  },

  retryButton: {
    alignItems: 'center',
    backgroundColor:
      colors.sapphire,
    borderRadius: 14,
    justifyContent: 'center',
    minHeight: 48,
    paddingHorizontal: 18,
  },

  retryText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '900',
  },

  guidanceList: {
    gap: 10,
  },

  guidanceCard: {
    borderRadius: 17,
    borderWidth: 1,
    gap: 8,
    padding: 14,
  },

  guidanceHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 9,
  },

  guidanceIcon: {
    fontSize: 20,
    width: 27,
  },

  guidanceTitle: {
    flex: 1,
    fontSize: 15,
    fontWeight: '800',
    lineHeight: 20,
  },

  guidanceStatus: {
    borderRadius: 99,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },

  guidanceStatusText: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.4,
  },

  guidanceNote: {
    fontSize: 13,
    lineHeight: 19,
    paddingLeft: 36,
  },

  guidanceTime: {
    color: colors.sapphire,
    fontSize: 12,
    fontWeight: '800',
    paddingLeft: 36,
  },

  profileNote: {
    fontSize: 12,
    lineHeight: 18,
    paddingTop: 4,
  },
});