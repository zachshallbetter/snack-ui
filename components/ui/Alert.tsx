import React from 'react';
import { Surface } from './Surface';
import { Button } from './Button';
import { Icon } from './Icon';
import { Label, Caption } from './Typography';

export type AlertVariant = 'success' | 'error' | 'warning' | 'info';

export interface AlertProps {
  title?: string;
  message: string;
  variant?: AlertVariant;
  dismissible?: boolean;
  onDismiss?: () => void;
  icon?: string;
  className?: string;
  action?: React.ReactNode;
}

/**
 * Alert component - Notification alert with variants and optional dismiss functionality.
 * Uses Surface component for consistent styling and design tokens.
 * 
 * @example
 * ```tsx
 * // Basic alert
 * <Alert message="Item added to cart" variant="success" />
 * 
 * // Dismissible alert with title
 * <Alert 
 *   title="Error" 
 *   message="Something went wrong"
 *   variant="error"
 *   dismissible
 *   onDismiss={() => setShowAlert(false)}
 * />
 * 
 * // Alert with action button
 * <Alert 
 *   message="Your session is about to expire"
 *   variant="warning"
 *   action={<Button>Extend Session</Button>}
 * />
 * ```
 */
export const Alert: React.FC<AlertProps> = ({
  title,
  message,
  variant = 'info',
  dismissible = false,
  onDismiss,
  icon,
  className = '',
  action,
}) => {
  // Variant styles
  const variantStyles: Record<AlertVariant, {
    bg: string;
    border: string;
    iconBg: string;
    iconColor: string;
    titleColor: string;
    messageColor: string;
    defaultIcon: string;
  }> = {
    success: {
      bg: 'bg-emerald-50',
      border: 'border-emerald-200',
      iconBg: 'bg-emerald-100',
      iconColor: 'text-emerald-600',
      titleColor: 'text-emerald-900',
      messageColor: 'text-emerald-700',
      defaultIcon: 'fa-check-circle',
    },
    error: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      iconBg: 'bg-red-100',
      iconColor: 'text-red-600',
      titleColor: 'text-red-900',
      messageColor: 'text-red-700',
      defaultIcon: 'fa-exclamation-circle',
    },
    warning: {
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      iconBg: 'bg-amber-100',
      iconColor: 'text-amber-600',
      titleColor: 'text-amber-900',
      messageColor: 'text-amber-700',
      defaultIcon: 'fa-exclamation-triangle',
    },
    info: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
      titleColor: 'text-blue-900',
      messageColor: 'text-blue-700',
      defaultIcon: 'fa-info-circle',
    },
  };

  const styles = variantStyles[variant];
  const displayIcon = icon || styles.defaultIcon;

  return (
    <Surface
      variant="default"
      shadow="1"
      background={styles.bg}
      border={`border ${styles.border}`}
      className={`flex items-start gap-[var(--space-md)] animate-fadeInUp ${className}`}
      padding="p-[var(--space-md)]"
      role="alert"
      aria-live="polite"
    >
      {/* Icon */}
      <div className={`w-10 h-10 md:w-12 md:h-12 rounded-[var(--radius-md)] flex items-center justify-center shrink-0 transition-transform duration-[var(--duration-base)] ease-[var(--ease-out)] ${styles.iconBg} ${styles.iconColor}`}>
        <Icon name={displayIcon} size="lg" aria-hidden="true" />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        {title && (
          <Label className={`mb-[var(--space-xs)] block ${styles.titleColor} font-bold`}>
            {title}
          </Label>
        )}
        <Caption className={`text-sm ${styles.messageColor}`}>
          {message}
        </Caption>
        {action && (
          <div className="mt-[var(--space-sm)]">
            {action}
          </div>
        )}
      </div>

      {/* Dismiss Button */}
      {dismissible && onDismiss && (
        <Button
          icon="fa-times"
          size="sm"
          variant="ghost"
          onClick={onDismiss}
          className={`min-w-[32px] min-h-[32px] w-8 h-8 rounded-[var(--radius-sm)] ${styles.iconColor} hover:bg-black/5 focus-visible:ring-2 focus-visible:ring-offset-1 shrink-0 transition-all duration-[var(--duration-base)] ease-[var(--ease-out)] active:scale-95 touch-manipulation`}
          aria-label="Dismiss alert"
        />
      )}
    </Surface>
  );
};

