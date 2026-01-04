import React, { Component, ErrorInfo, ReactNode } from 'react';
import { Surface } from './ui/Surface';
import { Icon } from './ui/Icon';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

/**
 * ErrorBoundary component - Catches React errors and displays a fallback UI.
 * Provides graceful error handling with optional error reporting.
 * 
 * @example
 * ```tsx
 * <ErrorBoundary onError={(error, info) => console.error(error, info)}>
 *   <App />
 * </ErrorBoundary>
 * ```
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState;
  public props: Readonly<ErrorBoundaryProps> & Readonly<{ children?: ReactNode }>;
  public setState: Component<ErrorBoundaryProps, ErrorBoundaryState>['setState'];

  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Log error to console in development
    if (process.env.NODE_ENV === 'development') {
      console.error('ErrorBoundary caught an error:', error, errorInfo);
    }

    // Call optional error handler
    this.props.onError?.(error, errorInfo);
  }

  handleReset = (): void => {
    this.setState({
      hasError: false,
      error: null,
    });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-screen flex items-center justify-center p-6 animate-fadeInUp">
          <Surface
            variant="default"
            shadow="3"
            texture="grain"
            textureOpacity={0.05}
            className="max-w-md w-full text-center"
            padding="p-8 md:p-10"
          >
            <div className="mb-6 md:mb-8">
              <div className="w-20 h-20 md:w-24 md:h-24 mx-auto mb-4 md:mb-6 rounded-[var(--radius-xl)] bg-red-50 flex items-center justify-center text-4xl md:text-5xl text-red-500 animate-pulse">
                <Icon name="fa-exclamation-triangle" size="xl" aria-hidden="true" />
              </div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 md:mb-3">
                Something went wrong
              </h2>
              <p className="text-sm md:text-base text-gray-500 max-w-sm mx-auto">
                We encountered an unexpected error. Please try again or refresh the page.
              </p>
            </div>

            {this.state.error && process.env.NODE_ENV === 'development' && (
              <div className="mb-6 p-4 bg-gray-50 rounded-[var(--radius-md)] text-left border border-gray-100 max-h-48 overflow-y-auto">
                <p className="text-xs font-mono text-red-600 break-all whitespace-pre-wrap">
                  {this.state.error.toString()}
                </p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={this.handleReset}
                className="flex-1 min-h-[44px] py-3 bg-gray-900 text-white rounded-[var(--radius-md)] font-bold text-sm uppercase tracking-wider hover:bg-[var(--primary)] focus-visible:ring-2 focus-visible:ring-pink-300 focus-visible:ring-offset-2 transition-all duration-[var(--duration-base)] ease-[var(--ease-out)] active:scale-95 touch-manipulation"
                aria-label="Try again"
              >
                Try Again
              </button>
              <button
                onClick={() => window.location.reload()}
                className="flex-1 min-h-[44px] py-3 bg-white border border-gray-200 text-gray-700 rounded-[var(--radius-md)] font-bold text-sm uppercase tracking-wider hover:bg-gray-50 hover:border-gray-300 focus-visible:ring-2 focus-visible:ring-gray-300 focus-visible:ring-offset-2 transition-all duration-[var(--duration-base)] ease-[var(--ease-out)] active:scale-95 touch-manipulation"
                aria-label="Refresh page"
              >
                Refresh
              </button>
            </div>
          </Surface>
        </div>
      );
    }

    return this.props.children;
  }
}

