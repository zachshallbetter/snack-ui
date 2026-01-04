import React, { memo, useMemo, useCallback } from 'react';
import { Button } from './Button';
import { getPageNumbers, isValidPage } from '../../utils/pagination';

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  showFirstLast?: boolean;
  showPrevNext?: boolean;
  maxVisible?: number;
  className?: string;
}

/**
 * Pagination component - Page navigation with page numbers, prev/next, and ellipsis.
 * Uses design tokens for consistent styling and keyboard navigation.
 * 
 * @example
 * ```tsx
 * <Pagination 
 *   currentPage={3}
 *   totalPages={10}
 *   onPageChange={(page) => setPage(page)}
 * />
 * 
 * <Pagination 
 *   currentPage={5}
 *   totalPages={20}
 *   onPageChange={handlePageChange}
 *   maxVisible={5}
 *   showFirstLast
 * />
 * ```
 */
export const Pagination: React.FC<PaginationProps> = memo(({
  currentPage,
  totalPages,
  onPageChange,
  showFirstLast = false,
  showPrevNext = true,
  maxVisible = 5,
  className = '',
}) => {
  // Use utility function for page number calculation - memoized
  const pageNumbers = useMemo(
    () => getPageNumbers(currentPage, totalPages, maxVisible),
    [currentPage, totalPages, maxVisible]
  );

  const handlePageClick = useCallback((page: number) => {
    if (isValidPage(page, totalPages) && page !== currentPage) {
      onPageChange(page);
    }
  }, [currentPage, totalPages, onPageChange]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent, page: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handlePageClick(page);
    }
  }, [handlePageClick]);

  return (
    <nav
      data-component="pagination"
      className={`flex items-center justify-center gap-[var(--space-sm)] ${className}`}
      aria-label="Pagination"
    >
      {/* First Page */}
      {showFirstLast && (
        <Button
          icon="fa-angle-double-left"
          size="sm"
          variant="ghost"
          onClick={() => handlePageClick(1)}
          disabled={currentPage === 1}
          aria-label="First page"
        />
      )}

      {/* Previous Page */}
      {showPrevNext && (
        <Button
          icon="fa-chevron-left"
          size="sm"
          variant="ghost"
          onClick={() => handlePageClick(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Previous page"
        />
      )}

      {/* Page Numbers */}
      <div className="flex items-center gap-[var(--space-xs)]">
        {pageNumbers.map((page, index) => {
          if (page === 'ellipsis') {
            return (
              <span
                key={`ellipsis-${index}`}
                className="px-2 text-gray-400 text-xs"
                aria-hidden="true"
              >
                ...
              </span>
            );
          }

          const isActive = page === currentPage;

          return (
            <Button
              key={page}
              onClick={() => handlePageClick(page)}
              onKeyDown={(e) => handleKeyDown(e, page)}
              variant={isActive ? 'success' : 'default'}
              size="sm"
              className={`
                min-w-[2rem] h-8 px-3
                transition-all duration-[var(--duration-base)] ease-[var(--ease-out)]
                touch-manipulation
                ${isActive 
                  ? 'scale-105 shadow-sm' 
                  : 'border border-gray-200 hover:border-[var(--primary)] hover:scale-105 active:scale-95'
                }
              `}
              aria-label={`Page ${page}`}
              aria-current={isActive ? 'page' : undefined}
            >
              {page}
            </Button>
          );
        })}
      </div>

      {/* Next Page */}
      {showPrevNext && (
        <Button
          icon="fa-chevron-right"
          size="sm"
          variant="ghost"
          onClick={() => handlePageClick(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Next page"
        />
      )}

      {/* Last Page */}
      {showFirstLast && (
        <Button
          icon="fa-angle-double-right"
          size="sm"
          variant="ghost"
          onClick={() => handlePageClick(totalPages)}
          disabled={currentPage === totalPages}
          aria-label="Last page"
        />
      )}
    </nav>
  );
});

Pagination.displayName = 'Pagination';

