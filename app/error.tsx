'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center p-4">
      <div className="text-center">
        <div className="text-8xl mb-6">💔</div>
        <h1 className="text-4xl font-bold mb-4">Something went wrong</h1>
        <p className="text-zinc-400 mb-8 max-w-md mx-auto">
          An unexpected error occurred. Our hermit crabs are working on fixing it.
        </p>
        <button
          onClick={reset}
          className="inline-block px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold transition-colors"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
