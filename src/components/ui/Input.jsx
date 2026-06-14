import { forwardRef } from 'react';

const Input = forwardRef(({ value, onChange, placeholder = '', className = '', ...props }, ref) => {
  return (
    <input
      ref={ref}
      type="text"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-150 ${className}`}
      {...props}
    />
  );
});

Input.displayName = 'Input';
export default Input;
