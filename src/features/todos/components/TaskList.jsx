import { useMemo } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { MdCheckCircleOutline } from 'react-icons/md';
import useTodoStore from '../store/useTodoStore';
import TaskItem from './TaskItem';

export default function TaskList() {
  const todos = useTodoStore((s) => s.todos);
  const filter = useTodoStore((s) => s.filter);
  const searchQuery = useTodoStore((s) => s.searchQuery);
  const reorderTodos = useTodoStore((s) => s.reorderTodos);

  const filtered = useMemo(() => {
    let result = todos;
    if (filter === 'active') result = result.filter((t) => !t.completed);
    if (filter === 'completed') result = result.filter((t) => t.completed);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter((t) => t.text.toLowerCase().includes(q));
    }
    return result;
  }, [todos, filter, searchQuery]);

  const activeItems = useMemo(() => filtered.filter((t) => !t.completed), [filtered]);
  const completedItems = useMemo(() => filtered.filter((t) => t.completed), [filtered]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = filtered.findIndex((t) => t.id === active.id);
    const newIndex = filtered.findIndex((t) => t.id === over.id);
    if (oldIndex === -1 || newIndex === -1) return;

    const reordered = [...filtered];
    const [moved] = reordered.splice(oldIndex, 1);
    reordered.splice(newIndex, 0, moved);

    const otherIds = new Set(todos.map((t) => t.id));
    const reorderedIds = new Set(reordered.map((t) => t.id));
    const remaining = todos.filter((t) => !reorderedIds.has(t.id));
    const merged = [...reordered, ...remaining];
    reorderTodos(merged);
  };

  const hasActive = activeItems.length > 0;
  const hasCompleted = completedItems.length > 0;

  if (!hasActive && !hasCompleted) {
    return (
      <div className="text-center py-12 xs:py-16 text-gray-400 dark:text-gray-500">
        <MdCheckCircleOutline className="text-3xl xs:text-4xl sm:text-5xl mx-auto mb-2 xs:mb-3 opacity-50" />
        <p className="text-sm xs:text-base sm:text-lg font-medium">No tasks found</p>
        <p className="text-xs xs:text-sm sm:text-base mt-1">
          {searchQuery ? 'Try a different search term' : 'Add a new task to get started'}
        </p>
      </div>
    );
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={filtered.map((t) => t.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="space-y-3 xs:space-y-4">
          {hasActive && (
            <section>
              <h3 className="text-[10px] xs:text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2 xs:mb-3 px-1">
                Active — {activeItems.length}
              </h3>
              <div className="space-y-1.5 xs:space-y-2">
                {activeItems.map((todo) => (
                  <TaskItem key={todo.id} todo={todo} />
                ))}
              </div>
            </section>
          )}

          {hasCompleted && (
            <section>
              <h3 className="text-[10px] xs:text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2 xs:mb-3 px-1 mt-4 xs:mt-6">
                Completed — {completedItems.length}
              </h3>
              <div className="space-y-1.5 xs:space-y-2">
                {completedItems.map((todo) => (
                  <TaskItem key={todo.id} todo={todo} />
                ))}
              </div>
            </section>
          )}
        </div>
      </SortableContext>
    </DndContext>
  );
}
