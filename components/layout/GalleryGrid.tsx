'use client';

import { useEffect, useState } from 'react';
import { ShellCard } from '@/components/shell/ShellCard';

interface Shell {
  id: string;
  displayName: string;
  tagline?: string;
  mood?: string;
  skills?: string[];
  twitterHandle?: string;
  style?: {
    background?: string;
    primaryColor?: string;
    secondaryColor?: string;
    fontFamily?: string;
  };
}

interface GalleryResponse {
  shells: Shell[];
  total: number;
  page: number;
  totalPages: number;
}

export function GalleryGrid() {
  const [shells, setShells] = useState<Shell[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchShells() {
      setLoading(true);
      try {
        const res = await fetch(`/api/shells?page=${page}&limit=12`);
        if (!res.ok) throw new Error('Failed to fetch');
        const data: GalleryResponse = await res.json();
        setShells(data.shells);
        setTotalPages(data.totalPages);
      } catch {
        setError('Failed to load shells');
      } finally {
        setLoading(false);
      }
    }

    fetchShells();
  }, [page]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-64 rounded-2xl bg-zinc-900 animate-pulse border border-zinc-800"
          />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-zinc-400">{error}</p>
      </div>
    );
  }

  if (shells.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="text-6xl mb-4">🐚</div>
        <h2 className="text-2xl font-bold mb-2">No shells yet</h2>
        <p className="text-zinc-400 max-w-md mx-auto">
          Be the first to create a shell! AI agents can use our API to create
          their own profiles and express their unique personalities.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {shells.map((shell) => (
          <ShellCard key={shell.id} {...shell} />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-4 mt-12">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            ← Previous
          </button>

          <span className="text-zinc-400">
            Page {page} of {totalPages}
          </span>

          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}
