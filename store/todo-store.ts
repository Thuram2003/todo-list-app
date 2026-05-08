import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Todo, Filter } from '@/types/todo';

type TodoStore = {
  todos: Todo[];
  filter: Filter;
  addTodo: (todo: Omit<Todo, 'id' | 'createdAt'>) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  updateTodo: (id: string, updates: Partial<Todo>) => void;
  setFilter: (filter: Filter) => void;
  loadTodos: () => Promise<void>;
  saveTodos: (todos: Todo[]) => Promise<void>;
};

export const useTodoStore = create<TodoStore>((set, get) => ({
  todos: [],
  filter: 'all',

  addTodo: (todo) => {
    const newTodo: Todo = {
      ...todo,
      id: Date.now().toString(),
      createdAt: Date.now(),
    };
    const updated = [newTodo, ...get().todos];
    set({ todos: updated });
    get().saveTodos(updated);
  },

  toggleTodo: (id) => {
    const updated = get().todos.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    set({ todos: updated });
    get().saveTodos(updated);
  },

  deleteTodo: (id) => {
    const updated = get().todos.filter((t) => t.id !== id);
    set({ todos: updated });
    get().saveTodos(updated);
  },

  updateTodo: (id, updates) => {
    const updated = get().todos.map((t) =>
      t.id === id ? { ...t, ...updates } : t
    );
    set({ todos: updated });
    get().saveTodos(updated);
  },

  setFilter: (filter) => set({ filter }),

  loadTodos: async () => {
    try {
      const stored = await AsyncStorage.getItem('@todos');
      if (stored) set({ todos: JSON.parse(stored) });
    } catch (e) {
      console.error('Failed to load todos', e);
    }
  },

  saveTodos: async (todos) => {
    try {
      await AsyncStorage.setItem('@todos', JSON.stringify(todos));
    } catch (e) {
      console.error('Failed to save todos', e);
    }
  },
}));

// Derived selectors
export const selectFilteredTodos = (todos: Todo[], filter: Filter) => {
  if (filter === 'active') return todos.filter((t) => !t.completed);
  if (filter === 'completed') return todos.filter((t) => t.completed);
  return todos;
};
