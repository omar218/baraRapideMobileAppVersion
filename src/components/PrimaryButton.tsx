import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, radii } from '../theme';

interface PrimaryButtonProps {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  testID?: string;
}

function PrimaryButton({ label, onPress, disabled = false, testID }: PrimaryButtonProps): React.JSX.Element {
  return (
    <Pressable accessibilityRole="button" disabled={disabled} onPress={onPress} testID={testID} style={({ pressed }) => [styles.button, disabled && styles.disabled, pressed && !disabled && styles.pressed]}>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { alignItems: 'center', backgroundColor: colors.forest, borderRadius: radii.button, justifyContent: 'center', minHeight: 54, paddingHorizontal: 20 },
  pressed: { backgroundColor: colors.forestLight },
  disabled: { opacity: 0.55 },
  label: { color: colors.surface, fontSize: 16, fontWeight: '800', textAlign: 'center' },
});

export default PrimaryButton;
