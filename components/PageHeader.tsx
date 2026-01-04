import React, { memo } from 'react';
import { Display, Label } from './ui/Typography';

interface PageHeaderProps {
  section: string;
  title: string;
  count?: number;
  countLabel?: string;
  colorTheme?: 'pink' | 'orange' | 'blue' | 'purple';
  className?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = memo(({ 
  section, 
  title, 
  count = 0, 
  countLabel = 'Items', 
  colorTheme = 'pink',
  className = '' 
}) => {
  
  const themeStyles = {
    pink: { label: 'text-pink-400', bar: 'bg-[var(--primary)]', text: 'text-pink-400' }, /* Punch */
    orange: { label: 'text-orange-400', bar: 'bg-orange-400', text: 'text-orange-400' },
    blue: { label: 'text-blue-400', bar: 'bg-blue-500', text: 'text-blue-500' },
    purple: { label: 'text-violet-500', bar: 'bg-violet-500', text: 'text-violet-500' },
  };

  const t = themeStyles[colorTheme];

  return (
    <div data-component="page-header" className={`mb-8 md:mb-12 ${className}`}>
        <Label className={`mb-2 block ${t.label} opacity-80`}>{section}</Label>
        <Display className="mb-3 md:mb-4">{title}</Display>
        
        <div className="flex items-center gap-3 md:gap-4">
            <div className={`h-1.5 w-12 md:w-16 rounded-full ${t.bar}`}></div>
            {count !== undefined && (
                <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${t.text} bg-white px-2 py-1 rounded-lg shadow-sm border border-gray-100`}>
                    {count} {countLabel}
                </span>
            )}
        </div>
    </div>
  );
});

PageHeader.displayName = 'PageHeader';