import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import PrimaryButton from '../components/PrimaryButton';
import ScreenHeader from '../components/ScreenHeader';
import { colors, radii, spacing } from '../theme';

interface Props { onContinue: () => void; onLogin: () => void; onBack: () => void }

const benefits: readonly string[] = [
  'Recevoir des missions géolocalisées dans votre commune',
  'Revenus garantis par séquestre et versés sur Mobile Money',
  'Badge KYC officiel & visibilité certifiée auprès des utilisateurs',
  'Assistance dédiée BaraRapide 7j/7 avec dispatch intelligent',
];

function ProviderIntroScreen({ onContinue, onLogin, onBack }: Props): React.JSX.Element {
  return (
    <View style={styles.screen}><ScreenHeader title="Inscription" onBack={onBack} /><ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.card}>
        <View style={styles.titleRow}><View style={styles.tool}><Text style={styles.toolText}>⚒</Text></View><View style={styles.titleCopy}><View style={styles.titleLine}><Text style={styles.title}>Je suis un Prestataire</Text><Text style={styles.proBadge}>Artisan & Pro</Text></View><Text style={styles.subtitle}>Plombier, électricien, soignant, livreur</Text></View></View>
        <View style={styles.illustration}><Text style={styles.street}>🏘️  🌴  🏠</Text><Text style={styles.worker}>🧑🏿‍🔧</Text><Text style={styles.caption}>✦ Badge Artisan Vérifié · Zéro impayé garanti</Text></View>
        <View style={styles.benefits}>{benefits.map(benefit => <View key={benefit} style={styles.benefit}><Text style={styles.benefitIcon}>✦</Text><Text style={styles.benefitText}>{benefit}</Text></View>)}</View>
        <PrimaryButton label="Devenir Prestataire Partenaire  ⚡" onPress={onContinue} testID="provider-continue" />
      </View>
      <View style={styles.security}><View style={styles.securityIcon}><Text style={styles.securityIconText}>⬟</Text></View><View style={styles.securityCopy}><Text style={styles.securityTitle}>BaraRapide Sécurise Chaque Échange</Text><Text style={styles.securityText}>Compatible Wave, Orange Money, MTN MoMo & Moov</Text></View><Text style={styles.securityCheck}>◇</Text></View>
      <View style={styles.loginArea}><Text style={styles.loginPrompt}>Vous avez déjà un compte ?</Text><Pressable accessibilityRole="button" onPress={onLogin}><Text style={styles.loginLink}>Se connecter</Text></Pressable></View>
    </ScrollView></View>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: colors.background, flex: 1 }, content: { gap: spacing.md, paddingBottom: 24, paddingHorizontal: 18, paddingTop: 16 },
  card: { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: 18, borderWidth: 1, gap: 16, padding: 16 }, titleRow: { alignItems: 'center', flexDirection: 'row', gap: 10 }, tool: { alignItems: 'center', backgroundColor: colors.goldSoft, borderRadius: radii.pill, height: 48, justifyContent: 'center', width: 48 }, toolText: { color: colors.goldDark, fontSize: 22 }, titleCopy: { flex: 1 }, titleLine: { alignItems: 'center', flexDirection: 'row', flexWrap: 'wrap', gap: 7 }, title: { color: colors.text, fontSize: 16, fontWeight: '800' }, proBadge: { backgroundColor: colors.goldSoft, borderRadius: radii.pill, color: colors.goldDark, fontSize: 10, fontWeight: '800', paddingHorizontal: 8, paddingVertical: 5 }, subtitle: { color: colors.muted, fontSize: 12, marginTop: 4 },
  illustration: { alignItems: 'center', backgroundColor: '#B9D3B4', borderRadius: 13, height: 150, justifyContent: 'center', overflow: 'hidden' }, street: { fontSize: 33, position: 'absolute', top: 20 }, worker: { fontSize: 72, marginTop: 8 }, caption: { alignSelf: 'stretch', backgroundColor: 'rgba(13,59,38,0.88)', bottom: 0, color: colors.surface, fontSize: 11, fontWeight: '800', paddingHorizontal: 10, paddingVertical: 8, position: 'absolute' },
  benefits: { gap: 13 }, benefit: { alignItems: 'flex-start', flexDirection: 'row', gap: 11 }, benefitIcon: { color: colors.goldDark, fontSize: 16, fontWeight: '900' }, benefitText: { color: colors.text, flex: 1, fontSize: 13, lineHeight: 18 },
  security: { alignItems: 'center', backgroundColor: colors.card, borderRadius: 15, flexDirection: 'row', gap: 10, padding: 13 }, securityIcon: { alignItems: 'center', backgroundColor: colors.mint, borderRadius: radii.pill, height: 40, justifyContent: 'center', width: 40 }, securityIconText: { color: colors.forest, fontSize: 20, fontWeight: '900' }, securityCopy: { flex: 1, gap: 3 }, securityTitle: { color: colors.text, fontSize: 12, fontWeight: '800' }, securityText: { color: colors.muted, fontSize: 11 }, securityCheck: { color: colors.forest, fontSize: 22 },
  loginArea: { alignItems: 'center', gap: 6, paddingTop: 10 }, loginPrompt: { color: colors.muted, fontSize: 13 }, loginLink: { color: colors.forest, fontSize: 14, fontWeight: '800', textDecorationLine: 'underline' },
});

export default ProviderIntroScreen;
