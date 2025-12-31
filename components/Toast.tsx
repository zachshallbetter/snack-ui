import React from 'react';
import { TextureOverlay } from './TextureOverlay';
import { Label, Caption } from './Typography';

export type ToastType = 'success' | 'error' | 'info';

interface ToastProps {
  title: string;
  message: string;
  type?: ToastType;
  className?: string;
  duration?: number; // Duration in ms
}

export const Toast: React.FC<ToastProps> = ({ 
    title, 
    message, 
    type = 'info', 
    className = '', 
    duration = 4000 
}) => {
  const styles = {
    success: {
      bg: 'bg-gray-900',
      text: 'text-white',
      subtext: 'text-gray-400',
      iconBg: 'bg-gray-800',
      iconColor: 'text-emerald-400',
      icon: 'fa-check-circle'
    },
    error: {
      bg: 'bg-white',
      text: 'text-gray-900',
      subtext: 'text-gray-500',
      iconBg: 'bg-red-50',
      iconColor: 'text-red-500',
      icon: 'fa-exclamation-triangle'
    },
    info: {
      bg: 'bg-white',
      text: 'text-gray-900',
      subtext: 'text-gray-500',
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-500',
      icon: 'fa-info-circle'
    }
  };

  const style = styles[type];

  return (
    <div 
        data-component="toast"
        className={`
        relative overflow-hidden group
        rounded-[var(--radius-xl)] p-4 pr-8 
        shadow-[var(--shadow-glass)] 
        flex items-center gap-4 max-w-sm 
        border border-gray-100 
        transition-transform hover:-translate-y-1 
        ${style.bg} ${style.text} ${className}
    `}>
        {/* Subtle Texture for tactile feel */}
        <TextureOverlay type="grain" opacity={0.05} />
        
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 relative z-10 ${style.iconBg} ${style.iconColor}`}>
            <i className={`fas ${style.icon} text-lg`}></i>
        </div>
        <div className="relative z-10">
            <Label className={`mb-1 block opacity-80 ${type === 'success' ? 'text-gray-400' : 'text-gray-400'}`}>{title}</Label>
            <Caption className={`font-bold text-sm ${style.subtext}`}>{message}</Caption>
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-6 right-6 h-[3px] rounded-full overflow-hidden opacity-20">
            <div 
                className={`h-full w-full origin-left bg-current group-hover:paused`}
                style={{ 
                    animation: `shrink ${duration}ms linear forwards` 
                }}
            />
        </div>
        <style>{`
            @keyframes shrink {
                from { transform: scaleX(1); }
                to { transform: scaleX(0); }
            }
            .group-hover\\:paused:hover {
                animation-play-state: paused;
            }
        `}</style>
    </div>
  );
};