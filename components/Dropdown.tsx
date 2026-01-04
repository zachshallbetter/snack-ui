import React, { useState, useRef, memo, useCallback, useMemo } from 'react';
import { Surface } from './ui/Surface';
import { Button } from './ui/Button';
import { Icon } from './ui/Icon';
import { useClickOutside } from '../hooks/useClickOutside';
import { useKeyboardNavigation } from '../hooks/useKeyboardNavigation';
import { useEscapeKey } from '../hooks/useEscapeKey';
import { focusFirst } from '../utils/focus';

interface DropdownProps {
  trigger: React.ReactNode;
  children: React.ReactNode;
  align?: 'left' | 'right' | 'center' | 'top-right';
  className?: string;
  isOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
}

export const Dropdown: React.FC<DropdownProps> = memo(({ 
  trigger, 
  children, 
  align = 'right',
  className = '',
  isOpen: controlledIsOpen,
  onOpenChange
}) => {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  
  const isControlled = controlledIsOpen !== undefined;
  const isOpen = isControlled ? controlledIsOpen : internalIsOpen;

  const toggle = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    const newState = !isOpen;
    if (!isControlled) setInternalIsOpen(newState);
    onOpenChange?.(newState);
  }, [isOpen, isControlled, onOpenChange]);

  const close = useCallback(() => {
    if (!isControlled) setInternalIsOpen(false);
    onOpenChange?.(false);
  }, [isControlled, onOpenChange]);

  // Click outside handler
  useClickOutside(dropdownRef, () => {
    if (isOpen) {
      close();
    }
  });

  // Focus management when opening
  React.useEffect(() => {
    if (isOpen && menuRef.current) {
      focusFirst(menuRef.current, 50);
    }
  }, [isOpen]);

  // Keyboard navigation
  const { handleKeyDown } = useKeyboardNavigation({
    enabled: isOpen,
    containerRef: menuRef,
    orientation: 'vertical',
    onEscape: close,
  });

  // Escape key handler
  useEscapeKey({
    enabled: isOpen,
    onEscape: close,
  });

  // Alignment Logic - memoized
  const positionClass = useMemo(() => {
    switch(align) {
      case 'left': return 'left-0 top-full mt-2 origin-top-left';
      case 'center': return 'left-1/2 -translate-x-1/2 top-full mt-2 origin-top';
      case 'top-right': return 'bottom-full mb-4 right-0 origin-bottom-right'; // For bottom-dock usage
      case 'right': 
      default: return 'right-0 top-full mt-2 origin-top-right';
    }
  }, [align]);

  return (
    <div data-component="dropdown" className={`relative ${className}`} ref={dropdownRef}>
      <div 
        onClick={toggle} 
        className="cursor-pointer"
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-controls={isOpen ? 'dropdown-menu' : undefined}
        role="button"
        tabIndex={0}
        onKeyDown={useCallback((e: React.KeyboardEvent) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggle(e as any);
            } else if (e.key === 'ArrowDown' && !isOpen) {
                e.preventDefault();
                toggle(e as any);
            }
        }, [toggle, isOpen])}
      >
        {trigger}
      </div>

      {isOpen && (
        <Surface
          ref={menuRef}
          variant="default"
          shadow="2"
          texture="grain"
          textureOpacity={0.03}
          background="bg-white/95 backdrop-blur-xl"
          className={`
            absolute z-[var(--z-dropdown)] min-w-[240px] p-[var(--space-sm)]
            animate-fadeInUp overflow-hidden outline-none
            transition-all duration-[var(--duration-base)] ease-[var(--ease-out)]
            ${positionClass}
          `}
          padding="p-[var(--space-sm)]"
          onKeyDown={handleKeyDown}
          style={{
            animation: 'fadeInUp 0.2s ease-out',
          }}
        >
          <div 
            id="dropdown-menu"
            className="flex flex-col gap-[var(--space-xs)]" 
            role="menu" 
            aria-orientation="vertical"
            aria-labelledby="dropdown-trigger"
          >
            {children}
          </div>
        </Surface>
      )}
    </div>
  );
});

Dropdown.displayName = 'Dropdown';

interface DropdownItemProps {
  icon?: string;
  label: string;
  onClick: () => void;
  isActive?: boolean;
  colorClass?: string;
  bgClass?: string;
}

export const DropdownItem: React.FC<DropdownItemProps> = memo(({ 
  icon, 
  label, 
  onClick, 
  isActive, 
  colorClass = 'text-gray-500', 
  bgClass = '' 
}) => (
    <Button
      onClick={onClick}
      role="menuitem"
      variant="ghost"
      size="sm"
      icon={icon}
      iconPosition="left"
      className={`w-full px-[var(--space-md)] py-[var(--space-sm)] text-left text-[10px] font-black transition-all duration-[var(--duration-base)] ease-[var(--ease-out)] uppercase tracking-widest rounded-xl focus:ring-2 focus:ring-pink-200 focus:outline-none touch-manipulation
          ${isActive ? bgClass : 'hover:bg-gray-50'} ${isActive ? 'text-white' : colorClass} active:scale-95`}
    >
       <span className="mt-0.5">{label}</span>
    </Button>
));

DropdownItem.displayName = 'DropdownItem';