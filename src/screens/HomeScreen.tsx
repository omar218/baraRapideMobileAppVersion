import React, { useMemo, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import BrandMark from '../components/BrandMark';
import { serviceDomains } from '../data/mockData';
import { colors, radii, spacing } from '../theme';
import type { AppTab, LanguageId, ServiceDomain } from '../types';

interface Props { activeTab: AppTab; selectedLanguage: LanguageId; onSelectTab: (tab: AppTab) => void; onSelectLanguage: (language: LanguageId) => void }
interface TabItem { id: AppTab; label: string; icon: string }

const tabs: readonly TabItem[] = [
  { id: 'home', label: 'Accueil', icon: '⌂' },
  { id: 'services', label: 'Services', icon: '⚒' },
  { id: 'requests', label: 'Demandes', icon: '▤' },
  { id: 'profile', label: 'Profil', icon: '◎' },
];

function ServiceCard({ service, onPress }: { service: ServiceDomain; onPress: () => void }): React.JSX.Element {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.serviceCard}>
      <View style={styles.serviceImage}><Text style={styles.highlight}>{service.highlight}</Text><Text style={styles.serviceIcon}>{service.icon}</Text></View>
      <Text style={styles.serviceName}>{service.name}</Text><Text style={styles.serviceDescription}>{service.description}</Text>
      <View style={styles.serviceFooter}><Text style={styles.detail}>{service.detail}</Text><Text style={styles.arrow}>→</Text></View>
    </Pressable>
  );
}

function HomeScreen({ activeTab, selectedLanguage, onSelectTab, onSelectLanguage }: Props): React.JSX.Element {
  const [query, setQuery] = useState('');
  const visible = useMemo(() => serviceDomains.filter(service => `${service.name} ${service.description}`.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())), [query]);
  const alertEmergency = (): void => Alert.alert('SOS BaraRapide', 'En cas de danger immédiat, contactez directement les services d’urgence locaux.', [{ text: 'Compris' }]);
  const openService = (service: ServiceDomain): void => Alert.alert(service.name, `${service.description}\n\n${service.detail}. La mise en relation sera bientôt disponible.`);

  return (
    <View style={styles.screen}>
      <View style={styles.header}><BrandMark compact /><View style={styles.headerActions}><Pressable accessibilityRole="button" onPress={alertEmergency} style={styles.sos}><Text style={styles.sosText}>✱ SOS</Text></Pressable><Pressable accessibilityRole="button" onPress={() => onSelectTab('profile')} style={styles.profileButton}><Text style={styles.profileText}>◎</Text></Pressable></View></View>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        {activeTab === 'home' && <>
          <View style={styles.welcome}><View style={styles.welcomeTop}><Text style={styles.date}>● ABIDJAN, CI</Text><Text style={styles.date}>VOTRE QUOTIDIEN, SIMPLIFIÉ</Text></View><Text style={styles.greeting}>Bonjour Aminata,</Text><Text style={styles.location}>⌖ Abidjan, Cocody Blockhauss</Text>
            <View style={styles.languages}>
              <Pressable onPress={() => onSelectLanguage('fr')} style={[styles.languageChip, selectedLanguage === 'fr' && styles.languageSelected]}><Text style={[styles.languageText, selectedLanguage === 'fr' && styles.languageTextSelected]}>FR</Text></Pressable>
              <Pressable onPress={() => onSelectLanguage('nouchi')} style={[styles.languageChip, selectedLanguage === 'nouchi' && styles.languageSelected]}><Text style={[styles.languageText, selectedLanguage === 'nouchi' && styles.languageTextSelected]}>Nouchi</Text></Pressable>
              <Pressable onPress={() => onSelectLanguage('baoule')} style={styles.languageChip}><Text style={styles.languageText}>+ Ivoirian</Text></Pressable>
            </View>
          </View>
          <View style={styles.search}><Text style={styles.searchIcon}>⌕</Text><TextInput accessibilityLabel="Rechercher un service" onChangeText={setQuery} placeholder="Dis-moi ce qu’il te faut..." placeholderTextColor={colors.muted} style={styles.searchInput} value={query} /><Pressable accessibilityRole="button" onPress={() => Alert.alert('Recherche vocale', 'La recherche vocale sera disponible après activation du service.')} style={styles.mic}><Text style={styles.micText}>♫</Text></Pressable></View>
          <View style={styles.emergency}><View style={styles.emergencyIcon}><Text style={styles.emergencyIconText}>◇</Text></View><View style={styles.emergencyCopy}><View style={styles.emergencyTitleRow}><Text style={styles.emergencyTitle}>SOS URGENCE 3-MIN</Text><Text style={styles.direct}>DIRECT</Text></View><Text style={styles.emergencyText}>Pompiers, ambulance locale, fuite d’eau critique</Text></View><Pressable accessibilityRole="button" onPress={alertEmergency} style={styles.alert}><Text style={styles.alertText}>Alerter</Text></Pressable></View>
          <View style={styles.sectionHeading}><View><Text style={styles.sectionTitle}>Services Essentiels</Text><Text style={styles.sectionSubtitle}>Qualité certifiée & intervention rapide à Abidjan</Text></View><Text style={styles.domain}>6 DOMAINES</Text></View>
          {visible.length === 0 ? <View style={styles.emptyInline}><Text style={styles.emptyTitle}>Aucun service trouvé</Text><Text style={styles.emptyText}>Modifiez votre recherche pour découvrir nos domaines.</Text></View> : <View style={styles.grid}>{visible.map(service => <ServiceCard key={service.id} service={service} onPress={() => openService(service)} />)}</View>}
        </>}
        {activeTab === 'services' && <>
          <Text style={styles.pageTitle}>Tous nos services</Text><Text style={styles.pageSubtitle}>Des professionnels vérifiés, proches de vous.</Text>
          {visible.length === 0 ? <View style={styles.empty}><Text style={styles.emptyIcon}>⌕</Text><Text style={styles.emptyTitle}>Aucun service trouvé</Text><Text style={styles.emptyText}>Essayez un autre mot-clé.</Text></View> : <View style={styles.grid}>{visible.map(service => <ServiceCard key={service.id} service={service} onPress={() => openService(service)} />)}</View>}
        </>}
        {activeTab === 'requests' && <View style={styles.empty}><Text style={styles.emptyIcon}>▤</Text><Text style={styles.pageTitle}>Mes demandes</Text><Text style={styles.emptyTitle}>Pas encore de demande</Text><Text style={styles.emptyText}>Vos interventions apparaîtront ici.</Text></View>}
        {activeTab === 'profile' && <View style={styles.profileScreen}><Text style={styles.pageTitle}>Mon profil</Text><View style={styles.profileCard}><View style={styles.avatar}><Text style={styles.avatarText}>A</Text></View><View style={styles.profileCopy}><Text style={styles.profileName}>Aminata</Text><Text style={styles.profileAddress}>Abidjan, Cocody Blockhauss</Text></View><Text style={styles.verified}>✓</Text></View>{['Mes informations', 'Ma langue : Français', 'Paiements sécurisés', 'Aide & assistance'].map(item => <View key={item} style={styles.menuRow}><Text style={styles.menuText}>{item}</Text><Text style={styles.menuArrow}>›</Text></View>)}</View>}
      </ScrollView>
      <View style={styles.bottomBar}>{tabs.map(tab => { const selected = activeTab === tab.id; return <Pressable key={tab.id} accessibilityRole="tab" accessibilityState={{ selected }} onPress={() => onSelectTab(tab.id)} testID={`tab-${tab.id}`} style={styles.tab}><Text style={[styles.tabIcon, selected && styles.tabSelected]}>{tab.icon}</Text><Text style={[styles.tabLabel, selected && styles.tabSelected]}>{tab.label}</Text></Pressable>; })}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: colors.background, flex: 1 }, header: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', minHeight: 58, paddingHorizontal: 18 }, headerActions: { alignItems: 'center', flexDirection: 'row', gap: 9 }, sos: { backgroundColor: colors.red, borderRadius: radii.pill, paddingHorizontal: 15, paddingVertical: 9 }, sosText: { color: colors.surface, fontSize: 13, fontWeight: '900' }, profileButton: { alignItems: 'center', backgroundColor: colors.forest, borderRadius: radii.pill, height: 38, justifyContent: 'center', width: 38 }, profileText: { color: colors.surface, fontSize: 19 },
  content: { gap: spacing.md, paddingBottom: 20, paddingHorizontal: 18, paddingTop: 6 }, welcome: { backgroundColor: colors.forest, borderRadius: 16, gap: 5, padding: 15 }, welcomeTop: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' }, date: { color: '#D5B05D', fontSize: 9, fontWeight: '900' }, greeting: { color: colors.surface, fontSize: 24, fontWeight: '900' }, location: { color: colors.mint, fontSize: 12 }, languages: { flexDirection: 'row', gap: 6, marginTop: 8 }, languageChip: { borderColor: 'rgba(255,255,255,0.3)', borderRadius: radii.pill, borderWidth: 1, paddingHorizontal: 10, paddingVertical: 5 }, languageSelected: { backgroundColor: colors.surface }, languageText: { color: colors.surface, fontSize: 10, fontWeight: '700' }, languageTextSelected: { color: colors.forest },
  search: { alignItems: 'center', backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radii.pill, borderWidth: 1, flexDirection: 'row', gap: 8, minHeight: 52, paddingHorizontal: 13 }, searchIcon: { color: colors.forest, fontSize: 22 }, searchInput: { color: colors.text, flex: 1, fontSize: 14 }, mic: { alignItems: 'center', backgroundColor: colors.gold, borderRadius: radii.pill, height: 38, justifyContent: 'center', width: 38 }, micText: { color: colors.surface, fontSize: 18 },
  emergency: { alignItems: 'center', backgroundColor: colors.red, borderRadius: 15, flexDirection: 'row', gap: 9, padding: 12 }, emergencyIcon: { alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.19)', borderRadius: radii.pill, height: 38, justifyContent: 'center', width: 38 }, emergencyIconText: { color: colors.surface, fontSize: 22 }, emergencyCopy: { flex: 1, gap: 4 }, emergencyTitleRow: { alignItems: 'center', flexDirection: 'row', gap: 5 }, emergencyTitle: { color: colors.surface, fontSize: 13, fontWeight: '900' }, direct: { backgroundColor: colors.surface, borderRadius: radii.pill, color: colors.red, fontSize: 8, fontWeight: '900', paddingHorizontal: 6, paddingVertical: 3 }, emergencyText: { color: '#FFE0DF', fontSize: 10 }, alert: { backgroundColor: colors.surface, borderRadius: radii.pill, paddingHorizontal: 13, paddingVertical: 9 }, alertText: { color: colors.red, fontSize: 12, fontWeight: '900' },
  sectionHeading: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' }, sectionTitle: { color: colors.forest, fontSize: 20, fontWeight: '900' }, sectionSubtitle: { color: colors.muted, fontSize: 11 }, domain: { backgroundColor: colors.goldSoft, borderRadius: 6, color: colors.goldDark, fontSize: 9, fontWeight: '900', paddingHorizontal: 8, paddingVertical: 6 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 }, serviceCard: { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: 15, borderWidth: 1, flexBasis: '48%', flexGrow: 1, gap: 7, maxWidth: '49%', padding: 9 }, serviceImage: { alignItems: 'center', backgroundColor: '#E9EEE7', borderRadius: 10, height: 95, justifyContent: 'center', overflow: 'hidden' }, highlight: { alignSelf: 'flex-start', backgroundColor: colors.forest, borderBottomRightRadius: 8, color: colors.surface, fontSize: 9, fontWeight: '900', left: 0, paddingHorizontal: 7, paddingVertical: 5, position: 'absolute', top: 0 }, serviceIcon: { fontSize: 43 }, serviceName: { color: colors.text, fontSize: 15, fontWeight: '900' }, serviceDescription: { color: colors.muted, fontSize: 11, lineHeight: 15, minHeight: 32 }, serviceFooter: { alignItems: 'center', borderTopColor: colors.border, borderTopWidth: StyleSheet.hairlineWidth, flexDirection: 'row', justifyContent: 'space-between', paddingTop: 6 }, detail: { color: colors.forest, fontSize: 10, fontWeight: '800' }, arrow: { color: colors.forest, fontSize: 17 },
  pageTitle: { color: colors.text, fontSize: 23, fontWeight: '900' }, pageSubtitle: { color: colors.muted, fontSize: 13 }, emptyInline: { alignItems: 'center', backgroundColor: colors.card, borderRadius: 14, padding: 22 }, empty: { alignItems: 'center', flex: 1, justifyContent: 'center', minHeight: 260 }, emptyIcon: { color: colors.forest, fontSize: 40, marginBottom: 10 }, emptyTitle: { color: colors.text, fontSize: 16, fontWeight: '800', marginTop: 5, textAlign: 'center' }, emptyText: { color: colors.muted, fontSize: 13, marginTop: 5, textAlign: 'center' },
  profileScreen: { gap: 16 }, profileCard: { alignItems: 'center', backgroundColor: colors.surface, borderColor: colors.border, borderRadius: 16, borderWidth: 1, flexDirection: 'row', gap: 12, padding: 14 }, avatar: { alignItems: 'center', backgroundColor: colors.forest, borderRadius: radii.pill, height: 48, justifyContent: 'center', width: 48 }, avatarText: { color: colors.surface, fontSize: 22, fontWeight: '900' }, profileCopy: { flex: 1 }, profileName: { color: colors.text, fontSize: 16, fontWeight: '800' }, profileAddress: { color: colors.muted, fontSize: 12 }, verified: { color: colors.forest, fontSize: 18 }, menuRow: { alignItems: 'center', backgroundColor: colors.surface, borderBottomColor: colors.border, borderBottomWidth: StyleSheet.hairlineWidth, flexDirection: 'row', justifyContent: 'space-between', minHeight: 52, paddingHorizontal: 14 }, menuText: { color: colors.text, fontSize: 13 }, menuArrow: { color: colors.muted, fontSize: 22 },
  bottomBar: { alignItems: 'center', backgroundColor: colors.surface, borderTopColor: colors.border, borderTopWidth: StyleSheet.hairlineWidth, flexDirection: 'row', justifyContent: 'space-around', minHeight: 64, paddingTop: 6 }, tab: { alignItems: 'center', flex: 1, gap: 2, justifyContent: 'center', minHeight: 50 }, tabIcon: { color: colors.muted, fontSize: 21, fontWeight: '800' }, tabLabel: { color: colors.muted, fontSize: 10, fontWeight: '700' }, tabSelected: { color: colors.forest },
});

export default HomeScreen;
