import { useState } from 'react';
import { MdAdd } from 'react-icons/md';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Chip from '@mui/material/Chip';
import useTodoStore from '../store/useTodoStore';
import Button from '../../../components/ui/Button';

const CATEGORIES = [
  { value: 'work', label: 'Work', color: 'primary' },
  { value: 'personal', label: 'Personal', color: 'success' },
  { value: 'urgent', label: 'Urgent', color: 'warning' },
];

export default function TaskInput() {
  const [text, setText] = useState('');
  const [category, setCategory] = useState('work');
  const addTodo = useTodoStore((s) => s.addTodo);

  const handleSubmit = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    addTodo(trimmed, category);
    setText('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSubmit();
  };

  return (
    <div className="flex flex-col gap-2 xs:flex-row xs:gap-2 sm:gap-3 mb-3 xs:mb-4 sm:mb-6">
      <div className="flex-1 relative min-w-0">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Add a new task..."
          className="w-full px-3 sm:px-4 py-2 xs:py-2.5 sm:py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-150 text-xs xs:text-sm sm:text-base"
        />
      </div>

      <div className="flex gap-2 sm:gap-3">
        <FormControl
          size="small"
          sx={{
            minWidth: { xs: 'auto', sm: 120 },
            flex: { xs: 1, sm: 'none' },
            '& .MuiOutlinedInput-root': {
              borderRadius: '0.75rem',
              fontSize: { xs: '0.75rem', sm: '0.875rem' },
            },
            '& .MuiInputLabel-root': {
              fontSize: { xs: '0.75rem', sm: '0.875rem' },
            },
          }}
        >
          <InputLabel>Category</InputLabel>
          <Select
            value={category}
            label="Category"
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORIES.map(({ value, label }) => (
              <MenuItem key={value} value={value}>
                {label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <Button onClick={handleSubmit} className="gap-1 sm:gap-2 !px-3 xs:!px-4 sm:!px-6 !py-2 xs:!py-2.5 sm:!py-3 !rounded-xl !text-xs xs:!text-sm sm:!text-base shrink-0">
          <MdAdd className="text-sm xs:text-base sm:text-lg" />
          <span className="hidden xs:inline">Add</span>
        </Button>
      </div>
    </div>
  );
}

export { CATEGORIES };
