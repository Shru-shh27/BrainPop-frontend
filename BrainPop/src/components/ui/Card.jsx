import React from 'react';

const Card = ({ children, className = "", noPadding = false, ...props }) => {
  return (
    <div
      className={`bg-white dark:bg-[#0f172a]/90 rounded-[28px] shadow-sm dark:shadow-[0_0_20px_rgba(168,85,247,0.15)] dark:backdrop-blur-3xl dark:border dark:border-white/10 transition-all duration-300 ${noPadding ? '' : 'p-6 sm:p-8'} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
