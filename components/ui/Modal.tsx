import React, { useRef, useState, ReactNode, useEffect } from 'react';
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
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(mediaQuery.matches);
    
    const handleChange = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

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
    const delay = isReducedMotion ? 0 : 300;
    setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, delay);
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

  // Animation classes with better transitions
  const backdropClass = isOpen && !isClosing 
    ? 'opacity-100 pointer-events-auto backdrop-blur-lg' 
    : 'opacity-0 pointer-events-none backdrop-blur-none';
  
  const modalClass = isOpen && !isClosing
    ? 'scale-100 opacity-100 translate-y-0'
    : 'scale-95 opacity-0 translate-y-8 pointer-events-none';
  
  const animationDuration = isReducedMotion ? '0ms' : 'var(--duration-slower)';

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
          className={`absolute inset-0 bg-gray-900/40 transition-all ease-[var(--ease-out)] ${backdropClass}`}
          style={{
            transitionDuration: animationDuration,
          }}
          onClick={handleBackdropClick}
          onKeyDown={(e) => {
            if (e.key === 'Escape' && closeOnEscape) {
              handleClose();
            }
          }}
          aria-hidden="true"
          tabIndex={-1}
        />
      )}

      {/* Modal Content */}
      <div
        ref={modalRef}
        className={`
          relative w-full ${sizeClasses[size]} max-h-[85vh] 
          transition-all ease-[var(--ease-spring)]
          ${modalClass}
          ${isOpen && !isClosing ? 'animate-fadeInUp' : ''}
        `}
        style={{
          transitionDuration: animationDuration,
        }}
      >
        <Surface
          variant="default"
          shadow="3"
          className={`flex flex-col max-h-[85vh] overflow-hidden ${contentClassName}`}
          padding="p-0"
        >
          {title && (
            <div className="px-[var(--space-lg)] py-[var(--space-md)] border-b border-gray-100 shrink-0 flex items-center justify-between">
              <h2 id="modal-title" className="text-lg md:text-xl font-bold text-gray-900">
                {title}
              </h2>
              {closeOnEscape && (
                <button
                  onClick={handleClose}
                  className="ml-auto p-2 -mr-2 rounded-lg hover:bg-gray-100 transition-colors duration-[var(--duration-base)] ease-[var(--ease-out)] touch-manipulation focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
                  aria-label="Close modal"
                >
                  <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          )}
          <div className="flex-1 overflow-y-auto p-[var(--space-lg)] no-scrollbar">
            {children}
          </div>
        </Surface>
      </div>
    </div>
  );
};

