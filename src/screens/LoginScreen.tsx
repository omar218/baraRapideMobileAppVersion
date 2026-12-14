import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import PrimaryButton from '../components/PrimaryButton';
import ScreenHeader from '../components/ScreenHeader';
import { colors, radii, spacing } from '../theme';

type LoginMode = 'sms' | 'password';
interface Props { onBack: () => void; onSuccess: () => void }

function LoginScreen({ onBack, onSuccess }: Props): React.JSX.Element {
  const [mode, setMode] = useState<LoginMode>('sms');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);

  const login = (): void => {
    if (phone.replace(/\D/g, '').length !== 10) { Alert.alert('Numéro invalide', 'Saisissez les 10 chiffres de votre numéro ivoirien.'); return; }
    if (mode === 'sms' && otp.length !== 6) { Alert.alert('Code invalide', 'Le code doit contenir 6 chiffres.'); return; }
    if (mode === 'password' && password.length < 6) { Alert.alert('Mot de passe invalide', 'Votre mot de passe doit contenir au moins 6 caractères.'); return; }
    onSuccess();
  };

  return (
    <View style={styles.screen}><ScreenHeader title="Connexion" onBack={onBack} /><KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <View style={styles.intro}><Text style={styles.title}>Ravi de vous revoir !</Text><Text style={styles.subtitle}>Connectez-vous à votre espace BaraRapide pour gérer vos interventions et services du quotidien.</Text></View>
        <View style={styles.switch}>
          <Pressable accessibilityRole="tab" accessibilityState={{ selected: mode === 'sms' }} onPress={() => setMode('sms')} style={[styles.mode, mode === 'sms' && styles.modeActive]}><Text style={[styles.modeText, mode === 'sms' && styles.modeTextActive]}>▣ SMS & Téléphone</Text></Pressable>
          <Pressable accessibilityRole="tab" accessibilityState={{ selected: mode === 'password' }} onPress={() => setMode('password')} style={[styles.mode, mode === 'password' && styles.modeActive]}><Text style={[styles.modeText, mode === 'password' && styles.modeTextActive]}>♙ Mot de passe</Text></Pressable>
        </View>
        <View style={styles.card}>
          <View style={styles.labelRow}><Text style={styles.label}>Numéro de téléphone portable</Text><Text style={styles.network}>Orange / MTN / Moov</Text></View>
          <View style={styles.phone}><Text style={styles.prefix}>CI <Text style={styles.plus}>+225</Text></Text><TextInput accessibilityLabel="Numéro de téléphone" autoComplete="tel" keyboardType="phone-pad" maxLength={14} onChangeText={setPhone} placeholder="07 00 00 00 00" placeholderTextColor={colors.subtle} style={styles.phoneField} value={phone} /><Text style={styles.phoneIcon}>▯</Text></View>
          {mode === 'sms' ? <>
            <View style={styles.labelRow}><Text style={styles.label}>Code de vérification (OTP)</Text><Pressable accessibilityRole="button" onPress={() => Alert.alert('Code demandé', 'Un code sera envoyé par SMS lorsque le service sera activé.')}><Text style={styles.linkText}>▯ Renvoyer le code</Text></Pressable></View>
            <TextInput accessibilityLabel="Code de vérification à 6 chiffres" keyboardType="number-pad" maxLength={6} onChangeText={value => setOtp(value.replace(/\D/g, ''))} placeholder="• • • • • •" placeholderTextColor={colors.muted} style={styles.otp} value={otp} />
            <Text style={styles.helper}>ⓘ Code à 6 chiffres transmis instantanément par SMS.</Text>
          </> : <>
            <Text style={styles.label}>Mot de passe</Text><TextInput accessibilityLabel="Mot de passe" autoCapitalize="none" autoComplete="password" onChangeText={setPassword} placeholder="Votre mot de passe" placeholderTextColor={colors.subtle} secureTextEntry style={styles.otp} value={password} />
          </>}
          <View style={styles.rememberRow}><Pressable accessibilityRole="checkbox" accessibilityState={{ checked: remember }} onPress={() => setRemember(value => !value)} style={styles.rememberControl}><View style={[styles.checkbox, remember && styles.checkboxChecked]}>{remember && <Text style={styles.checkboxText}>✓</Text>}</View><Text style={styles.rememberText}>Se souvenir de moi</Text></Pressable><Pressable accessibilityRole="button" onPress={() => Alert.alert('Réinitialisation', 'La réinitialisation sera disponible après activation du service.')}><Text style={styles.linkText}>Oublié ?</Text></Pressable></View>
          <PrimaryButton label="Me connecter  →" onPress={login} />
          <Pressable accessibilityRole="button" onPress={() => Alert.alert('Biométrie indisponible', 'Cette fonctionnalité sera disponible après activation sécurisée sur cet appareil.')} style={styles.biometric}><Text style={styles.biometricText}>◎ Accès rapide biométrique (Face ID / Empreinte)</Text></Pressable>
        </View>
        <View style={styles.security}><View style={styles.securityIcon}><Text style={styles.securityIconText}>⬟</Text></View><View style={styles.securityCopy}><Text style={styles.securityTitle}>Séquestre & KYC Activés</Text><Text style={styles.securityText}>Paiements protégés Wave, MTN & Orange</Text></View><Text style={styles.lock}>♙</Text></View>
      </ScrollView>
    </KeyboardAvoidingView></View>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: colors.background, flex: 1 }, flex: { flex: 1 }, content: { gap: spacing.md, paddingBottom: 28, paddingHorizontal: 20, paddingTop: 22 },
  intro: { alignItems: 'center', gap: 7 }, title: { color: colors.text, fontSize: 25, fontWeight: '900' }, subtitle: { color: colors.muted, fontSize: 14, lineHeight: 21, maxWidth: 340, textAlign: 'center' },
  switch: { backgroundColor: '#ECEFEB', borderRadius: radii.pill, flexDirection: 'row', padding: 4 }, mode: { alignItems: 'center', borderRadius: radii.pill, flex: 1, justifyContent: 'center', minHeight: 44, paddingHorizontal: 5 }, modeActive: { backgroundColor: colors.forest }, modeText: { color: colors.muted, fontSize: 12, fontWeight: '700' }, modeTextActive: { color: colors.surface },
  card: { backgroundColor: colors.card, borderRadius: 18, gap: 12, padding: 16 }, labelRow: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' }, label: { color: colors.text, fontSize: 12, fontWeight: '800' }, network: { color: colors.goldDark, fontSize: 10, fontWeight: '800' },
  phone: { alignItems: 'center', backgroundColor: colors.surface, borderColor: colors.border, borderRadius: 12, borderWidth: 1, flexDirection: 'row', minHeight: 52, paddingHorizontal: 11 }, prefix: { borderRightColor: colors.border, borderRightWidth: 1, color: colors.text, fontSize: 12, fontWeight: '700', paddingRight: 10 }, plus: { color: colors.forest, fontSize: 15, fontWeight: '900' }, phoneField: { color: colors.text, flex: 1, fontSize: 15, paddingHorizontal: 10 }, phoneIcon: { color: colors.subtle, fontSize: 19 },
  linkText: { color: colors.goldDark, fontSize: 11, fontWeight: '800' }, otp: { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: 12, borderWidth: 1, color: colors.text, fontSize: 17, minHeight: 51, paddingHorizontal: 14, textAlign: 'center' }, helper: { color: colors.muted, fontSize: 12, marginTop: -4 },
  rememberRow: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' }, rememberControl: { alignItems: 'center', flexDirection: 'row', gap: 8 }, checkbox: { alignItems: 'center', borderColor: colors.subtle, borderRadius: 4, borderWidth: 1, height: 19, justifyContent: 'center', width: 19 }, checkboxChecked: { backgroundColor: colors.forest, borderColor: colors.forest }, checkboxText: { color: colors.surface, fontSize: 13, fontWeight: '900' }, rememberText: { color: colors.muted, fontSize: 12 }, biometric: { alignItems: 'center', backgroundColor: '#E1E4E0', borderRadius: radii.pill, justifyContent: 'center', minHeight: 48, paddingHorizontal: 10 }, biometricText: { color: colors.text, fontSize: 12, fontWeight: '700', textAlign: 'center' },
  security: { alignItems: 'center', backgroundColor: colors.goldSoft, borderRadius: 15, flexDirection: 'row', gap: 10, padding: 13 }, securityIcon: { alignItems: 'center', backgroundColor: '#FFC95E', borderRadius: radii.pill, height: 40, justifyContent: 'center', width: 40 }, securityIconText: { color: colors.goldDark, fontSize: 20, fontWeight: '900' }, securityCopy: { flex: 1, gap: 3 }, securityTitle: { color: colors.text, fontSize: 13, fontWeight: '800' }, securityText: { color: colors.muted, fontSize: 11 }, lock: { color: colors.forest, fontSize: 18 },
});

export default LoginScreen;
