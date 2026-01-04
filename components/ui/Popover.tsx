import React, { useState, useRef, ReactNode, useEffect } from 'react';
import { Surface } from './Surface';
import { useClickOutside } from '../../hooks/useClickOutside';
import { useFocusTrap } from '../../hooks/useFocusTrap';

export type PopoverPosition = 'top' | 'bottom' | 'left' | 'right' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

export interface PopoverProps {
  trigger: ReactNode;
  children: ReactNode;
  position?: PopoverPosition;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  contentClassName?: string;
  closeOnClickOutside?: boolean;
}

/**
 * Popover component - Contextual content overlay with positioning and click-outside handling.
 * More interactive than Tooltip - suitable for forms, menus, and rich content.
 * Uses Surface component for styling.
 * 
 * @example
 * ```tsx
 * // Controlled popover
 * <Popover 
 *   trigger={<button>Open</button>}
 *   open={isOpen}
 *   onOpenChange={setIsOpen}
 * >
 *   <div>Popover content</div>
 * </Popover>
 * 
 * // Uncontrolled popover
 * <Popover trigger={<IconButton icon="fa-ellipsis" />}>
 *   <Menu>
 *     <MenuItem>Option 1</MenuItem>
 *     <MenuItem>Option 2</MenuItem>
 *   </Menu>
 * </Popover>
 * ```
 */
export const Popover: React.FC<PopoverProps> = ({
  trigger,
  children,
  position = 'bottom',
  open: controlledOpen,
  onOpenChange,
  className = '',
  contentClassName = '',
  closeOnClickOutside = true,
}) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : internalOpen;

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(mediaQuery.matches);
    
    const handleChange = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Focus trap when open
  useFocusTrap({
    enabled: isOpen,
    containerRef: contentRef,
  });

  const handleToggle = (e?: React.MouseEvent | React.KeyboardEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    const newState = !isOpen;
    if (!isControlled) {
      setInternalOpen(newState);
    }
    onOpenChange?.(newState);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleToggle(e);
    } else if (e.key === 'Escape' && isOpen) {
      e.preventDefault();
      handleClose();
    } else if (isOpen && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      // Allow keyboard navigation within popover
      e.stopPropagation();
    }
  };

  const handleClose = () => {
    if (!isControlled) {
      setInternalOpen(false);
    }
    onOpenChange?.(false);
  };

  // Close on click outside
  useClickOutside(popoverRef, handleClose, isOpen && closeOnClickOutside);

  // Position classes
  const positionClasses: Record<PopoverPosition, string> = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2',
    'top-left': 'bottom-full right-0 mb-2',
    'top-right': 'bottom-full left-0 mb-2',
    'bottom-left': 'top-full right-0 mt-2',
    'bottom-right': 'top-full left-0 mt-2',
  };

  return (
    <div
      ref={popoverRef}
      data-component="popover"
      className={`relative inline-block ${className}`}
    >
      <div 
        onClick={handleToggle} 
        onKeyDown={handleKeyDown}
        className="cursor-pointer"
        role="button"
        tabIndex={0}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        {trigger}
      </div>

      {isOpen && (
        <div
          ref={contentRef}
          className={`
            absolute z-[var(--z-dropdown)]
            ${positionClasses[position]}
            ${!isReducedMotion ? 'animate-fadeInUp' : ''}
            transition-all ease-[var(--ease-spring)]
          `}
          style={{
            transitionDuration: isReducedMotion ? '0ms' : 'var(--duration-base)',
            animationDuration: isReducedMotion ? '0ms' : 'var(--duration-base)',
          }}
          role="dialog"
          aria-modal="false"
        >
          <Surface
            variant="default"
            shadow="2"
            className={contentClassName}
            padding="p-4"
          >
            {children}
          </Surface>
        </div>
      )}
    </div>
  );
};

