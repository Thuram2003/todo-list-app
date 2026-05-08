import React from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
} from 'react-native';
import { colors, typography, spacing, radius, shadows } from '@/theme';

type Variant = 'primary' | 'secondary' | 'ghost' | 'destructive' | 'outline';
type Size = 'sm' | 'md' | 'lg';

type Props = {
  label: string;
  onPress: () => void;
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  style?: ViewStyle;
  fullWidth?: boolean;
};

const VARIANT_STYLES = {
  primary:     { bg: colors.primary,    text: colors.textInverse, border: colors.primary,    shadow: shadows.primary },
  secondary:   { bg: colors.surface,    text: colors.textPrimary, border: colors.border,     shadow: shadows.sm },
  ghost:       { bg: 'transparent',     text: colors.primary,     border: 'transparent',     shadow: undefined },
  destructive: { bg: colors.danger,     text: colors.textInverse, border: colors.danger,     shadow: shadows.md },
  outline:     { bg: 'transparent',     text: colors.primary,     border: colors.primary,    shadow: undefined },
};

const SIZE_STYLES = {
  sm: { paddingVertical: spacing.xs,  paddingHorizontal: spacing.md, fontSize: typography.sm, borderRadius: radius.md },
  md: { paddingVertical: spacing.md,  paddingHorizontal: spacing.xl, fontSize: typography.base, borderRadius: radius.lg },
  lg: { paddingVertical: spacing.lg,  paddingHorizontal: spacing.xxl, fontSize: typography.md, borderRadius: radius.xl },
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  icon,
  iconPosition = 'left',
  style,
  fullWidth = false,
}: Props) {
  const v = VARIANT_STYLES[variant];
  const s = SIZE_STYLES[size];

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: v.bg,
          borderColor: v.border,
          paddingVertical: s.paddingVertical,
          paddingHorizontal: s.paddingHorizontal,
          borderRadius: s.borderRadius,
        },
        v.shadow,
        fullWidth && styles.fullWidth,
        (pressed || disabled) && styles.pressed,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={v.text} size="small" />
      ) : (
        <>
          {icon && iconPosition === 'left' && icon}
          <Text style={[styles.label, { color: v.text, fontSize: s.fontSize }]}>
            {label}
          </Text>
          {icon && iconPosition === 'right' && icon}
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    gap: spacing.sm,
  },
  fullWidth: {
    width: '100%',
  },
  pressed: {
    opacity: 0.7,
  },
  label: {
    fontWeight: typography.bold,
  },
});
