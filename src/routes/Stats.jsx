import { useMemo } from 'react';
import Container from '../components/layout/Container';
import useTodoStore from '../features/todos/store/useTodoStore';
import { CATEGORIES } from '../features/todos/components/TaskInput';

export default function Stats() {
  const todos = useTodoStore((s) => s.todos);

  const stats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter((t) => t.completed).length;
    const active = total - completed;
    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

    const byCategory = CATEGORIES.map(({ value, label }) => {
      const catTodos = todos.filter((t) => t.category === value);
      const catCompleted = catTodos.filter((t) => t.completed).length;
      return {
        value,
        label,
        total: catTodos.length,
        completed: catCompleted,
        pct: catTodos.length > 0 ? Math.round((catCompleted / catTodos.length) * 100) : 0,
      };
    });

    return { total, completed, active, pct, byCategory };
  }, [todos]);

  if (stats.total === 0) {
    return (
      <Container className="py-4 xs:py-5 sm:py-6 md:py-8 lg:py-10">
        <h2 className="text-lg xs:text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-3 xs:mb-4 sm:mb-6 lg:mb-8">
          Statistics
        </h2>
        <p className="text-center text-gray-400 dark:text-gray-500 py-8 xs:py-10 sm:py-12">
          No data yet — add some tasks to see stats
        </p>
      </Container>
    );
  }

  return (
    <Container className="py-4 xs:py-5 sm:py-6 md:py-8 lg:py-10">
      <h2 className="text-lg xs:text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-3 xs:mb-4 sm:mb-6 lg:mb-8">
        Statistics
      </h2>

      {/* Summary cards */}
      <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-3 xs:gap-4 lg:gap-6 mb-6 xs:mb-8 lg:mb-10">
        <div className="p-3 xs:p-4 sm:p-5 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <p className="text-xs xs:text-sm text-gray-500 dark:text-gray-400 mb-0.5 xs:mb-1">Total Tasks</p>
          <p className="text-2xl xs:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100">{stats.total}</p>
        </div>
        <div className="p-3 xs:p-4 sm:p-5 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
          <p className="text-xs xs:text-sm text-gray-500 dark:text-gray-400 mb-0.5 xs:mb-1">Completed</p>
          <p className="text-2xl xs:text-3xl lg:text-4xl font-bold text-secondary-500">{stats.completed}</p>
        </div>
        <div className="p-3 xs:p-4 sm:p-5 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 xs:col-span-2 sm:col-span-1">
          <p className="text-xs xs:text-sm text-gray-500 dark:text-gray-400 mb-0.5 xs:mb-1">Active</p>
          <p className="text-2xl xs:text-3xl lg:text-4xl font-bold text-primary-500">{stats.active}</p>
        </div>
      </div>

      {/* Overall completion bar */}
      <div className="mb-6 xs:mb-8 lg:mb-10 p-3 xs:p-4 sm:p-5 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
        <div className="flex justify-between items-center mb-2 xs:mb-3">
          <h3 className="text-xs xs:text-sm font-semibold text-gray-700 dark:text-gray-300">
            Overall Completion
          </h3>
          <span className="text-xs xs:text-sm font-bold text-gray-900 dark:text-gray-100">
            {stats.pct}%
          </span>
        </div>
        <div className="h-2 xs:h-2.5 sm:h-3 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
          <div
            className="h-full rounded-full bg-primary-500 transition-all duration-500"
            style={{ width: `${stats.pct}%` }}
          />
        </div>
      </div>

      {/* Per-category breakdown */}
      <h3 className="text-xs xs:text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 xs:mb-3">
        Per Category
      </h3>
      <div className="space-y-2 xs:space-y-3 sm:space-y-4">
        {stats.byCategory.map((cat) => (
          <div
            key={cat.value}
            className="p-3 xs:p-4 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
          >
            <div className="flex justify-between items-center mb-1.5 xs:mb-2">
              <div className="flex items-center gap-1.5 xs:gap-2">
                <span className="text-xs xs:text-sm font-semibold text-gray-900 dark:text-gray-100">
                  {cat.label}
                </span>
                <span className="text-[10px] xs:text-xs text-gray-400 dark:text-gray-500">
                  {cat.completed}/{cat.total}
                </span>
              </div>
              <span className="text-xs xs:text-sm font-bold text-gray-900 dark:text-gray-100">
                {cat.pct}%
              </span>
            </div>
            <div className="h-1.5 xs:h-2 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${cat.pct}%`,
                  backgroundColor:
                    cat.value === 'work'
                      ? '#3b82f6'
                      : cat.value === 'personal'
                      ? '#22c55e'
                      : '#eab308',
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
}
