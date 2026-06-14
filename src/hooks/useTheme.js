import { useEffect } from 'react';
import useTodoStore from '../features/todos/store/useTodoStore';

export default function useTheme() {
  const theme = useTodoStore((state) => state.theme);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return theme;
}
