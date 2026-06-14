import { useMemo, useState } from 'react';
import Chip from '@mui/material/Chip';
import Container from '../components/layout/Container';
import useTodoStore from '../features/todos/store/useTodoStore';
import StyledCheckbox from '../components/ui/Checkbox';
import { CATEGORIES } from '../features/todos/components/TaskInput';

const chipColorMap = {
  work: 'primary',
  personal: 'success',
  urgent: 'warning',
};

export default function Categories() {
  const todos = useTodoStore((s) => s.todos);
  const toggleTodo = useTodoStore((s) => s.toggleTodo);
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return todos;
    return todos.filter((t) => t.category === activeCategory);
  }, [todos, activeCategory]);

  const counts = useMemo(() => {
    const map = {};
    todos.forEach((t) => {
      map[t.category] = (map[t.category] || 0) + 1;
    });
    return map;
  }, [todos]);

  return (
    <Container className="py-4 xs:py-5 sm:py-6 md:py-8 lg:py-10">
      <h2 className="text-lg xs:text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-3 xs:mb-4 sm:mb-6 lg:mb-8">
        Categories
      </h2>

      <div className="flex flex-wrap gap-1.5 xs:gap-2 mb-4 xs:mb-6">
        <Chip
          label={`All (${todos.length})`}
          onClick={() => setActiveCategory('all')}
          color={activeCategory === 'all' ? 'primary' : 'default'}
          variant={activeCategory === 'all' ? 'filled' : 'outlined'}
          sx={{ fontWeight: 500, cursor: 'pointer', fontSize: { xs: '0.75rem', sm: '0.8125rem' } }}
        />
        {CATEGORIES.map(({ value, label, color }) => (
          <Chip
            key={value}
            label={`${label} (${counts[value] || 0})`}
            onClick={() => setActiveCategory(value)}
            color={activeCategory === value ? chipColorMap[value] : 'default'}
            variant={activeCategory === value ? 'filled' : 'outlined'}
            sx={{ fontWeight: 500, cursor: 'pointer', fontSize: { xs: '0.75rem', sm: '0.8125rem' } }}
          />
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-gray-400 dark:text-gray-500 py-8 xs:py-10 sm:py-12">
          No tasks in this category
        </p>
      ) : (
        <div className="space-y-1.5 xs:space-y-2">
          {filtered.map((todo) => {
            const cat = CATEGORIES.find((c) => c.value === todo.category);
            return (
              <div
                key={todo.id}
                className={`flex items-center gap-2 xs:gap-3 p-2 xs:p-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 ${
                  todo.completed ? 'opacity-60' : ''
                }`}
              >
                <StyledCheckbox
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                />
                <span
                  className={`flex-1 text-xs xs:text-sm leading-relaxed truncate ${
                    todo.completed
                      ? 'line-through text-gray-400 dark:text-gray-500'
                      : 'text-gray-800 dark:text-gray-200'
                  }`}
                >
                  {todo.text}
                </span>
                <Chip
                  label={cat?.label || 'Work'}
                  color={chipColorMap[todo.category] || 'primary'}
                  size="small"
                  variant="outlined"
                  sx={{ height: { xs: 20, sm: 22 }, fontWeight: 500, fontSize: { xs: '0.625rem', sm: '0.75rem' } }}
                />
              </div>
            );
          })}
        </div>
      )}
    </Container>
  );
}
