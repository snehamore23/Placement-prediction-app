// Input.jsx
export default function Input({ placeholder, ...props }) {
  return (
    <input 
      className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 text-lg transition-all" 
      placeholder={placeholder}
      {...props}
    />
  );
}

