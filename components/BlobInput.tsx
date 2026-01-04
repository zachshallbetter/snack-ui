import React, { useRef, useState, useEffect, useMemo } from 'react';
import { useVerticalMorph, MorphState } from '../hooks/useVerticalMorph';
import { InputSideBar } from './InputSideBar';
import { Label } from './ui/Typography';
import { Icon } from './ui/Icon';
import { TextureOverlay } from './TextureOverlay';


interface BlobInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>, 'size'> {
  icon?: string;
  rightIcon?: string;
  onRightIconClick?: () => void;
  containerClassName?: string;
  label?: string;
  as?: 'input' | 'textarea' | 'select';
  validationStatus?: 'success' | 'error' | 'loading';
  validationMessage?: string;
  variant?: 'neutral' | 'brand' | 'glass';
  size?: 'sm' | 'md';
  children?: React.ReactNode;
}

export const BlobInput: React.FC<BlobInputProps> = ({ 
  icon, 
  rightIcon,
  onRightIconClick,
  containerClassName = '', 
  className = '', 
  label,
  as = 'input',
  validationStatus,
  validationMessage,
  variant = 'neutral',
  size = 'md',
  children,
  type,
  ...props 
}) => {
  const { disabled, id } = props;
  const uniqueId = React.useId();
  const inputId = id || `blob-input-${uniqueId}`;
  const errorId = `blob-error-${uniqueId}`;

  const { isFocused: isMorphFocused, isHovered, isActive, bind } = useVerticalMorph();

  // Password Toggle Logic
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

  // Custom Select Logic
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = useRef<HTMLDivElement>(null);
  const isSelect = as === 'select';

  // Extract Options from children for Select
  const selectOptions = useMemo(() => {
    if (!isSelect) return [];
    
    return React.Children.toArray(children)
        .map((child) => {
            if (React.isValidElement(child) && child.type === 'option') {
                const { value, children: label } = child.props as { value?: string | number; children?: React.ReactNode };
                return {
                    value: value !== undefined ? value : label,
                    label: label
                };
            }
            return null;
        })
        .filter((opt): opt is { value: string | number; label: React.ReactNode } => opt !== null);
  }, [children, isSelect]);

  // Determine current value/label for select
  const currentSelectValue = props.value !== undefined ? props.value : (props.defaultValue || selectOptions[0]?.value);
  const selectedLabel = selectOptions.find(opt => String(opt.value) === String(currentSelectValue))?.label || currentSelectValue;

  // Click Outside for Select
  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
        if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
            setIsOpen(false);
        }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const handleSelect = (val: any) => {
    if (props.onChange) {
        // Simulate event
        const fakeEvent = {
            target: { value: val, name: props.name },
            currentTarget: { value: val, name: props.name }
        } as any;
        props.onChange(fakeEvent);
    }
    setIsOpen(false);
  };

  // Scroll Tracking for Textarea
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollPos, setScrollPos] = useState({ top: 0, height: 100 });
  const [isScrollable, setIsScrollable] = useState(false);
  const isDraggingRef = useRef(false);

  // Initial scroll calculation & Listener
  useEffect(() => {
    if (as !== 'textarea' || !textareaRef.current) return;
    const el = textareaRef.current;

    const updateScroll = () => {
        if (isDraggingRef.current) return; 

        const { scrollTop, scrollHeight, clientHeight } = el;
        const scrollable = scrollHeight > clientHeight;
        setIsScrollable(scrollable);
        
        if (scrollable) {
             const thumbH = (clientHeight / scrollHeight) * 100;
             const maxScrollTop = scrollHeight - clientHeight;
             const scrollRatio = maxScrollTop > 0 ? scrollTop / maxScrollTop : 0;
             const availableTrack = 100 - thumbH;
             
             setScrollPos({
                 top: scrollRatio * availableTrack,
                 height: thumbH
             });
        }
    };

    el.addEventListener('scroll', updateScroll);
    const resizeObserver = new ResizeObserver(updateScroll);
    resizeObserver.observe(el);
    updateScroll();

    return () => {
        el.removeEventListener('scroll', updateScroll);
        resizeObserver.disconnect();
    }
  }, [as, props.value, props.defaultValue]);

  const handleScrollbarDrag = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!textareaRef.current || !isScrollable) return;

    isDraggingRef.current = true;
    const startY = e.clientY;
    const el = textareaRef.current;
    
    const startScrollTop = el.scrollTop;
    const { scrollHeight, clientHeight } = el;
    const maxScroll = scrollHeight - clientHeight;
    const trackHeight = containerRef.current?.clientHeight || clientHeight;

    const thumbRatio = clientHeight / scrollHeight;
    const thumbHeightPx = trackHeight * thumbRatio;
    const availableTrackPx = trackHeight - thumbHeightPx;

    const handleMouseMove = (moveEvent: MouseEvent) => {
        const deltaY = moveEvent.clientY - startY;
        const scrollDelta = (deltaY / availableTrackPx) * maxScroll;
        el.scrollTop = startScrollTop + scrollDelta;
        
        const newScrollRatio = Math.max(0, Math.min(1, el.scrollTop / maxScroll));
        const thumbH = thumbRatio * 100;
        setScrollPos({
            top: newScrollRatio * (100 - thumbH),
            height: thumbH
        });
    };

    const handleMouseUp = () => {
        isDraggingRef.current = false;
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  const isFocused = isSelect ? isOpen : isMorphFocused;

  // Determine current MorphState
  let currentState: MorphState = 'idle';
  if (validationStatus) {
    currentState = validationStatus; 
    if (isFocused && validationStatus === 'success') currentState = 'focus';
  } else if (isActive || (isSelect && isOpen)) {
    currentState = 'active';
  } else if (isFocused) {
    currentState = 'focus';
  } else if (isHovered) {
    currentState = 'hover';
  }

  // Determine SideBar Mode
  let sidebarMode: 'default' | 'select' | 'scroll' = 'default';
  if (isSelect) sidebarMode = 'select';
  if (as === 'textarea' && isScrollable) sidebarMode = 'scroll';

  // Determine Container Styles
  const getContainerStyles = () => {
    const base = "transition-all duration-300 ease-[cubic-bezier(0.175,0.885,0.32,1.275)]";
    
    if (disabled) {
        return `${base} bg-gray-100 border-subtle text-gray-400 cursor-not-allowed opacity-60 shadow-none pointer-events-none`;
    }

    if (validationStatus === 'error') {
        return `${base} bg-red-50/50 border border-transparent text-red-900 shadow-sm animate-shake`;
    }
    if (validationStatus === 'success') {
        return `${base} bg-emerald-50/50 border border-transparent text-emerald-900`;
    }

    if (isFocused) {
        if (variant === 'brand') return `${base} bg-white shadow-[0_8px_30px_rgba(255,71,133,0.15)] translate-y-[-2px]`;
        return `${base} bg-white shadow-lg shadow-gray-100 translate-y-[-2px]`;
    }

    if (isHovered) {
        return `${base} bg-white border-reaction shadow-sm`;
    }

    if (variant === 'glass') return `${base} bg-white/60 backdrop-blur border-glass`;
    
    return `${base} bg-gray-50 border-reaction`;
  };

  const containerStyles = getContainerStyles();
  const sideBarColor = variant === 'brand' ? 'var(--primary)' : undefined;
  
  // Size-dependent Layout Tokens
  const isSmall = size === 'sm';
  
  // Outer Shell Padding
  const padX = isSmall ? "px-3" : "px-4";
  const padY = isSmall ? "py-1.5" : "py-3";
  const radiusClass = isFocused ? (isSmall ? "rounded-[var(--radius-sm)]" : "rounded-[var(--radius-md)]") : (isSmall ? "rounded-[0.8rem]" : "rounded-[1.2rem]");
  const textSizeClass = isSmall ? 'text-xs' : 'text-base';

  const activeRightIcon = isPassword 
    ? (showPassword ? 'fa-eye-slash' : 'fa-eye') 
    : rightIcon;

  // Sidebar Clearance
  // The sidebar is roughly 20px wide + margin. We need ~32px clearance on right if strictly reserved,
  // but if we have a right icon, that icon acts as the buffer.
  const rightClearance = activeRightIcon ? 'pr-2' : 'pr-6';

  const handleRightAction = (e: React.MouseEvent) => {
      e.stopPropagation(); 
      if (isPassword) {
          setShowPassword(!showPassword);
      } else if (onRightIconClick) {
          onRightIconClick();
      } else if (isSelect && !disabled) {
          setIsOpen(!isOpen);
      }
  };

  return (
    <div className={`relative ${containerClassName} ${isOpen ? 'z-[100]' : 'z-auto'}`} ref={isSelect ? selectRef : containerRef}>
        <div 
            data-component="blob-input"
            className={`
                blob-input relative group flex flex-col justify-center
                ${radiusClass} 
                ${containerStyles}
            `}
            {...bind}
            onClick={() => isSelect && !disabled && setIsOpen(!isOpen)}
        >
            {/* Main Input Flex Row */}
            <div className={`flex items-center w-full relative z-10 ${padX} ${padY} ${rightClearance} gap-3`}>
                
                {/* Unified Left Icon Slot */}
                {icon && (
                    <div className={`shrink-0 flex items-center justify-center text-gray-400 ${isSmall ? 'w-4' : 'w-5'}`}>
                        <Icon name={icon} size={isSmall ? 'xs' : 'sm'} aria-hidden="true" />
                    </div>
                )}

                {/* Content Column */}
                <div className="flex-1 w-full min-w-0 flex flex-col justify-center">
                    {label && (
                        <Label 
                            htmlFor={inputId}
                            className={`block mb-0.5 pointer-events-none transition-colors truncate
                            ${disabled ? 'text-gray-400' :
                            validationStatus === 'error' ? 'text-red-400' : 'text-gray-400'}
                        `}>
                            {label}
                        </Label>
                    )}
                    
                    {as === 'textarea' ? (
                        <textarea 
                            id={inputId}
                            ref={textareaRef}
                            className={`bg-transparent w-full outline-none font-bold placeholder-gray-300 resize-none block leading-relaxed
                                ${validationStatus === 'error' ? 'text-red-800 placeholder-red-300' : 'text-gray-600'}
                                ${textSizeClass} ${className}
                                no-scrollbar focus:shadow-none focus-visible:shadow-none`}
                            rows={3}
                            aria-invalid={validationStatus === 'error'}
                            aria-describedby={validationMessage ? errorId : undefined}
                            {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
                        />
                    ) : isSelect ? (
                        /* Custom Select Display */
                        <div 
                            id={inputId}
                            className={`w-full text-left font-bold cursor-pointer select-none truncate block
                            ${validationStatus === 'error' ? 'text-red-800' : 'text-gray-600'}
                            ${textSizeClass} ${className}
                            focus:shadow-none focus-visible:shadow-none`}
                            role="button"
                            aria-haspopup="listbox"
                            aria-expanded={isOpen}
                            aria-invalid={validationStatus === 'error'}
                            aria-describedby={validationMessage ? errorId : undefined}
                        >
                            {selectedLabel}
                        </div>
                    ) : (
                        <input 
                            id={inputId}
                            className={`bg-transparent w-full outline-none font-bold placeholder-gray-300 block
                                ${validationStatus === 'error' ? 'text-red-800 placeholder-red-300' : 'text-gray-600'}
                                ${textSizeClass} ${className}
                                focus:shadow-none focus-visible:shadow-none
                                focus-visible:ring-0`} 
                            type={inputType}
                            aria-invalid={validationStatus === 'error'}
                            aria-describedby={validationMessage ? errorId : undefined}
                            onKeyDown={(e) => {
                              // Allow Escape to blur input
                              if (e.key === 'Escape') {
                                (e.target as HTMLInputElement).blur();
                              }
                              // Call original onKeyDown if provided
                              props.onKeyDown?.(e as any);
                            }}
                            {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
                        />
                    )}
                </div>

                {/* Right Icon / Toggle Slot */}
                {activeRightIcon && (
                    <div 
                        className={`
                            ${isSmall ? 'w-6 h-6' : 'w-8 h-8'} rounded-lg flex items-center justify-center shrink-0 transition-colors
                            ${isPassword || onRightIconClick || isSelect ? 'cursor-pointer hover:bg-gray-100 text-gray-400 hover:text-gray-600' : 'text-gray-300 pointer-events-none'}
                        `}
                        onMouseDown={(e) => {
                             if (isPassword) e.preventDefault(); 
                        }}
                        onClick={handleRightAction}
                        role="button"
                        aria-label={isPassword ? (showPassword ? "Hide password" : "Show password") : undefined}
                    >
                         <Icon name={activeRightIcon} size={isSmall ? 'xs' : 'sm'} aria-hidden="true" />
                    </div>
                )}
            </div>

            {/* Validation Message */}
            <div className={`
                overflow-hidden transition-all duration-300 ease-out border-t border-dashed
                ${validationMessage ? 'max-h-8 opacity-100 border-gray-100/50' : 'max-h-0 opacity-0 border-transparent'}
            `}>
                {validationMessage && (
                    <div className="px-5 pb-2 pt-1" id={errorId} role="alert">
                        <p className={`text-[10px] font-bold flex items-center gap-1.5
                            ${validationStatus === 'error' ? 'text-red-500' : 
                              validationStatus === 'loading' ? 'text-amber-500' : 'text-emerald-500'}
                        `}>
                            <Icon 
                                name={
                                    validationStatus === 'error' ? 'fa-exclamation-circle' : 
                                    validationStatus === 'loading' ? 'fa-circle-notch' : 'fa-check-circle'
                                } 
                                size="xs" 
                                className={validationStatus === 'loading' ? 'animate-spin' : ''}
                                aria-hidden="true"
                            />
                            {validationMessage}
                        </p>
                    </div>
                )}
            </div>

            {/* Morphing SideBar SVG */}
            {!disabled && (
                <InputSideBar 
                    state={currentState} 
                    color={sideBarColor} 
                    mode={sidebarMode}
                    isOpen={isOpen}
                    scrollPos={scrollPos}
                    onInteract={sidebarMode === 'scroll' ? handleScrollbarDrag : undefined}
                />
            )}
            
            {/* Custom Select Dropdown */}
            {isSelect && isOpen && !disabled && (
                <div className="absolute top-full left-0 right-0 mt-2 z-[100] animate-fadeInUp" role="listbox">
                     <div className="bg-white rounded-[1.2rem] p-1.5 border-subtle shadow-[0_20px_60px_-15px_rgba(0,0,0,0.25)] overflow-hidden ring-1 ring-black/5">
                        <TextureOverlay type="grain" opacity={0.03} />
                        <div className="relative z-10 flex flex-col gap-0.5 max-h-[300px] overflow-y-auto no-scrollbar">
                            {selectOptions.map((opt) => (
                                <button
                                    key={opt.value}
                                    onClick={(e) => { e.stopPropagation(); handleSelect(opt.value); }}
                                   
                                    className={`w-full px-3 py-2 text-left text-[10px] font-bold transition-all uppercase tracking-wider flex items-center justify-between rounded-lg
                                        ${String(opt.value) === String(currentSelectValue) 
                                            ? 'bg-[var(--primary)] text-white shadow-md' 
                                            : 'hover:bg-gray-50 text-gray-500'}
                                    `}
                                    role="option"
                                    aria-selected={String(opt.value) === String(currentSelectValue)}
                                >
                                    <span>{opt.label}</span>
                                    {String(opt.value) === String(currentSelectValue) && <Icon name="fa-check" size="xs" aria-hidden="true" />}
                                </button>
                            ))}
                        </div>
                     </div>
                </div>
            )}
        </div>
    </div>
  );
};
