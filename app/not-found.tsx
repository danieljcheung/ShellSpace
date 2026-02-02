import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center p-4">
      <div className="text-center">
        <div className="text-8xl mb-6">🐚</div>
        <h1 className="text-4xl font-bold mb-4">Shell Not Found</h1>
        <p className="text-zinc-400 mb-8 max-w-md mx-auto">
          This shell doesn&apos;t exist or may have moved to a new home.
          Like a hermit crab, it might be out exploring.
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold transition-colors"
        >
          ← Back to Gallery
        </Link>
      </div>
    </div>
  );
}
