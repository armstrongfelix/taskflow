import { useToast } from '../../context/ToastContext';
import Button from './Button';

export default function Toast() {
  const { toast, closeToast, handleUndo } = useToast();

  if (!toast) return null;

  return (
    <div className="fixed bottom-4 xs:bottom-6 right-2 xs:right-4 sm:right-6 left-2 xs:left-auto z-50 animate-slide-up">
      <div className="flex items-center gap-2 xs:gap-3 px-3 xs:px-4 sm:px-5 py-2.5 xs:py-3 rounded-xl shadow-lg bg-gray-900 dark:bg-gray-700 text-white dark:text-gray-100 border border-gray-700 dark:border-gray-600 min-w-0 xs:min-w-[280px] max-w-full xs:max-w-md">
        <span className="flex-1 text-xs xs:text-sm leading-snug">{toast.message}</span>
        {toast.undoCallback && (
          <Button
            variant="ghost"
            onClick={handleUndo}
            className="!text-primary-300 !hover:text-primary-200 !p-1 !text-sm !font-bold"
          >
            Undo
          </Button>
        )}
        <button
          onClick={closeToast}
          className="text-gray-400 hover:text-white transition-colors text-lg leading-none ml-1"
        >
          &times;
        </button>
      </div>
    </div>
  );
}
