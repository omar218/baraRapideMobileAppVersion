import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';

interface BrandMarkProps {
  compact?: boolean;
  centered?: boolean;
}

function BrandMark({ compact = false, centered = false }: BrandMarkProps): React.JSX.Element {
  return (
    <View style={[styles.row, centered && styles.centered]}>
      <View style={[styles.mark, compact && styles.markCompact]}>
        <Text style={[styles.markText, compact && styles.markTextCompact]}>BR</Text>
      </View>
      <View>
        <Text style={[styles.name, compact && styles.nameCompact]}>BaraRapide</Text>
        {!compact && <Text style={styles.abidjan}>ABIDJAN · CI</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { alignItems: 'center', flexDirection: 'row', gap: 9 },
  centered: { justifyContent: 'center' },
  mark: { alignItems: 'center', backgroundColor: colors.forest, borderColor: '#D99B26', borderRadius: 22, borderWidth: 2, height: 44, justifyContent: 'center', width: 44 },
  markCompact: { borderRadius: 17, height: 34, width: 34 },
  markText: { color: '#FFD06A', fontSize: 15, fontWeight: '900', letterSpacing: -1 },
  markTextCompact: { fontSize: 12 },
  name: { color: colors.forest, fontSize: 22, fontWeight: '900' },
  nameCompact: { fontSize: 18 },
  abidjan: { color: colors.muted, fontSize: 9, fontWeight: '800', letterSpacing: 1.1, marginTop: 1 },
});

export default BrandMark;
