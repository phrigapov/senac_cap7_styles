function Button({ children, type = 'button', onClick, variant = 'primary' }) {
  const baseClasses = "px-6 py-3 rounded-lg font-medium text-base cursor-pointer transition-all duration-200 outline-none border-none";
  const hoverClasses = "hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0";
  
  const variantClasses = {
    primary: "bg-gradient-to-br from-indigo-500 to-purple-600 text-white hover:from-indigo-600 hover:to-purple-700",
    secondary: "bg-gray-100 text-gray-700 border-2 border-gray-300 hover:bg-gray-200 hover:border-gray-400"
  };

  return (
    <button 
      type={type}
      onClick={onClick}
      className={`${baseClasses} ${hoverClasses} ${variantClasses[variant]}`}
    >
      {children}
    </button>
  );
}

export default Button;
