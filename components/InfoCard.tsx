import React from 'react';
import { Surface } from './ui/Surface';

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
    <Surface
      variant="default"
      shadow="1"
      padding="p-6"
      className={className}
    >
      {title && (
        <div className={`flex items-center justify-between mb-4 border-b border-gray-50 pb-2 ${headerClassName}`}>
          <span className="text-[10px] font-black uppercase text-gray-400">{title}</span>
        </div>
      )}
      <div className={contentClassName}>
        {children}
      </div>
    </Surface>
  );
};

