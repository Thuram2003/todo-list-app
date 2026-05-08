import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, typography, spacing, radius } from '@/theme';

type Variant = 'primary' | 'success' | 'warning' | 'danger' | 'neutral';

type Props = {
  label: string;
  variant?: Variant;
  icon?: React.ReactNode;
};

const VARIANT_STYLES = {
  primary: { bg: colors.primaryLight,  text: colors.primary },
  success: { bg: colors.successLight,  text: colors.success },
  warning: { bg: colors.warningLight,  text: colors.warning },
  danger:  { bg: colors.dangerLight,   text: colors.danger  },
  neutral: { bg: colors.surfaceSecondary, text: colors.textSecondary },
};

export function Badge({ label, variant = 'neutral', icon }: Props) {
  const v = VARIANT_STYLES[variant];

  return (
    <View style={[styles.badge, { backgroundColor: v.bg }]}>
      {icon}
      <Text style={[styles.label, { color: v.text }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.full,
    gap: spacing.xs,
  },
  label: {
    fontSize: typography.xs,
    fontWeight: typography.semibold,
    textTransform: 'capitalize',
  },
});
