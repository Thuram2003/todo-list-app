import React from 'react';
import { View, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { Todo } from '@/types/todo';
import { useTodoStore } from '@/store/todo-store';
import { AppText } from '@/components/ui';
import { colors, spacing, radius, shadows, typography } from '@/theme';

type Props = {
  todo: Todo;
  onEdit: (todo: Todo) => void;
};

const PRIORITY_CONFIG = {
  low:    { color: colors.success,  bg: colors.successLight, label: 'Low'    },
  medium: { color: colors.warning,  bg: colors.warningLight, label: 'Medium' },
  high:   { color: colors.danger,   bg: colors.dangerLight,  label: 'High'   },
};

export function TodoItem({ todo, onEdit }: Props) {
  const { toggleTodo, deleteTodo } = useTodoStore();
  const priority = PRIORITY_CONFIG[todo.priority];

  const handleDelete = () => {
    Alert.alert('Delete Task', `Delete "${todo.title}"?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteTodo(todo.id) },
    ]);
  };

  return (
    <View style={[styles.card, todo.completed && styles.cardDone]}>
      {/* Priority accent bar */}
      <View style={[styles.accent, { backgroundColor: priority.color }]} />

      {/* Checkbox */}
      <TouchableOpacity onPress={() => toggleTodo(todo.id)} style={styles.check} activeOpacity={0.7}>
        <View style={[
          styles.checkCircle,
          todo.completed && { backgroundColor: colors.success, borderColor: colors.success },
        ]}>
          {todo.completed && <Feather name="check" size={12} color={colors.textInverse} />}
        </View>
      </TouchableOpacity>

      {/* Content */}
      <View style={styles.body}>
        <AppText
          variant="body"
          style={[styles.taskTitle, todo.completed && styles.taskDone]}
          numberOfLines={1}
        >
          {todo.title}
        </AppText>
        {todo.description ? (
          <AppText variant="caption" style={styles.taskDesc} numberOfLines={2}>
            {todo.description}
          </AppText>
        ) : null}
        <View style={[styles.badge, { backgroundColor: priority.bg }]}>
          <MaterialCommunityIcons name="flag" size={10} color={priority.color} />
          <AppText variant="caption" style={[styles.badgeText, { color: priority.color }]}>
            {priority.label}
          </AppText>
        </View>
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => onEdit(todo)} style={styles.actionBtn} activeOpacity={0.7}>
          <Feather name="edit-2" size={15} color={colors.primary} />
        </TouchableOpacity>
        <TouchableOpacity onPress={handleDelete} style={styles.actionBtn} activeOpacity={0.7}>
          <Feather name="trash-2" size={15} color={colors.danger} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    marginBottom: spacing.sm + 2,
    overflow: 'hidden',
    ...shadows.md,
  },
  cardDone:    { opacity: 0.55 },
  accent:      { width: 4, alignSelf: 'stretch' },
  check:       { padding: spacing.md },
  checkCircle: {
    width: 22,
    height: 22,
    borderRadius: radius.full,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
    paddingVertical: spacing.md,
    paddingRight: spacing.xs,
    gap: spacing.xs,
  },
  taskTitle:  { fontWeight: typography.semibold },
  taskDone:   { textDecorationLine: 'line-through', color: colors.textMuted },
  taskDesc:   { lineHeight: 17 },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.full,
    gap: spacing.xs,
    marginTop: 2,
  },
  badgeText:  { fontWeight: typography.semibold },
  actions:    { flexDirection: 'row', paddingRight: spacing.sm, gap: 2 },
  actionBtn:  { padding: spacing.sm, borderRadius: radius.md },
});
