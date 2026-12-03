import DateTimePicker, {
  type DateTimePickerEvent,
} from '@react-native-community/datetimepicker';
import Ionicons from '@expo/vector-icons/Ionicons';
import * as ImagePicker from 'expo-image-picker';
import { randomUUID } from 'expo-crypto';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';

import { Screen } from '@/components/Screen';
import { colors } from '@/constants/theme';
import { useAuth } from '@/features/auth/AuthProvider';
import {
  saveAuthenticatedBirthProfile,
} from '@/features/astrology/api/birth-profile';
import {
  resolveCurrentBirthProfile,
  saveCurrentBirthInput,
} from '@/features/astrology/birthInputStorage';
import {
  getCustomerProfile,
  saveCustomerProfile,
  type CustomerProfile,
} from '@/features/profile/api/customer-profile';
import { getSocialHome, saveSocialPhoto } from '@/features/social/api';
import { usePalette } from '@/localization';

type PickerMode =
  | 'date'
  | 'time'
  | null;

type Interest =
  CustomerProfile['interests'][number];

type ChoiceOption<T extends string> = {
  value: T;
  label: string;
};

const GENDER_OPTIONS: ChoiceOption<
  NonNullable<CustomerProfile['gender']>
>[] = [
  { value: 'female', label: 'Kadın' },
  { value: 'male', label: 'Erkek' },
  { value: 'other', label: 'Diğer' },
  {
    value: 'prefer_not_to_say',
    label: 'Belirtmek istemiyorum',
  },
];

const RELATIONSHIP_OPTIONS: ChoiceOption<
  NonNullable<
    CustomerProfile['relationship_status']
  >
>[] = [
  { value: 'married', label: 'Evli' },
  {
    value: 'in_relationship',
    label: 'İlişkisi var',
  },
  {
    value: 'single',
    label: 'İlişkisi yok',
  },
  { value: 'engaged', label: 'Nişanlı' },
  {
    value: 'flirting',
    label: 'Flört ediyor',
  },
  { value: 'divorced', label: 'Boşanmış' },
  {
    value: 'separated',
    label: 'İlişkiden ayrılmış',
  },
  {
    value: 'widowed',
    label: 'Eşini kaybetmiş',
  },
  {
    value: 'complicated',
    label: 'Karmaşık',
  },
  { value: 'platonic', label: 'Platonik' },
  {
    value: 'prefer_not_to_say',
    label: 'Belirtmek istemiyorum',
  },
];

const CHILDREN_OPTIONS: ChoiceOption<
  NonNullable<
    CustomerProfile['children_status']
  >
>[] = [
  {
    value: 'no_children',
    label: 'Çocuğu yok',
  },
  {
    value: 'has_children',
    label: 'Çocuğu var',
  },
  {
    value: 'prefer_not_to_say',
    label: 'Belirtmek istemiyorum',
  },
];

const EMPLOYMENT_OPTIONS: ChoiceOption<
  NonNullable<
    CustomerProfile['employment_status']
  >
>[] = [
  {
    value: 'self_employed',
    label: 'Kendi işi',
  },
  { value: 'employed', label: 'Çalışıyor' },
  {
    value: 'unemployed',
    label: 'Çalışmıyor',
  },
  {
    value: 'job_seeking',
    label: 'İş arıyor',
  },
  { value: 'student', label: 'Öğrenci' },
  { value: 'retired', label: 'Emekli' },
];

const EDUCATION_OPTIONS: ChoiceOption<
  NonNullable<
    CustomerProfile['education_status']
  >
>[] = [
  {
    value: 'high_school',
    label: 'Lise',
  },
  {
    value: 'associate',
    label: 'Ön lisans',
  },
  {
    value: 'university',
    label: 'Üniversite',
  },
  {
    value: 'masters',
    label: 'Yüksek lisans',
  },
  {
    value: 'doctorate',
    label: 'Doktora',
  },
  {
    value: 'prefer_not_to_say',
    label: 'Belirtmek istemiyorum',
  },
];

const INTEREST_OPTIONS: ChoiceOption<
  Interest
>[] = [
  {
    value: 'astrology',
    label: 'Astroloji',
  },
  { value: 'tarot', label: 'Tarot' },
  {
    value: 'coffee_reading',
    label: 'Kahve Falı',
  },
  {
    value: 'katina',
    label: 'Katina',
  },
  {
    value: 'water_reading',
    label: 'Su Falı',
  },
  {
    value: 'playing_cards',
    label: 'İskambil',
  },
  {
    value: 'relationships',
    label: 'İlişkiler',
  },
  { value: 'career', label: 'Kariyer' },
  { value: 'money', label: 'Para' },
  {
    value: 'personal_development',
    label: 'Kişisel Gelişim',
  },
];

const SUPPORT_OPTIONS: ChoiceOption<
  NonNullable<
    CustomerProfile['support_focus']
  >
>[] = [
  { value: 'love', label: 'Aşk' },
  { value: 'marriage', label: 'Evlilik' },
  {
    value: 'ex_relationship',
    label: 'Eski İlişki',
  },
  { value: 'career', label: 'Kariyer' },
  { value: 'money', label: 'Para' },
  { value: 'family', label: 'Aile' },
  { value: 'education', label: 'Eğitim' },
  {
    value: 'relocation',
    label: 'Taşınma',
  },
  {
    value: 'general_future',
    label: 'Genel Gelecek',
  },
];

export default function ProfileEditScreen() {
  const palette = usePalette();
  const { session } = useAuth();

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [photoUrl, setPhotoUrl] =
    useState<string | null>(null);

  const [photoSaving, setPhotoSaving] =
    useState(false);

  const [picker, setPicker] =
    useState<PickerMode>(null);

  const [firstName, setFirstName] =
    useState('');

  const [lastName, setLastName] =
    useState('');

  const [birthDate, setBirthDate] =
    useState<Date | null>(null);

  const [birthTime, setBirthTime] =
    useState<Date | null>(null);

  const [
    unknownBirthTime,
    setUnknownBirthTime,
  ] = useState(false);

  const [birthPlace, setBirthPlace] =
    useState('');

  const [email, setEmail] =
    useState('');

  const [gender, setGender] =
    useState<CustomerProfile['gender']>(
      null,
    );

  const [currentCity, setCurrentCity] =
    useState('');

  const [phone, setPhone] =
    useState('');

  const [
    relationshipStatus,
    setRelationshipStatus,
  ] = useState<
    CustomerProfile['relationship_status']
  >(null);

  const [
    childrenStatus,
    setChildrenStatus,
  ] = useState<
    CustomerProfile['children_status']
  >(null);

  const [
    employmentStatus,
    setEmploymentStatus,
  ] = useState<
    CustomerProfile['employment_status']
  >(null);

  const [
    professionSector,
    setProfessionSector,
  ] = useState('');

  const [
    educationStatus,
    setEducationStatus,
  ] = useState<
    CustomerProfile['education_status']
  >(null);

  const [interests, setInterests] =
    useState<Interest[]>([]);

  const [
    supportFocus,
    setSupportFocus,
  ] = useState<
    CustomerProfile['support_focus']
  >(null);

  useEffect(() => {
    let active = true;

    const load = async () => {
      const token =
        session?.access_token;

      if (!token) {
        if (active) {
          setLoading(false);
        }
        return;
      }

      const [
        birthProfile,
        customerResult,
      ] = await Promise.all([
        resolveCurrentBirthProfile(
          token,
        ),
        getCustomerProfile(token)
          .catch(() => ({
            profile: null,
            email:
              session.user.email ??
              null,
          })),
      ]);

      if (!active) return;

      const socialResult =
        await getSocialHome(token)
          .catch(() => null);

      if (!active) return;

      setPhotoUrl(
        socialResult?.profile?.photoUrl ??
          null,
      );

      if (birthProfile) {
        setFirstName(
          birthProfile.first_name ?? '',
        );

        setLastName(
          birthProfile.last_name ?? '',
        );

        setBirthDate(
          parseDate(
            birthProfile.birth_date,
          ),
        );

        setBirthTime(
          birthProfile.birth_time
            ? parseTime(
                birthProfile.birth_time,
              )
            : null,
        );

        setUnknownBirthTime(
          birthProfile.birth_time_unknown,
        );

        setBirthPlace(
          birthProfile.birth_place,
        );
      }

      const customer =
        customerResult.profile;

      setEmail(
        customerResult.email ??
          session.user.email ??
          '',
      );

      if (customer) {
        setGender(customer.gender);

        setCurrentCity(
          customer.current_city ?? '',
        );

        setPhone(
          customer.phone ?? '',
        );

        setRelationshipStatus(
          customer.relationship_status,
        );

        setChildrenStatus(
          customer.children_status,
        );

        setEmploymentStatus(
          customer.employment_status,
        );

        setProfessionSector(
          customer.profession_sector ??
            '',
        );

        setEducationStatus(
          customer.education_status,
        );

        setInterests(
          customer.interests ?? [],
        );

        setSupportFocus(
          customer.support_focus,
        );
      }

      setLoading(false);
    };

    void load();

    return () => {
      active = false;
    };
  }, [
    session?.access_token,
    session?.user.email,
  ]);

  const onPickerChange = (
    event: DateTimePickerEvent,
    value?: Date,
  ) => {
    if (Platform.OS === 'android') {
      setPicker(null);
    }

    if (
      event.type === 'dismissed' ||
      !value ||
      !picker
    ) {
      return;
    }

    if (picker === 'date') {
      setBirthDate(value);
    } else {
      setBirthTime(value);
    }
  };

  const toggleInterest = (
    value: Interest,
  ) => {
    setInterests((current) =>
      current.includes(value)
        ? current.filter(
            (item) => item !== value,
          )
        : [...current, value],
    );
  };


  const choosePhoto = async () => {
    const token =
      session?.access_token;

    const userId =
      session?.user.id;

    if (
      !token ||
      !userId ||
      photoSaving
    ) {
      return;
    }

    const permission =
      await ImagePicker
        .requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        'Fotoğraf İzni',
        'Profil fotoğrafı seçebilmek için galeri izni gerekiyor.',
      );
      return;
    }

    const result =
      await ImagePicker
        .launchImageLibraryAsync({
          mediaTypes: ['images'],
          allowsEditing: true,
          aspect: [1, 1],
          quality: 0.82,
          base64: true,
        });

    if (result.canceled) return;

    const asset = result.assets[0];

    if (
      asset.fileSize &&
      asset.fileSize > 5 * 1024 * 1024
    ) {
      Alert.alert(
        'Fotoğraf Çok Büyük',
        'En fazla 5 MB boyutunda bir fotoğraf seç.',
      );
      return;
    }

    const mime =
      asset.mimeType ??
      'image/jpeg';

    if (
      ![
        'image/jpeg',
        'image/png',
        'image/webp',
      ].includes(mime)
    ) {
      Alert.alert(
        'Desteklenmeyen Fotoğraf',
        'JPG, PNG veya WEBP formatında bir fotoğraf seç.',
      );
      return;
    }

    setPhotoSaving(true);

    try {
      const extension =
        mime === 'image/png'
          ? 'png'
          : mime === 'image/webp'
            ? 'webp'
            : 'jpg';

      const storagePath =
        `${userId}/${randomUUID()}.${extension}`;

      if (!asset.base64) {
        throw new Error(
          'photo-base64',
        );
      }

      const binary =
        atob(asset.base64);

      const bytes =
        new Uint8Array(
          binary.length,
        );

      for (
        let index = 0;
        index < binary.length;
        index += 1
      ) {
        bytes[index] =
          binary.charCodeAt(index);
      }

      const supabaseUrl =
        process.env
          .EXPO_PUBLIC_SUPABASE_URL
          ?.trim();

      const supabaseKey =
        process.env
          .EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY
          ?.trim();

      if (
        !supabaseUrl ||
        !supabaseKey
      ) {
        throw new Error(
          'supabase-config',
        );
      }

      const encodedPath =
        storagePath
          .split('/')
          .map((part) =>
            encodeURIComponent(part),
          )
          .join('/');

      const uploadResponse =
        await fetch(
          `${supabaseUrl}/storage/v1/object/social-profile-photos/${encodedPath}`,
          {
            method: 'POST',
            headers: {
              Authorization:
                `Bearer ${token}`,
              apikey:
                supabaseKey,
              'Content-Type':
                mime,
              'x-upsert':
                'false',
            },
            body:
              bytes.buffer,
          },
        );

      if (!uploadResponse.ok) {
        const uploadMessage =
          await uploadResponse
            .text()
            .catch(() => '');

        if (__DEV__) {
          console.log(
            '[profile-photo-upload]',
            uploadResponse.status,
            uploadMessage,
          );
        }

        throw new Error(
          `photo-upload-${uploadResponse.status}`,
        );
      }

      await saveSocialPhoto(
        token,
        storagePath,
      );

      const social =
        await getSocialHome(
          token,
        );

      setPhotoUrl(
        social.profile.photoUrl ??
          null,
      );
    } catch {
      Alert.alert(
        'Fotoğraf Kaydedilemedi',
        'Fotoğraf şu anda kaydedilemedi. Tekrar deneyebilirsin.',
      );
    } finally {
      setPhotoSaving(false);
    }
  };
  const save = async () => {
    const token =
      session?.access_token;

    if (saving || !token) return;

    if (!firstName.trim()) {
      Alert.alert(
        'Eksik Bilgi',
        'Ad alanını doldur.',
      );
      return;
    }

    if (!lastName.trim()) {
      Alert.alert(
        'Eksik Bilgi',
        'Soyad alanını doldur.',
      );
      return;
    }

    if (!birthDate) {
      Alert.alert(
        'Eksik Bilgi',
        'Doğum tarihini seç.',
      );
      return;
    }

    if (
      !unknownBirthTime &&
      !birthTime
    ) {
      Alert.alert(
        'Eksik Bilgi',
        'Doğum saatini seç.',
      );
      return;
    }

    if (!birthPlace.trim()) {
      Alert.alert(
        'Eksik Bilgi',
        'Doğum şehrini yaz.',
      );
      return;
    }

    setSaving(true);

    try {
      const birthDateValue =
        formatDate(birthDate);

      const birthTimeValue =
        unknownBirthTime ||
        !birthTime
          ? null
          : formatTime(birthTime);

      const savedBirth =
        await saveAuthenticatedBirthProfile(
          token,
          {
            first_name:
              firstName.trim(),

            last_name:
              lastName.trim(),

            birth_date:
              birthDateValue,

            birth_time:
              birthTimeValue,

            birth_time_unknown:
              unknownBirthTime,

            birth_place:
              birthPlace.trim(),
          },
        );

      await saveCurrentBirthInput({
        birth_date:
          savedBirth.birth_date,

        birth_time:
          savedBirth.birth_time_unknown
            ? null
            : savedBirth.birth_time
                ?.slice(0, 5) ??
              null,

        birth_time_unknown:
          savedBirth.birth_time_unknown,

        birthTimeKnown:
          !savedBirth.birth_time_unknown,

        birth_place:
          savedBirth.birth_place,
      });

      await saveCustomerProfile(
        token,
        {
          gender,

          current_city:
            currentCity.trim() ||
            null,

          phone:
            phone.trim() ||
            null,

          relationship_status:
            relationshipStatus,

          children_status:
            childrenStatus,

          employment_status:
            employmentStatus,

          profession_sector:
            professionSector.trim() ||
            null,

          education_status:
            educationStatus,

          interests,

          support_focus:
            supportFocus,
        },
      );

      router.back();
    } catch (error) {
      console.log(
        '[profile-edit-save]',
        error,
      );

      Alert.alert(
        'Kaydedilemedi',
        'Profil bilgileri şu anda kaydedilemedi. Tekrar deneyebilirsin.',
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Screen scroll={false}>
        <View style={styles.loading}>
          <ActivityIndicator
            size="large"
            color={palette.sapphire}
          />
        </View>
      </Screen>
    );
  }

  return (
    <Screen bottomPadding={36}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.back()}
          style={[
            styles.backButton,
            {
              backgroundColor:
                palette.surface,
              borderColor:
                palette.border,
            },
          ]}>
          <Ionicons
            name="chevron-back"
            size={24}
            color={palette.navy}
          />
        </Pressable>

        <View style={styles.headerText}>
          <Text
            style={[
              styles.title,
              { color: palette.navy },
            ]}>
            Profili Düzenle
          </Text>

          <Text
            style={[
              styles.subtitle,
              { color: palette.muted },
            ]}>
            Seni daha iyi tanımamız için bilgilerini güncelle.
          </Text>
        </View>
      </View>

      <Section
        number="1"
        title="Kişisel Bilgiler"
        description="Temel profil ve iletişim bilgilerin.">

        <View
          style={{
            alignItems: 'center',
            marginBottom: 8,
          }}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Profil fotoğrafını değiştir"
            disabled={photoSaving}
            onPress={() =>
              void choosePhoto()
            }
            style={({ pressed }) => [
              {
                alignItems: 'center',
                backgroundColor:
                  palette.sapphireSoft,
                borderRadius: 48,
                height: 96,
                justifyContent:
                  'center',
                overflow: 'hidden',
                position: 'relative',
                width: 96,
              },
              pressed &&
                styles.pressed,
            ]}>
            {photoUrl ? (
              <Image
                source={{
                  uri: photoUrl,
                }}
                style={{
                  height: '100%',
                  width: '100%',
                }}
              />
            ) : (
              <Ionicons
                color={
                  palette.sapphire
                }
                name="person-outline"
                size={38}
              />
            )}

            <View
              style={{
                alignItems: 'center',
                backgroundColor:
                  palette.sapphire,
                borderRadius: 16,
                bottom: 2,
                height: 32,
                justifyContent:
                  'center',
                position: 'absolute',
                right: 2,
                width: 32,
              }}>
              {photoSaving ? (
                <ActivityIndicator
                  color={colors.white}
                  size="small"
                />
              ) : (
                <Ionicons
                  color={colors.white}
                  name="camera-outline"
                  size={17}
                />
              )}
            </View>
          </Pressable>

          <Text
            style={{
              color: palette.navy,
              fontSize: 15,
              fontWeight: '800',
              marginTop: 9,
            }}>
            Profil Fotoğrafı
          </Text>

          <Text
            style={{
              color: palette.muted,
              fontSize: 12,
              marginTop: 2,
            }}>
            Değiştirmek için fotoğrafa dokun.
          </Text>
        </View>
        <Field
          label="Ad"
          value={firstName}
          onChangeText={setFirstName}
        />

        <Field
          label="Soyad"
          value={lastName}
          onChangeText={setLastName}
        />

        <ChoiceGroup
          label="Cinsiyet"
          value={gender}
          options={GENDER_OPTIONS}
          onChange={setGender}
        />

        <Field
          label="Yaşadığı Şehir"
          value={currentCity}
          onChangeText={setCurrentCity}
          placeholder="Örn. Denizli"
        />

        <Field
          label="Telefon Numarası"
          value={phone}
          onChangeText={setPhone}
          placeholder="+90 5..."
          keyboardType="phone-pad"
          autoCapitalize="none"
        />

        <Field
          label="E-posta"
          value={email}
          editable={false}
          helper="E-posta hesabına bağlıdır ve buradan değiştirilemez."
          autoCapitalize="none"
        />
      </Section>

      <Section
        number="2"
        title="Doğum Bilgileri"
        description="Astrolojik hesaplamalarda kullanılacak bilgiler.">

        <PickerField
          label="Doğum Tarihi"
          value={
            birthDate
              ? formatDisplayDate(
                  birthDate,
                )
              : 'Tarih seç'
          }
          onPress={() =>
            setPicker('date')
          }
        />

        {!unknownBirthTime ? (
          <PickerField
            label="Doğum Saati"
            value={
              birthTime
                ? formatTime(
                    birthTime,
                  )
                : 'Saat seç'
            }
            onPress={() =>
              setPicker('time')
            }
          />
        ) : null}

        <View
          style={[
            styles.switchRow,
            {
              backgroundColor:
                palette.background,
              borderColor:
                palette.border,
            },
          ]}>
          <Text
            style={[
              styles.switchLabel,
              { color: palette.navy },
            ]}>
            Doğum saatimi bilmiyorum
          </Text>

          <Switch
            value={unknownBirthTime}
            onValueChange={(value) => {
              setUnknownBirthTime(
                value,
              );

              if (value) {
                setBirthTime(null);

                Alert.alert(
                  'Rektifikasyon (doğum saati çalışması) ister misin?',
                  'Doğum saatini bilmiyorsan, yaşamındaki önemli tarihler üzerinden doğum saati çalışması yapabiliriz.',
                  [
                    {
                      text: 'Şimdi Değil',
                      style: 'cancel',
                    },
                    {
                      text: 'Evet, İsterim',
                      onPress: () =>
                        router.push('/rectification'),
                    },
                  ],
                );
              }
            }}
            trackColor={{
              false: palette.border,
              true:
                palette.sapphireSoft,
            }}
            thumbColor={
              unknownBirthTime
                ? palette.sapphire
                : colors.white
            }
          />
        </View>

        <Field
          label="Doğum Şehri"
          value={birthPlace}
          onChangeText={setBirthPlace}
          placeholder="Örn. Denizli"
        />
      </Section>

      <Section
        number="3"
        title="Hayat & İlgi Alanları"
        description="Yorumları ve önerileri sana daha uygun hale getirmemize yardımcı olur.">

        <ChoiceGroup
          label="İlişki Durumu"
          value={relationshipStatus}
          options={
            RELATIONSHIP_OPTIONS
          }
          onChange={
            setRelationshipStatus
          }
        />

        <ChoiceGroup
          label="Çocuk Durumu"
          value={childrenStatus}
          options={CHILDREN_OPTIONS}
          onChange={setChildrenStatus}
        />

        <ChoiceGroup
          label="Çalışma Durumu"
          value={employmentStatus}
          options={EMPLOYMENT_OPTIONS}
          onChange={
            setEmploymentStatus
          }
        />

        <Field
          label="Meslek / Sektör"
          value={professionSector}
          onChangeText={
            setProfessionSector
          }
          placeholder="Örn. Öğretmen, turizm, yazılım..."
        />

        <ChoiceGroup
          label="Eğitim Durumu"
          value={educationStatus}
          options={EDUCATION_OPTIONS}
          onChange={
            setEducationStatus
          }
        />

        <MultiChoiceGroup
          label="İlgi Alanları"
          values={interests}
          options={INTEREST_OPTIONS}
          onToggle={toggleInterest}
        />

        <ChoiceGroup
          label="Şu anda en çok hangi konuda destek arıyorsun?"
          value={supportFocus}
          options={SUPPORT_OPTIONS}
          onChange={setSupportFocus}
        />
      </Section>

      {picker ? (
        <View
          style={[
            styles.pickerBox,
            {
              backgroundColor:
                palette.surface,
              borderColor:
                palette.border,
            },
          ]}>
          <DateTimePicker
            value={
              (
                picker === 'date'
                  ? birthDate
                  : birthTime
              ) ?? new Date()
            }
            mode={picker}
            display={
              Platform.OS === 'ios'
                ? 'spinner'
                : 'default'
            }
            maximumDate={
              picker === 'date'
                ? new Date()
                : undefined
            }
            onChange={onPickerChange}
          />

          {Platform.OS === 'ios' ? (
            <Pressable
              onPress={() =>
                setPicker(null)
              }
              style={
                styles.doneButton
              }>
              <Text
                style={[
                  styles.doneText,
                  {
                    color:
                      palette.sapphire,
                  },
                ]}>
                Tamam
              </Text>
            </Pressable>
          ) : null}
        </View>
      ) : null}

      <Pressable
        accessibilityRole="button"
        disabled={saving}
        onPress={() => void save()}
        style={({ pressed }) => [
          styles.saveButton,
          {
            backgroundColor:
              palette.sapphire,
          },
          (pressed || saving) &&
            styles.pressed,
        ]}>
        {saving ? (
          <ActivityIndicator
            color={colors.white}
          />
        ) : (
          <Ionicons
            name="checkmark-circle-outline"
            size={22}
            color={colors.white}
          />
        )}

        <Text style={styles.saveText}>
          {saving
            ? 'Kaydediliyor...'
            : 'Değişiklikleri Kaydet'}
        </Text>
      </Pressable>
    </Screen>
  );
}

function Section({
  number,
  title,
  description,
  children,
}: {
  number: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  const palette = usePalette();

  return (
    <View
      style={[
        styles.section,
        {
          backgroundColor:
            palette.surface,
          borderColor:
            palette.border,
        },
      ]}>
      <View style={styles.sectionHeader}>
        <View
          style={[
            styles.sectionNumber,
            {
              backgroundColor:
                palette.sapphireSoft,
            },
          ]}>
          <Text
            style={[
              styles.sectionNumberText,
              {
                color:
                  palette.sapphire,
              },
            ]}>
            {number}
          </Text>
        </View>

        <View style={styles.sectionCopy}>
          <Text
            style={[
              styles.sectionTitle,
              { color: palette.navy },
            ]}>
            {title}
          </Text>

          <Text
            style={[
              styles.sectionDescription,
              { color: palette.muted },
            ]}>
            {description}
          </Text>
        </View>
      </View>

      <View style={styles.sectionBody}>
        {children}
      </View>
    </View>
  );
}

function Field({
  label,
  helper,
  editable = true,
  ...props
}: React.ComponentProps<typeof TextInput> & {
  label: string;
  helper?: string;
}) {
  const palette = usePalette();

  return (
    <View style={styles.field}>
      <Text
        style={[
          styles.label,
          { color: palette.navy },
        ]}>
        {label}
      </Text>

      <TextInput
        {...props}
        editable={editable}
        placeholderTextColor={
          palette.muted
        }
        style={[
          styles.input,
          {
            backgroundColor:
              editable
                ? palette.background
                : palette.sapphireSoft,

            borderColor:
              palette.border,

            color:
              editable
                ? palette.navy
                : palette.muted,
          },
        ]}
      />

      {helper ? (
        <Text
          style={[
            styles.helper,
            { color: palette.muted },
          ]}>
          {helper}
        </Text>
      ) : null}
    </View>
  );
}

function PickerField({
  label,
  value,
  onPress,
}: {
  label: string;
  value: string;
  onPress: () => void;
}) {
  const palette = usePalette();

  return (
    <View style={styles.field}>
      <Text
        style={[
          styles.label,
          { color: palette.navy },
        ]}>
        {label}
      </Text>

      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        style={[
          styles.input,
          styles.pickerField,
          {
            backgroundColor:
              palette.background,
            borderColor:
              palette.border,
          },
        ]}>
        <Text
          style={[
            styles.pickerText,
            { color: palette.navy },
          ]}>
          {value}
        </Text>

        <Ionicons
          name="chevron-forward"
          size={19}
          color={palette.sapphire}
        />
      </Pressable>
    </View>
  );
}

function ChoiceGroup<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T | null;
  options: readonly ChoiceOption<T>[];
  onChange: (value: T) => void;
}) {
  const palette = usePalette();

  return (
    <View style={styles.field}>
      <Text
        style={[
          styles.label,
          { color: palette.navy },
        ]}>
        {label}
      </Text>

      <View style={styles.chipWrap}>
        {options.map((option) => {
          const selected =
            value === option.value;

          return (
            <Pressable
              key={option.value}
              accessibilityRole="button"
              onPress={() =>
                onChange(option.value)
              }
              style={({ pressed }) => [
                styles.chip,
                {
                  backgroundColor:
                    selected
                      ? palette.sapphire
                      : palette.background,

                  borderColor:
                    selected
                      ? palette.sapphire
                      : palette.border,
                },
                pressed &&
                  styles.pressed,
              ]}>
              <Text
                style={[
                  styles.chipText,
                  {
                    color: selected
                      ? colors.white
                      : palette.navy,
                  },
                ]}>
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function MultiChoiceGroup({
  label,
  values,
  options,
  onToggle,
}: {
  label: string;
  values: Interest[];
  options: readonly ChoiceOption<Interest>[];
  onToggle: (value: Interest) => void;
}) {
  const palette = usePalette();

  return (
    <View style={styles.field}>
      <Text
        style={[
          styles.label,
          { color: palette.navy },
        ]}>
        {label}
      </Text>

      <Text
        style={[
          styles.helper,
          { color: palette.muted },
        ]}>
        Birden fazla seçebilirsin.
      </Text>

      <View style={styles.chipWrap}>
        {options.map((option) => {
          const selected =
            values.includes(
              option.value,
            );

          return (
            <Pressable
              key={option.value}
              accessibilityRole="button"
              onPress={() =>
                onToggle(option.value)
              }
              style={({ pressed }) => [
                styles.chip,
                {
                  backgroundColor:
                    selected
                      ? palette.sapphire
                      : palette.background,

                  borderColor:
                    selected
                      ? palette.sapphire
                      : palette.border,
                },
                pressed &&
                  styles.pressed,
              ]}>
              {selected ? (
                <Ionicons
                  name="checkmark"
                  size={15}
                  color={colors.white}
                />
              ) : null}

              <Text
                style={[
                  styles.chipText,
                  {
                    color: selected
                      ? colors.white
                      : palette.navy,
                  },
                ]}>
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function formatDate(date: Date) {
  return [
    date.getFullYear(),
    String(
      date.getMonth() + 1,
    ).padStart(2, '0'),
    String(
      date.getDate(),
    ).padStart(2, '0'),
  ].join('-');
}

function formatDisplayDate(
  date: Date,
) {
  return [
    String(
      date.getDate(),
    ).padStart(2, '0'),
    String(
      date.getMonth() + 1,
    ).padStart(2, '0'),
    date.getFullYear(),
  ].join('.');
}

function formatTime(date: Date) {
  return [
    String(
      date.getHours(),
    ).padStart(2, '0'),
    String(
      date.getMinutes(),
    ).padStart(2, '0'),
  ].join(':');
}

function parseDate(value: string) {
  const match =
    /^(\d{4})-(\d{2})-(\d{2})$/.exec(
      value,
    );

  if (!match) return null;

  const result = new Date(
    Number(match[1]),
    Number(match[2]) - 1,
    Number(match[3]),
    12,
  );

  return Number.isNaN(
    result.getTime(),
  )
    ? null
    : result;
}

function parseTime(value: string) {
  const match =
    /^(\d{2}):(\d{2})/.exec(
      value,
    );

  if (!match) return null;

  const result = new Date();

  result.setHours(
    Number(match[1]),
    Number(match[2]),
    0,
    0,
  );

  return Number.isNaN(
    result.getTime(),
  )
    ? null
    : result;
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 24,
  },

  backButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerText: {
    flex: 1,
  },

  title: {
    fontSize: 30,
    fontWeight: '800',
  },

  subtitle: {
    fontSize: 15,
    lineHeight: 21,
    marginTop: 3,
  },

  section: {
    borderWidth: 1,
    borderRadius: 24,
    padding: 18,
    marginBottom: 16,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 22,
  },

  sectionNumber: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },

  sectionNumberText: {
    fontSize: 16,
    fontWeight: '900',
  },

  sectionCopy: {
    flex: 1,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
  },

  sectionDescription: {
    fontSize: 13,
    lineHeight: 19,
    marginTop: 3,
  },

  sectionBody: {
    gap: 20,
  },

  field: {
    gap: 8,
  },

  label: {
    fontSize: 15,
    fontWeight: '700',
  },

  helper: {
    fontSize: 12,
    lineHeight: 17,
  },

  input: {
    minHeight: 54,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 15,
    fontSize: 16,
  },

  pickerField: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  pickerText: {
    fontSize: 16,
  },

  switchRow: {
    minHeight: 58,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  switchLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
  },

  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },

  chip: {
    minHeight: 38,
    borderWidth: 1,
    borderRadius: 19,
    paddingHorizontal: 13,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  chipText: {
    fontSize: 13,
    fontWeight: '700',
  },

  pickerBox: {
    borderWidth: 1,
    borderRadius: 18,
    marginBottom: 16,
    overflow: 'hidden',
  },

  doneButton: {
    alignItems: 'center',
    padding: 14,
  },

  doneText: {
    fontSize: 16,
    fontWeight: '800',
  },

  saveButton: {
    minHeight: 58,
    borderRadius: 17,
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },

  saveText: {
    color: colors.white,
    fontSize: 17,
    fontWeight: '800',
  },

  pressed: {
    opacity: 0.72,
  },
});