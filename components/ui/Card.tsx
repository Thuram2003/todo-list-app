import React from 'react';
import { View, ViewStyle, StyleSheet } from 'react-native';
import { colors, spacing, radius, shadows } from '@/theme';

type Props = {
  children: React.ReactNode;
  style?: ViewStyle;
  shadow?: 'sm' | 'md' | 'lg' | 'none';
  padding?: 'sm' | 'md' | 'lg' | 'none';
};

const PADDING = {
  none: 0,
  sm:   spacing.md,
  md:   spacing.lg,
  lg:   spacing.xxl,
};

export function Card({ children, style, shadow = 'md', padding = 'md' }: Props) {
  return (
    <View
      style={[
        styles.card,
        shadow !== 'none' && shadows[shadow],
        { padding: PADDING[padding] },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
  },
});
