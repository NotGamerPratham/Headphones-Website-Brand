"use client";
import { Component, ReactNode } from "react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="flex flex-col items-center justify-center min-h-100 text-center p-8">
            <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mb-4">
              <span className="text-2xl">!</span>
            </div>
            <h2 className="text-lg font-semibold text-white mb-2">Something went wrong</h2>
            <p className="text-sm text-white/40 max-w-md">
              Please try refreshing the page. If the problem persists, contact support.
            </p>
            <button
              onClick={() => this.setState({ hasError: false })}
              className="mt-6 h-10 px-6 rounded-xl bg-white text-black text-sm font-medium hover:bg-white/90 transition-all"
            >
              Try Again
            </button>
          </div>
        )
      );
    }
    return this.props.children;
  }
}
