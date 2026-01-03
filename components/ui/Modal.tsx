import React, { useRef, useState, ReactNode } from 'react';
import { Surface } from './Surface';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useFocusReturn } from '../../hooks/useFocusReturn';
import { useEscapeKey } from '../../hooks/useEscapeKey';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  title?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  closeOnBackdropClick?: boolean;
  closeOnEscape?: boolean;
  className?: string;
  contentClassName?: string;
  showBackdrop?: boolean;
  'aria-label'?: string;
}

/**
 * Modal component - Base modal/dialog component with focus trap, escape handling, and animations.
 * Uses Surface component for consistent styling.
 * 
 * @example
 * ```tsx
 * <Modal 
 *   isOpen={isOpen} 
 *   onClose={handleClose}
 *   title="Confirm Action"
 *   size="md"
 * >
 *   <p>Modal content here</p>
 * </Modal>
 * ```
 */
export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  children,
  title,
  size = 'md',
  closeOnBackdropClick = true,
  closeOnEscape = true,
  className = '',
  contentClassName = '',
  showBackdrop = true,
  'aria-label': ariaLabel,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const [isClosing, setIsClosing] = useState(false);

  // Size mapping
  const sizeClasses: Record<NonNullable<ModalProps['size']>, string> = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
    full: 'max-w-full mx-4',
  };

  // Handle close with animation
  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, 300);
  };

  // Use hooks for focus management and escape key
  useFocusTrap({
    enabled: isOpen && !isClosing,
    containerRef: modalRef,
  });

  useFocusReturn({
    enabled: isOpen,
    containerRef: modalRef,
    focusOnMount: true,
    focusDelay: 50,
  });

  useEscapeKey({
    enabled: isOpen && closeOnEscape,
    onEscape: handleClose,
  });

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (closeOnBackdropClick && e.target === e.currentTarget) {
      handleClose();
    }
  };

  // Animation classes
  const backdropClass = isOpen && !isClosing 
    ? 'opacity-100 pointer-events-auto' 
    : 'opacity-0 pointer-events-none delay-100';
  
  const modalClass = isOpen && !isClosing
    ? 'scale-100 opacity-100 translate-y-0'
    : 'scale-90 opacity-0 translate-y-20 pointer-events-none';

  if (!isOpen && !isClosing) return null;

  return (
    <div
      data-component="modal"
      className={`fixed inset-0 z-[var(--z-modal)] flex items-center justify-center p-4 sm:p-6 ${
        isOpen ? 'pointer-events-auto' : 'pointer-events-none'
      } ${className}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? 'modal-title' : undefined}
      aria-label={ariaLabel}
    >
      {/* Backdrop */}
      {showBackdrop && (
        <div
          className={`absolute inset-0 bg-gray-900/30 backdrop-blur-md transition-all duration-[var(--duration-slower)] ease-[var(--ease-out)] ${backdropClass}`}
          onClick={handleBackdropClick}
          aria-hidden="true"
        />
      )}

      {/* Modal Content */}
      <div
        ref={modalRef}
        className={`
          relative w-full ${sizeClasses[size]} max-h-[85vh] 
          transition-all duration-[var(--duration-slower)] ease-[var(--ease-out)]
          ${modalClass}
        `}
      >
        <Surface
          variant="default"
          shadow="3"
          className={`flex flex-col max-h-[85vh] overflow-hidden ${contentClassName}`}
          padding="p-0"
        >
          {title && (
            <div className="px-[var(--space-lg)] py-[var(--space-md)] border-b border-gray-100">
              <h2 id="modal-title" className="text-lg font-bold text-gray-900">
                {title}
              </h2>
            </div>
          )}
          <div className="flex-1 overflow-y-auto p-[var(--space-lg)]">
            {children}
          </div>
        </Surface>
      </div>
    </div>
  );
};

