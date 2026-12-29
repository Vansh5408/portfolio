import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, Home, RotateCcw } from 'lucide-react';

export interface ErrorBoundaryProps {
  children: ReactNode;
  fallbackTitle?: string;
  onReset?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

/**
 * Graceful route-level error boundary preventing full-page crashes and offering
 * accessible reload or home recovery actions.
 */
export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  public state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage:
        error?.message || 'An unexpected rendering issue occurred on this view.',
    };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('[ErrorBoundary]', error, info.componentStack);
  }

  private handleReload = (): void => {
    window.location.reload();
  };

  private handleResetHome = (): void => {
    this.setState({ hasError: false, errorMessage: '' });
    this.props.onReset?.();
    if (window.location.pathname !== '/') {
      window.location.assign('/');
    }
  };

  public render(): ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const title = this.props.fallbackTitle ?? 'Something went wrong.';

    return (
      <main
        id="main-content"
        role="alert"
        className="mx-auto flex min-h-[70vh] max-w-3xl items-center justify-center px-4 py-20 sm:px-6"
      >
        <section className="elevated-card w-full rounded-3xl p-8 sm:p-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-3.5 py-1.5 font-mono text-[11px] tracking-[0.18em] text-accent uppercase">
            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>System Recovery</span>
          </div>

          <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {title}
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
            {this.state.errorMessage}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-medium text-[#f8f9ff] transition-colors hover:bg-accent-glow"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Reload Page</span>
            </button>

            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                this.handleResetHome();
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-border-hover"
            >
              <Home className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>Back Home</span>
            </a>
          </div>
        </section>
      </main>
    );
  }
}

export default ErrorBoundary;
