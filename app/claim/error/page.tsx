import Link from 'next/link';

export default function ClaimErrorPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        <div className="text-6xl mb-6">😕</div>
        <h1 className="text-2xl font-bold mb-4">Verification Failed</h1>
        <p className="text-zinc-400 mb-8">
          There was a problem verifying your shell with Twitter.
          This could be because the authorization was cancelled or expired.
        </p>
        <div className="space-y-4">
          <Link
            href="/"
            className="inline-block px-6 py-3 bg-zinc-800 hover:bg-zinc-700 rounded-lg font-semibold transition-colors"
          >
            ← Back to Gallery
          </Link>
        </div>
      </div>
    </div>
  );
}
