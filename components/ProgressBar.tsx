import React from 'react';
import { HeadingXS, Label } from './ui/Typography';
import { Badge } from './ui/Badge';
import { Icon } from './ui/Icon';

interface ProgressBarProps {
  label: string;
  value: number;
  max: number;
  units?: string;
  badge?: string;
  description?: React.ReactNode;
  colorClass?: string;
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  label,
  value,
  max,
  units = '$',
  badge,
  description,
  colorClass = 'bg-blue-500',
  className = ''
}) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));
  const remaining = max - value;

  return (
    <div data-component="progress-bar" className={`p-6 bg-white rounded-[2rem] border border-gray-100 shadow-sm ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
            <HeadingXS className="text-lg">{label}</HeadingXS>
            {badge && <Badge size="sm" variant="neutral" className="uppercase tracking-widest text-[9px]">{badge}</Badge>}
        </div>
        <div className="flex items-center gap-2">
             <div className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-bold shadow-md">
                 <Icon name="fa-bolt" size="sm" aria-hidden="true" />
             </div>
        </div>
      </div>

      <div className="flex items-baseline gap-1 mb-2">
          <Label className="normal-case text-xs">Limit:</Label>
          <span className="font-mono text-xs font-bold text-gray-600">{units}{max.toLocaleString()}</span>
      </div>

      <div className="h-4 w-full bg-gray-100 rounded-full overflow-hidden mb-4 relative shadow-inner">
        <div 
            className={`h-full ${colorClass} rounded-full relative transition-all duration-1000 cubic-bezier(0.25, 1, 0.5, 1)`}
            style={{ width: `${percentage}%` }}
        >
            <div className="absolute top-0 right-0 bottom-0 w-32 bg-gradient-to-l from-white/30 to-transparent"></div>
        </div>
      </div>

      <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-gray-500">
              {description || <><span className="text-gray-900 font-bold">{units}{remaining.toLocaleString()}</span> remaining of {units}{max.toLocaleString()}</>}
          </span>
      </div>
    </div>
  );
};