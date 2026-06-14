import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useTodoStore = create(
  persist(
    (set, get) => ({
      todos: [],
      filter: 'all',
      searchQuery: '',
      lastDeletedTodo: null,
      theme: 'light',

      addTodo: (text, category) =>
        set((state) => ({
          todos: [
            ...state.todos,
            {
              id: Date.now().toString(),
              text,
              category,
              completed: false,
              createdAt: Date.now(),
            },
          ],
        })),

      toggleTodo: (id) =>
        set((state) => ({
          todos: state.todos.map((t) =>
            t.id === id ? { ...t, completed: !t.completed } : t
          ),
        })),

      updateTodo: (id, updates) =>
        set((state) => ({
          todos: state.todos.map((t) =>
            t.id === id ? { ...t, ...updates } : t
          ),
        })),

      deleteTodo: (id) =>
        set((state) => {
          const todo = state.todos.find((t) => t.id === id);
          return {
            todos: state.todos.filter((t) => t.id !== id),
            lastDeletedTodo: todo,
          };
        }),

      undoDelete: () =>
        set((state) => {
          if (!state.lastDeletedTodo) return state;
          return {
            todos: [...state.todos, state.lastDeletedTodo].sort(
              (a, b) => a.createdAt - b.createdAt
            ),
            lastDeletedTodo: null,
          };
        }),

      setFilter: (filter) => set({ filter }),

      setSearchQuery: (query) => set({ searchQuery: query }),

      reorderTodos: (todos) => set({ todos }),

      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === 'light' ? 'dark' : 'light',
        })),
    }),
    { name: 'todo-app-storage' }
  )
);

export default useTodoStore;
