import React from 'react';

export const Panel: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`bg-gray-900/40 backdrop-blur-xl border border-gray-700/50 rounded-2xl shadow-2xl p-6 h-full flex flex-col overflow-hidden ${className}`}>
    {children}
  </div>
);
