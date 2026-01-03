/**
 * Pagination utility functions for calculating page numbers and navigation.
 */

export type PageNumber = number | 'ellipsis';

/**
 * Generates an array of page numbers to display in pagination.
 * Includes ellipsis for large page counts.
 *
 * @param currentPage - Current active page (1-indexed)
 * @param totalPages - Total number of pages
 * @param maxVisible - Maximum number of page buttons to show (default: 5)
 * @returns Array of page numbers and ellipsis markers
 *
 * @example
 * ```ts
 * // Simple case
 * getPageNumbers(1, 5, 5) // [1, 2, 3, 4, 5]
 *
 * // With ellipsis at end
 * getPageNumbers(1, 10, 5) // [1, 2, 3, 4, 'ellipsis', 10]
 *
 * // With ellipsis at start
 * getPageNumbers(10, 10, 5) // [1, 'ellipsis', 7, 8, 9, 10]
 *
 * // With ellipsis on both sides
 * getPageNumbers(5, 10, 5) // [1, 'ellipsis', 4, 5, 6, 'ellipsis', 10]
 * ```
 */
export const getPageNumbers = (
  currentPage: number,
  totalPages: number,
  maxVisible: number = 5
): PageNumber[] => {
  if (totalPages <= maxVisible) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages: PageNumber[] = [];
  const halfVisible = Math.floor(maxVisible / 2);

  if (currentPage <= halfVisible + 1) {
    // Near the start: [1, 2, 3, ..., last]
    for (let i = 1; i <= maxVisible - 1; i++) {
      pages.push(i);
    }
    pages.push('ellipsis');
    pages.push(totalPages);
  } else if (currentPage >= totalPages - halfVisible) {
    // Near the end: [1, ..., last-2, last-1, last]
    pages.push(1);
    pages.push('ellipsis');
    for (let i = totalPages - (maxVisible - 2); i <= totalPages; i++) {
      pages.push(i);
    }
  } else {
    // In the middle: [1, ..., current-1, current, current+1, ..., last]
    pages.push(1);
    pages.push('ellipsis');
    for (let i = currentPage - 1; i <= currentPage + 1; i++) {
      pages.push(i);
    }
    pages.push('ellipsis');
    pages.push(totalPages);
  }

  return pages;
};

/**
 * Validates if a page number is within valid range.
 * @param page - Page number to validate
 * @param totalPages - Total number of pages
 * @returns True if page is valid
 */
export const isValidPage = (page: number, totalPages: number): boolean => {
  return page >= 1 && page <= totalPages;
};

/**
 * Calculates the next page number.
 * @param currentPage - Current page number
 * @param totalPages - Total number of pages
 * @returns Next page number, or null if already on last page
 */
export const getNextPage = (
  currentPage: number,
  totalPages: number
): number | null => {
  return currentPage < totalPages ? currentPage + 1 : null;
};

/**
 * Calculates the previous page number.
 * @param currentPage - Current page number
 * @returns Previous page number, or null if already on first page
 */
export const getPreviousPage = (currentPage: number): number | null => {
  return currentPage > 1 ? currentPage - 1 : null;
};

