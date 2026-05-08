import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors, spacing } from '@/theme';

type Props = {
  vertical?: boolean;
  spacing?: 'sm' | 'md' | 'lg';
};

export function Divider({ vertical = false, spacing: s = 'md' }: Props) {
  const margin = { sm: spacing.sm, md: spacing.md, lg: spacing.lg }[s];

  return (
    <View
      style={[
        styles.divider,
        vertical
          ? { width: 1, marginHorizontal: margin, alignSelf: 'stretch' }
          : { height: 1, marginVertical: margin },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  divider: {
    backgroundColor: colors.border,
  },
});
