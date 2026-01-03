import React, { memo, useMemo, useCallback } from 'react';
import { IconButton } from '../IconButton';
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
        <IconButton
          icon="fa-angle-double-left"
          size="sm"
          variant="ghost"
          onClick={() => handlePageClick(1)}
          disabled={currentPage === 1}
          ariaLabel="First page"
        />
      )}

      {/* Previous Page */}
      {showPrevNext && (
        <IconButton
          icon="fa-chevron-left"
          size="sm"
          variant="ghost"
          onClick={() => handlePageClick(currentPage - 1)}
          disabled={currentPage === 1}
          ariaLabel="Previous page"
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
            <button
              key={page}
              onClick={() => handlePageClick(page)}
              onKeyDown={(e) => handleKeyDown(e, page)}
              className={`
                min-w-[2rem] h-8 px-3 rounded-[var(--radius-sm)]
                text-xs font-bold
                transition-colors duration-[var(--duration-base)]
                cursor-pointer
                ${
                  isActive
                    ? 'bg-gray-900 text-white shadow-sm'
                    : 'bg-white text-gray-600 hover:bg-gray-50 hover:text-gray-900 border border-gray-200'
                }
              `}
              aria-label={`Page ${page}`}
              aria-current={isActive ? 'page' : undefined}
            >
              {page}
            </button>
          );
        })}
      </div>

      {/* Next Page */}
      {showPrevNext && (
        <IconButton
          icon="fa-chevron-right"
          size="sm"
          variant="ghost"
          onClick={() => handlePageClick(currentPage + 1)}
          disabled={currentPage === totalPages}
          ariaLabel="Next page"
        />
      )}

      {/* Last Page */}
      {showFirstLast && (
        <IconButton
          icon="fa-angle-double-right"
          size="sm"
          variant="ghost"
          onClick={() => handlePageClick(totalPages)}
          disabled={currentPage === totalPages}
          ariaLabel="Last page"
        />
      )}
    </nav>
  );
});

Pagination.displayName = 'Pagination';

