import React from 'react';
import { Text, TextStyle, StyleSheet } from 'react-native';
import { colors, typography } from '@/theme';

type Variant =
  | 'h1' | 'h2' | 'h3'
  | 'body' | 'bodySmall'
  | 'label' | 'caption'
  | 'link';

type Props = {
  children: React.ReactNode;
  variant?: Variant;
  color?: string;
  style?: TextStyle;
  numberOfLines?: number;
};

const VARIANT_STYLES: Record<Variant, TextStyle> = {
  h1:        { fontSize: typography.xxl,  fontWeight: typography.extrabold, color: colors.textPrimary,   letterSpacing: -0.5 },
  h2:        { fontSize: typography.xl,   fontWeight: typography.bold,      color: colors.textPrimary,   letterSpacing: -0.3 },
  h3:        { fontSize: typography.lg,   fontWeight: typography.bold,      color: colors.textPrimary   },
  body:      { fontSize: typography.base, fontWeight: typography.regular,   color: colors.textPrimary   },
  bodySmall: { fontSize: typography.sm,   fontWeight: typography.regular,   color: colors.textSecondary },
  label:     { fontSize: typography.sm,   fontWeight: typography.semibold,  color: colors.textSecondary },
  caption:   { fontSize: typography.xs,   fontWeight: typography.regular,   color: colors.textMuted     },
  link:      { fontSize: typography.base, fontWeight: typography.semibold,  color: colors.primary       },
};

export function AppText({ children, variant = 'body', color, style, numberOfLines }: Props) {
  return (
    <Text
      style={[VARIANT_STYLES[variant], color ? { color } : undefined, style]}
      numberOfLines={numberOfLines}
    >
      {children}
    </Text>
  );
}
