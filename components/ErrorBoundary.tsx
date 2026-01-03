import React, { Component, ErrorInfo, ReactNode } from 'react';
import { Surface } from './ui/Surface';


interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

interface State {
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
export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error: Error): State {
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

  handleReset = () => {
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
        <div className="min-h-screen flex items-center justify-center p-6">
          <Surface
            variant="default"
            shadow="2"
            className="max-w-md w-full text-center"
            padding="p-8"
          >
            <div className="mb-6">
              <div className="w-20 h-20 mx-auto mb-4 rounded-[var(--radius-xl)] bg-red-50 flex items-center justify-center text-4xl text-red-500">
                <i className="fas fa-exclamation-triangle"></i>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Something went wrong
              </h2>
              <p className="text-sm text-gray-500">
                We encountered an unexpected error. Please try again.
              </p>
            </div>

            {this.state.error && process.env.NODE_ENV === 'development' && (
              <div className="mb-6 p-4 bg-gray-50 rounded-[var(--radius-md)] text-left">
                <p className="text-xs font-mono text-red-600 break-all">
                  {this.state.error.toString()}
                </p>
              </div>
            )}

            <button
              onClick={this.handleReset}
              className="w-full py-3 bg-gray-900 text-white rounded-[var(--radius-md)] font-bold text-sm uppercase tracking-wider hover:bg-[var(--primary)] transition-colors"
            >
              Try Again
            </button>
          </Surface>
        </div>
      );
    }

    return this.props.children;
  }
}

