import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { AppText } from '@/components/ui';
import { colors, spacing, radius, palette } from '@/theme';
import { Filter } from '@/types/todo';

type Props = { filter: Filter };

const MESSAGES: Record<Filter, { icon: keyof typeof Feather.glyphMap; title: string; subtitle: string }> = {
  all:       { icon: 'clipboard', title: 'No tasks yet',          subtitle: 'Tap the + button to add your first task' },
  active:    { icon: 'zap',       title: 'All caught up!',         subtitle: 'No active tasks remaining'               },
  completed: { icon: 'award',     title: 'Nothing completed yet',  subtitle: 'Complete a task to see it here'          },
};

export function EmptyState({ filter }: Props) {
  const { icon, title, subtitle } = MESSAGES[filter];
  return (
    <View style={styles.container}>
      <View style={styles.iconWrap}>
        <Feather name={icon} size={36} color={palette.primary100} />
      </View>
      <AppText variant="h3" style={styles.title}>{title}</AppText>
      <AppText variant="bodySmall" style={styles.subtitle}>{subtitle}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: spacing.xl * 2,
    gap: spacing.sm,
  },
  iconWrap: {
    width: 80,
    height: 80,
    borderRadius: radius.xxl,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  title:    { color: colors.textMuted,  marginTop: spacing.sm },
  subtitle: { color: colors.border,     textAlign: 'center', paddingHorizontal: spacing.xl * 2 },
});
