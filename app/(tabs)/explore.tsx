import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useTodoStore } from '@/store/todo-store';
import { AppText, Card } from '@/components/ui';
import { colors, spacing, radius, typography, palette } from '@/theme';

export default function StatsScreen() {
  const { todos } = useTodoStore();

  const total     = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const active    = todos.filter((t) => !t.completed).length;
  const rate      = total > 0 ? Math.round((completed / total) * 100) : 0;

  const byPriority = {
    high:   todos.filter((t) => t.priority === 'high').length,
    medium: todos.filter((t) => t.priority === 'medium').length,
    low:    todos.filter((t) => t.priority === 'low').length,
  };

  const statCards = [
    { label: 'Total',     value: total,     icon: 'list'         as const, color: colors.primary,  bg: colors.primaryLight },
    { label: 'Completed', value: completed,  icon: 'check-circle' as const, color: colors.success,  bg: colors.successLight },
    { label: 'Active',    value: active,     icon: 'clock'        as const, color: colors.warning,  bg: colors.warningLight },
    { label: 'Rate',      value: `${rate}%`, icon: 'trending-up'  as const, color: palette.primary600, bg: colors.primaryLight },
  ];

  const priorities = [
    { label: 'High',   count: byPriority.high,   color: colors.danger  },
    { label: 'Medium', count: byPriority.medium,  color: colors.warning },
    { label: 'Low',    count: byPriority.low,     color: colors.success },
  ];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <AppText variant="h1">Statistics</AppText>
        <AppText variant="bodySmall" style={styles.subtitle}>Your productivity overview</AppText>

        {/* Stat Cards Grid */}
        <View style={styles.grid}>
          {statCards.map((s) => (
            <Card key={s.label} style={styles.statCard} padding="md">
              <View style={[styles.iconBox, { backgroundColor: s.bg }]}>
                <Feather name={s.icon} size={20} color={s.color} />
              </View>
              <AppText variant="h1" style={styles.cardValue}>{String(s.value)}</AppText>
              <AppText variant="caption">{s.label}</AppText>
            </Card>
          ))}
        </View>

        {/* Progress */}
        <Card style={styles.section} padding="lg">
          <AppText variant="h3" style={styles.sectionTitle}>Overall Progress</AppText>
          <View style={styles.progressBg}>
            <View style={[styles.progressFill, { width: `${rate}%` as any }]} />
          </View>
          <AppText variant="caption" style={styles.progressLabel}>{rate}% of tasks completed</AppText>
        </Card>

        {/* Priority Breakdown */}
        <Card style={styles.section} padding="lg">
          <AppText variant="h3" style={styles.sectionTitle}>By Priority</AppText>
          {priorities.map((p) => (
            <View key={p.label} style={styles.priorityRow}>
              <View style={[styles.dot, { backgroundColor: p.color }]} />
              <AppText variant="bodySmall" style={styles.priorityLabel}>{p.label}</AppText>
              <View style={styles.barBg}>
                <View
                  style={[
                    styles.barFill,
                    { backgroundColor: p.color, width: (total > 0 ? `${(p.count / total) * 100}%` : '0%') as any },
                  ]}
                />
              </View>
              <AppText variant="bodySmall" style={styles.priorityCount}>{p.count}</AppText>
            </View>
          ))}
        </Card>

        {/* Motivation */}
        {total > 0 && (
          <View style={styles.motivationCard}>
            <MaterialCommunityIcons name="lightning-bolt" size={20} color={colors.warning} />
            <AppText variant="bodySmall" style={styles.motivationText}>
              {rate === 100
                ? 'Perfect! All tasks done!'
                : rate >= 50
                ? 'Great progress, keep going!'
                : 'You got this, stay focused!'}
            </AppText>
          </View>
        )}

        <View style={{ height: spacing.xxxl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:      { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, paddingHorizontal: spacing.xl, paddingTop: spacing.xl },
  subtitle:  { marginTop: spacing.xs, marginBottom: spacing.xl },
  grid:      { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md, marginBottom: spacing.xxl },
  statCard:  { width: '47%' },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  cardValue:    { fontSize: typography.xl, marginBottom: 2 },
  section:      { marginBottom: spacing.md },
  sectionTitle: { marginBottom: spacing.md },
  progressBg: {
    height: 10,
    backgroundColor: colors.border,
    borderRadius: radius.sm,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: radius.sm,
  },
  progressLabel: { marginTop: spacing.sm },
  priorityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  dot:           { width: 10, height: 10, borderRadius: radius.full },
  priorityLabel: { width: 60 },
  barBg: {
    flex: 1,
    height: 8,
    backgroundColor: colors.surfaceSecondary,
    borderRadius: radius.sm,
    overflow: 'hidden',
  },
  barFill:       { height: '100%', borderRadius: radius.sm },
  priorityCount: { width: 20, textAlign: 'right', fontWeight: typography.bold },
  motivationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.warningLight,
    borderRadius: radius.lg,
    padding: spacing.md,
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: palette.warning500 + '44',
  },
  motivationText: { flex: 1, color: palette.warning600, fontWeight: typography.semibold },
});
