import React from 'react';

interface SkeletonProps {
  width?: string;
  height?: string;
  className?: string;
  variant?: 'rect' | 'circle' | 'text';
}

export const Skeleton: React.FC<SkeletonProps> = ({ 
  width = '100%', 
  height = '1rem', 
  className = '',
  variant = 'rect' 
}) => {
  const baseClasses = "bg-gray-100 animate-pulse relative overflow-hidden";
  const roundedClasses = variant === 'circle' ? 'rounded-full' : variant === 'text' ? 'rounded-md' : 'rounded-2xl';
  
  return (
    <div 
        data-component="skeleton"
        className={`${baseClasses} ${roundedClasses} ${className}`} 
        style={{ width, height }}
    >
        {/* Shimmer Effect */}
        <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent"></div>
    </div>
  );
};