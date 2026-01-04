import React from 'react';
import { Surface } from './ui/Surface';
import { Label, Caption } from './ui/Typography';
import { Icon } from './ui/Icon';
import { Button } from './ui/Button';

export type ToastType = 'success' | 'error' | 'info';

interface ToastProps {
  title: string;
  message: string;
  type?: ToastType;
  className?: string;
  duration?: number; // Duration in ms
  onClose?: () => void;
  action?: {
    label: string;
    onClick: () => void;
  };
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
    onClose,
    action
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
      shadow="3"
      texture="grain"
      textureOpacity={0.05}
      background={style.bg}
      className={`
        relative overflow-hidden group
        flex items-center gap-3 md:gap-4 max-w-sm 
        border border-gray-100 
        transition-all duration-[var(--duration-base)] ease-[var(--ease-out)]
        animate-fadeInUp
        ${style.text} ${className}
      `}
      padding="p-4 pr-8 md:pr-10"
      role="alert"
      aria-live="polite"
      aria-atomic="true"
    >
      {/* Icon */}
      <div className={`w-10 h-10 md:w-12 md:h-12 rounded-[var(--radius-lg)] flex items-center justify-center shrink-0 relative z-10 transition-all duration-[var(--duration-base)] ease-[var(--ease-spring)] group-hover:scale-110 group-hover:rotate-3 ${style.iconBg} ${style.iconColor}`}>
        <Icon name={style.icon} size="lg" aria-hidden="true" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 flex-1 min-w-0">
        <Label className={`mb-0.5 md:mb-1 block opacity-80 ${style.subtext}`}>{title}</Label>
        <Caption className={`font-bold text-xs md:text-sm ${style.subtext} break-words`}>{message}</Caption>
        {action && (
          <button
            onClick={action.onClick}
            className="mt-2 px-3 py-1.5 bg-white/20 hover:bg-white/30 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors duration-[var(--duration-base)] ease-[var(--ease-out)] touch-manipulation active:scale-95 focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-1"
          >
            {action.label}
          </button>
        )}
      </div>

      {/* Close button */}
      {onClose && (
        <Button
          onClick={onClose}
          icon="fa-times"
          size="xs"
          variant="ghost"
          className="absolute top-2 right-2 min-w-[28px] min-h-[28px] w-7 h-7 rounded-full hover:bg-black/10 opacity-60 hover:opacity-100 focus-visible:ring-2 focus-visible:ring-offset-1 transition-all duration-[var(--duration-base)] touch-manipulation"
          aria-label="Close toast"
        />
      )}

      {/* Progress Bar */}
      {duration > 0 && (
        <div className="absolute bottom-0 left-4 md:left-6 right-4 md:right-6 h-[2px] md:h-[3px] rounded-full overflow-hidden opacity-20">
          <div 
            className="h-full w-full origin-left bg-current transition-opacity duration-[var(--duration-base)] group-hover:opacity-40"
            style={{ 
              animation: `shrink ${duration}ms linear forwards`,
              animationDuration: `${duration}ms`,
            }}
            aria-hidden="true"
          />
        </div>
      )}
      
      <style>{`
        @keyframes shrink {
          from { transform: scaleX(1); }
          to { transform: scaleX(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .group-hover\\:paused {
            animation-play-state: running !important;
          }
        }
      `}</style>
    </Surface>
  );
};