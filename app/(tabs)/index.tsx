import React, { useEffect, useState } from 'react';
import { View, FlatList, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useTodoStore, selectFilteredTodos } from '@/store/todo-store';
import { TodoItem } from '@/components/todo/TodoItem';
import { TodoModal } from '@/components/todo/TodoModal';
import { FilterBar } from '@/components/todo/FilterBar';
import { EmptyState } from '@/components/todo/EmptyState';
import { AppText } from '@/components/ui';
import { colors, spacing, radius, shadows, typography } from '@/theme';
import { Todo } from '@/types/todo';

export default function HomeScreen() {
  const { todos, filter, setFilter, loadTodos } = useTodoStore();
  const [modalVisible, setModalVisible] = useState(false);
  const [editTodo, setEditTodo] = useState<Todo | null>(null);
  const [search, setSearch] = useState('');

  useEffect(() => { loadTodos(); }, []);

  const filtered = selectFilteredTodos(todos, filter).filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  const counts = {
    all:       todos.length,
    active:    todos.filter((t) => !t.completed).length,
    completed: todos.filter((t) => t.completed).length,
  };

  const handleEdit  = (todo: Todo) => { setEditTodo(todo); setModalVisible(true); };
  const handleClose = () => { setModalVisible(false); setEditTodo(null); };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>

        {/* Header */}
        <View style={styles.header}>
          <View>
            <AppText variant="h1">My Tasks</AppText>
            <AppText variant="bodySmall" style={styles.subtitle}>
              {counts.active === 0
                ? 'All done for today 🎉'
                : `${counts.active} task${counts.active !== 1 ? 's' : ''} remaining`}
            </AppText>
          </View>
          <TouchableOpacity style={styles.addBtn} onPress={() => setModalVisible(true)} activeOpacity={0.85}>
            <Feather name="plus" size={24} color={colors.textInverse} />
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View style={styles.searchBox}>
          <Feather name="search" size={16} color={colors.textMuted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search tasks..."
            placeholderTextColor={colors.textMuted}
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Feather name="x" size={16} color={colors.textMuted} />
            </TouchableOpacity>
          )}
        </View>

        {/* Filter Tabs */}
        <FilterBar active={filter} onChange={setFilter} counts={counts} />

        {/* Task List */}
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <TodoItem todo={item} onEdit={handleEdit} />}
          ListEmptyComponent={<EmptyState filter={filter} />}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={filtered.length === 0 ? styles.emptyList : styles.list}
        />
      </View>

      <TodoModal visible={modalVisible} onClose={handleClose} editTodo={editTodo} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  subtitle: { marginTop: spacing.xs },
  addBtn: {
    backgroundColor: colors.primary,
    width: 48,
    height: 48,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.primary,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    height: 46,
    marginBottom: spacing.md,
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchInput: {
    flex: 1,
    fontSize: typography.sm + 1,
    color: colors.textPrimary,
    paddingVertical: 0,
  },
  list:      { paddingBottom: spacing.xl },
  emptyList: { flex: 1 },
});
