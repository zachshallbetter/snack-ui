import React, { useState, useEffect } from 'react';
import { Surface } from './ui/Surface';
import { HeadingM, Label, Caption } from './ui/Typography';
import { Icon } from './ui/Icon';
import { IconButton } from './IconButton';

interface Shortcut {
  keys: string[];
  description: string;
  category: 'navigation' | 'actions' | 'general';
}

const getShortcuts = (): Shortcut[] => {
  const isMac = typeof navigator !== 'undefined' && navigator.platform.toUpperCase().indexOf('MAC') >= 0;
  const modKey = isMac ? '⌘' : 'Ctrl';
  
  return [
    { keys: [modKey, 'K'], description: 'Focus search', category: 'navigation' },
    { keys: [modKey, 'B'], description: 'Open cart', category: 'actions' },
    { keys: ['Esc'], description: 'Close cart/modal', category: 'general' },
    { keys: ['↑', '↓'], description: 'Navigate tabs', category: 'navigation' },
    { keys: ['←', '→'], description: 'Navigate tabs', category: 'navigation' },
    { keys: [modKey, '?'], description: 'Show shortcuts', category: 'general' },
  ];
};

/**
 * KeyboardShortcuts component - Displays available keyboard shortcuts
 * Can be toggled with a keyboard shortcut (Cmd/Ctrl + ?)
 */
export const KeyboardShortcuts: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd/Ctrl + ? to toggle shortcuts
      if ((e.metaKey || e.ctrlKey) && e.key === '?') {
        e.preventDefault();
        setIsOpen(prev => !prev);
      }
      // Escape to close
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  const shortcuts = getShortcuts();
  const groupedShortcuts = shortcuts.reduce((acc, shortcut) => {
    if (!acc[shortcut.category]) {
      acc[shortcut.category] = [];
    }
    acc[shortcut.category].push(shortcut);
    return acc;
  }, {} as Record<string, Shortcut[]>);

  const categoryLabels = {
    navigation: 'Navigation',
    actions: 'Actions',
    general: 'General',
  };

  return (
    <div
      data-component="keyboard-shortcuts"
      className="fixed inset-0 z-[120] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="shortcuts-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) setIsOpen(false);
      }}
    >
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-gray-900/40 backdrop-blur-lg transition-opacity duration-[var(--duration-slower)] ease-[var(--ease-out)]"
        aria-hidden="true"
      />

      {/* Modal */}
      <Surface
        variant="default"
        shadow="3"
        texture="grain"
        textureOpacity={0.03}
        className="relative w-full max-w-lg max-h-[85vh] overflow-hidden rounded-[var(--radius-2xl)]"
        padding="p-0"
      >
        {/* Header */}
        <div className="flex items-start justify-between px-6 pt-6 pb-4 border-b border-gray-100">
          <div>
            <HeadingM id="shortcuts-title" className="mb-1">Keyboard Shortcuts</HeadingM>
            <Caption className="text-gray-400">Press ⌘? to toggle this help</Caption>
          </div>
          <IconButton
            icon="fa-times"
            size="md"
            variant="ghost"
            onClick={() => setIsOpen(false)}
            className="w-10 h-10 rounded-xl bg-gray-100 text-gray-400 hover:bg-gray-200 hover:text-gray-900"
            ariaLabel="Close shortcuts"
          />
        </div>

        {/* Content */}
        <div className="px-6 py-4 overflow-y-auto max-h-[60vh] space-y-6">
          {Object.entries(groupedShortcuts).map(([category, items]) => (
            <div key={category}>
              <Label className="mb-3 block text-gray-400 uppercase tracking-wider text-[9px]">
                {categoryLabels[category as keyof typeof categoryLabels]}
              </Label>
              <div className="space-y-2">
                {items.map((shortcut, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <Caption className="text-gray-600">{shortcut.description}</Caption>
                    <div className="flex items-center gap-1">
                      {shortcut.keys.map((key, keyIndex) => (
                        <React.Fragment key={keyIndex}>
                          <kbd className="px-2 py-1 bg-gray-100 border border-gray-200 rounded text-[10px] font-bold text-gray-700 min-w-[24px] text-center">
                            {key}
                          </kbd>
                          {keyIndex < shortcut.keys.length - 1 && (
                            <span className="text-gray-400 text-xs">+</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Surface>
    </div>
  );
};

