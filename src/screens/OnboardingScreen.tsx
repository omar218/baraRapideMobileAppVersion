import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import BrandMark from '../components/BrandMark';
import PrimaryButton from '../components/PrimaryButton';
import { communes, promiseFeatures } from '../data/mockData';
import { colors, radii, spacing } from '../theme';
import type { PromiseFeature } from '../types';

interface Props { onStart: () => void; onLogin: () => void }

function Feature({ feature }: { feature: PromiseFeature }): React.JSX.Element {
  return (
    <View style={styles.feature}>
      <View style={[styles.featureIcon, feature.tone === 'gold' && styles.featureGold, feature.tone === 'green' && styles.featureGreen]}>
        <Text style={styles.featureIconText}>{feature.icon === 'lock' ? '▣' : feature.icon === 'shield' ? '✓' : '✚'}</Text>
      </View>
      <View style={styles.featureCopy}>
        <View style={styles.featureTitleRow}><Text style={styles.featureTitle}>{feature.title}</Text><Text style={[styles.featureBadge, feature.tone === 'gold' && styles.goldBadge, feature.tone === 'green' && styles.redBadge]}>{feature.badge}</Text></View>
        <Text style={styles.featureDescription}>{feature.description}</Text>
        {feature.tone === 'neutral' && <View style={styles.paymentRow}><Text style={styles.payment}>Wave</Text><Text style={styles.payment}>Orange Money</Text><Text style={styles.payment}>MTN MoMo</Text></View>}
      </View>
    </View>
  );
}

function OnboardingScreen({ onStart, onLogin }: Props): React.JSX.Element {
  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false} style={styles.screen}>
      <View style={styles.top}>
        <BrandMark />
        <Pressable accessibilityRole="button" onPress={onStart} style={styles.drap}><Text style={styles.drapText}>♟  Y’a drap ?</Text></Pressable>
      </View>
      <View style={styles.hero}>
        <Text style={styles.city}>🏘️  🌴  🏙️</Text>
        <View style={styles.quote}><Text style={styles.eyebrow}>3 MIN CHRONO</Text><Text style={styles.quoteText}>« Le technicien est déjà en route chez toi ! »</Text></View>
        <View style={styles.escrow}><Text style={styles.escrowTitle}>▣  Séquestre Sécurisé</Text><Text style={styles.escrowText}>Payé via Wave & Orange Money seulement après satisfaction !</Text></View>
        <Text style={styles.active}>● 342 Pros en action aujourd’hui</Text>
      </View>
      <Text style={styles.kicker}>⌂  Le réseau d’entraide d’Abidjan</Text>
      <Text style={styles.headline}>Tous tes services d’urgence, vite fait, bien fait !</Text>
      <Text style={styles.intro}>De Yopougon à Bingerville, trouve en quelques secondes des artisans certifiés, soignants et dépanneurs sous protection financière intégrale.</Text>
      <View style={styles.sectionHeading}><Text style={styles.sectionTitle}>La promesse BaraRapide</Text><Text style={styles.reliable}>FIABLE À 100%</Text></View>
      {promiseFeatures.map(feature => <Feature feature={feature} key={feature.title} />)}
      <View style={styles.communesCard}>
        <Text style={styles.communesTitle}>ACTIF DANS VOS COMMUNES</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.communesRow}>
          {communes.map(commune => <View key={commune} style={styles.commune}><Text style={styles.communeText}>📍 {commune}</Text></View>)}
        </ScrollView>
      </View>
      <Text style={styles.social}>👩🏾‍🔧 👨🏿‍🔧  Rejoignez plus de <Text style={styles.socialBold}>18 000 Abidjanais sereins</Text></Text>
      <PrimaryButton label="Commencer l’expérience  →" onPress={onStart} testID="onboarding-start" />
      <Pressable accessibilityRole="button" onPress={onLogin} style={styles.loginLink}><Text style={styles.loginText}>Déjà un compte ?  <Text style={styles.loginAction}>Se connecter</Text></Text></Pressable>
      <Text style={styles.security}>♙ Cryptage SSL 256-bit  •  Conforme ARTCI</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: colors.background, flex: 1 },
  content: { gap: spacing.md, paddingBottom: 28, paddingHorizontal: 20, paddingTop: 14 },
  top: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
  drap: { backgroundColor: '#E9ECE7', borderRadius: radii.pill, paddingHorizontal: 13, paddingVertical: 8 },
  drapText: { color: colors.text, fontSize: 12, fontWeight: '700' },
  hero: { backgroundColor: '#17573A', borderRadius: 20, height: 228, justifyContent: 'space-between', overflow: 'hidden', padding: 14 },
  city: { fontSize: 46, left: 92, position: 'absolute', top: 48 },
  quote: { alignSelf: 'flex-start', backgroundColor: colors.surface, borderRadius: 14, maxWidth: '58%', padding: 11 },
  eyebrow: { color: colors.forest, fontSize: 10, fontWeight: '900' },
  quoteText: { color: colors.text, fontSize: 12, fontWeight: '700', marginTop: 4 },
  escrow: { alignSelf: 'flex-end', backgroundColor: '#FFC95E', borderRadius: 14, maxWidth: '62%', padding: 11 },
  escrowTitle: { color: '#563B09', fontSize: 11, fontWeight: '900' },
  escrowText: { color: '#563B09', fontSize: 11, marginTop: 3 },
  active: { alignSelf: 'flex-start', backgroundColor: colors.surface, borderRadius: radii.pill, color: colors.text, fontSize: 11, fontWeight: '700', overflow: 'hidden', paddingHorizontal: 12, paddingVertical: 7 },
  kicker: { alignSelf: 'flex-start', backgroundColor: colors.goldSoft, borderRadius: radii.pill, color: colors.goldDark, fontSize: 12, fontWeight: '800', overflow: 'hidden', paddingHorizontal: 12, paddingVertical: 7 },
  headline: { color: colors.text, fontSize: 25, fontWeight: '900', lineHeight: 31 },
  intro: { color: colors.muted, fontSize: 15, lineHeight: 22 },
  sectionHeading: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
  sectionTitle: { color: colors.text, fontSize: 20, fontWeight: '800' },
  reliable: { color: colors.goldDark, fontSize: 10, fontWeight: '900' },
  feature: { alignItems: 'flex-start', backgroundColor: colors.card, borderRadius: radii.card, flexDirection: 'row', gap: 12, padding: 14 },
  featureIcon: { alignItems: 'center', backgroundColor: '#E1E5E0', borderRadius: 14, height: 54, justifyContent: 'center', width: 54 },
  featureGreen: { backgroundColor: colors.forest },
  featureGold: { backgroundColor: '#FFC95E' },
  featureIconText: { color: colors.forest, fontSize: 22, fontWeight: '900' },
  featureCopy: { flex: 1, gap: 5 },
  featureTitleRow: { alignItems: 'center', flexDirection: 'row', flexWrap: 'wrap', gap: 7, justifyContent: 'space-between' },
  featureTitle: { color: colors.text, flexShrink: 1, fontSize: 14, fontWeight: '800' },
  featureBadge: { backgroundColor: '#E5E8E2', borderRadius: radii.pill, color: colors.muted, fontSize: 9, fontWeight: '800', overflow: 'hidden', paddingHorizontal: 7, paddingVertical: 4 },
  goldBadge: { backgroundColor: colors.mint, color: colors.forest },
  redBadge: { backgroundColor: colors.redSoft, color: colors.red },
  featureDescription: { color: colors.muted, fontSize: 12, lineHeight: 17 },
  paymentRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 3 },
  payment: { backgroundColor: colors.surface, borderRadius: 6, color: colors.text, fontSize: 10, fontWeight: '700', paddingHorizontal: 7, paddingVertical: 5 },
  communesCard: { backgroundColor: '#ECEFEB', borderRadius: 14, gap: 9, padding: 12 },
  communesTitle: { color: colors.muted, fontSize: 11, fontWeight: '800' },
  communesRow: { gap: 8 },
  commune: { backgroundColor: colors.surface, borderRadius: radii.pill, paddingHorizontal: 11, paddingVertical: 8 },
  communeText: { color: colors.text, fontSize: 12, fontWeight: '700' },
  social: { color: colors.muted, fontSize: 13, textAlign: 'center' },
  socialBold: { color: colors.text, fontWeight: '800' },
  loginLink: { alignItems: 'center', justifyContent: 'center', paddingVertical: 4 },
  loginText: { color: colors.muted, fontSize: 13 },
  loginAction: { color: colors.forest, fontWeight: '800', textDecorationLine: 'underline' },
  security: { color: colors.muted, fontSize: 11, textAlign: 'center' },
});

export default OnboardingScreen;
