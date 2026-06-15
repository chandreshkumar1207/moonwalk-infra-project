import React from 'react';

interface Props {
  children: React.ReactNode;
}
interface State {
  hasError: boolean;
  error?: Error;
}

/**
 * Stops a runtime error in any descendant component from white-screening the
 * whole site. Logs the error and shows a graceful fallback with a reload action.
 */
class ErrorBoundary extends React.Component<Props, State> {
  declare props: Props;
  declare state: State;
  declare setState: React.Component<Props, State>['setState'];

  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // In production this could ship to a logging endpoint.
    // eslint-disable-next-line no-console
    console.error('Caught by ErrorBoundary:', error, info);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <main className="min-h-[80vh] flex items-center justify-center pt-20 px-6">
        <div className="max-w-xl text-center">
          <div className="text-[6rem] font-display font-black text-primary leading-none">!</div>
          <h1 className="text-2xl md:text-3xl font-display font-bold text-slate-900 mt-4 mb-6 tracking-tight">
            Something went wrong on our end
          </h1>
          <p className="text-slate-500 font-medium mb-10 leading-relaxed">
            The page hit an unexpected error. Refresh to try again, or head back to the homepage.
            If this keeps happening, write to{' '}
            <a href="mailto:moonwalk@moonwalkinfra.com" className="text-primary font-bold">moonwalk@moonwalkinfra.com</a>.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="bg-primary text-white px-8 py-4 rounded-xl font-bold text-sm uppercase tracking-widest hover:bg-primary-dark transition-colors"
            >
              Reload page
            </button>
            <a
              href="/"
              className="border border-slate-200 text-slate-700 px-8 py-4 rounded-xl font-bold text-sm uppercase tracking-widest hover:border-primary hover:text-primary transition-colors"
            >
              Back to home
            </a>
          </div>
        </div>
      </main>
    );
  }
}

export default ErrorBoundary;
