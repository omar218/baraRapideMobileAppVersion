import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import BrandMark from './BrandMark';
import { colors } from '../theme';

interface ScreenHeaderProps {
  title: string;
  onBack: () => void;
  showProfile?: boolean;
}

function ScreenHeader({ title, onBack, showProfile = true }: ScreenHeaderProps): React.JSX.Element {
  return (
    <View style={styles.header}>
      <Pressable accessibilityLabel="Retour" accessibilityRole="button" hitSlop={10} onPress={onBack} style={styles.back}><Text style={styles.backText}>‹</Text></Pressable>
      <BrandMark compact />
      <Text style={styles.title}>{title}</Text>
      {showProfile && <View style={styles.profile}><Text style={styles.profileText}>◎</Text></View>}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { alignItems: 'center', borderBottomColor: colors.border, borderBottomWidth: StyleSheet.hairlineWidth, flexDirection: 'row', minHeight: 58, paddingHorizontal: 18, gap: 9 },
  back: { alignItems: 'center', height: 38, justifyContent: 'center', width: 24 },
  backText: { color: colors.text, fontSize: 32, lineHeight: 36 },
  title: { color: colors.text, flex: 1, fontSize: 17, fontWeight: '800' },
  profile: { alignItems: 'center', backgroundColor: colors.forest, borderRadius: 999, height: 38, justifyContent: 'center', width: 38 },
  profileText: { color: colors.surface, fontSize: 18 },
});

export default ScreenHeader;
