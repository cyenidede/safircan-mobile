import DateTimePicker, {
  type DateTimePickerEvent,
} from '@react-native-community/datetimepicker';
import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from 'expo-router';
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  ActivityIndicator,
  Alert,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { Screen } from '@/components/Screen';
import { useAuth } from '@/features/auth/AuthProvider';
import {
  createFutureSelfNote,
  deleteFutureSelfNote,
  listFutureSelfNotes,
  openFutureSelfNote,
  type FutureSelfNote,
} from '@/features/future-notes/api';
import {
  cancelFutureNoteNotification,
  scheduleFutureNoteNotification,
} from '@/features/future-notes/localNotification';
import { useLocale, usePalette } from '@/localization';

const MAX_LENGTH = 500;

function defaultDeliveryDate() {
  const date = new Date();

  date.setDate(date.getDate() + 1);
  date.setSeconds(0, 0);

  return date;
}

function formatDate(
  value: Date | string,
  locale: string,
) {
  return new Date(value).toLocaleDateString(
    locale === 'tr' ? 'tr-TR' : 'en-US',
    {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    },
  );
}

function formatTime(
  value: Date | string,
  locale: string,
) {
  return new Date(value).toLocaleTimeString(
    locale === 'tr' ? 'tr-TR' : 'en-US',
    {
      hour: '2-digit',
      minute: '2-digit',
    },
  );
}

function daysAgo(
  createdAt: string,
  now: number,
) {
  const difference =
    now - new Date(createdAt).getTime();

  return Math.max(
    0,
    Math.floor(difference / 86_400_000),
  );
}

export default function FutureNotesScreen() {
  const palette = usePalette();
  const { locale } = useLocale();
  const { session } = useAuth();

  const params =
    useLocalSearchParams<{
      noteId?: string | string[];
    }>();

  const requestedNoteId =
    Array.isArray(params.noteId)
      ? params.noteId[0]
      : params.noteId;

  const handledNotificationNoteId =
    useRef<string | null>(null);

  const isTr = locale === 'tr';

  const [body, setBody] = useState('');
  const [deliverAt, setDeliverAt] =
    useState(defaultDeliveryDate);

  const [showDatePicker, setShowDatePicker] =
    useState(false);

  const [showTimePicker, setShowTimePicker] =
    useState(false);

  const [notes, setNotes] =
    useState<FutureSelfNote[]>([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [openingId, setOpeningId] =
    useState<string | null>(null);

  const [deletingId, setDeletingId] =
    useState<string | null>(null);

  const [now, setNow] =
    useState(() => Date.now());

  const remaining =
    MAX_LENGTH - body.length;

  const canSave =
    body.trim().length > 0
    && body.length <= MAX_LENGTH
    && deliverAt.getTime() > Date.now()
    && !saving;

  const loadNotes = useCallback(async () => {
    if (!session?.access_token) {
      setNotes([]);
      setLoading(false);
      return;
    }

    try {
      const result =
        await listFutureSelfNotes();

      setNotes(result);
    } catch {
      Alert.alert(
        isTr
          ? 'Notlar Yüklenemedi'
          : 'Notes Could Not Be Loaded',
        isTr
          ? 'Notların şu anda yüklenemedi. Tekrar deneyebilirsin.'
          : 'Your notes could not be loaded right now.',
      );
    } finally {
      setLoading(false);
    }
  }, [
    isTr,
    session?.access_token,
  ]);

  useEffect(() => {
    void loadNotes();
  }, [loadNotes]);

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(Date.now());

      setNotes((current) =>
        current.map((note) => {
          if (
            !note.isUnlocked
            && new Date(
              note.deliverAt,
            ).getTime() <= Date.now()
          ) {
            return {
              ...note,
              isUnlocked: true,
            };
          }

          return note;
        }),
      );
    }, 30_000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (
      !requestedNoteId
      || loading
      || handledNotificationNoteId.current
        === requestedNoteId
    ) {
      return;
    }

    const target = notes.find(
      (note) =>
        note.noteId === requestedNoteId,
    );

    if (!target) return;

    const unlocked =
      target.isUnlocked
      || new Date(
        target.deliverAt,
      ).getTime() <= Date.now();

    if (!unlocked) return;

    handledNotificationNoteId.current =
      requestedNoteId;

    if (target.body) return;

    setOpeningId(requestedNoteId);

    void openFutureSelfNote(
      requestedNoteId,
    )
      .then((opened) => {
        setNotes((current) =>
          current.map((item) =>
            item.noteId === requestedNoteId
              ? {
                  ...item,
                  body: opened.body,
                  openedAt:
                    opened.openedAt,
                  isUnlocked: true,
                }
              : item,
          ),
        );
      })
      .catch(() => {
        handledNotificationNoteId.current =
          null;
      })
      .finally(() => {
        setOpeningId((current) =>
          current === requestedNoteId
            ? null
            : current,
        );
      });
  }, [
    loading,
    notes,
    requestedNoteId,
  ]);
  const dateLabel = useMemo(
    () =>
      formatDate(
        deliverAt,
        locale,
      ),
    [deliverAt, locale],
  );

  const timeLabel = useMemo(
    () =>
      formatTime(
        deliverAt,
        locale,
      ),
    [deliverAt, locale],
  );

  const onDateChange = (
    event: DateTimePickerEvent,
    selected?: Date,
  ) => {
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
    }

    if (
      event.type === 'dismissed'
      || !selected
    ) {
      return;
    }

    const next = new Date(deliverAt);

    next.setFullYear(
      selected.getFullYear(),
      selected.getMonth(),
      selected.getDate(),
    );

    setDeliverAt(next);
  };

  const onTimeChange = (
    event: DateTimePickerEvent,
    selected?: Date,
  ) => {
    if (Platform.OS === 'android') {
      setShowTimePicker(false);
    }

    if (
      event.type === 'dismissed'
      || !selected
    ) {
      return;
    }

    const next = new Date(deliverAt);

    next.setHours(
      selected.getHours(),
      selected.getMinutes(),
      0,
      0,
    );

    setDeliverAt(next);
  };

  const saveNote = async () => {
    if (!session?.access_token) {
      Alert.alert(
        isTr ? 'Giriş Yap' : 'Sign In',
        isTr
          ? 'Kendine not bırakmak için hesabına giriş yapmalısın.'
          : 'Sign in to leave a note for yourself.',
      );

      return;
    }

    const cleanBody = body.trim();

    if (!cleanBody) return;

    if (
      deliverAt.getTime()
      <= Date.now()
    ) {
      Alert.alert(
        isTr
          ? 'Tarihi Kontrol Et'
          : 'Check the Date',
        isTr
          ? 'Notun iletileceği tarih ve saat gelecekte olmalı.'
          : 'The delivery date and time must be in the future.',
      );

      return;
    }

    setSaving(true);

    try {
      const created =
        await createFutureSelfNote(
          cleanBody,
          deliverAt,
        );

      const notificationScheduled =
        await scheduleFutureNoteNotification(
          created.noteId,
          new Date(created.deliverAt),
        ).catch(() => false);

      setBody('');
      setDeliverAt(
        defaultDeliveryDate(),
      );

      await loadNotes();

      Alert.alert(
        isTr
          ? 'Notun Geleceğe Bırakıldı ✦'
          : 'Your Note Was Sent to the Future ✦',
        notificationScheduled
          ? (
              isTr
                ? `${formatDate(created.deliverAt, locale)} ${formatTime(created.deliverAt, locale)} tarihinde sana haber vereceğiz.`
                : `We will notify you on ${formatDate(created.deliverAt, locale)} at ${formatTime(created.deliverAt, locale)}.`
            )
          : (
              isTr
                ? 'Notun kaydedildi. Bildirim iznin kapalıysa not yine seçtiğin tarihte açılacak.'
                : 'Your note was saved. It will still unlock on the selected date even if notifications are disabled.'
            ),
      );
    } catch {
      Alert.alert(
        isTr
          ? 'Not Kaydedilemedi'
          : 'Note Could Not Be Saved',
        isTr
          ? 'Notun şu anda kaydedilemedi. Tekrar deneyebilirsin.'
          : 'Your note could not be saved right now.',
      );
    } finally {
      setSaving(false);
    }
  };

  const openNote = async (
    note: FutureSelfNote,
  ) => {
    if (!note.isUnlocked) return;

    setOpeningId(note.noteId);

    try {
      const opened =
        await openFutureSelfNote(
          note.noteId,
        );

      setNotes((current) =>
        current.map((item) =>
          item.noteId === note.noteId
            ? {
                ...item,
                body: opened.body,
                openedAt:
                  opened.openedAt,
                isUnlocked: true,
              }
            : item,
        ),
      );
    } catch {
      Alert.alert(
        isTr
          ? 'Not Açılamadı'
          : 'Note Could Not Be Opened',
        isTr
          ? 'Not henüz açılmaya hazır olmayabilir. Biraz sonra tekrar deneyebilirsin.'
          : 'The note may not be ready yet. Try again shortly.',
      );
    } finally {
      setOpeningId(null);
    }
  };

  const confirmDelete = (
    note: FutureSelfNote,
  ) => {
    Alert.alert(
      isTr
        ? 'Notu Sil'
        : 'Delete Note',
      isTr
        ? 'Bu not geleceğe gönderilmeden silinecek. Emin misin?'
        : 'This note will be deleted before delivery. Are you sure?',
      [
        {
          text: isTr
            ? 'Vazgeç'
            : 'Cancel',
          style: 'cancel',
        },
        {
          text: isTr
            ? 'Sil'
            : 'Delete',
          style: 'destructive',
          onPress: () => {
            void deleteNote(note);
          },
        },
      ],
    );
  };

  const deleteNote = async (
    note: FutureSelfNote,
  ) => {
    setDeletingId(note.noteId);

    try {
      const deleted =
        await deleteFutureSelfNote(
          note.noteId,
        );

      if (deleted) {
        await cancelFutureNoteNotification(
          note.noteId,
        );

        setNotes((current) =>
          current.filter(
            (item) =>
              item.noteId
              !== note.noteId,
          ),
        );
      }
    } catch {
      Alert.alert(
        isTr
          ? 'Not Silinemedi'
          : 'Note Could Not Be Deleted',
        isTr
          ? 'Not şu anda silinemedi.'
          : 'The note could not be deleted right now.',
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <Screen bottomPadding={80}>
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
            color={palette.navy}
            name="chevron-back"
            size={24}
          />
        </Pressable>

        <View style={styles.headerCopy}>
          <Text
            style={[
              styles.title,
              { color: palette.navy },
            ]}>
            {isTr
              ? 'Kendine Not Bırak'
              : 'Leave Yourself a Note'}
          </Text>

          <Text
            style={[
              styles.subtitle,
              { color: palette.muted },
            ]}>
            {isTr
              ? 'Bugünden gelecekteki kendine bir şey söyle.'
              : 'Say something today to your future self.'}
          </Text>
        </View>
      </View>

      <View
        style={[
          styles.composeCard,
          {
            backgroundColor:
              palette.surface,
            borderColor:
              palette.border,
          },
        ]}>
        <Text
          style={[
            styles.sectionLabel,
            { color: palette.navy },
          ]}>
          {isTr
            ? 'Ne zaman ileteyim?'
            : 'When should I deliver it?'}
        </Text>

        <View style={styles.dateRow}>
          <Pressable
            accessibilityRole="button"
            onPress={() =>
              setShowDatePicker(true)
            }
            style={[
              styles.dateButton,
              {
                backgroundColor:
                  palette.sapphireSoft,
                borderColor:
                  palette.border,
              },
            ]}>
            <Ionicons
              color={palette.sapphire}
              name="calendar-outline"
              size={19}
            />

            <Text
              style={[
                styles.dateButtonText,
                { color: palette.navy },
              ]}>
              {dateLabel}
            </Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            onPress={() =>
              setShowTimePicker(true)
            }
            style={[
              styles.timeButton,
              {
                backgroundColor:
                  palette.sapphireSoft,
                borderColor:
                  palette.border,
              },
            ]}>
            <Ionicons
              color={palette.sapphire}
              name="time-outline"
              size={19}
            />

            <Text
              style={[
                styles.dateButtonText,
                { color: palette.navy },
              ]}>
              {timeLabel}
            </Text>
          </Pressable>
        </View>

        {showDatePicker ? (
          <DateTimePicker
            display={
              Platform.OS === 'ios'
                ? 'inline'
                : 'default'
            }
            minimumDate={new Date()}
            mode="date"
            onChange={onDateChange}
            value={deliverAt}
          />
        ) : null}

        {showTimePicker ? (
          <DateTimePicker
            display={
              Platform.OS === 'ios'
                ? 'spinner'
                : 'default'
            }
            mode="time"
            onChange={onTimeChange}
            value={deliverAt}
          />
        ) : null}

        {Platform.OS === 'ios'
        && (
          showDatePicker
          || showTimePicker
        ) ? (
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              setShowDatePicker(false);
              setShowTimePicker(false);
            }}
            style={styles.pickerDone}>
            <Text
              style={[
                styles.pickerDoneText,
                { color: palette.sapphire },
              ]}>
              {isTr ? 'Tamam' : 'Done'}
            </Text>
          </Pressable>
        ) : null}

        <View style={styles.noteHeader}>
          <Text
            style={[
              styles.sectionLabel,
              { color: palette.navy },
            ]}>
            {isTr
              ? 'Notun'
              : 'Your note'}
          </Text>

          <Text
            style={[
              styles.counter,
              {
                color:
                  remaining < 50
                    ? palette.gold
                    : palette.muted,
              },
            ]}>
            {body.length} / {MAX_LENGTH}
          </Text>
        </View>

        <TextInput
          maxLength={MAX_LENGTH}
          multiline
          onChangeText={setBody}
          placeholder={
            isTr
              ? 'Gelecekteki kendine ne söylemek istersin?'
              : 'What would you like to tell your future self?'
          }
          placeholderTextColor={
            palette.muted
          }
          style={[
            styles.input,
            {
              backgroundColor:
                palette.background,
              borderColor:
                palette.border,
              color: palette.navy,
            },
          ]}
          textAlignVertical="top"
          value={body}
        />

        <Pressable
          accessibilityRole="button"
          disabled={!canSave}
          onPress={() =>
            void saveNote()
          }
          style={({ pressed }) => [
            styles.sendButton,
            {
              backgroundColor:
                canSave
                  ? palette.sapphire
                  : palette.border,
            },
            pressed
            && canSave
            && styles.pressed,
          ]}>
          {saving ? (
            <ActivityIndicator
              color="#FFFFFF"
            />
          ) : (
            <>
              <Ionicons
                color="#FFFFFF"
                name="paper-plane-outline"
                size={18}
              />

              <Text style={styles.sendText}>
                {isTr
                  ? 'Gelecekteki Kendime Gönder'
                  : 'Send to My Future Self'}
              </Text>
            </>
          )}
        </Pressable>
      </View>

      <View style={styles.notesHeader}>
        <View>
          <Text
            style={[
              styles.notesTitle,
              { color: palette.navy },
            ]}>
            {isTr
              ? 'Notlarım'
              : 'My Notes'}
          </Text>

          <Text
            style={[
              styles.notesSubtitle,
              { color: palette.muted },
            ]}>
            {isTr
              ? 'Zamanı gelmeyen notların kilitli kalır.'
              : 'Notes stay locked until their time arrives.'}
          </Text>
        </View>

        <Ionicons
          color={palette.gold}
          name="sparkles-outline"
          size={22}
        />
      </View>

      {loading ? (
        <ActivityIndicator
          color={palette.sapphire}
          size="large"
        />
      ) : notes.length === 0 ? (
        <View
          style={[
            styles.emptyCard,
            {
              backgroundColor:
                palette.surface,
              borderColor:
                palette.border,
            },
          ]}>
          <Ionicons
            color={palette.muted}
            name="mail-unread-outline"
            size={32}
          />

          <Text
            style={[
              styles.emptyTitle,
              { color: palette.navy },
            ]}>
            {isTr
              ? 'Henüz geleceğe not bırakmadın.'
              : 'You have not left a future note yet.'}
          </Text>
        </View>
      ) : (
        <View style={styles.noteList}>
          {notes.map((note) => {
            const unlocked =
              note.isUnlocked
              || new Date(
                note.deliverAt,
              ).getTime() <= now;

            const opened =
              Boolean(note.body);

            const age =
              daysAgo(
                note.createdAt,
                now,
              );

            return (
              <View
                key={note.noteId}
                style={[
                  styles.noteCard,
                  {
                    backgroundColor:
                      palette.surface,
                    borderColor:
                      unlocked
                        ? palette.gold
                        : palette.border,
                  },
                ]}>
                <View style={styles.noteTop}>
                  <View
                    style={[
                      styles.noteIcon,
                      {
                        backgroundColor:
                          unlocked
                            ? palette.sapphireSoft
                            : palette.background,
                      },
                    ]}>
                    <Ionicons
                      color={
                        unlocked
                          ? palette.sapphire
                          : palette.muted
                      }
                      name={
                        unlocked
                          ? 'mail-open-outline'
                          : 'lock-closed-outline'
                      }
                      size={21}
                    />
                  </View>

                  <View style={styles.noteMeta}>
                    <Text
                      style={[
                        styles.noteStatus,
                        {
                          color:
                            unlocked
                              ? palette.sapphire
                              : palette.navy,
                        },
                      ]}>
                      {unlocked
                        ? (
                            isTr
                              ? age === 0
                                ? 'Bugünkü senden...'
                                : `${age} gün önceki senden...`
                              : `From you ${age} days ago...`
                          )
                        : (
                            isTr
                              ? 'Henüz zamanı değil'
                              : 'Not yet'
                          )}
                    </Text>

                    <Text
                      style={[
                        styles.noteDate,
                        {
                          color:
                            palette.muted,
                        },
                      ]}>
                      {formatDate(
                        note.deliverAt,
                        locale,
                      )}{' '}
                      ·{' '}
                      {formatTime(
                        note.deliverAt,
                        locale,
                      )}
                    </Text>
                  </View>
                </View>

                {opened ? (
                  <Text
                    style={[
                      styles.openedBody,
                      { color: palette.navy },
                    ]}>
                    {note.body}
                  </Text>
                ) : unlocked ? (
                  <Pressable
                    accessibilityRole="button"
                    disabled={
                      openingId
                      === note.noteId
                    }
                    onPress={() =>
                      void openNote(note)
                    }
                    style={({ pressed }) => [
                      styles.openButton,
                      {
                        borderColor:
                          palette.sapphire,
                      },
                      pressed
                      && styles.pressed,
                    ]}>
                    {openingId
                    === note.noteId ? (
                      <ActivityIndicator
                        color={
                          palette.sapphire
                        }
                        size="small"
                      />
                    ) : (
                      <>
                        <Ionicons
                          color={
                            palette.sapphire
                          }
                          name="mail-open-outline"
                          size={17}
                        />

                        <Text
                          style={[
                            styles.openButtonText,
                            {
                              color:
                                palette.sapphire,
                            },
                          ]}>
                          {isTr
                            ? 'Notumu Aç'
                            : 'Open My Note'}
                        </Text>
                      </>
                    )}
                  </Pressable>
                ) : (
                  <View
                    style={[
                      styles.lockedBody,
                      {
                        backgroundColor:
                          palette.background,
                      },
                    ]}>
                    <Text
                      style={[
                        styles.lockedText,
                        {
                          color:
                            palette.muted,
                        },
                      ]}>
                      ••••••••••••••••••••
                    </Text>

                    <Text
                      style={[
                        styles.lockedCaption,
                        {
                          color:
                            palette.muted,
                        },
                      ]}>
                      {isTr
                        ? 'İçeriği seçtiğin tarihte açılacak.'
                        : 'The content will unlock on your chosen date.'}
                    </Text>
                  </View>
                )}

                {!unlocked ? (
                  <Pressable
                    accessibilityRole="button"
                    disabled={
                      deletingId
                      === note.noteId
                    }
                    onPress={() =>
                      confirmDelete(note)
                    }
                    style={styles.deleteButton}>
                    {deletingId
                    === note.noteId ? (
                      <ActivityIndicator
                        color={palette.muted}
                        size="small"
                      />
                    ) : (
                      <>
                        <Ionicons
                          color={palette.muted}
                          name="trash-outline"
                          size={15}
                        />

                        <Text
                          style={[
                            styles.deleteText,
                            {
                              color:
                                palette.muted,
                            },
                          ]}>
                          {isTr
                            ? 'Sil'
                            : 'Delete'}
                        </Text>
                      </>
                    )}
                  </Pressable>
                ) : null}
              </View>
            );
          })}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
  },

  backButton: {
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },

  headerCopy: {
    flex: 1,
  },

  title: {
    fontSize: 22,
    fontWeight: '900',
  },

  subtitle: {
    fontSize: 12,
    lineHeight: 17,
    marginTop: 2,
  },

  composeCard: {
    borderRadius: 20,
    borderWidth: 1,
    gap: 13,
    padding: 16,
  },

  sectionLabel: {
    fontSize: 14,
    fontWeight: '900',
  },

  dateRow: {
    flexDirection: 'row',
    gap: 8,
  },

  dateButton: {
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1,
    flex: 1,
    flexDirection: 'row',
    gap: 8,
    minHeight: 48,
    paddingHorizontal: 12,
  },

  timeButton: {
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 7,
    minHeight: 48,
    paddingHorizontal: 12,
  },

  dateButtonText: {
    fontSize: 12,
    fontWeight: '800',
  },

  pickerDone: {
    alignSelf: 'flex-end',
    padding: 6,
  },

  pickerDoneText: {
    fontSize: 14,
    fontWeight: '900',
  },

  noteHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  counter: {
    fontSize: 11,
    fontWeight: '800',
  },

  input: {
    borderRadius: 15,
    borderWidth: 1,
    fontSize: 14,
    lineHeight: 20,
    minHeight: 140,
    padding: 14,
  },

  sendButton: {
    alignItems: 'center',
    borderRadius: 15,
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    minHeight: 52,
    paddingHorizontal: 12,
  },

  sendText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
  },

  notesHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },

  notesTitle: {
    fontSize: 20,
    fontWeight: '900',
  },

  notesSubtitle: {
    fontSize: 11,
    marginTop: 2,
  },

  noteList: {
    gap: 10,
  },

  noteCard: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
  },

  noteTop: {
    alignItems: 'center',
    flexDirection: 'row',
  },

  noteIcon: {
    alignItems: 'center',
    borderRadius: 13,
    height: 42,
    justifyContent: 'center',
    width: 42,
  },

  noteMeta: {
    flex: 1,
    marginLeft: 10,
  },

  noteStatus: {
    fontSize: 13,
    fontWeight: '900',
  },

  noteDate: {
    fontSize: 10,
    marginTop: 3,
  },

  openedBody: {
    fontSize: 14,
    lineHeight: 21,
    marginTop: 14,
  },

  openButton: {
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 7,
    justifyContent: 'center',
    marginTop: 13,
    minHeight: 44,
  },

  openButtonText: {
    fontSize: 12,
    fontWeight: '900',
  },

  lockedBody: {
    borderRadius: 13,
    marginTop: 13,
    padding: 12,
  },

  lockedText: {
    fontSize: 16,
    letterSpacing: 2,
    textAlign: 'center',
  },

  lockedCaption: {
    fontSize: 10,
    marginTop: 5,
    textAlign: 'center',
  },

  deleteButton: {
    alignItems: 'center',
    alignSelf: 'flex-end',
    flexDirection: 'row',
    gap: 4,
    marginTop: 10,
    padding: 5,
  },

  deleteText: {
    fontSize: 10,
    fontWeight: '800',
  },

  emptyCard: {
    alignItems: 'center',
    borderRadius: 18,
    borderWidth: 1,
    gap: 8,
    padding: 24,
  },

  emptyTitle: {
    fontSize: 13,
    fontWeight: '800',
    textAlign: 'center',
  },

  pressed: {
    opacity: 0.7,
  },
});