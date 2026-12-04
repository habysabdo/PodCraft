import { Component, type ReactNode } from 'react';

/**
 * Catches a render crash in the wrapped part of the app and shows the real
 * error on screen instead of a blank page.
 *
 * PodCraft had no error boundary at all, so any throw while the recording
 * review opened blanked the whole app with no message. This boundary turns
 * that into a readable error Hany can screenshot or copy and send to Muse.
 */
interface ErrorBoundaryProps {
  children: ReactNode;
  /** Short label shown in the fallback so we know which part crashed. */
  label: string;
  /** Called when the user taps "Try again" (e.g. close the modal, reload). */
  onReset?: () => void;
}

interface ErrorBoundaryState {
  error: Error | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: { componentStack: string }) {
    console.error(`[PodCraft:${this.props.label}]`, error, info.componentStack);
  }

  private reset = () => {
    this.setState({ error: null });
    this.props.onReset?.();
  };

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;

    const detail = `${error.name}: ${error.message}`;
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/95 p-4">
        <div className="w-full max-w-lg rounded-2xl border border-red-800 bg-slate-900 p-5 space-y-3">
          <p className="font-bold text-red-300 text-base">
            Something went wrong ({this.props.label})
          </p>
          <p className="text-sm text-slate-300">
            The app hit an error instead of showing this screen. Copy the error
            below and send it to Muse — it says exactly what broke.
          </p>
          <pre className="whitespace-pre-wrap break-words rounded-lg bg-black/60 border border-slate-800 p-3 text-xs text-red-200 select-all">
            {detail}
          </pre>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(detail).catch(() => {});
              }}
              className="flex-1 py-2.5 px-4 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white rounded-xl font-bold text-sm cursor-pointer"
            >
              Copy error
            </button>
            <button
              type="button"
              onClick={this.reset}
              className="flex-1 py-2.5 px-4 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl font-bold text-sm cursor-pointer"
            >
              Try again
            </button>
          </div>
        </div>
      </div>
    );
  }
}
