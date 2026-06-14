export default function Container({ children, className = '' }) {
  return (
    <div className={`w-full max-w-5xl lg:max-w-6xl xl:max-w-7xl 2xl:max-w-[90rem] mx-auto px-2 xs:px-3 sm:px-5 md:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}
