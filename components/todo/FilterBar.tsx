import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { AppText } from '@/components/ui';
import { colors, spacing, radius, shadows, typography } from '@/theme';
import { Filter } from '@/types/todo';

type Props = {
  active: Filter;
  onChange: (filter: Filter) => void;
  counts: { all: number; active: number; completed: number };
};

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all',       label: 'All'    },
  { key: 'active',    label: 'Active' },
  { key: 'completed', label: 'Done'   },
];

export function FilterBar({ active, onChange, counts }: Props) {
  return (
    <View style={styles.container}>
      {FILTERS.map(({ key, label }) => (
        <TouchableOpacity
          key={key}
          onPress={() => onChange(key)}
          style={[styles.btn, active === key && styles.activeBtn]}
          activeOpacity={0.8}
        >
          <AppText
            variant="label"
            style={[styles.label, active === key && styles.activeLabel]}
          >
            {label}
          </AppText>
          <View style={[styles.pill, active === key && styles.activePill]}>
            <AppText variant="caption" style={styles.pillText}>
              {counts[key]}
            </AppText>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.primaryLight,
    borderRadius: radius.lg,
    padding: spacing.xs,
    marginBottom: spacing.lg,
  },
  btn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm + 1,
    borderRadius: radius.md + 1,
    gap: spacing.xs + 2,
  },
  activeBtn: {
    backgroundColor: colors.surface,
    ...shadows.sm,
  },
  label:       { color: colors.textMuted },
  activeLabel: { color: colors.primary },
  pill: {
    backgroundColor: colors.border,
    borderRadius: radius.full,
    minWidth: 20,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xs + 1,
  },
  activePill: { backgroundColor: colors.primary },
  pillText:   { color: colors.textInverse, fontWeight: typography.bold },
});
