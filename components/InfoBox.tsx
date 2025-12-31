import React from 'react';

export interface InfoBoxProps {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'info' | 'success' | 'warning' | 'error';
  title?: string;
  className?: string;
}

const variantClasses = {
  default: 'border-gray-200',
  primary: 'border-pink-300 bg-pink-50/50',
  info: 'border-blue-300 bg-blue-50/50',
  success: 'border-emerald-300 bg-emerald-50/50',
  warning: 'border-amber-300 bg-amber-50/50',
  error: 'border-red-300 bg-red-50/50',
};

const paddingClasses = {
  default: 'pl-4 py-1',
  primary: 'pl-4 py-3 rounded-r-xl',
  info: 'pl-4 py-3 rounded-r-xl',
  success: 'pl-4 py-3 rounded-r-xl',
  warning: 'pl-4 py-3 rounded-r-xl',
  error: 'pl-4 py-3 rounded-r-xl',
};

export const InfoBox: React.FC<InfoBoxProps> = ({
  children,
  variant = 'default',
  title,
  className = '',
}) => {
  const hasBackground = variant !== 'default';
  
  return (
    <div
      data-component="info-box"
      className={`
        border-l-4
        ${variantClasses[variant]}
        ${hasBackground ? paddingClasses.primary : paddingClasses.default}
        ${className}
      `}
    >
      {title && (
        <h4 className="font-bold text-[10px] uppercase tracking-wider text-gray-900 mb-1">
          {title}
        </h4>
      )}
      <div className={hasBackground ? '' : ''}>
        {children}
      </div>
    </div>
  );
};

