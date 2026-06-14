import Chip from '@mui/material/Chip';
import useTodoStore from '../store/useTodoStore';

const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

export default function TaskFilters() {
  const filter = useTodoStore((s) => s.filter);
  const setFilter = useTodoStore((s) => s.setFilter);

  return (
    <div className="flex gap-1.5 xs:gap-2 mb-3 xs:mb-4">
      {FILTERS.map(({ value, label }) => (
        <Chip
          key={value}
          label={label}
          onClick={() => setFilter(value)}
          color={filter === value ? 'primary' : 'default'}
          variant={filter === value ? 'filled' : 'outlined'}
          sx={{
            fontWeight: 500,
            cursor: 'pointer',
            transition: 'all 0.15s',
            fontSize: { xs: '0.75rem', sm: '0.8125rem' },
          }}
        />
      ))}
    </div>
  );
}
