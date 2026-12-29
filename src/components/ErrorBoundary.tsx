import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Home, RotateCcw } from 'lucide-react';

export interface ErrorBoundaryProps {
  children: ReactNode;
  fallbackTitle?: string;
  onReset?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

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
        className="editorial-container flex min-h-[70vh] items-center justify-center py-20"
      >
        <section className="w-full max-w-2xl border-y border-rule py-12">
          <p className="kicker text-accent">Recovery</p>

          <h1 className="display-section-serif mt-3 text-4xl text-ink sm:text-5xl">
            {title}
          </h1>

          <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
            {this.state.errorMessage}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex items-center gap-2 rounded-[2px] bg-ink px-5 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-accent hover:text-[#fbf9f4]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Reload page</span>
            </button>

            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                this.handleResetHome();
              }}
              className="editorial-link text-sm font-medium text-ink"
            >
              <Home className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to index</span>
            </a>
          </div>
        </section>
      </main>
    );
  }
}

export default ErrorBoundary;
