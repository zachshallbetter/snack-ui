import React, { useState, useEffect } from 'react';
import { IconButton } from './IconButton';

/**
 * ScrollToTop component - Floating button that appears when user scrolls down
 * and smoothly scrolls to top when clicked.
 */
export const ScrollToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Show button when page is scrolled down 300px
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div
      data-component="scroll-to-top"
      className="fixed bottom-20 md:bottom-24 right-4 md:right-6 z-[100]"
    >
      <IconButton
        icon="fa-arrow-up"
        size="md"
        variant="default"
        onClick={scrollToTop}
        className="w-12 h-12 rounded-full bg-white shadow-l2 shadow-interactive shadow-interactive-l2 hover:scale-110 active:scale-95 transition-all duration-[var(--duration-base)] ease-[var(--ease-out)] border border-gray-100"
        ariaLabel="Scroll to top"
      />
    </div>
  );
};

