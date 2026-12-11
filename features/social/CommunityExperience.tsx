import Ionicons from '@expo/vector-icons/Ionicons';
import * as ImagePicker from 'expo-image-picker';
import { randomUUID } from 'expo-crypto';
import { router, type Href, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Image, Pressable, StyleSheet, Switch, Text, TextInput, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { colors } from '@/constants/theme';
import { getAuthenticatedBirthProfile } from '@/features/astrology/api/birth-profile';
import { saveAuthenticatedBirthProfile } from '@/features/astrology/api/birth-profile';
import { resolveCurrentBirthProfile } from '@/features/astrology/birthInputStorage';
import { localizeZodiacSignForLocale } from '@/features/astrology/zodiac';
import { useAuth } from '@/features/auth/AuthProvider';
import { useLocale, usePalette } from '@/localization';
import { supabase } from '@/lib/supabase';
import { getSocialHome, getZodiacGroup, getRisingZodiacGroup, saveSocialPhoto, saveSocialProfile, socialErrorMessage, SocialApiError, type PublicSocialProfile, type RelationshipIntent, type RelationshipStatus, type SocialUsage } from './api';
import { isProvisioningPendingCode, resolveCommunityAccess, type CommunityAccessState } from './communityAccess';
import { SocialAccessState } from './SocialAccessState';
import { SocialNotificationsPanel } from './SocialNotificationsPanel';
import { useSocialNotifications } from './SocialNotificationProvider';

const validHandle = (value: string) => /^[a-z0-9_]{3,20}$/.test(value);
const zodiacSymbols: Readonly<Record<string, string>> = { Aries:'\u2648',Taurus:'\u2649',Gemini:'\u264a',Cancer:'\u264b',Leo:'\u264c',Virgo:'\u264d',Libra:'\u264e',Scorpio:'\u264f',Sagittarius:'\u2650',Capricorn:'\u2651',Aquarius:'\u2652',Pisces:'\u2653' };

export function CommunityExperience() {
  const {locale,messages}=useLocale(); const palette=usePalette(); const m=messages.community;
  const statusOptions: Array<[RelationshipStatus,string]>=[['single',m.single],['in_relationship',m.inRelationship],['married',m.married],['engaged',m.engaged],['dating',m.datingStatus],['divorced',m.divorced],['separated',m.separated],['widowed',m.widowed],['complicated',m.complicated],['platonic',m.platonic],['prefer_not_to_say',m.private]];
  const intentOptions: Array<[RelationshipIntent,string]>=[['meet',m.meet],['serious',m.serious],['friendship',m.friendship]];
  const { loading: authLoading, session, user } = useAuth();
  const { notifications, refreshUnread } = useSocialNotifications();
  const [loading, setLoading] = useState(true); const [saving, setSaving] = useState(false); const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState<PublicSocialProfile | null>(null); const [usage, setUsage] = useState<SocialUsage | null>(null); const [error, setError] = useState('');
  const [accessState, setAccessState] = useState<CommunityAccessState>('loading');
  const [preferencesRequired, setPreferencesRequired] = useState(false);
  const [zodiacGroup, setZodiacGroup] = useState<{ sign: string; displayName: string } | null>(null);
  const [risingZodiacGroup, setRisingZodiacGroup] = useState<{ sign: string; displayName: string } | null>(null);
  const [handle, setHandle] = useState(''); const [bio, setBio] = useState(''); const [relationshipStatus, setRelationshipStatus] = useState<RelationshipStatus | null>(null); const [relationshipIntent, setRelationshipIntent] = useState<RelationshipIntent | null>(null); const [showZodiacSign, setShowZodiacSign] = useState(true);

  const load = useCallback(async () => {
    if (authLoading) return;
    if (!session?.access_token) { setLoading(false); return; }
    setLoading(true); setAccessState('loading'); setError('');
    setProfile(null); setUsage(null); setZodiacGroup(null); setRisingZodiacGroup(null); setPreferencesRequired(false);
    let birthFound = false; let birthSource = 'missing'; let provisionAttempted = false;
    const finishAccess = (nextState: CommunityAccessState, socialProfileFound = false, adultStatus: 'eligible' | 'underage' | 'pending' = 'pending', nextPreferencesRequired = false, provisionResult = 'not_needed') => {
      setAccessState(nextState);
      if (__DEV__) console.log(`[community-access] birthFound=${birthFound} birthSource=${birthSource} socialProfileStatus=${adultStatus} socialProfileFound=${socialProfileFound} provisionAttempted=${provisionAttempted} provisionResult=${provisionResult} preferencesRequired=${nextPreferencesRequired} renderState=${nextState}`);
    };
    try {
      let birthProfile = await getAuthenticatedBirthProfile(session.access_token);
      birthSource = birthProfile?.birth_time_source === 'rectification' ? 'rectification' : 'server';
      if (!birthProfile) {
        const local = await resolveCurrentBirthProfile();
        const firstName = typeof user?.user_metadata.first_name === 'string' ? user.user_metadata.first_name.trim() : '';
        const lastName = typeof user?.user_metadata.last_name === 'string' ? user.user_metadata.last_name.trim() : '';
        if (local && firstName && lastName) {
          birthProfile = await saveAuthenticatedBirthProfile(session.access_token, { first_name: firstName, last_name: lastName, birth_date: local.birth_date, birth_time: local.birth_time, birth_time_unknown: local.birth_time_unknown, birth_place: local.birth_place });
          birthSource = 'local';
        }
      }
      if (__DEV__) console.log(`[community] birth-source=${birthProfile ? birthSource : 'missing'}`);
      birthFound = Boolean(birthProfile?.birth_date);
      if (!birthFound) { finishAccess(resolveCommunityAccess({ birthFound: false })); return; }

      try {
        let result: Awaited<ReturnType<typeof getSocialHome>> | null = null;
        for (let attempt = 0; attempt < 3 && !result; attempt += 1) {
          provisionAttempted = true;
          try { result = await getSocialHome(session.access_token); }
          catch (cause) {
            const code = cause instanceof SocialApiError ? cause.code : undefined;
            if (!isProvisioningPendingCode(code) || attempt === 2) throw cause;
            finishAccess('social_provisioning', false, 'pending', false, code ?? 'pending');
            await new Promise((resolve) => setTimeout(resolve, 350 * (attempt + 1)));
          }
        }
        if (!result) throw new Error('social_profile_provisioning_failed');
        const socialProfileFound = Boolean(result.profile);
        if (__DEV__) console.log(`[social-profile] provisioned=${socialProfileFound}`);
        setProfile(result.profile); setUsage(result.usage); setPreferencesRequired(result.preferencesRequired);
        setHandle(result.profile.handle ?? ''); setBio(result.profile.bio ?? '');
        setRelationshipStatus(result.preferencesRequired ? null : result.profile.relationshipStatus);
        setRelationshipIntent(result.preferencesRequired ? null : result.profile.relationshipIntent);
        setShowZodiacSign(result.profile.showZodiacSign ?? Boolean(result.profile.sunSign));
        if (!result.preferencesRequired) {
          const [groupResult, risingGroupResult] = await Promise.all([
            getZodiacGroup(session.access_token),
            getRisingZodiacGroup(session.access_token).catch(() => null),
          ]);

          setZodiacGroup(groupResult.group);
          setRisingZodiacGroup(risingGroupResult?.group ?? null);
        }
        finishAccess(resolveCommunityAccess({ birthFound: true, socialProfileFound, preferencesRequired: result.preferencesRequired }), socialProfileFound, 'eligible', result.preferencesRequired, result.preferencesRequired ? 'preferences_required' : 'ready');
      } catch (cause) {
        const code = cause instanceof SocialApiError ? cause.code : 'network_error';
        const nextState = resolveCommunityAccess({ birthFound: true, socialErrorCode: code });
        const finalState = nextState === 'social_provisioning' ? 'error' : nextState;
        finishAccess(finalState, false, finalState === 'underage' ? 'underage' : 'pending', false, code ?? 'failed');
        if (finalState === 'error') setError(socialErrorMessage(cause, messages.common.error));
      }
    } catch (cause) {
      finishAccess('error');
      setError(socialErrorMessage(cause, messages.common.error));
    } finally { setLoading(false); }
  }, [authLoading, session?.access_token, user?.user_metadata.first_name, user?.user_metadata.last_name]);
  useFocusEffect(useCallback(() => { void load(); }, [load]));
  useFocusEffect(useCallback(() => { if (session?.access_token) void refreshUnread(); }, [refreshUnread, session?.access_token]));

  const save = async () => {
    if (!session?.access_token || saving || !profile?.handle) return;
    const normalized = handle.trim().toLocaleLowerCase('en-US');
    if (!validHandle(normalized)) { setError(messages.common.error); return; }
    if (!relationshipStatus || !relationshipIntent) { setError(m.preferencesCopy); return; }
    setSaving(true); setError('');
    try { await saveSocialProfile(session.access_token, { handle: normalized, bio, relationshipStatus, relationshipIntent, showZodiacSign, isActive: true }); setEditing(false); await load(); }
    catch (cause) { if (cause instanceof SocialApiError && cause.code === 'age_restricted') setAccessState('underage'); else setError(socialErrorMessage(cause, 'Profilin kaydedilemedi. Bilgilerini kontrol edip tekrar dene.')); }
    finally { setSaving(false); }
  };

  const choosePhoto = async () => {
    if (!session?.access_token || !user?.id || !supabase) return;
    setError(''); const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) { setError(messages.common.error); return; }
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, aspect: [1,1], quality: 0.82 });
    if (result.canceled) return;
    const asset = result.assets[0];
    if (asset.fileSize && asset.fileSize > 5 * 1024 * 1024) { setError(messages.common.error); return; }
    const mime = asset.mimeType ?? 'image/jpeg';
    if (!['image/jpeg','image/png','image/webp'].includes(mime)) { setError(messages.common.error); return; }
    setSaving(true);
    try { const extension = mime === 'image/png' ? 'png' : mime === 'image/webp' ? 'webp' : 'jpg'; const path = `${user.id}/${randomUUID()}.${extension}`; const blob = await (await fetch(asset.uri)).blob(); const { error: uploadError } = await supabase.storage.from('social-profile-photos').upload(path, blob, { contentType: mime, upsert: false }); if (uploadError) throw uploadError; await saveSocialPhoto(session.access_token, path); await load(); }
    catch { setError(messages.common.error); }
    finally { setSaving(false); }
  };

  if (authLoading || loading) return <Screen><View style={styles.loadingState}><ActivityIndicator color={colors.sapphire} size="large" />{accessState === 'social_provisioning' ? <Text style={[styles.stateCopy,{color:palette.muted}]}>{m.preparing}</Text> : null}</View></Screen>;
  if (!session) return <Screen><View style={styles.intro}><Text style={styles.eyebrow}>SAFIR CAN</Text><Text style={[styles.description,{color:palette.muted}]}>{m.authCopy}</Text></View><Pressable style={styles.primary} onPress={() => router.push('/sign-in')}><Text style={styles.primaryText}>{m.signIn}</Text></Pressable></Screen>;
  if (accessState === 'underage') return <Screen><SocialAccessState kind="underage" onPress={() => router.back()} /></Screen>;
  if (accessState === 'birth_missing') return <Screen><SocialAccessState kind="birth_required" onPress={() => router.push('/birth-chart')} /></Screen>;
  if (accessState === 'error') return <Screen><View style={[styles.stateCard,{backgroundColor:palette.surface,borderColor:palette.border}]}><Text style={[styles.stateTitle,{color:palette.navy}]}>{messages.common.error}</Text><Text style={[styles.stateCopy,{color:palette.muted}]}>{error}</Text><Pressable style={styles.primary} onPress={() => void load()}><Text style={styles.primaryText}>{messages.common.retry.toUpperCase()}</Text></Pressable></View></Screen>;
  const discoveryReady = Boolean(profile?.handle) && !preferencesRequired && Boolean(zodiacGroup);

  return <Screen><View style={styles.intro}><Text style={styles.eyebrow}>SAFIR CAN</Text><Text style={[styles.description,{color:palette.muted}]}>{m.intro}</Text></View>
    {profile ? <View style={[styles.identity,{backgroundColor:palette.surface,borderColor:palette.border}]}><View style={styles.identityHeading}><Pressable onPress={() => void choosePhoto()}>{profile.photoUrl ? <Image source={{ uri: profile.photoUrl }} style={styles.photo} /> : <View style={styles.photoPlaceholder}><Text style={styles.avatarLetter}>S</Text></View>}</Pressable><View style={styles.identityCopy}><Text style={styles.identityLabel}>{m.profile}</Text><Text style={[styles.handle,{color:palette.navy}]}>@{profile.handle}</Text></View>{!preferencesRequired && !editing ? <Pressable onPress={() => setEditing(true)} style={styles.editIcon}><Ionicons color={colors.sapphire} name="pencil-outline" size={20} /></Pressable> : null}</View>
      {editing ? <View style={styles.editForm}><View style={[styles.handleInputRow,{backgroundColor:palette.background,borderColor:palette.border}]}><Text style={styles.at}>@</Text><TextInput autoCapitalize="none" value={handle} onChangeText={(value) => setHandle(value.toLowerCase().replace(/[^a-z0-9_]/g,''))} style={[styles.handleInput,{color:palette.navy}]} maxLength={20} /></View><TextInput value={bio} onChangeText={setBio} placeholder={m.bio} placeholderTextColor={palette.muted} style={[styles.input,styles.multiline,{backgroundColor:palette.background,borderColor:palette.border,color:palette.navy}]} multiline maxLength={300} /><OptionRow label={m.status} options={statusOptions} value={relationshipStatus} onChange={setRelationshipStatus} /><OptionRow label={m.intent} options={intentOptions} value={relationshipIntent} onChange={setRelationshipIntent} /><View style={styles.switchRow}><Text style={[styles.switchText,{color:palette.navy}]}>{m.showSign}</Text><Switch value={showZodiacSign} onValueChange={setShowZodiacSign} /></View><View style={styles.editActions}><Pressable onPress={() => setEditing(false)} style={[styles.secondary,styles.editActionButton]}><Text style={styles.secondaryText}>{m.cancel}</Text></Pressable><Pressable disabled={saving} onPress={() => void save()} style={[styles.primary,styles.editActionButton]}>{saving ? <ActivityIndicator color={colors.white} /> : <Text style={styles.primaryText}>{m.save}</Text>}</Pressable></View></View> : null}
    </View> : null}
    {profile && !preferencesRequired ? <SocialNotificationsPanel notifications={notifications} /> : null}
    {preferencesRequired ? <View style={[styles.preferences,{backgroundColor:palette.surface,borderColor:palette.border}]}><Text style={[styles.preferencesTitle,{color:palette.navy}]}>{m.preferences}</Text><Text style={[styles.copy,{color:palette.muted}]}>{m.preferencesCopy}</Text><OptionRow label={m.status} options={statusOptions} value={relationshipStatus} onChange={setRelationshipStatus} /><OptionRow label={m.intent} options={intentOptions} value={relationshipIntent} onChange={setRelationshipIntent} /><Pressable disabled={saving} onPress={() => void save()} style={styles.primary}>{saving ? <ActivityIndicator color={colors.white} /> : <Text style={styles.primaryText}>{m.continue}</Text>}</Pressable></View> : null}
    {discoveryReady && usage ? <View style={[styles.usage,{backgroundColor:palette.sapphireSoft}]}><Text style={styles.usageTitle}>{usage.subscribed ? m.unlimited : `${usage.freeMessagesRemaining} ${m.remaining}`}</Text></View> : null}
    {discoveryReady ? <SocialCard title={m.soulmate} text={m.soulmateCopy} onPress={() => router.push('/soulmate' as Href)} /> : null}
    {discoveryReady && zodiacGroup ? <SocialCard eyebrow={m.group} title={`${localizeZodiacSignForLocale(zodiacGroup.sign,locale)} ${locale==='tr'?'Grubu':'Group'} ${zodiacSymbols[zodiacGroup.sign] ?? ''}`.trim()} text={messages.zodiacGroup.signedDescription.replace('{sign}',localizeZodiacSignForLocale(zodiacGroup.sign,locale))} cta={m.groupCta} onPress={() => router.push('/zodiac-group' as Href)} /> : null}
    {discoveryReady && risingZodiacGroup ? <SocialCard eyebrow={locale === 'tr' ? 'Y\u00dcKSELEN BUR\u00c7 GRUBU' : 'RISING SIGN GROUP'} title={`${locale === 'tr' ? 'Y\u00fckselen' : 'Rising'} ${localizeZodiacSignForLocale(risingZodiacGroup.sign,locale)} ${zodiacSymbols[risingZodiacGroup.sign] ?? ''}`.trim()} text={locale === 'tr' ? `Y\u00fckseleni ${localizeZodiacSignForLocale(risingZodiacGroup.sign,locale)} olan kullan\u0131c\u0131larla mesajla\u015f.` : `Chat with users who share your ${localizeZodiacSignForLocale(risingZodiacGroup.sign,locale)} rising sign.`} cta={m.groupCta} onPress={() => router.push('/rising-zodiac-group' as Href)} /> : null}
    {error ? <Text style={styles.error}>{error}</Text> : null}
  </Screen>;
}

function OptionRow<T extends string>({ label, options, value, onChange }: { label: string; options: Array<[T,string]>; value: T | null; onChange: (value:T)=>void }) { const palette=usePalette(); return <View style={styles.optionBlock}><Text style={[styles.optionLabel,{color:palette.navy}]}>{label}</Text><View style={styles.optionWrap}>{options.map(([id,text]) => <Pressable key={id} onPress={() => onChange(id)} style={[styles.option,{borderColor:palette.border}, value === id && styles.optionActive]}><Text style={[styles.optionText,{color:palette.navy}, value === id && styles.optionTextActive]}>{text}</Text></Pressable>)}</View></View>; }
function SocialCard({ eyebrow, title, text, cta, onPress }: { eyebrow?:string;title:string;text:string;cta?:string;onPress:()=>void }) { const palette=usePalette(); return <Pressable onPress={onPress} style={[styles.card,{backgroundColor:palette.surface,borderColor:palette.border}]}><View style={styles.cardCopy}>{eyebrow ? <Text style={styles.cardEyebrow}>{eyebrow}</Text> : null}<Text style={[styles.cardTitle,{color:palette.navy}]}>{title}</Text><Text style={[styles.copy,{color:palette.muted}]}>{text}</Text>{cta ? <Text style={styles.cardCta}>{cta}</Text> : null}</View><Text style={styles.arrow}>{"\u203a"}</Text></Pressable>; }

const styles = StyleSheet.create({ intro:{gap:8},eyebrow:{color:colors.sapphire,fontSize:13,fontWeight:'800',letterSpacing:1.4},description:{color:colors.muted,fontSize:17,lineHeight:25},loadingState:{alignItems:'center',gap:14,justifyContent:'center',minHeight:220},stateCard:{backgroundColor:colors.surface,borderColor:colors.border,borderRadius:20,borderWidth:1,gap:12,margin:18,padding:20},stateTitle:{color:colors.navy,fontSize:20,fontWeight:'900',lineHeight:27,textAlign:'center'},stateCopy:{color:colors.muted,fontSize:15,lineHeight:22,textAlign:'center'},identity:{backgroundColor:colors.surface,borderColor:colors.border,borderRadius:20,borderWidth:1,gap:14,padding:17},identityHeading:{alignItems:'center',flexDirection:'row',gap:12},identityCopy:{flex:1,gap:3},identityLabel:{color:colors.sapphire,fontSize:11,fontWeight:'900',letterSpacing:1},handle:{color:colors.navy,fontSize:20,fontWeight:'900'},editIcon:{alignItems:'center',backgroundColor:colors.sapphireSoft,borderRadius:18,height:36,justifyContent:'center',width:36},photo:{borderRadius:30,height:60,width:60},photoPlaceholder:{alignItems:'center',backgroundColor:colors.sapphireSoft,borderRadius:30,height:60,justifyContent:'center',width:60},avatarLetter:{color:colors.sapphire,fontSize:21,fontWeight:'900'},editForm:{gap:12},handleInputRow:{alignItems:'center',backgroundColor:colors.white,borderColor:colors.border,borderRadius:14,borderWidth:1,flexDirection:'row',minHeight:52,paddingHorizontal:14},at:{color:colors.sapphire,fontSize:18,fontWeight:'900'},handleInput:{color:colors.navy,flex:1,fontSize:16,minHeight:50},input:{backgroundColor:colors.white,borderColor:colors.border,borderRadius:14,borderWidth:1,color:colors.navy,fontSize:16,minHeight:52,paddingHorizontal:14},multiline:{minHeight:78,paddingTop:13,textAlignVertical:'top'},preferences:{backgroundColor:colors.surface,borderColor:colors.border,borderRadius:20,borderWidth:1,gap:12,padding:17},preferencesTitle:{color:colors.navy,fontSize:19,fontWeight:'900'},optionBlock:{gap:7},optionLabel:{color:colors.navy,fontSize:14,fontWeight:'800'},optionWrap:{flexDirection:'row',flexWrap:'wrap',gap:7},option:{borderColor:colors.border,borderRadius:18,borderWidth:1,paddingHorizontal:12,paddingVertical:8},optionActive:{backgroundColor:colors.sapphire,borderColor:colors.sapphire},optionText:{color:colors.navy,fontSize:13,fontWeight:'700'},optionTextActive:{color:colors.white},switchRow:{alignItems:'center',flexDirection:'row',justifyContent:'space-between'},switchText:{color:colors.navy,fontSize:15,fontWeight:'700'},editActions:{flexDirection:'row',gap:9},editActionButton:{flex:1},primary:{alignItems:'center',backgroundColor:colors.sapphire,borderRadius:15,justifyContent:'center',minHeight:52,paddingHorizontal:18},primaryText:{color:colors.white,fontSize:14,fontWeight:'900'},secondary:{alignItems:'center',borderColor:colors.border,borderRadius:15,borderWidth:1,justifyContent:'center',minHeight:52,paddingHorizontal:18},secondaryText:{color:colors.navy,fontSize:14,fontWeight:'900'},usage:{backgroundColor:colors.sapphireSoft,borderRadius:18,gap:5,padding:16},usageTitle:{color:colors.sapphire,fontSize:17,fontWeight:'900'},copy:{color:colors.muted,fontSize:15,lineHeight:22},card:{alignItems:'center',backgroundColor:colors.surface,borderColor:colors.border,borderRadius:20,borderWidth:1,flexDirection:'row',minHeight:96,padding:18},cardCopy:{flex:1,gap:6},cardEyebrow:{color:colors.gold,fontSize:11,fontWeight:'900',letterSpacing:1},cardTitle:{color:colors.navy,fontSize:18,fontWeight:'900'},cardCta:{color:colors.sapphire,fontSize:12,fontWeight:'900',letterSpacing:.7},arrow:{color:colors.sapphire,fontSize:32},error:{color:colors.danger,fontSize:14,lineHeight:21,textAlign:'center'} });





