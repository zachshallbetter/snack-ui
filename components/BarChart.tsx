import React from 'react';
import { TextureOverlay } from './TextureOverlay';

interface BarChartProps {
  data: number[];
  labels?: string[];
  height?: string;
  activeColor?: string;
  inactiveColor?: string;
  className?: string;
}

export const BarChart: React.FC<BarChartProps> = ({
  data,
  labels,
  height = 'h-32',
  activeColor = 'bg-gray-900',
  inactiveColor = 'bg-gray-200',
  className = ''
}) => {
  const max = Math.max(...data);

  return (
    <div data-component="bar-chart" className={`relative ${className}`}>
      <div className={`flex items-end justify-between gap-2 ${height}`}>
        {data.map((value, i) => {
          const heightPercent = (value / max) * 100;
          const isHighlighted = i === 4; // Example hardcoded highlight based on image
          const isDot = i === data.length - 1; // Example dot at end

          if (isDot) {
             return (
                 <div key={i} className="flex flex-col items-center justify-end h-full w-2">
                     <div className="w-2 h-2 rounded-full bg-pink-500 mb-1"></div>
                 </div>
             )
          }

          return (
            <div key={i} className="group relative flex-1 flex flex-col items-center justify-end h-full">
              {/* Tooltip */}
              <div className="absolute bottom-full mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-[9px] font-bold px-1.5 py-0.5 rounded pointer-events-none whitespace-nowrap z-10">
                {value}
              </div>
              
              {/* Bar */}
              <div 
                className={`w-full max-w-[12px] rounded-full transition-all duration-[var(--duration-slower)] ease-[var(--ease-spring)] ${isHighlighted ? activeColor : inactiveColor} group-hover:opacity-80`}
                style={{ height: `${Math.max(10, heightPercent)}%` }}
              >
                  {i % 2 === 0 && <TextureOverlay type="grain" opacity={0.2} />}
              </div>
            </div>
          );
        })}
      </div>
      {labels && (
        <div className="flex justify-between mt-4 border-t border-gray-100 pt-2">
            {labels.map((label, i) => (
                <span key={i} className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{label}</span>
            ))}
        </div>
      )}
    </div>
  );
};