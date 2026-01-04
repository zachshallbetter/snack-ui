import React from 'react';
import { Surface } from './Surface';
import { Icon } from './Icon';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
export type AvatarShape = 'circle' | 'square';

export interface AvatarProps {
  src?: string;
  alt?: string;
  name?: string;
  size?: AvatarSize;
  shape?: AvatarShape;
  status?: 'online' | 'offline' | 'away' | 'busy';
  className?: string;
  fallbackIcon?: string;
}

/**
 * Avatar component - User avatar with image fallback, initials, and status indicators.
 * Uses design tokens for consistent sizing.
 * 
 * @example
 * ```tsx
 * // Image avatar
 * <Avatar src="/user.jpg" alt="John Doe" name="John Doe" />
 * 
 * // Initials avatar
 * <Avatar name="Jane Smith" size="lg" />
 * 
 * // Avatar with status
 * <Avatar name="Bob" status="online" />
 * 
 * // Square avatar
 * <Avatar name="Alice" shape="square" />
 * ```
 */
export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt,
  name,
  size = 'md',
  shape = 'circle',
  status,
  className = '',
  fallbackIcon = 'fa-user',
}) => {
  // Size mapping using design tokens
  const sizeClasses: Record<AvatarSize, { container: string; text: string; status: string }> = {
    xs: { container: 'w-6 h-6', text: 'text-[10px]', status: 'w-1.5 h-1.5' },
    sm: { container: 'w-8 h-8', text: 'text-xs', status: 'w-2 h-2' },
    md: { container: 'w-10 h-10', text: 'text-sm', status: 'w-2.5 h-2.5' },
    lg: { container: 'w-12 h-12', text: 'text-base', status: 'w-3 h-3' },
    xl: { container: 'w-16 h-16', text: 'text-lg', status: 'w-3.5 h-3.5' },
    '2xl': { container: 'w-20 h-20', text: 'text-xl', status: 'w-4 h-4' },
  };

  // Status colors
  const statusColors: Record<NonNullable<AvatarProps['status']>, string> = {
    online: 'bg-emerald-500',
    offline: 'bg-gray-400',
    away: 'bg-amber-500',
    busy: 'bg-red-500',
  };

  const sizes = sizeClasses[size];
  const shapeClass = shape === 'circle' ? 'rounded-full' : 'rounded-[var(--radius-md)]';
  const [imageError, setImageError] = React.useState(false);
  const showImage = src && !imageError;

  // Generate initials from name
  const getInitials = (name: string): string => {
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  // Background color based on name (for consistent colors)
  const getBackgroundColor = (name: string): string => {
    const colors = [
      'bg-pink-500',
      'bg-blue-500',
      'bg-purple-500',
      'bg-green-500',
      'bg-orange-500',
      'bg-cyan-500',
      'bg-red-500',
      'bg-yellow-500',
    ];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  return (
    <div
      data-component="avatar"
      className={`relative inline-block ${sizes.container} transition-transform duration-[var(--duration-base)] ease-[var(--ease-out)] hover:scale-110 ${className}`}
    >
      <Surface
        variant="default"
        shadow="1"
        className={`
          ${sizes.container}
          ${shapeClass}
          overflow-hidden
          flex items-center justify-center
          ${showImage ? 'bg-gray-100' : getBackgroundColor(name || 'User')}
          text-white
          font-bold
          ${sizes.text}
        `}
        padding="p-0"
      >
        {showImage ? (
          <img
            src={src}
            alt={alt || name || 'Avatar'}
            className={`w-full h-full object-cover ${shapeClass}`}
            onError={() => setImageError(true)}
          />
        ) : (
          <span className="select-none">
            {name ? getInitials(name) : <Icon name={fallbackIcon} size={size === 'xs' ? 'xs' : size === 'sm' ? 'sm' : size === 'lg' ? 'lg' : size === 'xl' ? 'xl' : 'md'} aria-hidden="true" />}
          </span>
        )}
      </Surface>

      {/* Status Indicator */}
      {status && (
        <div
          className={`
            absolute bottom-0 right-0
            ${sizes.status}
            ${statusColors[status]}
            ${shape === 'circle' ? 'rounded-full' : 'rounded-sm'}
            border-2 border-white
            shadow-sm
          `}
          aria-label={`Status: ${status}`}
        />
      )}
    </div>
  );
};

