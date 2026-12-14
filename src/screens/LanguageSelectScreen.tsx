import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import PrimaryButton from '../components/PrimaryButton';
import ScreenHeader from '../components/ScreenHeader';
import { languages } from '../data/mockData';
import { colors, radii, spacing } from '../theme';
import type { LanguageId, LanguageOption } from '../types';

interface Props { selected: LanguageId; onSelect: (id: LanguageId) => void; onContinue: () => void; onBack: () => void }

function LanguageCard({ language, selected, onPress }: { language: LanguageOption; selected: boolean; onPress: () => void }): React.JSX.Element {
  return (
    <Pressable accessibilityRole="radio" accessibilityState={{ selected }} onPress={onPress} testID={`language-${language.id}`} style={[styles.card, selected && styles.cardSelected]}>
      <View style={[styles.initials, selected && styles.initialsSelected]}><Text style={styles.initialsText}>{language.initials}</Text></View>
      <View style={styles.copy}><View style={styles.nameRow}><Text style={styles.name}>{language.name}</Text>{language.badge && <Text style={[styles.badge, language.badge === 'Par défaut' && styles.defaultBadge]}>{language.badge}</Text>}</View><Text style={styles.description}>{language.subtitle}</Text></View>
      <View style={[styles.radio, selected && styles.radioSelected]}>{selected && <Text style={styles.check}>✓</Text>}</View>
    </Pressable>
  );
}

function LanguageSelectScreen({ selected, onSelect, onContinue, onBack }: Props): React.JSX.Element {
  const local = languages.filter(item => item.group === 'local');
  const international = languages.filter(item => item.group === 'international');
  return (
    <View style={styles.screen}>
      <ScreenHeader title="Inscription" onBack={onBack} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.stepRow}><Text style={styles.step}>● ÉTAPE 1/3</Text><Text style={styles.stepName}>Configuration initiale</Text></View>
        <View style={styles.progress}><View style={styles.progressFill} /></View>
        <View style={styles.hero}><View style={styles.heroIcon}><Text style={styles.heroIconText}>▣</Text></View><View style={styles.heroCopy}><Text style={styles.heroBadge}>● Abidjan Proximité</Text><Text style={styles.heroTitle}>Comment préférez-vous échanger ?</Text><Text style={styles.heroText}>BaraRapide parle votre langue, à l’écrit comme à la voix !</Text></View></View>
        <View style={styles.voice}><View style={styles.sound}><Text style={styles.soundText}>◖))</Text></View><View style={styles.voiceCopy}><Text style={styles.voiceTitle}>Aperçu vocal : Nouchi</Text><Text numberOfLines={1} style={styles.voiceText}>« Y’a fohi ! Quel grotto ou quel môgô tu cherches ? »</Text></View><Text style={styles.voiceBadge}>♫ Voix HD</Text></View>
        <View style={styles.groupHeading}><Text style={styles.groupTitle}>☀ Langues ivoiriennes & populaires</Text><Text style={styles.groupBadge}>Local first</Text></View>
        {local.map(language => <LanguageCard key={language.id} language={language} selected={selected === language.id} onPress={() => onSelect(language.id)} />)}
        <View style={styles.groupHeading}><Text style={styles.groupTitle}>🌐 Langues internationales</Text><Text style={[styles.groupBadge, styles.worldBadge]}>Monde & diaspora</Text></View>
        {international.map(language => <LanguageCard key={language.id} language={language} selected={selected === language.id} onPress={() => onSelect(language.id)} />)}
        <View style={styles.notice}><Text style={styles.noticeIcon}>✓</Text><Text style={styles.noticeText}>Tous les contrats d’intervention et alertes SOS s’adapteront automatiquement à cette langue.</Text></View>
        <PrimaryButton label="Valider et continuer  →" onPress={onContinue} testID="language-continue" />
        <Text style={styles.footnote}>Modifiable à tout moment depuis les réglages de votre profil.</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: colors.background, flex: 1 }, content: { gap: spacing.sm, paddingBottom: 25, paddingHorizontal: 20, paddingTop: 16 },
  stepRow: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' }, step: { color: colors.forest, fontSize: 13, fontWeight: '900' }, stepName: { color: colors.muted, fontSize: 12 },
  progress: { backgroundColor: '#E4E7E2', borderRadius: radii.pill, height: 7, marginBottom: 14, overflow: 'hidden' }, progressFill: { backgroundColor: colors.gold, height: '100%', width: '34%' },
  hero: { alignItems: 'flex-start', backgroundColor: colors.forest, borderRadius: 16, flexDirection: 'row', gap: 14, marginBottom: 10, padding: 18 }, heroIcon: { alignItems: 'center', backgroundColor: '#18573A', borderRadius: radii.pill, height: 52, justifyContent: 'center', width: 52 }, heroIconText: { color: colors.gold, fontSize: 24, fontWeight: '900' }, heroCopy: { flex: 1, gap: 6 }, heroBadge: { color: colors.mint, fontSize: 11, fontWeight: '800' }, heroTitle: { color: colors.surface, fontSize: 22, fontWeight: '900', lineHeight: 28 }, heroText: { color: colors.mint, fontSize: 13, lineHeight: 19 },
  voice: { alignItems: 'center', backgroundColor: colors.card, borderRadius: 16, flexDirection: 'row', gap: 10, marginBottom: 8, padding: 12 }, sound: { alignItems: 'center', backgroundColor: '#FFC95E', borderRadius: radii.pill, height: 44, justifyContent: 'center', width: 44 }, soundText: { color: colors.forest, fontSize: 15, fontWeight: '900' }, voiceCopy: { flex: 1 }, voiceTitle: { color: colors.text, fontSize: 13, fontWeight: '800' }, voiceText: { color: colors.muted, fontSize: 11, marginTop: 3 }, voiceBadge: { backgroundColor: '#E3E7E2', borderRadius: radii.pill, color: colors.muted, fontSize: 10, fontWeight: '800', paddingHorizontal: 8, paddingVertical: 6 },
  groupHeading: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 }, groupTitle: { color: colors.text, flexShrink: 1, fontSize: 15, fontWeight: '800' }, groupBadge: { backgroundColor: colors.goldSoft, borderRadius: radii.pill, color: colors.goldDark, fontSize: 10, fontWeight: '800', paddingHorizontal: 9, paddingVertical: 5 }, worldBadge: { backgroundColor: '#E6E9E5', color: colors.muted },
  card: { alignItems: 'center', backgroundColor: colors.card, borderColor: 'transparent', borderRadius: 15, borderWidth: 1, flexDirection: 'row', gap: 12, minHeight: 72, paddingHorizontal: 13, paddingVertical: 11 }, cardSelected: { backgroundColor: '#EEF2ED', borderColor: '#DDE6DE' }, initials: { alignItems: 'center', backgroundColor: '#E1E5E0', borderRadius: radii.pill, height: 42, justifyContent: 'center', width: 42 }, initialsSelected: { backgroundColor: '#EFDDB8' }, initialsText: { color: colors.text, fontSize: 13, fontWeight: '800' }, copy: { flex: 1, gap: 4 }, nameRow: { alignItems: 'center', flexDirection: 'row', gap: 7 }, name: { color: colors.text, fontSize: 14, fontWeight: '800' }, badge: { backgroundColor: '#FFC95E', borderRadius: 5, color: colors.goldDark, fontSize: 9, fontWeight: '900', paddingHorizontal: 6, paddingVertical: 3 }, defaultBadge: { backgroundColor: colors.forest, color: colors.surface }, description: { color: colors.muted, fontSize: 11, lineHeight: 15 }, radio: { alignItems: 'center', backgroundColor: '#E1E4E0', borderRadius: radii.pill, height: 24, justifyContent: 'center', width: 24 }, radioSelected: { backgroundColor: colors.forest }, check: { color: colors.surface, fontSize: 14, fontWeight: '900' },
  notice: { alignItems: 'center', backgroundColor: '#E8EBE7', borderRadius: 12, flexDirection: 'row', gap: 9, marginTop: 6, padding: 12 }, noticeIcon: { color: colors.forest, fontSize: 17, fontWeight: '900' }, noticeText: { color: colors.muted, flex: 1, fontSize: 12, lineHeight: 17 }, footnote: { color: colors.subtle, fontSize: 12, textAlign: 'center' },
});

export default LanguageSelectScreen;
