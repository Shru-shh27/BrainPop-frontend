import React from 'react';

const Button = ({ children, variant = 'primary', className = "", ...props }) => {
  const baseStyles = "inline-flex items-center justify-center font-bold rounded-2xl py-3.5 px-6 transition-all duration-300 active:scale-95";
  
  const variants = {
    primary: "bg-primary text-white hover:bg-teal-600 shadow-md shadow-teal-500/20 dark:bg-gradient-to-r dark:from-purple-600 dark:to-pink-500 dark:shadow-[0_0_20px_rgba(168,85,247,0.3)] dark:hover:shadow-[0_0_30px_rgba(236,72,153,0.5)]",
    secondary: "bg-white text-gray-800 border-2 border-gray-100 hover:bg-gray-50 hover:border-gray-200 dark:bg-white/5 dark:text-white dark:border-white/10 dark:hover:bg-white/10",
    ghost: "bg-transparent text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/10",
    danger: "bg-rose-100 text-rose-600 hover:bg-rose-200 dark:bg-rose-900/40 dark:text-rose-400 dark:border dark:border-rose-500/30",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
