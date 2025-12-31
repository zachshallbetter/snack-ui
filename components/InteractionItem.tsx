import React from 'react';

export interface InteractionItemProps {
  icon: string;
  label: string;
  description?: string;
  className?: string;
}

export const InteractionItem: React.FC<InteractionItemProps> = ({
  icon,
  label,
  description,
  className = '',
}) => {
  return (
    <div className={`flex items-center gap-3 text-xs text-gray-600 ${className}`}>
      <i className={`fas ${icon} text-gray-300 w-4 text-center`}></i>
      <span>
        {description ? (
          <>
            <strong>{label}:</strong> {description}
          </>
        ) : (
          label
        )}
      </span>
    </div>
  );
};

