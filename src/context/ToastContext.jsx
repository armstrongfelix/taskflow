import { createContext, useContext, useState, useCallback, useRef } from 'react';

const ToastContext = createContext(null);

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const timerRef = useRef(null);

  const showToast = useCallback((message, undoCallback) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setToast({ message, undoCallback });
    timerRef.current = setTimeout(() => {
      setToast(null);
      timerRef.current = null;
    }, 5000);
  }, []);

  const closeToast = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setToast(null);
    timerRef.current = null;
  }, []);

  const handleUndo = useCallback(() => {
    if (toast?.undoCallback) {
      toast.undoCallback();
    }
    closeToast();
  }, [toast, closeToast]);

  return (
    <ToastContext.Provider value={{ toast, showToast, closeToast, handleUndo }}>
      {children}
    </ToastContext.Provider>
  );
}
