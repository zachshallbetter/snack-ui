import React, { useState, useEffect, useRef, memo, useMemo, useCallback } from 'react';
import { FloatingControlsProps, FilterMode } from '../types';
import { IconButton } from './IconButton';
import { Dropdown, DropdownItem } from './Dropdown';
import { BlobTabs } from './BlobTabs';
import { ToggleGroup } from './ToggleGroup';
import { Badge } from './ui/Badge';
import { Icon } from './ui/Icon';
import { useMagnetic } from '../hooks/useMagnetic';

// Extended props to include aspect ratio control
interface ExtendedFloatingControlsProps extends FloatingControlsProps {
    cardShape?: 'square' | 'portrait' | 'wide';
    onSetCardShape?: (shape: 'square' | 'portrait' | 'wide') => void;
}

/**
 * FloatingControls component
 * The main navigation dock for the application.
 */
export const FloatingControls: React.FC<ExtendedFloatingControlsProps> = memo(({ 
  onResetKey, 
  onClearPantry,
  onDeliveries,
  onStyleGuide,
  filterMode,
  onSetFilter,
  searchQuery,
  onSearchChange,
  cartCount,
  onOpenCart,
  variant = 'responsive',
  cardShape = 'portrait',
  onSetCardShape
}) => {
  const [searchOpen, setSearchOpen] = useState(false);
  
  // Refs for Search Logic
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  
  // State for interactions
  const [isPressed, setIsPressed] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const [isSearchPressed, setIsSearchPressed] = useState(false);
  const [activeAction, setActiveAction] = useState<string | null>(null);

  // Use Magnetic Hook
  const magnetic = useMagnetic(dockRef, {
      strength: 0.2,
      threshold: 200
  });

  const triggerAction = useCallback((actionId: string, callback: () => void) => {
    setActiveAction(actionId);
    setTimeout(() => {
        callback();
        setActiveAction(null);
    }, 300);
  }, []);

  // Memoized event handlers
  const handleSearchToggle = useCallback(() => {
    setSearchOpen(prev => !prev);
  }, []);

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    onSearchChange(e.target.value);
  }, [onSearchChange]);

  const handleFilterChange = useCallback((val: string) => {
    onSetFilter(val as FilterMode);
  }, [onSetFilter]);

  const handleCardShapeChange = useCallback((val: string) => {
    onSetCardShape?.(val as any);
  }, [onSetCardShape]);

  const handlePinToggle = useCallback(() => {
    setIsPinned(prev => !prev);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        if (!searchQuery) {
            setSearchOpen(false);
        }
      }
    };
    if (searchOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [searchOpen, searchQuery]);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      // Small delay to ensure input is visible before focusing
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);
    }
  }, [searchOpen]);

  // Handle Cmd/Ctrl + K to focus search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in an input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
        // Focus will be handled by the searchOpen effect
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // STYLES - Memoized constants
  const PANEL_BASE = useMemo(() => "bg-white border-glass shadow-glass", []);
  // Enhanced touch targets for mobile (minimum 44x44px)
  const ICON_BTN_BASE = useMemo(() => `min-w-[44px] min-h-[44px] w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center text-gray-400 transition-all duration-[var(--duration-slow)] ease-[var(--ease-out)] hover:text-[var(--primary)] hover:scale-105 active:scale-95 touch-manipulation`, []);
  
  // LAYOUT LOGIC - Memoized
  const layoutLogic = useMemo(() => {
    const isMobile = variant === 'mobile';
    const isDesktop = variant === 'desktop';
    const isResponsive = variant === 'responsive';
    return { isMobile, isDesktop, isResponsive };
  }, [variant]);

  const { isMobile, isDesktop, isResponsive } = layoutLogic;

  const containerClasses = useMemo(() => `
    z-50 pointer-events-auto font-sans
    ${isPinned ? 'absolute' : 'fixed'} 
    transition-all duration-[var(--duration-slower)] ease-[var(--ease-out)]
    ${isMobile ? 'bottom-0 left-0 right-0 p-4 pb-[max(env(safe-area-inset-bottom),20px)] flex flex-row items-center justify-between gap-2 bg-gradient-to-t from-white/95 via-white/90 to-transparent backdrop-blur-xl' : ''}
    ${isDesktop ? 'top-6 right-6 w-auto flex flex-row items-center justify-end gap-4' : ''}
    ${isResponsive ? 'bottom-0 left-0 right-0 p-4 pb-[max(env(safe-area-inset-bottom),20px)] md:pb-0 md:p-0 md:left-auto md:right-6 md:bottom-auto md:top-6 md:w-auto flex flex-row items-center justify-between md:justify-end gap-2 md:gap-4 md:bg-none bg-gradient-to-t from-white/95 via-white/90 to-transparent backdrop-blur-xl md:from-transparent md:backdrop-blur-none' : ''}
  `, [isPinned, isMobile, isDesktop, isResponsive]);

  // Dynamic Class for Search Bar Expansion - Memoized
  const searchClasses = useMemo(() => `
    relative h-10 md:h-12 transition-all duration-[var(--duration-slower)] ease-[var(--ease-spring)] 
    ${isSearchPressed ? 'scale-95' : ''}
    ${isMobile ? (searchOpen ? 'w-full flex-1' : 'w-10') : ''}
    ${isDesktop ? (searchOpen ? 'w-64' : 'w-12') : ''}
    ${isResponsive ? (searchOpen ? 'w-full md:w-64 flex-1' : 'w-10 md:w-12') : ''}
  `, [isSearchPressed, isMobile, isDesktop, isResponsive, searchOpen]);

  // Visibility logic for filter container - Memoized
  const filterContainerClasses = useMemo(() => `
    relative flex items-center h-10 md:h-12 ${PANEL_BASE} rounded-full select-none
    transition-all duration-[var(--duration-slow)] 
    ${isPressed ? 'scale-95' : ''}
    ${isMobile ? (searchOpen ? 'hidden' : 'flex flex-1 justify-center') : ''}
    ${isDesktop ? 'flex' : ''}
    ${isResponsive ? (searchOpen ? 'hidden md:flex' : 'flex') + ' flex-1 md:flex-none justify-center' : ''}
  `, [PANEL_BASE, isPressed, isMobile, isDesktop, isResponsive, searchOpen]);

  // Magnetic only applies if not mobile (or responsive desktop mode) - Memoized
  const magneticTransform = useMemo(() => {
    const x = (isDesktop || (isResponsive && !isMobile)) ? magnetic.x : 0;
    const y = (isDesktop || (isResponsive && !isMobile)) ? magnetic.y : 0;
    return { x, y };
  }, [magnetic.x, magnetic.y, isDesktop, isResponsive, isMobile]);

  // Memoized options arrays
  const filterOptions = useMemo(() => [
    { id: 'all', label: 'All' },
    { id: 'saved', label: 'Saved' },
    { id: 'history', label: 'History' },
  ], []);

  const cardShapeOptions = useMemo(() => [
    { value: 'portrait', label: <Icon name="fa-mobile-alt" size="sm" title="Portrait" aria-hidden="true" /> },
    { value: 'square', label: <Icon name="fa-square" size="sm" title="Square" aria-hidden="true" /> },
    { value: 'wide', label: <Icon name="fa-video" size="sm" title="Wide" aria-hidden="true" /> }
  ], []);

  return (
    <div 
        ref={dockRef}
        data-component="floating-controls"
        className={containerClasses} 
        style={{
            transform: `translate3d(${magneticTransform.x}px, ${magneticTransform.y}px, 0)`,
        }}
        role="navigation" 
        aria-label="Main Navigation"
    >
      
      {/* --- LEFT GROUP: EXPANDABLE SEARCH --- */}
      <div 
         ref={searchContainerRef}
         onMouseDown={() => setIsSearchPressed(true)}
         onMouseUp={() => setIsSearchPressed(false)}
         onMouseLeave={() => setIsSearchPressed(false)}
         className={searchClasses}
      >
        <div className={`absolute left-0 top-0 bottom-0 ${PANEL_BASE} rounded-full flex items-center overflow-hidden bg-white ${searchOpen ? 'w-full pr-1' : 'w-full justify-center cursor-pointer hover:bg-gray-50'}`}>
             <IconButton
                icon={searchOpen && searchQuery ? 'fa-times' : 'fa-search'}
                size="md"
                variant="ghost"
                onClick={handleSearchToggle}
                className={`shrink-0 w-10 h-10 md:w-12 md:h-12 text-[var(--primary)] z-10 outline-none hover:scale-110 active:scale-90 transition-transform`}
                ariaLabel={searchOpen ? "Close Search" : "Open Search"}
                aria-expanded={searchOpen}
            />
            
            <input 
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                onKeyDown={(e) => {
                  // Escape to close search
                  if (e.key === 'Escape') {
                    e.preventDefault();
                    setSearchOpen(false);
                    searchInputRef.current?.blur();
                  }
                }}
                className={`bg-transparent outline-none text-sm font-bold text-gray-700 placeholder-gray-400 h-full w-full pr-4 transition-opacity duration-[var(--duration-slow)] ease-[var(--ease-out)] focus-visible:ring-0 ${searchOpen ? 'opacity-100 delay-100' : 'opacity-0 w-0'}`}
                placeholder="Search pantry..."
                aria-label="Search products"
                aria-hidden={!searchOpen}
                tabIndex={searchOpen ? 0 : -1}
            />
        </div>
      </div>

      {/* --- MIDDLE GROUP: BLOB TABS --- */}
      <div 
        onMouseDown={() => setIsPressed(true)}
        onMouseUp={() => setIsPressed(false)}
        onMouseLeave={() => setIsPressed(false)}
        className={filterContainerClasses}
      >
        <BlobTabs 
            options={filterOptions}
            value={filterMode}
            onChange={handleFilterChange}
            className="h-full w-full"
        />
      </div>

      {/* --- RIGHT GROUP: CART & MENU --- */}
      <div className="flex items-center gap-2 md:gap-4 shrink-0">
          
          {/* Cart with Notification Badge */}
          <IconButton
            icon="fa-shopping-bag"
            size="md"
            variant="ghost"
            onClick={onOpenCart}
            className={`${ICON_BTN_BASE} ${PANEL_BASE} relative`}
            ariaLabel={`Open Cart, ${cartCount} items`}
          >
            {cartCount > 0 && (
                <div className="absolute top-0 right-0 translate-x-1 -translate-y-1">
                    <Badge variant="notification" size="dot" className="border-2 border-white animate-bounce shadow-sm">
                        {cartCount}
                    </Badge>
                </div>
            )}
          </IconButton>

          {/* Menu Dropdown */}
          <Dropdown
            align={isMobile ? "top-right" : "right"} 
            trigger={
                <IconButton
                    icon="fa-ellipsis-v"
                    size="md"
                    variant="ghost"
                    className={`${ICON_BTN_BASE} ${PANEL_BASE} hover:bg-gray-50`}
                    ariaLabel="Open Menu"
                />
            }
          >
                <div className="p-3 pb-2 border-b border-gray-100 mb-2">
                    <span className="text-[9px] font-black uppercase tracking-widest text-gray-400 block mb-2 px-2">Card Shape</span>
                    <ToggleGroup
                        options={cardShapeOptions}
                        value={cardShape}
                        onChange={handleCardShapeChange}
                        size="sm"
                        hideSideBar
                        className="w-full"
                    />
                </div>

                <DropdownItem 
                    icon={activeAction === 'clear' ? 'fa-check' : 'fa-trash-alt'} 
                    label={activeAction === 'clear' ? 'CLEARED!' : 'CLEAR RECENTS'}
                    onClick={() => triggerAction('clear', onClearPantry)}
                    isActive={activeAction === 'clear'}
                    bgClass="bg-red-50"
                    colorClass="text-red-500"
                />
                <DropdownItem 
                    icon={activeAction === 'deliveries' ? 'fa-check' : 'fa-truck'} 
                    label={activeAction === 'deliveries' ? 'OPENING...' : 'DELIVERIES'}
                    onClick={() => triggerAction('deliveries', onDeliveries)}
                    isActive={activeAction === 'deliveries'}
                    bgClass="bg-emerald-400"
                    colorClass="text-white bg-[var(--primary)] hover:brightness-90 shadow-lg shadow-pink-200"
                />
                <div className="h-px bg-gray-100 my-1 mx-2"></div>
                <DropdownItem 
                    icon="fa-thumbtack"
                    label={isPinned ? 'PINNED' : 'PIN CONTROLS'}
                    onClick={handlePinToggle}
                    isActive={isPinned}
                    bgClass="bg-pink-50"
                    colorClass="text-[var(--primary)]"
                />
                <DropdownItem 
                    icon="fa-palette"
                    label="STYLE GUIDE"
                    onClick={() => triggerAction('styleguide', onStyleGuide)}
                    isActive={activeAction === 'styleguide'}
                    bgClass="bg-violet-50"
                    colorClass="text-violet-500"
                />
                <DropdownItem 
                    icon={activeAction === 'reset' ? 'fa-check' : 'fa-key'}
                    label={activeAction === 'reset' ? 'RESET!' : 'RESET KEY'}
                    onClick={() => triggerAction('reset', onResetKey)}
                    isActive={activeAction === 'reset'}
                    bgClass="bg-amber-50"
                    colorClass="text-amber-500"
                />
          </Dropdown>
      </div>
    </div>
  );
});

FloatingControls.displayName = 'FloatingControls';