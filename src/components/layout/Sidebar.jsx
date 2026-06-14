import { NavLink } from 'react-router-dom';
import { MdHome, MdCategory, MdBarChart } from 'react-icons/md';

const links = [
  { to: '/', label: 'All Tasks', icon: MdHome },
  { to: '/categories', label: 'Categories', icon: MdCategory },
  { to: '/stats', label: 'Statistics', icon: MdBarChart },
];

export default function Sidebar() {
  return (
    <>
      {/* Mobile bottom nav — always visible, safe area padding */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 flex pb-safe shadow-[0_-2px_10px_rgba(0,0,0,0.05)] dark:shadow-[0_-2px_10px_rgba(0,0,0,0.2)]">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex-1 flex flex-col items-center py-1 xs:py-1.5 sm:py-2 transition-colors min-h-0 ${
                isActive
                  ? 'text-primary-500 dark:text-primary-400'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`
            }
          >
            <Icon className="text-base xs:text-lg sm:text-xl mb-0.5" />
            <span className="text-[9px] xs:text-[10px] sm:text-xs leading-tight">{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-col w-52 lg:w-60 xl:w-64 2xl:w-72 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 shrink-0">
        <div className="p-3 lg:p-4 xl:p-5 border-b border-gray-200 dark:border-gray-700">
          <h1 className="text-base lg:text-lg xl:text-xl font-bold text-primary-600 dark:text-primary-400 flex items-center gap-2">
            <MdHome className="text-lg lg:text-xl xl:text-2xl" />
            <span className="truncate">TaskFlow</span>
          </h1>
        </div>
        <nav className="flex-1 p-2 lg:p-3 xl:p-4 space-y-0.5 lg:space-y-1">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-2 lg:gap-3 px-2 lg:px-3 xl:px-4 py-2 lg:py-2.5 rounded-lg transition-all duration-150 ${
                  isActive
                    ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 font-semibold'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700/50 hover:text-gray-900 dark:hover:text-gray-200'
                }`
              }
            >
              <Icon className="text-sm lg:text-base xl:text-lg shrink-0" />
              <span className="truncate text-xs lg:text-sm xl:text-base">{label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}
