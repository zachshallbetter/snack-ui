import React from 'react';
import { IconButton, IconButtonProps } from './IconButton';

export type ActionType = 'info' | 'delete' | 'edit' | 'settings' | 'close' | 'check' | 'cancel';

export interface ActionButtonProps extends Omit<IconButtonProps, 'icon' | 'variant'> {
  action: ActionType;
}

/**
 * ActionButton component - Pre-configured icon buttons for common actions.
 * Provides consistent icons and hover colors for standard actions.
 * Built on top of IconButton.
 * 
 * @example
 * ```tsx
 * // Delete action
 * <ActionButton action="delete" onClick={handleDelete} />
 * 
 * // Edit action
 * <ActionButton action="edit" size="lg" />
 * 
 * // Close action
 * <ActionButton action="close" onClick={handleClose} />
 * ```
 */

const actionConfig: Record<ActionType, { icon: string; variant: IconButtonProps['variant'] }> = {
  info: { icon: 'fa-info', variant: 'default' },
  delete: { icon: 'fa-trash-alt', variant: 'default' },
  edit: { icon: 'fa-pen', variant: 'default' },
  settings: { icon: 'fa-cog', variant: 'default' },
  close: { icon: 'fa-times', variant: 'default' },
  check: { icon: 'fa-check', variant: 'default' },
  cancel: { icon: 'fa-times', variant: 'default' },
};

const actionColors: Record<ActionType, { hoverText: string; hoverBorder: string }> = {
  info: { hoverText: 'hover:text-blue-500', hoverBorder: 'hover:border-blue-100' },
  delete: { hoverText: 'hover:text-red-400', hoverBorder: 'hover:border-red-100' },
  edit: { hoverText: 'hover:text-blue-500', hoverBorder: 'hover:border-blue-100' },
  settings: { hoverText: 'hover:text-gray-900', hoverBorder: 'hover:border-gray-200' },
  close: { hoverText: 'hover:text-gray-900', hoverBorder: 'hover:border-gray-200' },
  check: { hoverText: 'hover:text-green-500', hoverBorder: 'hover:border-green-100' },
  cancel: { hoverText: 'hover:text-gray-900', hoverBorder: 'hover:border-gray-200' },
};

export const ActionButton = React.forwardRef<HTMLButtonElement, ActionButtonProps>(
  ({ action, className = '', ...props }, ref) => {
    const config = actionConfig[action];
    const colors = actionColors[action];

    return (
      <IconButton
        ref={ref}
        icon={config.icon}
        variant={config.variant}
        className={`
          ${colors.hoverText}
          ${colors.hoverBorder}
          ${className}
        `}
        ariaLabel={`${action} action`}
        {...props}
      />
    );
  }
);

ActionButton.displayName = 'ActionButton';

