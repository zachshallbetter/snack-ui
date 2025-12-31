import React from 'react';

export interface InfoCardProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
  headerClassName?: string;
  contentClassName?: string;
}

export const InfoCard: React.FC<InfoCardProps> = ({
  title,
  children,
  className = '',
  headerClassName = '',
  contentClassName = '',
}) => {
  return (
    <div data-component="info-card" className={`bg-white border border-gray-100 rounded-3xl p-6 shadow-sm ${className}`}>
      {title && (
        <div className={`flex items-center justify-between mb-4 border-b border-gray-50 pb-2 ${headerClassName}`}>
          <span className="text-[10px] font-black uppercase text-gray-400">{title}</span>
        </div>
      )}
      <div className={contentClassName}>
        {children}
      </div>
    </div>
  );
};

