import { MdSearch, MdDarkMode, MdLightMode } from 'react-icons/md';
import useTodoStore from '../../features/todos/store/useTodoStore';
import Input from '../ui/Input';

export default function Header() {
  const { searchQuery, setSearchQuery, theme, toggleTheme } = useTodoStore();

  return (
    <header className="h-12 xs:h-14 sm:h-16 border-b border-gray-200 dark:border-gray-700 flex items-center px-2 xs:px-3 sm:px-4 md:px-6 lg:px-8 gap-1 xs:gap-2 sm:gap-4 bg-white dark:bg-gray-800 shrink-0">
      <div className="flex-1 max-w-full xs:max-w-[200px] sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl">
        <div className="relative">
          <MdSearch className="absolute left-2 xs:left-2.5 sm:left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 text-xs xs:text-sm sm:text-lg" />
          <Input
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="!pl-6 xs:!pl-8 sm:!pl-10 !text-xs xs:!text-sm sm:!text-base !py-1.5 xs:!py-2 sm:!py-2.5"
          />
        </div>
      </div>

      <button
        onClick={toggleTheme}
        className="p-1.5 xs:p-2 sm:p-2.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-600 dark:text-gray-400 shrink-0"
        aria-label="Toggle theme"
      >
        {theme === 'dark' ? <MdLightMode className="text-base xs:text-lg sm:text-xl" /> : <MdDarkMode className="text-base xs:text-lg sm:text-xl" />}
      </button>
    </header>
  );
}
