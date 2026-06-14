import { useReducer, useRef, useEffect, memo } from 'react';
import { MdEdit, MdDelete, MdDragIndicator } from 'react-icons/md';
import Chip from '@mui/material/Chip';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import useTodoStore from '../store/useTodoStore';
import { taskItemReducer, initialState } from '../reducers/taskItemReducer';
import StyledCheckbox from '../../../components/ui/Checkbox';
import { useToast } from '../../../context/ToastContext';

const categoryColors = {
  work: { label: 'Work', color: 'primary' },
  personal: { label: 'Personal', color: 'success' },
  urgent: { label: 'Urgent', color: 'warning' },
};

function TaskItem({ todo }) {
  const [editState, dispatch] = useReducer(taskItemReducer, initialState);
  const inputRef = useRef(null);
  const toggleTodo = useTodoStore((s) => s.toggleTodo);
  const updateTodo = useTodoStore((s) => s.updateTodo);
  const deleteTodo = useTodoStore((s) => s.deleteTodo);
  const undoDelete = useTodoStore((s) => s.undoDelete);
  const { showToast } = useToast();

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: todo.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  useEffect(() => {
    if (editState.state === 'editing' && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editState.state]);

  const handleDoubleClick = () => {
    if (!todo.completed) {
      dispatch({ type: 'START_EDIT', payload: todo.text });
    }
  };

  const handleSave = () => {
    const trimmed = editState.editText.trim();
    if (!trimmed) {
      dispatch({ type: 'CANCEL' });
      return;
    }
    updateTodo(todo.id, { text: trimmed });
    dispatch({ type: 'CANCEL' });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') dispatch({ type: 'CANCEL' });
  };

  const handleDelete = () => {
    deleteTodo(todo.id);
    showToast('Task deleted', undoDelete);
  };

  const isEditing = editState.state === 'editing';
  const cat = categoryColors[todo.category] || categoryColors.work;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group flex items-center gap-1 xs:gap-1.5 sm:gap-2 md:gap-3 p-1.5 xs:p-2 sm:p-2.5 md:p-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 transition-all duration-150 ${
        todo.completed ? 'opacity-70' : ''
      }`}
    >
      {/* Drag handle — hidden on very small touch screens to avoid clutter */}
      <button
        {...attributes}
        {...listeners}
        className="hidden xs:flex cursor-grab active:cursor-grabbing text-gray-300 dark:text-gray-600 hover:text-gray-500 dark:hover:text-gray-400 transition-colors touch-none shrink-0"
        aria-label="Drag to reorder"
      >
        <MdDragIndicator className="text-sm xs:text-base sm:text-lg" />
      </button>

      <StyledCheckbox
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
        className="[&_svg]:!text-sm xs:[&_svg]:!text-base sm:[&_svg]:!text-lg"
      />

      {isEditing ? (
        <input
          ref={inputRef}
          type="text"
          value={editState.editText}
          onChange={(e) =>
            dispatch({ type: 'CHANGE_TEXT', payload: e.target.value })
          }
          onKeyDown={handleKeyDown}
          onBlur={handleSave}
          className="flex-1 min-w-0 px-1.5 xs:px-2 py-0.5 xs:py-1 rounded border border-primary-400 dark:border-primary-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 text-[11px] xs:text-xs sm:text-sm"
        />
      ) : (
        <span
          onDoubleClick={handleDoubleClick}
          className={`flex-1 min-w-0 text-[11px] xs:text-xs sm:text-sm leading-relaxed truncate cursor-default ${
            todo.completed
              ? 'line-through text-gray-400 dark:text-gray-500'
              : 'text-gray-800 dark:text-gray-200'
          }`}
          title={todo.text}
        >
          {todo.text}
        </span>
      )}

      <Chip
        label={cat.label}
        color={cat.color}
        size="small"
        variant="outlined"
        sx={{
          height: { xs: 18, sm: 20, md: 22 },
          fontWeight: 500,
          fontSize: { xs: '0.5625rem', sm: '0.625rem', md: '0.75rem' },
          '& .MuiChip-label': {
            px: { xs: 0.375, sm: 0.5, md: 1 },
          },
        }}
      />

      {/* Actions: always visible on mobile, hover-only on lg+ */}
      <div className="flex items-center gap-0.5 xs:gap-1 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity shrink-0">
        {!todo.completed && (
          <button
            onClick={() =>
              dispatch({ type: 'START_EDIT', payload: todo.text })
            }
            className="p-0.5 xs:p-1 sm:p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
            aria-label="Edit task"
          >
            <MdEdit className="text-[11px] xs:text-sm sm:text-base" />
          </button>
        )}
        <button
          onClick={handleDelete}
          className="p-0.5 xs:p-1 sm:p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/30 text-gray-400 hover:text-red-500 transition-colors"
          aria-label="Delete task"
        >
          <MdDelete className="text-[11px] xs:text-sm sm:text-base" />
        </button>
      </div>
    </div>
  );
}

export default memo(TaskItem);
