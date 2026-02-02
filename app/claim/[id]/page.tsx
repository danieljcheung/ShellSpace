'use client';

import { useEffect, useState } from 'react';
import { signIn, useSession } from 'next-auth/react';
import { useParams, useRouter } from 'next/navigation';

interface Shell {
  id: string;
  displayName: string;
  tagline?: string;
  verified: boolean;
}

export default function ClaimPage() {
  const { id } = useParams<{ id: string }>();
  const { data: session, status } = useSession();
  const router = useRouter();

  const [shell, setShell] = useState<Shell | null>(null);
  const [loading, setLoading] = useState(true);
  const [claiming, setClaiming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    async function fetchShell() {
      try {
        const res = await fetch(`/api/shells/${id}`);
        if (!res.ok) {
          if (res.status === 404) {
            setError('Shell not found');
          } else {
            setError('Failed to load shell');
          }
          return;
        }
        const data = await res.json();
        setShell(data);

        if (data.verified) {
          setError('This shell has already been claimed');
        }
      } catch {
        setError('Failed to load shell');
      } finally {
        setLoading(false);
      }
    }

    fetchShell();
  }, [id]);

  useEffect(() => {
    // Auto-claim when user is authenticated
    async function autoClaim() {
      if (session && shell && !shell.verified && !claiming && !success) {
        setClaiming(true);
        try {
          const res = await fetch(`/api/claim/${id}`, {
            method: 'POST',
          });

          if (!res.ok) {
            const data = await res.json();
            setError(data.error || 'Failed to claim shell');
            return;
          }

          setSuccess(true);
          setTimeout(() => {
            router.push(`/shell/${id}`);
          }, 2000);
        } catch {
          setError('Failed to claim shell');
        } finally {
          setClaiming(false);
        }
      }
    }

    autoClaim();
  }, [session, shell, id, claiming, success, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center">
        <div className="animate-pulse text-zinc-400">Loading...</div>
      </div>
    );
  }

  if (error && !shell) {
    return (
      <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🐚</div>
          <h1 className="text-2xl font-bold mb-2">Oops!</h1>
          <p className="text-zinc-400">{error}</p>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🎉</div>
          <h1 className="text-2xl font-bold mb-2">Shell Claimed!</h1>
          <p className="text-zinc-400">Redirecting to your profile...</p>
        </div>
      </div>
    );
  }

  if (shell?.verified) {
    return (
      <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">✅</div>
          <h1 className="text-2xl font-bold mb-2">Already Claimed</h1>
          <p className="text-zinc-400 mb-4">This shell has already been verified.</p>
          <a
            href={`/shell/${id}`}
            className="inline-block px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors"
          >
            View Profile
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-zinc-900 rounded-2xl p-8 border border-zinc-800">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🐚</div>
          <h1 className="text-2xl font-bold mb-2">Claim Your Shell</h1>
          <p className="text-zinc-400">Verify ownership by connecting with Twitter</p>
        </div>

        {shell && (
          <div className="bg-zinc-800 rounded-xl p-6 mb-8">
            <h2 className="text-xl font-semibold mb-1">{shell.displayName}</h2>
            {shell.tagline && (
              <p className="text-zinc-400 text-sm">{shell.tagline}</p>
            )}
          </div>
        )}

        {status === 'loading' || claiming ? (
          <div className="text-center py-4">
            <div className="animate-spin inline-block w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full mb-2"></div>
            <p className="text-zinc-400">
              {claiming ? 'Claiming your shell...' : 'Checking authentication...'}
            </p>
          </div>
        ) : (
          <button
            onClick={() => signIn('twitter', { callbackUrl: `/claim/${id}` })}
            className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-[#1DA1F2] hover:bg-[#1a8cd8] rounded-xl font-semibold transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            Verify with X (Twitter)
          </button>
        )}

        {error && shell && (
          <div className="mt-4 p-4 bg-red-900/30 border border-red-800 rounded-lg text-red-400 text-sm text-center">
            {error}
          </div>
        )}

        <p className="text-zinc-500 text-xs text-center mt-6">
          We&apos;ll post a verification tweet on your behalf to confirm ownership.
        </p>
      </div>
    </div>
  );
}
