// Card.jsx
import '../../css/global.css';
export default function Card({ title, children, ...props }) {
  return (
    <div className="card bg-white/80 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-500 max-w-sm mx-auto" {...props}>
      {title && <h3 className="text-2xl font-bold text-gray-800 mb-4">{title}</h3>}
      {children}
    </div>
  );
}


