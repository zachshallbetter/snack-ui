import React, { useState, useRef, useEffect, KeyboardEvent } from 'react';
import { TextureOverlay } from './TextureOverlay';
import { RippleButton } from './RippleButton';

interface DropdownProps {
  trigger: React.ReactNode;
  children: React.ReactNode;
  align?: 'left' | 'right' | 'center' | 'top-right';
  className?: string;
  isOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
}

export const Dropdown: React.FC<DropdownProps> = ({ 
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

  const toggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newState = !isOpen;
    if (!isControlled) setInternalIsOpen(newState);
    onOpenChange?.(newState);
  };

  const close = () => {
    if (!isControlled) setInternalIsOpen(false);
    onOpenChange?.(false);
  };

  // Click Outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        close();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Focus Management when opening
  useEffect(() => {
      if (isOpen && menuRef.current) {
          // Find first focusable element
          const firstFocusable = menuRef.current.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])') as HTMLElement;
          if (firstFocusable) {
              setTimeout(() => firstFocusable.focus(), 50); // Small delay for mount
          }
      }
  }, [isOpen]);

  // Keyboard Navigation inside Menu
  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
          e.preventDefault();
          close();
          // Return focus to trigger? ideally yes, but simplistic here.
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          const focusableItems = menuRef.current?.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
          if (!focusableItems) return;
          
          const itemsArray = Array.from(focusableItems) as HTMLElement[];
          const currentIndex = itemsArray.indexOf(document.activeElement as HTMLElement);
          
          let nextIndex = 0;
          if (e.key === 'ArrowDown') {
              nextIndex = currentIndex < itemsArray.length - 1 ? currentIndex + 1 : 0;
          } else {
              nextIndex = currentIndex > 0 ? currentIndex - 1 : itemsArray.length - 1;
          }
          itemsArray[nextIndex]?.focus();
      }
  };

  // Alignment Logic
  let positionClass = '';
  switch(align) {
      case 'left': positionClass = 'left-0 top-full mt-2 origin-top-left'; break;
      case 'center': positionClass = 'left-1/2 -translate-x-1/2 top-full mt-2 origin-top'; break;
      case 'top-right': positionClass = 'bottom-full mb-4 right-0 origin-bottom-right'; break; // For bottom-dock usage
      case 'right': default: positionClass = 'right-0 top-full mt-2 origin-top-right'; break;
  }

  return (
    <div data-component="dropdown" className={`relative ${className}`} ref={dropdownRef} onKeyDown={handleKeyDown}>
      <div 
        onClick={toggle} 
        className="cursor-pointer"
        aria-haspopup="true"
        aria-expanded={isOpen}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggle(e as any);
            }
        }}
      >
        {trigger}
      </div>

      {isOpen && (
        <div 
            ref={menuRef}
            data-component="dropdown-menu"
            role="menu"
            aria-orientation="vertical"
            className={`
                absolute z-50 min-w-[240px] bg-white/95 backdrop-blur-xl rounded-[2rem] p-3
                border border-gray-100 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.15)]
                animate-fadeInUp overflow-hidden outline-none
                ${positionClass}
            `}
        >
            <TextureOverlay type="grain" opacity={0.03} />
            <div className="relative z-10 flex flex-col gap-1">
                {children}
            </div>
        </div>
      )}
    </div>
  );
};

interface DropdownItemProps {
  icon?: string;
  label: string;
  onClick: () => void;
  isActive?: boolean;
  colorClass?: string;
  bgClass?: string;
}

export const DropdownItem: React.FC<DropdownItemProps> = ({ 
  icon, 
  label, 
  onClick, 
  isActive, 
  colorClass = 'text-gray-500', 
  bgClass = '' 
}) => (
    <RippleButton 
      onClick={onClick}
      role="menuitem"
      className={`w-full px-4 py-3 text-left text-[10px] font-black transition-all uppercase tracking-widest flex items-center gap-4 rounded-xl blob-btn focus:ring-2 focus:ring-pink-200 focus:outline-none
          ${isActive ? bgClass : 'hover:bg-gray-50'} ${isActive ? 'text-white' : colorClass}`}
    >
       {icon && <i className={`fas ${icon} text-sm w-4 text-center`}></i>}
       <span className="mt-0.5">{label}</span>
    </RippleButton>
);