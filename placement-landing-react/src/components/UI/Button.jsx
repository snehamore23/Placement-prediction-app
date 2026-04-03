// Button.jsx
export default function Button({ children, variant = 'primary', size = 'md', ...props }) {
  const base = 'button font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl focus:outline-none focus:ring-4';
  const variants = {
    primary: 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 ring-blue-300',
    secondary: 'bg-white text-gray-800 border-2 border-gray-300 hover:bg-gray-50 ring-gray-200',
  };
  const sizes = {
    md: 'px-8 py-3 text-lg',
    lg: 'px-12 py-4 text-xl',
  };
  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]}`} {...props}>
      {children}
    </button>
  );
}


