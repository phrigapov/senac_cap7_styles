function Task({ title, description }) {
  return (
    <div className="bg-white rounded-xl p-5 mb-4 shadow-md border-l-4 border-indigo-500 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl relative overflow-hidden">
      {/* Linha gradiente no topo */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-600"></div>
      
      <h3 className="text-lg font-semibold text-gray-800 mb-3 leading-snug">
        {title}
      </h3>
      
      <p className="text-gray-600 text-sm leading-relaxed mb-4">
        {description}
      </p>
      
      <div className="flex justify-end">
        <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-medium">
          ✅ Concluída
        </span>
      </div>
    </div>
  );
}

export default Task;
