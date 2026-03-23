import React from 'react';
import { AlertTriangle, RefreshCcw } from 'lucide-react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="h-full w-full flex items-center justify-center p-8 bg-slate-900 text-white">
          <div className="max-w-md w-full bg-slate-800 rounded-[32px] p-8 border border-slate-700 shadow-2xl flex flex-col items-center text-center gap-6">
            <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center">
              <AlertTriangle className="w-8 h-8 text-red-500" />
            </div>
            <div>
              <h2 className="text-xl font-bold mb-2">Spatial Engine Interrupted</h2>
              <p className="text-slate-400 text-sm">
                A non-critical component failed to load. This can sometimes happen during live hot-reloading or due to browser extension interference.
              </p>
            </div>
            <button 
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold transition-all flex items-center gap-2"
            >
              <RefreshCcw className="w-4 h-4" />
              Reset Core Module
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
