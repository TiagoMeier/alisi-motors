import React from 'react';

function Button({ children, variant = 'primary', className = '', ...props }) {
  const variants = {
    primary: 'bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-white shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95',
    outline: 'border-2 border-red-700 text-red-700 hover:bg-red-700 hover:text-white shadow-md hover:shadow-lg transform hover:scale-105 active:scale-95',
    ghost: 'text-gray-700 hover:bg-gray-100 hover:text-gray-900',
    dark: 'bg-gray-900 hover:bg-gray-800 text-white shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95',
    amber: 'bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95'
  };

  return (
    <button
      className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;