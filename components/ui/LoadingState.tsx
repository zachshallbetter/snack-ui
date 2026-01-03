import React, { ReactNode } from 'react';
import { LoadingSpinner } from './LoadingSpinner';
import { Skeleton } from '../Skeleton';
import { Surface } from './Surface';
import { Label, Body } from '../Typography';

export type LoadingStateVariant = 'spinner' | 'skeleton' | 'inline' | 'overlay';

export interface LoadingStateProps {
  variant?: LoadingStateVariant;
  message?: string;
  size?: 'sm' | 'md' | 'lg';
  fullScreen?: boolean;
  className?: string;
  children?: ReactNode;
}

/**
 * LoadingState component - Unified loading state patterns for consistent UX.
 * Provides spinner, skeleton, inline, and overlay variants.
 * 
 * @example
 * ```tsx
 * // Spinner variant
 * <LoadingState variant="spinner" message="Loading..." />
 * 
 * // Skeleton variant for content placeholders
 * <LoadingState variant="skeleton">
 *   <Skeleton variant="card" />
 *   <Skeleton variant="text" />
 * </LoadingState>
 * 
 * // Inline loading
 * <LoadingState variant="inline" size="sm" />
 * 
 * // Overlay loading
 * <LoadingState variant="overlay" message="Processing..." />
 * ```
 */
export const LoadingState: React.FC<LoadingStateProps> = ({
  variant = 'spinner',
  message,
  size = 'md',
  fullScreen = false,
  className = '',
  children,
}) => {
  // Spinner variant
  if (variant === 'spinner') {
    const content = (
      <div className={`flex flex-col items-center justify-center gap-4 ${className}`}>
        <LoadingSpinner size={size} variant="primary" label={message} />
        {message && (
          <Label className="text-gray-500 text-xs uppercase tracking-wider">
            {message}
          </Label>
        )}
      </div>
    );

    if (fullScreen) {
      return (
        <div className="fixed inset-0 z-[var(--z-modal)] flex items-center justify-center bg-white/80 backdrop-blur-sm">
          {content}
        </div>
      );
    }

    return content;
  }

  // Skeleton variant
  if (variant === 'skeleton') {
    return (
      <div className={`flex flex-col gap-4 ${className}`}>
        {children || (
          <>
            <Skeleton variant="card" size="lg" />
            <Skeleton variant="text" width="60%" />
            <Skeleton variant="text" width="80%" />
          </>
        )}
      </div>
    );
  }

  // Inline variant
  if (variant === 'inline') {
    return (
      <div className={`inline-flex items-center gap-2 ${className}`}>
        <LoadingSpinner size={size === 'sm' ? 'xs' : size} variant="primary" />
        {message && (
          <span className="text-sm text-gray-600">{message}</span>
        )}
      </div>
    );
  }

  // Overlay variant
  if (variant === 'overlay') {
    return (
      <div className={`fixed inset-0 z-[var(--z-modal)] flex items-center justify-center bg-black/20 backdrop-blur-sm ${className}`}>
        <Surface
          variant="default"
          shadow="2"
          className="p-6 flex flex-col items-center gap-4"
        >
          <LoadingSpinner size={size} variant="primary" />
          {message && (
            <Body className="text-gray-700 text-sm font-medium">
              {message}
            </Body>
          )}
        </Surface>
      </div>
    );
  }

  return null;
};

/**
 * LoadingState patterns for common use cases
 */
export const LoadingPatterns = {
  /**
   * Page loading - Full screen spinner
   */
  Page: (props?: { message?: string }) => (
    <LoadingState variant="spinner" fullScreen message={props?.message || "Loading..."} />
  ),

  /**
   * Content loading - Skeleton placeholders
   */
  Content: (props?: { children?: ReactNode }) => (
    <LoadingState variant="skeleton" {...props} />
  ),

  /**
   * Button loading - Inline spinner
   */
  Button: (props?: { message?: string }) => (
    <LoadingState variant="inline" size="sm" {...props} />
  ),

  /**
   * Modal loading - Overlay spinner
   */
  Modal: (props?: { message?: string }) => (
    <LoadingState variant="overlay" message={props?.message || "Processing..."} />
  ),
};

