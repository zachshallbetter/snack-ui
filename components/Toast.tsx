import React from 'react';
import { Surface } from './ui/Surface';
import { Label, Caption } from './Typography';

export type ToastType = 'success' | 'error' | 'info';

interface ToastProps {
  title: string;
  message: string;
  type?: ToastType;
  className?: string;
  duration?: number; // Duration in ms
  onClose?: () => void;
}

/**
 * Toast component - Notification toast with icon, title, and message.
 * Uses Surface component and design tokens for consistent styling.
 * 
 * @example
 * ```tsx
 * <Toast 
 *   title="Success!" 
 *   message="Item added to cart"
 *   type="success"
 * />
 * ```
 */
export const Toast: React.FC<ToastProps> = ({ 
    title, 
    message, 
    type = 'info', 
    className = '', 
    duration = 4000,
    onClose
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
    <Surface
      variant="default"
      shadow="glass"
      texture="grain"
      textureOpacity={0.05}
      background={style.bg}
      className={`
        relative overflow-hidden group
        flex items-center gap-4 max-w-sm 
        border border-gray-100 
        transition-transform duration-[var(--duration-base)] ease-[var(--ease-out)]
        hover:-translate-y-1 
        ${style.text} ${className}
      `}
      padding="p-4 pr-8"
    >
      {/* Icon */}
      <div className={`w-12 h-12 rounded-[var(--radius-lg)] flex items-center justify-center shrink-0 relative z-10 ${style.iconBg} ${style.iconColor}`}>
        <i className={`fas ${style.icon} text-lg`}></i>
      </div>
      
      {/* Content */}
      <div className="relative z-10 flex-1">
        <Label className={`mb-1 block opacity-80 ${style.subtext}`}>{title}</Label>
        <Caption className={`font-bold text-sm ${style.subtext}`}>{message}</Caption>
      </div>

      {/* Close button */}
      {onClose && (
        <button
          onClick={onClose}
          className="absolute top-2 right-2 w-6 h-6 flex items-center justify-center rounded-full hover:bg-black/10 transition-colors opacity-60 hover:opacity-100"
          aria-label="Close toast"
        >
          <i className="fas fa-times text-xs"></i>
        </button>
      )}

      {/* Progress Bar */}
      {duration > 0 && (
        <div className="absolute bottom-0 left-6 right-6 h-[3px] rounded-full overflow-hidden opacity-20">
          <div 
            className="h-full w-full origin-left bg-current group-hover:paused"
            style={{ 
              animation: `shrink ${duration}ms linear forwards`,
              animationDuration: `${duration}ms`,
            }}
          />
        </div>
      )}
      
      <style>{`
        @keyframes shrink {
          from { transform: scaleX(1); }
          to { transform: scaleX(0); }
        }
        .group-hover\\:paused:hover {
          animation-play-state: paused;
        }
      `}</style>
    </Surface>
  );
};