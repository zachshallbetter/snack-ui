import React, { ReactNode } from 'react';
import { Label } from './Typography';
import { Icon } from './Icon';

export interface BreadcrumbItem {
  label: string;
  href?: string;
  onClick?: () => void;
  icon?: string;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  separator?: ReactNode | string;
  className?: string;
  maxItems?: number;
}

/**
 * Breadcrumb component - Navigation hierarchy breadcrumb trail.
 * Uses design tokens for consistent spacing and styling.
 * 
 * @example
 * ```tsx
 * <Breadcrumb 
 *   items={[
 *     { label: 'Home', href: '/' },
 *     { label: 'Products', href: '/products' },
 *     { label: 'Stickers' }
 *   ]}
 * />
 * 
 * <Breadcrumb 
 *   items={items}
 *   separator={<Icon name="fa-chevron-right" size="xs" aria-hidden="true" />}
 *   maxItems={3}
 * />
 * ```
 */
export const Breadcrumb: React.FC<BreadcrumbProps> = ({
  items,
  separator = '/',
  className = '',
  maxItems,
}) => {
  // Limit items if maxItems is specified
  const displayItems = maxItems && items.length > maxItems
    ? [
        items[0],
        { label: '...', href: undefined, onClick: undefined },
        ...items.slice(-(maxItems - 1)),
      ]
    : items;

  const renderSeparator = (index: number) => {
    if (index === displayItems.length - 1) return null;

    return (
      <span
        key={`separator-${index}`}
        className="mx-2 text-gray-400 text-xs"
        aria-hidden="true"
      >
        {typeof separator === 'string' ? separator : separator}
      </span>
    );
  };

  return (
    <nav
      data-component="breadcrumb"
      className={`flex items-center ${className}`}
      aria-label="Breadcrumb"
    >
      <ol className="flex items-center flex-wrap gap-1">
        {displayItems.map((item, index) => {
          const isLast = index === displayItems.length - 1;
          const isEllipsis = item.label === '...';

          return (
            <li key={index} className="flex items-center">
              {isEllipsis ? (
                <span className="text-gray-400 text-xs px-2">{item.label}</span>
              ) : item.href || item.onClick ? (
                <a
                  href={item.href}
                  onClick={(e) => {
                    if (item.onClick) {
                      e.preventDefault();
                      item.onClick();
                    }
                  }}
                  className={`
                    text-xs font-bold uppercase tracking-wider
                    transition-colors duration-[var(--duration-base)]
                    ${isLast 
                      ? 'text-gray-900 cursor-default' 
                      : 'text-gray-500 hover:text-gray-900'
                    }
                    flex items-center gap-1.5
                  `}
                  aria-current={isLast ? 'page' : undefined}
                >
                  {item.icon && <Icon name={item.icon} size="xs" aria-hidden="true" />}
                  {item.label}
                </a>
              ) : (
                <span
                  className={`
                    text-xs font-bold uppercase tracking-wider
                    ${isLast ? 'text-gray-900' : 'text-gray-500'}
                    flex items-center gap-1.5
                  `}
                  aria-current={isLast ? 'page' : undefined}
                >
                  {item.icon && <Icon name={item.icon} size="xs" aria-hidden="true" />}
                  {item.label}
                </span>
              )}
              {renderSeparator(index)}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

