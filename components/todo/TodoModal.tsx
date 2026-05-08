import React, { useEffect, useRef } from 'react';
import {
  Modal,
  View,
  TextInput,
  TouchableOpacity,
  Pressable,
  StyleSheet,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { Todo, Priority } from '@/types/todo';
import { useTodoStore } from '@/store/todo-store';
import { AppText } from '@/components/ui';
import { colors, spacing, radius, shadows, typography } from '@/theme';

type Props = {
  visible: boolean;
  onClose: () => void;
  editTodo?: Todo | null;
};

const PRIORITIES: {
  key: Priority;
  label: string;
  color: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
}[] = [
  { key: 'low',    label: 'Low',    color: colors.success, icon: 'flag-outline' },
  { key: 'medium', label: 'Medium', color: colors.warning, icon: 'flag'         },
  { key: 'high',   label: 'High',   color: colors.danger,  icon: 'flag'         },
];

const SHEET_HEIGHT = Platform.OS === 'ios' ? 480 : 460;

export function TodoModal({ visible, onClose, editTodo }: Props) {
  const { addTodo, updateTodo } = useTodoStore();
  const titleRef = useRef<TextInput>(null);
  const descRef  = useRef<TextInput>(null);

  const [titleValue, setTitleValue] = React.useState('');
  const [descValue,  setDescValue]  = React.useState('');
  const [titleError, setTitleError] = React.useState('');
  const [priority,   setPriority]   = React.useState<Priority>('medium');

  // Animation values
  const sheetY      = useSharedValue(SHEET_HEIGHT);
  const backdropOp  = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      // Populate form
      if (editTodo) {
        setTitleValue(editTodo.title);
        setDescValue(editTodo.description ?? '');
        setPriority(editTodo.priority);
      } else {
        setTitleValue('');
        setDescValue('');
        setPriority('medium');
      }
      setTitleError('');

      // Animate in
      backdropOp.value = withTiming(1, { duration: 250 });
      sheetY.value     = withSpring(0, { damping: 20, stiffness: 200, mass: 0.8 });
    } else {
      // Animate out
      backdropOp.value = withTiming(0, { duration: 200 });
      sheetY.value     = withTiming(SHEET_HEIGHT, { duration: 250 });
    }
  }, [visible]);

  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: sheetY.value }],
  }));

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: backdropOp.value,
  }));

  const handleSubmit = () => {
    const trimmed = titleValue.trim();
    if (!trimmed) { setTitleError('Title is required'); return; }
    if (trimmed.length > 100) { setTitleError('Title must be under 100 characters'); return; }
    setTitleError('');

    const data = { title: trimmed, description: descValue.trim() || undefined, priority };
    if (editTodo) { updateTodo(editTodo.id, data); } else { addTodo({ ...data, completed: false }); }
    Keyboard.dismiss();
    onClose();
  };

  return (
    <Modal visible={visible} animationType="none" transparent statusBarTranslucent onRequestClose={onClose}>
      {/* Animated backdrop */}
      <TouchableWithoutFeedback onPress={() => { Keyboard.dismiss(); onClose(); }}>
        <Animated.View style={[styles.backdrop, backdropStyle]} />
      </TouchableWithoutFeedback>

      {/* Animated sheet */}
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <Animated.View style={[styles.sheet, sheetStyle]}>
          <View style={styles.handle} />

          {/* Header */}
          <View style={styles.header}>
            <AppText variant="h3">{editTodo ? 'Edit Task' : 'New Task'}</AppText>
            <TouchableOpacity
              onPress={() => { Keyboard.dismiss(); onClose(); }}
              style={styles.closeBtn}
              activeOpacity={0.7}
            >
              <Feather name="x" size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          {/* Title */}
          <AppText variant="label" style={styles.label}>Title *</AppText>
          <TextInput
            ref={titleRef}
            style={[styles.input, !!titleError && styles.inputError]}
            placeholder="What needs to be done?"
            placeholderTextColor={colors.textMuted}
            value={titleValue}
            onChangeText={(text) => { setTitleValue(text); if (titleError) setTitleError(''); }}
            returnKeyType="next"
            onSubmitEditing={() => descRef.current?.focus()}
            autoCorrect={false}
          />
          {!!titleError && (
            <View style={styles.errorRow}>
              <Feather name="alert-circle" size={12} color={colors.danger} />
              <AppText variant="caption" style={styles.errorText}>{titleError}</AppText>
            </View>
          )}

          {/* Description */}
          <AppText variant="label" style={styles.label}>Description (optional)</AppText>
          <TextInput
            ref={descRef}
            style={[styles.input, styles.textArea]}
            placeholder="Add more details..."
            placeholderTextColor={colors.textMuted}
            value={descValue}
            onChangeText={setDescValue}
            multiline
            numberOfLines={3}
            textAlignVertical="top"
          />

          {/* Priority */}
          <AppText variant="label" style={styles.label}>Priority</AppText>
          <View style={styles.priorityRow}>
            {PRIORITIES.map((p) => (
              <Pressable
                key={p.key}
                onPress={() => setPriority(p.key)}
                style={({ pressed }) => [
                  styles.priorityBtn,
                  priority === p.key && { backgroundColor: p.color, borderColor: p.color },
                  pressed && { opacity: 0.75 },
                ]}
              >
                <MaterialCommunityIcons
                  name={p.icon}
                  size={14}
                  color={priority === p.key ? colors.textInverse : p.color}
                />
                <AppText
                  variant="label"
                  color={priority === p.key ? colors.textInverse : colors.textSecondary}
                >
                  {p.label}
                </AppText>
              </Pressable>
            ))}
          </View>

          {/* Submit */}
          <Pressable
            style={({ pressed }) => [styles.submitBtn, pressed && { opacity: 0.85 }]}
            onPress={handleSubmit}
          >
            <Feather name={editTodo ? 'save' : 'plus-circle'} size={18} color={colors.textInverse} />
            <AppText variant="body" style={styles.submitText}>
              {editTodo ? 'Save Changes' : 'Add Task'}
            </AppText>
          </Pressable>
        </Animated.View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
  },
  sheet: {
    position: 'absolute',
    bottom: 0, left: 0, right: 0,
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.xxl + 4,
    borderTopRightRadius: radius.xxl + 4,
    paddingHorizontal: spacing.xxl,
    paddingBottom: Platform.OS === 'ios' ? spacing.huge : spacing.xxxl,
    paddingTop: spacing.md,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: colors.border,
    borderRadius: radius.full,
    alignSelf: 'center',
    marginBottom: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    marginBottom: spacing.sm,
    marginTop: spacing.md,
  },
  input: {
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontSize: typography.base,
    color: colors.textPrimary,
    backgroundColor: colors.surfaceSecondary,
  },
  inputError: {
    borderColor: colors.danger,
    backgroundColor: colors.dangerLight,
  },
  textArea: {
    height: 90,
    paddingTop: spacing.md,
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  errorText: { color: colors.danger },
  priorityRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  priorityBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm + 2,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.border,
    gap: spacing.xs,
    backgroundColor: colors.surfaceSecondary,
  },
  submitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    paddingVertical: spacing.md + 2,
    marginTop: spacing.xxl,
    gap: spacing.sm,
    ...shadows.primary,
  },
  submitText: {
    color: colors.textInverse,
    fontWeight: typography.bold,
  },
});
